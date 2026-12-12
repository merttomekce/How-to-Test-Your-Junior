'use strict';
const assert=require('node:assert/strict');
const studio=require('../../../material/world.js');
const missions=require('../../../material/missions.js');
require('../../../material/k3.js');
const unit=missions.units.get(3);
assert.equal(missions.begin(1,'visitor'),null);
const room=studio.map(3);
const rig={...unit.stations[0],type:'station'};
room.targets.push(rig);
assert.equal(studio.nearest(room,{x:120,y:245}),rig);
const expected=['absent','collapse','delay','fired','handoff','loss','pending','pilot','profit','promotion'];
const briefs=new Set();
let total=0;
for (const [badge] of studio.roles) {
  const ends=new Set(), cases=new Set();
  function visit(path) {
    assert(path.length<18,'Possible loop at '+path.join('/'));
    const story=missions.begin(3,badge);
    briefs.add(story.node.text);
    for (const i of path) {
      const previous=story.node;
      const before=JSON.stringify(story.data.runs||[]);
      const length=story.data.runs?.length||0;
      assert(story.choose(previous,i));
      assert(!story.choose(previous,i));
      assert.equal(JSON.stringify((story.data.runs||[]).slice(0,length)),before);
    }
    const {node,data}=story;
    assert.equal(story.history.length,path.length);
    assert(studio.people[node.speaker]);
    assert((node.floor===3?room:studio.map(node.floor)).targets.some(t=>t.id===node.at));
    assert(!JSON.stringify(unit.records(data)).includes('undefined'));
    if (!node.ending) {
      assert.equal(new Set(node.options.map(o=>o.label)).size,node.options.length);
      node.options.forEach((o,i)=>visit([...path,i]));
      return;
    }
    total++;
    assert(!story.choose(node,0));
    assert.equal(node.floor,7);
    ends.add(data.result);
    if (data.blocked) {
      cases.add('blocked');
      assert(!data.runs?.some(r=>r.build==='RC-42'));
    }
    const runs=data.runs||[];
    for (const r of runs) {
      for (const key of ['build','environment','save','steps','expected','actual','verdict']) assert(r[key]);
      if (r.build==='DEV-41' && r.verdict==='Pass') cases.add('old');
      if (r.build==='RC-42' && r.kind==='drive' && r.verdict==='Pass') cases.add('baseline');
      if (r.build==='RC-42' && r.kind==='reload') {
        assert.equal(r.verdict,'Fail');
        cases.add(r.actual.includes('rejects')?'stuck':'marker');
      }
      if (r.build==='RC-43') {
        assert(runs.some(p=>p.build==='RC-42' && p.verdict==='Fail'));
        assert.equal(r.verdict,'Pass');
        cases.add('fixed');
      }
    }
    if (['profit','promotion'].includes(data.result)) {
      assert.deepEqual(runs.slice(-2).map(r=>[r.build,r.kind,r.verdict]),[['RC-43','reload','Pass'],['RC-43','passenger','Pass']]);
    }
    if (data.result==='collapse') assert.match(runs.at(-1).actual,/rejects/);
    if (data.result==='delay') assert.equal(runs.at(-1).verdict,'Fail');
    if (data.result==='pilot') assert.equal(runs.at(-1).build,'RC-43');
  }
  visit([]);
  assert.deepEqual([...ends].sort(),expected);
  assert.equal(cases.size,6);
}
assert.equal(briefs.size,7);
console.log(total+' complete routes across seven badges. All ten outcomes reached with each badge.');
