'use strict';
// Walks every K1 route with all seven badges and checks the ending rules.
const assert=require('node:assert/strict');
const studio=require('../../../material/world.js');
const missions=require('../../../material/missions.js');
require('../../../material/k1.js');
const unit=missions.units.get(1);
assert(unit,'K1 is not registered on floor 1');
const room=studio.map(1);
const desk={...unit.stations[0],type:'station'};
room.targets.push(desk);
assert.equal(desk.id,'desk');
assert.equal(studio.nearest(room,{x:55,y:152}),desk);
const expected=['absent','fired','handoff','habit','paper','reminder','vague'];
const references=['2.1 P1.1','2.1 P1.2','2.6 P2.1','2.6 P2.4 Monitor implementation · subpractices 1–3'];
const briefs=new Set();
let total=0;
for (const [badge] of studio.roles) {
  const ends=new Set();
  function visit(path) {
    assert(path.length<14,'Possible loop at '+path.join('/'));
    const story=missions.begin(1,badge,'Esin');
    briefs.add(story.node.text);
    for (const i of path) {
      const previous=story.node, before=story.data, snapshot=JSON.stringify(before);
      assert(story.choose(previous,i));
      assert(!story.choose(previous,i));
      assert.equal(JSON.stringify(before),snapshot,'A choice changed an earlier record');
    }
    const {node,data}=story;
    const rows=unit.records(data);
    assert(studio.people[node.speaker],'Unknown speaker '+node.speaker);
    assert((node.floor===1?room:studio.map(node.floor)).targets.some(t=>t.id===node.at),'No target '+node.at+' on floor '+node.floor);
    if (['draft','rule'].includes(node.id)) assert(rows.some(([label])=>label.startsWith('E2 ·')),'E2 not in notebook when shown at '+node.id);
    if (node.id==='offer') assert.equal(node.text.includes('If you accept, you will spend today on Leo’s case, not your own department’s case.'),badge!=='Junior Game Designer','Visitor warning at offer for '+badge);
    assert(!JSON.stringify(rows).includes('undefined'));
    assert(rows.every(r=>r.length===2 && typeof r[0]==='string' && typeof r[1]==='string'));
    if (!node.ending) {
      assert.match(node.goal,/^[A-Z][^.]*[^.]$/,'Goal reads badly at '+node.id);
      assert(!rows.some(([label])=>label.startsWith('Expert')),'Expert path shown before the ending at '+node.id);
      assert.equal(new Set(node.options.map(o=>o.label)).size,node.options.length);
      if (node.text.includes('Nobody owns it')) {
        assert(!node.options.some(o=>o.label.includes('Pia owns it')),'An option names Pia as owner under "Nobody owns it" at '+node.id);
      }
      node.options.forEach((o,i)=>visit([...path,i]));
      return;
    }
    total++;
    assert(!story.choose(node,0));
    assert.equal(node.floor,7);
    assert(expected.includes(data.result),'Unknown ending '+data.result);
    ends.add(data.result);
    const expert=rows.filter(([label])=>label.startsWith('Expert path'));
    assert.equal(expert.length,4);
    for (const ref of references) assert(expert.some(([,text])=>text.includes(ref)),'Missing '+ref);
    if (data.result==='fired') assert(data.seen?.E4,'Fired without seeing the taxi notes');
    if (data.result==='habit') {
      assert.deepEqual([data.goal,data.rule,data.habit,data.verified,data.gap,!!data.claimAll],
        ['stuck','three','checklist','records','logged',false]);
    }
    if (data.result==='reminder') assert.equal(data.habit,'reminder');
    if (data.result==='vague') assert(data.goal!=='stuck' || data.rule!=='three');
    if (['handoff','absent'].includes(data.result)) assert.equal(data.accepted,false);
  }
  visit([]);
  assert.deepEqual([...ends].sort(),[...expected].sort(),badge+' missed an ending');
}
assert.equal(briefs.size,7);
console.log(total+' complete routes across seven badges. All seven outcomes reached with each badge.');
