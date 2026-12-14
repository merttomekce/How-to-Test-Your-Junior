'use strict';
// Walks every K5 choice for all seven badges and checks the records each route leaves.
const assert=require('node:assert/strict');
const studio=require('../../../material/world.js');
const missions=require('../../../material/missions.js');
require('../../../material/k3.js');
require('../../../material/k4.js');
require('../../../material/k5.js');
const unit=missions.units.get(5);
assert.equal(unit.title,'K5');
assert(missions.units.has(3) && missions.units.has(4),'K3 and K4 must stay registered');

// Both stations must be usable from a spot the player can walk to.
const room=studio.map(5);
const stations=unit.stations.map(s=>({...s,type:'station'}));
room.targets.push(...stations);
function reachable(scene) {
  const start=studio.arrival(5,0), seen=new Set(), spots=[];
  const queue=[[Math.round(start.x),Math.round(start.y)]];
  while (queue.length) {
    const [x,y]=queue.pop(), key=x+','+y;
    if (seen.has(key)) continue;
    seen.add(key);
    if (!studio.clear(scene,x,y)) continue;
    spots.push([x,y]);
    for (const [dx,dy] of [[2,0],[-2,0],[0,2],[0,-2]]) queue.push([x+dx,y+dy]);
  }
  return spots;
}
const spots=reachable(room);
// A chair station is used through the chair at the same spot, so either target counts.
for (const station of stations) {
  assert(station.chair,station.label+' should be used by sitting down');
  const chair=room.targets.find(t=>t.type==='seat' && Math.hypot(t.x-station.x,t.y-station.y)<12);
  assert(chair,station.label+' has no chair at its position');
  assert(spots.some(([x,y])=>[station,chair].includes(studio.nearest(room,{x,y}))),station.label+' is not usable from a walkable spot');
}

const maps={3:studio.map(3),5:room,7:studio.map(7)};
const expected=['absent','delay','fired','handoff','lag','pending','polish','promotion','risk','stuck'];
const briefs=new Set();
let total=0;
for (const [badge] of studio.roles) {
  const ends=new Set();
  function visit(path) {
    assert(path.length<16,'Possible loop at '+path.join('/'));
    const story=missions.begin(5,badge,'Ada');
    briefs.add(story.node.text);
    for (const i of path) {
      const previous=story.node;
      const before=JSON.stringify([story.data.runs||[],story.data.perf||[]]);
      const lengths=[story.data.runs?.length||0,story.data.perf?.length||0];
      assert(story.choose(previous,i));
      assert(!story.choose(previous,i),'A stale choice was accepted at '+previous.id);
      const after=[(story.data.runs||[]).slice(0,lengths[0]),(story.data.perf||[]).slice(0,lengths[1])];
      assert.equal(JSON.stringify(after),before,'Earlier logs changed at '+previous.id);
    }
    const {node,data}=story;
    assert.equal(story.history.length,path.length);
    assert(studio.people[node.speaker],'Unknown speaker at '+node.id);
    assert(maps[node.floor]?.targets.some(t=>t.id===node.at),'Missing target '+node.at+' on floor '+node.floor);
    assert(!JSON.stringify(unit.records(data)).includes('undefined'),'Undefined record at '+node.id);
    assert(unit.hint(node));
    if (!node.ending) {
      assert.equal(new Set(node.options.map(o=>o.label)).size,node.options.length,'Duplicate label at '+node.id);
      node.options.forEach((o,i)=>visit([...path,i]));
      return;
    }
    total++;
    assert(!story.choose(node,0));
    assert.equal(node.floor,7);
    ends.add(data.result);
    const runs=data.runs||[];
    for (const r of runs) {
      for (const key of ['build','save','steps','observed','verdict']) assert(r[key]);
      if (r.build==='RC-43' && r.save==='Garage 18') assert.equal(r.verdict,'Fail','RC-43 must still fail at the depot');
      if (r.build==='RC-44') assert.equal(r.verdict,'Pass');
    }
    if (runs.some(r=>r.build==='RC-44')) assert(['revise','late'].includes(data.review),'RC-44 exists without a recorded finding');
    for (const p of data.perf||[]) {
      if (data.budget!=='set') assert.equal(p.verdict,'No target set','A run was rated without a target');
    }
    if (['promotion','risk','polish'].includes(data.result)) assert(data.retest==='both' && data.budget==='set' && data.loads==='both');
    if (['lag','pending'].includes(data.result)) assert(data.retest==='both' && !(data.budget==='set' && data.loads==='both'));
    if (['delay','stuck'].includes(data.result)) assert.notEqual(data.retest,'both');
    if (data.result==='promotion') {
      assert.deepEqual([data.review,data.closeRule,data.functional],['revise','retest',true]);
    }
    const rows=Object.fromEntries(unit.records(data));
    if (data.closeRule==='merge') assert.match(rows['Finding R-1'],/Closed at merge/);
    if (data.review==='chat') assert.match(rows['Finding R-1'],/no record/);
  }
  visit([]);
  assert.deepEqual([...ends].sort(),expected,badge+' misses an ending');
}
assert.equal(briefs.size,7,'Each badge needs its own briefing');

// Key routes from the specification.
function play(badge,patterns) {
  const story=missions.begin(5,badge,'Ada');
  for (const pattern of patterns) {
    const index=story.node.options.findIndex(o=>pattern.test(o.label));
    assert(index>=0,'No option '+pattern+' at '+story.node.id);
    assert(story.choose(story.node,index));
  }
  return story;
}
const coder='Junior Game Programmer', artist='Junior Technical Artist';
let story=play(coder,[/open the change/,/checkpoint rule/,/Log it: delivery/,/When Owen retests/,/Write it first/,/rush hour/,/drive to the depot/,/send RC-44/i,/Dock 17 and Garage 18/,/log the rush-hour risk/]);
assert.equal(story.data.result,'promotion');
assert.equal(story.data.perf.length,2);
story=play(coder,[/open the change/,/The pin comes back/,/Write it first/,/normal traffic only/i,/frames look smooth/,/Ship it/]);
assert.equal(story.data.result,'stuck');
story=play(coder,[/open the change/,/her PC/,/Write it first/,/rush hour/,/drive to the depot/,/log it for Iris/i,/When Owen retests/]);
assert.equal(story.node.id,'owen');
assert.equal(story.data.review,'late');
story=play(artist,[/start with the change/,/checkpoint rule/]);
assert.equal(story.node.speaker,5,'The artist asks Kai at the coding desk');
assert.match(story.node.options[0].label,/^Could you/);
story=play(artist,[/start with the change/,/checkpoint rule/,/Log it: delivery|log it with Iris/,/When Owen/,/Write it first/]);
assert.equal(story.node.at,'rig');
assert.equal(story.node.speaker,9,'The artist runs the rig');
story=play(coder,[/open the change/,/checkpoint rule/,/Log it: delivery/,/When Owen/,/Average FPS/,/rush hour/]);
assert.match(story.node.text,/58 FPS/);
story=play('Junior QA Tester',[/look at how we review/,/check old review notes/]);
assert.match(JSON.stringify(unit.records(story.data)),/approved in chat/);

// Regressions found in the floor 5 playtest.
const artist5=[/start with the change/,/checkpoint rule/,/log it with Iris|Log it: delivery/i,/When Owen/];
const tail=[/drive to the depot/,/send RC-44/i,/Dock 17 and/];
story=play(artist,[...artist5,/measure first/,/rush hour/i,...tail,/Launch\. The frames/]);
assert.equal(story.data.result,'lag');
assert.doesNotMatch(story.node.text,/nobody measured/,'Rush hour was measured but the ending says it was not');
story=play(artist,[...artist5,/measure first/,/rush hour/i,...tail,/Hold one day and (measure|rate)/]);
assert.doesNotMatch(story.node.text,/numbers instead of a guess/);
story=play(coder,[/open the change/,/pin comes back/,/Average FPS/,/normal traffic only/i]);
assert.match(story.node.text,/71 FPS\. Nobody/,'The normal-only average must match the normal run');
story=play(coder,[/open the change/,/checkpoint rule/,/Log it: delivery/,/When Owen/,/Write it first/,/rush hour/i,...tail.slice(0,2),/Just load Garage 18/,/Ship it/]);
assert.equal(story.node.ending,'Shipped on a guess');
assert.doesNotMatch(story.node.text,/could not finish/,'RC-44 restores the delivery step');
story=play(artist,[/start with the change/,/pin comes back/,/Write it first/,/rush hour/i,/drive to the depot/,/log it for Iris/i,/When Owen/,/Dock 17 and/,/Hold one day so Kai/]);
assert.equal(story.data.result,'polish');
assert.match(Object.fromEntries(unit.records(story.data))['To K2'],/fixed at 15 ms/);
story=play(coder,[/open the change/,/checkpoint rule/,/Log it: delivery/,/When Owen/,/Write it first/,/rush hour/i,/frames look smooth/,/Dock 17 and/]);
assert.match(Object.fromEntries(unit.records(story.data))['K5-02'],/RC-43 delivery not checked/);
for (const path of [[/check old review notes/,/compare it with the checkpoint/i,/log it with Iris/i,/When Owen/],[/check old review notes/,/compare it with the checkpoint/i,/mention it to Iris/i]]) {
  story=play('Junior QA Tester',[/look at how we review/,...path,/Write it first/,/rush hour/i,/drive to the depot/]);
  assert.equal(story.node.id,'functional');
  for (const o of story.node.options) assert.match(o.label,/\?$/,'Visitors ask Kai at the rig: '+o.label);
}

// Second playtest round: Sam's option labels must match the ending that follows.
story=play(coder,[/open the change/,/checkpoint rule/,/Log it: delivery/,/When Owen/,/Write it first/,/rush hour/i,...tail.slice(0,2),/Just load Garage 18/]);
assert(story.node.options.some(o=>/Owen drives RC-44/.test(o.label)) && !story.node.options.some(o=>/new build/.test(o.label)),'RC-44 already exists');
story=play(artist,[...artist5,/measure first/,/rush hour/i,...tail]);
assert(story.node.options.some(o=>/rate rush hour against a target/.test(o.label)),'Rush hour was measured, so it only needs a rating');
story=play(coder,[/open the change/,/checkpoint rule/,/Log it: delivery/,/When Owen/,/Write it first/,/rush hour/i,...tail,/Hold one day so Kai/]);
assert.equal(story.data.result,'promotion');
assert.match(story.node.text,/15 ms/);
assert.match(Object.fromEntries(unit.records(story.data))['To K2'],/fixed at 15 ms/);

console.log(total+' complete routes across seven badges. All ten outcomes reached with each badge.');
