'use strict';
// Walks every K4 choice for all seven badges and checks the records each route leaves.
const assert=require('node:assert/strict');
const studio=require('../../../material/world.js');
const missions=require('../../../material/missions.js');
require('../../../material/k3.js');
require('../../../material/k4.js');
const unit=missions.units.get(4);
assert.equal(unit.title,'K4');
assert(missions.units.has(3),'K3 must stay registered');

// The support desk must be usable from a spot the player can walk to.
const room=studio.map(4);
const desk={...unit.stations[0],type:'station'};
room.targets.push(desk);
function reachable(scene) {
  const start=studio.arrival(4,0), seen=new Set(), spots=[];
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
assert(reachable(room).some(([x,y])=>studio.nearest(room,{x,y})===desk),'Support desk is not usable from a walkable spot');

const maps={3:studio.map(3),4:room,7:studio.map(7)};
const expected=['blocked','fired','handoff','ignored','mentor','pending','reopened','shipped','unowned','verified'];
const briefs=new Set();
let total=0;
for (const [badge] of studio.roles) {
  const ends=new Set();
  function visit(path) {
    assert(path.length<18,'Possible loop at '+path.join('/'));
    const story=missions.begin(4,badge,'Ada');
    briefs.add(story.node.text);
    for (const i of path) {
      const previous=story.node;
      const before=JSON.stringify(story.data.logs||[]);
      const length=story.data.logs?.length||0;
      assert(story.choose(previous,i));
      assert(!story.choose(previous,i),'A stale choice was accepted at '+previous.id);
      assert.equal(JSON.stringify((story.data.logs||[]).slice(0,length)),before,'Earlier logs changed at '+previous.id);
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
    const rows=Object.fromEntries(unit.records(data));
    if (data.result==='pending') assert(!/Closed (at merge|after retest)/.test(rows['SUP-208']+rows['SUP-211']),'A reopened ticket still reads closed');
    if (['both','dock','garage','pin'].includes(data.retest)) assert.match(rows['To K6'],/^Support asks Owen/);
    const logs=data.logs||[];
    for (const log of logs) {
      for (const key of ['build','save','steps','observed','verdict']) assert(log[key]);
      if (log.build==='RC-42') assert.equal(log.verdict,'Fail');
      if (log.build==='RC-43') {
        assert.equal(log.verdict,'Pass');
        assert(logs.some(p=>p.build==='RC-42'),'RC-43 log without an RC-42 reproduction');
      }
    }
    if (data.link==='merged') assert(!logs.some(l=>l.save==='Garage 18'),'A merged ticket forwarded Garage 18');
    if (data.owner!=='clear') assert(!logs.some(l=>l.build==='RC-43'),'RC-43 exists without an owner');
    if (data.result==='blocked') assert(data.blocked && !logs.length);
    if (data.result==='unowned') assert.notEqual(data.owner,'clear');
    const tickets=[rows['SUP-208'],rows['SUP-211']];
    if (!data.template) assert.match(rows['K4-02'],/^Skipped/);
    else assert.match(rows['Training review'],data.template==='full'?/can repeat/:/cannot repeat/);
    if (['verified','mentor'].includes(data.result)) {
      assert.equal(data.retest,'both');
      assert.deepEqual(logs.filter(l=>l.build==='RC-43' && l.verdict==='Pass' && /deliver/.test(l.steps)).map(l=>l.save),
        ['Dock 17','Garage 18']);
      for (const row of tickets) assert.match(row,data.closeRule==='merged'?/Closed at merge/:/Closed after retest/);
    }
    if (data.result==='reopened' && data.retest==='both') {
      for (const row of tickets) assert.match(row,/Reopened · Other missions unchecked/);
      assert.match(node.text,/Both port saves still pass/);
    }
    if (data.result==='pending' && data.link==='closed') assert.match(tickets[0],/Reopened · Dock 17 unchecked/);
    if (data.result==='mentor') {
      assert.deepEqual([data.link,data.template,data.retestBy,data.closeRule,data.trainingRecord,data.retest],
        ['split','full','support','retest',true,'both']);
    }
  }
  visit([]);
  assert.deepEqual([...ends].sort(),expected,badge+' misses an ending');
}
assert.equal(briefs.size,7,'Each badge needs its own briefing');

// Key routes from the specification.
function play(badge,patterns) {
  const story=missions.begin(4,badge,'Ada');
  for (const pattern of patterns) {
    const index=story.node.options.findIndex(o=>pattern.test(o.label));
    assert(index>=0,'No option '+pattern+' at '+story.node.id);
    assert(story.choose(story.node,index));
  }
  return story;
}
const support='Junior Player Support Specialist';
const training=[/train Ken/,/The build, mission/,/We do/,/same steps pass/,/Yes\. Log/];
let story=play(support,[/open the tickets/,/build, mission, save/,/Merge SUP-211/,/Iris fixes/,...training,/Run Dock 17 again/,/Close the tickets now/]);
assert.equal(story.data.result,'shipped');
story=play(support,[/open the tickets/,/build, mission, save/,/keep both symptoms/,/Iris fixes/,...training,/Dock 17 and Garage 18/,/tell Kit and Ozan/]);
assert.equal(story.data.result,'mentor');
const full=[/open the tickets/,/build, mission, save/,/keep both symptoms/,/Iris fixes/];
story=play(support,[...full,...training,/Dock 17 and Garage 18/,/every mission/]);
assert.equal(story.data.result,'reopened');
story=play(support,[...full,...training.slice(0,3),/merges the fix/,/Yes\. Log/,/Dock 17 and Garage 18/,/tell Kit/]);
assert.equal(story.data.result,'verified');
assert.match(Object.fromEntries(unit.records(story.data))['SUP-208'],/Closed at merge/);
story=play(support,[/open the tickets/,/build, mission, save/,/Close SUP-208/,/Iris fixes/,...training,/Run Garage 18/,/Reopen Kit/]);
assert.equal(story.data.result,'pending');
story=play(support,[...full,/straight to Sam/,/Keep them open/]);
assert.match(Object.fromEntries(unit.records(story.data))['K4-02'],/^Skipped/);
story=play(support,[/open the tickets/,/short video/,/keep both symptoms/,/Iris fixes/,/ask Kit and Ozan/,/Send the details/]);
assert.equal(story.node.id,'repro');
assert.equal(story.data.late,true);
story=play(support,[/open the tickets/,/short video/,/keep both symptoms/,/Iris fixes/,/ask Kit and Ozan/,/Send the details/,/train Ken/]);
assert.equal(story.data.logs.length,2);
story=play(support,[/open the tickets/,/build, mission, save/,/keep both symptoms/,/Everyone can/,...training]);
assert.equal(story.node.id,'retest');
assert.match(story.node.text,/no new build/);
assert(!story.data.logs.some(l=>l.build==='RC-43'));
story=play('Junior QA Tester',[/look at our old tickets/,/check old save tickets/]);
assert.equal(story.node.speaker,4);
assert.match(story.node.options[0].label,/^Could you/);
assert.match(JSON.stringify(unit.records(story.data)),/closed without a retest/);

console.log(total+' complete routes across seven badges. All ten outcomes reached with each badge.');
