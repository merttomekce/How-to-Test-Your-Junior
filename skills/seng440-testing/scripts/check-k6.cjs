'use strict';
const assert = require('node:assert/strict');
const studio = require('../../../material/world.js');
const missions = require('../../../material/missions.js');
require('../../../material/k6.js');

for (const [badge] of studio.roles) {
  const handoff = missions.begin(6,badge,'Test');
  assert.equal(handoff.node.at,6);
  assert(handoff.choose(handoff.node,1));
  assert.equal(handoff.node.at,7);
  assert(handoff.data.declined);

  for (const requested of [false,true]) {
    const story = missions.begin(6,badge,'Test');
    assert(story.choose(story.node,0));
    const desk = story.node;
    assert.equal(desk.at,15);
    assert(desk.worksheet);
    const report = {scope:'RC-43',requested,rows:{},finding:'Test finding'};
    const ratings = {};
    for (const id of ['2.4 P3.2','2.4 P3.4','2.6 P2.1','2.6 P2.4']) {
      ratings[id] = {evidence:'E6-6',grade:'NR',reason:'Test rationale'};
    }
    const plan = {gap:'Missing reviews',action:'Review logs',owner:'Zoe',numerator:'Reviewed logs',
      denominator:'All logs',target:'95',source:'Register',review:'Next release',empty:'Mark the metric unavailable and collect a new sample'};
    report.assessment = {ratings,level:'NR',firstLevel:'NR',limit:'Four areas outside scope',plan};
    for (let i=1;i<=7;i++) {
      report.rows['E6-'+i] = {scope:report.scope,label:'Inconclusive',reason:'Test observation '+i};
    }
    if (requested) {
      assert.equal(story.choose(desk,0,report),false);
      report.rows['E6-8'] = {scope:report.scope,label:'Supports',reason:'Test observation 8'};
    }
    assert.equal(story.choose(desk,0,{...report,scope:'RC-42'}),false);
    assert.equal(story.choose(desk,0,{...report,finding:'  '}),false);
    for (const patch of [{level:'achieved'},{ratings:{}},{plan:{...plan,target:'101'}},{plan:{...plan,empty:' '}}]) {
      assert.equal(story.choose(desk,0,{...report,assessment:{...report.assessment,...patch}}),false);
    }
    ratings['2.4 P3.2'].evidence='E6-9';
    assert.equal(story.choose(desk,0,report),false);
    ratings['2.4 P3.2'].evidence='E6-6';
    assert.equal(story.history.length,1);
    assert(story.choose(desk,0,report));
    report.rows['E6-1'].reason = 'Changed after submission';
    assert.equal(story.choose(desk,0,report),false);
    assert.equal(story.node.floor,7);
    assert.equal(story.node.at,7);
    assert.match(story.node.text,/Test finding/);
    const records = story.unit.records(story.data);
    assert.equal(records.length,requested?23:22);
    const score = data=>Object.fromEntries(story.unit.records(data))['Learning score'];
    assert.equal(score(story.data),(requested?79:78)+'/100 · Practice exercise');
    const full = structuredClone(story.data);
    full.report.rows['E6-6'].label = 'Supports';
    full.report.assessment.ratings['2.6 P2.1'].evidence = 'E6-1';
    full.report.assessment.ratings['2.6 P2.4'].evidence = 'E6-7';
    assert.match(score(full),/^100\/100/);
    full.report.assessment.firstLevel = 'failed';
    full.report.assessment.plan.empty = 'Record 0% adoption';
    assert.match(score(full),/^72\/100/);
    assert.match(story.node.text,/Zoe.*Review logs.*95%/);
    assert.match(Object.fromEntries(records)['Adoption target'],/Reviewed logs.*All logs/);
    assert.match(records[2][1],/Test observation 1/);
    assert.equal(story.history.length,2);
  }
}
console.log('K6 handoff, open gap, Taxi 04 and duplicate submission checks passed for all seven badges.');
