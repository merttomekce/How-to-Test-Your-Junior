const assert=require('node:assert/strict');
const Progress=require('../../../material/progress.js');

const state={jobs:new Map(),reviewed:true};
function review(floor,data) {
  state.story={unit:{floor,score:report=>report.total},node:{floor:7,ending:'Review'},history:[],data};
  const result=Progress.read(state);
  state.career={scores:result.scores,helped:result.helped};
  return result;
}
assert.equal(review(6,{declined:true}).xp,0);
assert.equal(review(1,{result:'habit'}).xp,50);
assert.equal(review(1,{result:'habit'}).xp,50);
assert.equal(review(1,{result:'retry'}).xp,50);
assert.equal(review(2,{result:'launch'}).level,3);
assert.equal(review(6,{report:{total:79}}).xp,140);
assert.equal(review(4,{accepted:false}).xp,140);
assert.equal(review(3,{result:'retry'}).rank,'Junior');
assert.equal(review(6,{report:{total:80}}).rank,'Associate');
state.jobs.set(12,{owner:12,done:true});
assert.equal(review(3,{result:'promotion'}).xp,205);
assert.equal(review(3,{result:'promotion'}).xp,205);
state.reviewed=false;
assert.equal(Progress.read(state).task.percent,75);
state.story={unit:{floor:6},node:{worksheet:true},data:{},history:[]};
assert.equal(Progress.read(state).task.percent,25);
state.story.assessing=true;
assert.equal(Progress.read(state).task.percent,50);
console.log('Milestones, repeat cases, handoffs, endorsements, levels and job XP passed.');
