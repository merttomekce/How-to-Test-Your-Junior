// Run with node. The four-way search only connects positions with a clear footprint.
const assert = require('node:assert/strict');
const life = require('../../../material/life.js');
const daily = require('../../../material/daily.js');
const missions = require('../../../material/missions.js');
require('../../../material/k1.js');
require('../../../material/k2-production.js');
require('../../../material/k3.js');
require('../../../material/k4.js');
require('../../../material/k5.js');
require('../../../material/k6.js');
const {map, breakRoom, people, roles, floors, clear, nearest, move, arrival} = require('../../../material/world.js');

function reachable(scene,start) {
  const width=scene.width||560;
  const found = new Set();
  const pending = [start.y*width + start.x];
  const visited = new Uint8Array(width*315);
  assert(clear(scene,start.x,start.y));
  visited[pending[0]] = 1;
  for (let i=0;i<pending.length;i++) {
    const pos = pending[i];
    const x = pos%width, y = Math.floor(pos/width);
    // Crossing these thresholds leaves the map, so they cannot be shortcuts.
    if (!scene.breakRoom && scene.floor===-1 && y<=180) continue;
    if (!scene.breakRoom && scene.floor===0 && y>=304 && Math.abs(x-280)<=54) continue;
    const item = nearest(scene,{x,y});
    if (item) found.add(item);
    for (const next of [pos-width,pos+width,pos-1,pos+1]) {
      if (!visited[next] && clear(scene,next%width,Math.floor(next/width))) {
        pending.push(next);
        visited[next] = 1;
      }
    }
  }
  for (const target of scene.targets) {
    const chair = target.chair && scene.targets.find(t=>t.type==='seat' && Math.hypot(t.x-target.x,t.y-target.y)<12);
    assert(found.has(target) || (chair && found.has(chair)), 'Cannot reach '+target.label+' on floor '+scene.floor);
  }
}
const shop=breakRoom(-1,'shop');
reachable(shop,shop.entry);
for(const [x,y,rail] of [[133,200,'Men'],[430,200,'Women'],[422,226,'Kids']]) {
  assert.equal(nearest(shop,{x,y}).rail,rail);
}
assert.equal(nearest(shop,{x:139,y:225}).slot,'shoe');
assert.equal(nearest(shop,{x:186,y:238}).type,'seat');
assert.equal(breakRoom(0,'cafe').targets.filter(t=>t.type==='seat').length,8);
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
// Exercise the actual moving footprint and ensure all stations stay reachable.
for (let floor=0;floor<8;floor++) {
  const scene=map(floor);
  for (const station of missions.units.get(floor)?.stations||[]) scene.targets.push({...station,type:'station'});
  life.prepare(scene);
  const {actor,target,x,y,duration}=scene.routine;
  const withoutWalker={...scene,solids:scene.solids.filter(s=>s!==actor.body)};
  const state={player:arrival(floor,1),scene,elapsed:0};
  const checks=[3+duration/2,3+duration];
  for (let i=0;i<400;i++) {
    life.tick(state,.04,false);
    assert(clear(withoutWalker,actor.x,actor.y),'Walker crossed furniture on floor '+floor);
    assert.deepEqual([actor.x,actor.y],[target.x,target.y]);
    assert(!clear(scene,actor.x,actor.y));
    if (scene.routine.age>=checks[0]) {
      reachable(scene,arrival(floor,1));
      if (!floor) reachable(scene,arrival(0,-1));
      checks.shift();
    }
  }
  assert.equal(checks.length,0);
  assert.deepEqual([actor.x,actor.y],[x,y]);
  // The walker yields before reaching the player and resumes after they leave.
  const [,toX,toY]=scene.routine.route;
  state.player={x:toX,y:toY};
  for (let i=0;i<400;i++) life.tick(state,.04,false);
  assert(clear(scene,toX,toY));
  const frozen=scene.routine.age;
  life.tick(state,.04,true);
  assert.equal(scene.routine.age,frozen);
  assert.equal(scene.bubble,null);
  state.player=arrival(floor,1);
  life.tick(state,.04,false);
  assert(scene.routine.age>frozen);
  const restored=map(floor);
  life.prepare(restored,scene.routine.age);
  assert.equal(restored.routine.actor.x,actor.x);
  assert.equal(restored.routine.actor.y,actor.y);
}
assert.equal(life.timeLabel(0),'09:00');
assert.equal(life.timeLabel(360),'12:00');
assert.equal(life.timeLabel(1800),'19:00');
for (const role of roles) {
  const scene=map(role[1]);
  const desk=daily.seat({role,scene});
  assert.equal(desk?.type,'seat',role[0]+' needs a desk');
  assert.equal(daily.seat({role,scene:map(0)}),null);
}
const junior={day:daily.create(),player:{},elapsed:0};
assert(daily.buy(junior,'espresso'));
assert(!daily.buy(junior,'latte'));
assert.equal(junior.day.credits,21);
assert(daily.buy(junior,'cookie'));
assert(daily.bond(junior.day,32,'chat'));
assert(daily.bond(junior.day,32,'gift'));
assert.equal(daily.rank(junior.day,32),'Close friend');
assert.equal(junior.day.cookies,0);
assert(!daily.bond(junior.day,32,'gift'));
assert(daily.buy(junior,'sandwich'));
assert(!daily.buy(junior,'salad'));
assert.equal(junior.day.credits,12);
junior.day.credits=0;
assert(!daily.buy(junior,'cookie'));
junior.player.coffee=false;
assert(daily.buy(junior,'filter'));
junior.elapsed=360;
daily.tick(junior,50000,.01);
assert.equal(junior.day.energy,0);
const restored={...junior,day:daily.create(JSON.parse(JSON.stringify(junior.day)))};
daily.tick(restored,0,.01);
assert.equal(restored.day.credits,12);
assert.equal(daily.rank(restored.day,32),'Close friend');
daily.place(restored.day,2,'plant');
assert.deepEqual(restored.day.desk,['lamp',null,'plant']);
daily.place(restored.day,1,'frame');
assert.equal(restored.day.desk[1],null);
restored.day.cards.push(3);
daily.place(restored.day,1,'frame');
assert.equal(restored.day.desk[1],'frame');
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
const runner={x:158,y:224,stride:0};
for(let i=0;i<10;i++) move(street,runner,1,1,.02,1.6);
assert(Math.abs(Math.hypot(runner.x-158,runner.y-224)-1.6*(straight.x-158))<1e-8);
assert(runner.running);
// A custom speed multiplier travels 1.75 times as far in the same time.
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
move(lobby,atDesk,0,-1,.08,1.6);
assert.equal(atDesk.running,false);
assert(clear(lobby,atDesk.x,atDesk.y));
assert.equal(move(lobby,{x:280,y:303,stride:0},0,1,.08),-1);
console.log('Street and all eight floors reachable. Interactions, speed, desk collision and transitions passed.');
