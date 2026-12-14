'use strict';
// Rebuild each branch from the labels stored by Session, including all seven badges.
const assert=require('node:assert/strict');
const studio=require('../../../material/world.js');
const missions=require('../../../material/missions.js');
require('../../../material/k2-production.js');
const unit=missions.units.get(2);
assert.equal(unit.title,'K2');
const room=studio.map(2);
const [board]=unit.stations;
const chair=studio.nearest(room,{x:board.x,y:179});
assert(board.chair && chair.type==='seat' && chair.x===board.x && chair.y===board.y);
const floors=Array.from({length:8},(_,floor)=>studio.map(floor));
const expected=['absent','audit','baseline','delay','garage','handoff','late','launch','pilot','risk'];
const briefs=new Set();
let total=0;
for (const [badge] of studio.roles) {
  const local=badge==='Junior Producer', results=new Set();
  function visit(path) {
    assert(path.length<15,'Possible loop at '+path.join('/'));
    const story=missions.begin(2,badge,'Alex');
    for (const [id,label] of path) {
      const node=story.node, data=story.data, before=JSON.stringify(data);
      assert.equal(node.id,id);
      const index=node.options.findIndex(o=>o.label===label);
      assert(story.choose(node,index));
      assert(!story.choose(node,index),'Stale choice accepted');
      assert.equal(JSON.stringify(data),before,'Earlier record changed');
    }
    const {node,data:d,history}=story;
    const rows=unit.records(d);
    assert(rows.every(row=>row.length===2 && row.every(v=>typeof v==='string' && v.length)));
    assert.doesNotMatch(JSON.stringify([node,rows]),/undefined|NaN/);
    assert(studio.people[node.speaker]);
    if (node.at===board.id) {
      assert.equal(node.floor,2);
      assert.equal(node.speaker,local?9:2);
    } else assert(floors[node.floor].targets.some(t=>t.type==='person' && t.id===node.at));
    if (node.id==='offer') {
      briefs.add(node.text);
      assert.equal(node.text.includes('home case'),!local);
      assert.equal(history.length,0);
    }
    if (d.revision) {
      const used=(d.plan==='broad'?30:20)+(d.garage?10:0)+(d.recovered?10:0)+10*d.retests.length;
      assert(used<=40);
      assert(rows.some(([label,v])=>label==='Revised order' && v.endsWith('· '+(40-used)+' of 40 min left.')));
      if (d.retests.includes('Dock 17')) assert(d.file || d.recovered);
      if (d.recovered) assert(!d.file && history.some(h=>h.id==='june'));
      const passes=rows.filter(([k])=>k==='K3 · RC-43');
      assert.equal(passes.length,d.report?d.retests.length:0);
      if (!d.file && d.plan!=='taxi') assert(rows.some(([k,v])=>k==='K3 · RC-42' && v.includes('Dock 17 blocked')));
      if (d.garage) assert(rows.some(([,v])=>v.includes('Garage 18 failed')));
    }
    const expert=rows.filter(([k])=>k.startsWith('Expert path'));
    if (!node.ending) {
      assert.match(node.goal,/^[A-Z][^.]+$/);
      assert.equal(expert.length,0);
      assert.equal(new Set(node.options.map(o=>o.label)).size,node.options.length);
      for (const o of node.options) visit([...path,[node.id,o.label]]);
      return;
    }
    total++;
    assert(!story.choose(node,0));
    assert.equal(node.floor,7);
    assert.equal(node.speaker,7);
    results.add(d.result);
    if (!d.accepted) {
      assert(['handoff','absent'].includes(d.result));
      assert.equal(d.plan,undefined);
      assert.equal(expert.length,0);
      return;
    }
    assert.deepEqual(history.map(h=>h.id).filter(id=>!['brief','june','retest'].includes(id)),
      ['offer','K2-01','criteria','ben','owen','kai','K2-02','meeting']);
    assert.equal(expert.length,2);
    assert.match(expert[0][1],/2\.2 P2\.2/);
    assert.match(expert[1][1],/2\.3 P1\.1/);
    assert(rows.some(([k])=>k==='To K6') && rows.some(([k])=>k==='To Sam'));
    if (d.result==='launch') {
      assert.deepEqual(d.retests,['Dock 17','Taxi 04']);
      assert(!d.garage && d.file && d.report==='full' && d.rule!=='drive');
    }
    if (d.result==='pilot') assert(d.retests.length===1 && d.report==='full');
    if (d.result==='garage') assert(d.garage);
    if (d.result==='audit') assert.equal(d.report,'count');
    if (d.result==='risk') assert(d.retests.length<2);
    if (d.result==='baseline') assert.equal(d.rule,'drive');
  }
  visit([]);
  assert.deepEqual([...results].sort(),expected);
}
assert.equal(briefs.size,7);
console.log('K2 passed '+total+' paths, seven badges, '+expected.length+' endings and choice replay.');
