// Run with node. The four-way search only connects positions with a clear footprint.
const assert = require('node:assert/strict');
const {map, breakRoom, people, roles, floors, clear, nearest, move, arrival} = require('../../../material/world.js');

function reachable(scene,start) {
  const found = new Set();
  const pending = [start.y*560 + start.x];
  const visited = new Uint8Array(560*315);
  assert(clear(scene,start.x,start.y));
  visited[pending[0]] = 1;
  for (let i=0;i<pending.length;i++) {
    const pos = pending[i];
    const x = pos%560, y = Math.floor(pos/560);
    // Crossing these thresholds leaves the map, so they cannot be shortcuts.
    if (scene.floor===-1 && y<=180) continue;
    if (!scene.breakRoom && scene.floor===0 && y>=304 && Math.abs(x-280)<=54) continue;
    const item = nearest(scene,{x,y});
    if (item) found.add(item);
    for (const next of [pos-560,pos+560,pos-1,pos+1]) {
      if (!visited[next] && clear(scene,next%560,Math.floor(next/560))) {
        pending.push(next);
        visited[next] = 1;
      }
    }
  }
  for (const target of scene.targets) {
    assert(found.has(target), 'Cannot reach '+target.label+' on floor '+scene.floor);
  }
}
assert.equal(floors.length,8);
assert.equal(roles.length,7);
for (const [,floor] of roles) assert(floor>0 && floor<7);
const staff=new Set();
for (let i=-1;i<=7;i++) {
  const scene = map(i);
  const start = arrival(i,i===0?-1:0);
  reachable(scene,start);
  if (i<0) reachable(scene,{x:158,y:224});
  if (i===0) {
    assert.equal(nearest(scene,start),null);
    reachable(scene,arrival(0,1));
  }
  if (i>=0) {
    assert.equal(nearest(scene,arrival(i,1)).type,'lift');
    const crew=scene.targets.filter(t=>t.type==='person');
    assert.equal(crew.length,5);
    assert(crew.some(t=>t.id===i));
    for (const person of crew) {
      assert(people[person.id] && !staff.has(person.id));
      staff.add(person.id);
    }
    for (const type of ['recycle','restroom']) assert.equal(scene.targets.filter(t=>t.type===type).length,1);
    assert.equal(scene.targets.filter(t=>t.type==='cafe').length,i===0?1:0);
    assert.equal(nearest(scene,{x:546,y:212}).type,'restroom');
    const wc=breakRoom(i,'restroom');
    assert(!wc.targets.some(t=>['lunch','coffee'].includes(t.type)));
    assert.equal(nearest(wc,wc.entry).type,'return');
    if (i>0) assert.throws(()=>breakRoom(i,'cafe'));
  }
}
assert.equal(staff.size,40);
for (const kind of ['cafe','restroom']) {
  const room=breakRoom(0,kind);
  reachable(room,room.entry);
  assert.equal(move(room,{x:280,y:303,stride:0},0,1,.08),null);
  if (kind==='cafe') assert(!room.targets.some(t=>['wc','sink'].includes(t.type)));
}
const street = map(-1);
const straight = {x:158,y:224,stride:0};
const diagonal = {...straight};
for (let i=0;i<10;i++) {
  move(street,straight,1,0,.02);
  move(street,diagonal,1,1,.02);
}
assert(Math.abs(Math.hypot(diagonal.x-158,diagonal.y-224)-(straight.x-158))<1e-8);
// Holding Shift runs 1.75 times as far in the same time.
const running = {x:158,y:224,stride:0};
move(street,running,1,0,.02,1.75);
assert(Math.abs((running.x-158)-1.75*(straight.x-158)/10)<1e-8);
const visitor = {x:280,y:181,stride:0};
assert.equal(move(street,visitor,0,-1,.08),0);
const lobby = map(0);
const atDesk = {x:230,y:156,stride:0};
for (let i=0;i<10;i++) {
  move(lobby,atDesk,1,-1,.08);
  assert(clear(lobby,atDesk.x,atDesk.y) && atDesk.y>=155);
}
move(lobby,atDesk,0,-1,.08);
assert.equal(atDesk.stride,0);
assert.equal(move(lobby,{x:280,y:303,stride:0},0,1,.08),-1);
console.log('Street and all eight floors reachable. Interactions, speed, desk collision and transitions passed.');
