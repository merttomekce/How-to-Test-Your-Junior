// Shared milestones follow evidence handoffs, not the number of dialogue clicks.
const Progress=(()=>{
  const plans={
    1:['Draft a rule','Check team notes',['claim','jay','notes'],['habit']],
    2:['Plan the test window','Compare results',['owen','kai','K2-02','june','retest'],['launch']],
    3:['Match version and save','Run and compare',['design','report','fix','retest','verified'],['promotion','profit']],
    4:['Link the tickets','Verify the handoff',['repro','followup','training','teach-retest','teach-close','practice','retest'],['verified','mentor']],
    5:['Review the change','Check the fix under load',['budget','load','perf','functional','owen'],['promotion']],
    6:['Collect records','Assess the evidence',['desk'],[]]
  };
  function stage(story,reviewed) {
    if (!story) return {percent:0,label:'Meet your lead'};
    const {node,data,unit,history}=story;
    const [prepare,check,checks]=plans[unit.floor];
    const declined=data.accepted===false || data.declined;
    let step=0;
    if (node.ending && reviewed) step=4;
    else if (node.floor===7 || node.id==='cover') step=declined?1:3;
    else if (unit.floor===6 && node.worksheet) step=story.assessing?2:1;
    else if (checks.includes(node.id)||history.some(e=>checks.includes(e.id))) step=2;
    else if (node.id!=='offer' && node.id!=='brief') step=1;
    const path=declined?['Briefing','Arrange cover','Handed over']:['Briefing',prepare,check,'Advise Sam','Reviewed'];
    const label=declined?path[step===4?2:1]:path[step];
    return {percent:step*25,label,declined,step,path};
  }
  // Carry only the best result per case and each distinct help request.
  // Replaying a save or reopening an ending can never add the same XP twice.
  function read({career,story,reviewed,jobs}) {
    const scores=Array.from({length:6},(_,i)=>{
      const score=career?.scores?.[i];
      return [10,20,30,40,50].includes(score)?score:0;
    });
    const helped=new Set((Array.isArray(career?.helped)?career.helped:[]).filter(Number.isInteger));
    for (const job of jobs.values()) if (job.done) helped.add(job.owner);
    const task=stage(story,reviewed);
    let success=false;
    if (story && !task.declined) {
      const {unit,data}=story;
      const i=unit.floor-1;
      success=task.step===4 && (unit.floor===6 ? unit.score(data.report)>=80 : plans[unit.floor][3].includes(data.result));
      scores[i]=Math.max(scores[i],task.step*10+(success?10:0));
    }
    const xp=scores.reduce((sum,v)=>sum+v,0)+helped.size*5;
    const endorsed=scores.filter(v=>v===50).length;
    const rank=xp>=150 && endorsed>=3?'Associate':'Junior';
    const level=1+Math.floor(xp/50);
    return {scores,helped:[...helped],task,success,xp,level,rank,endorsed,
      summary:rank+' · Lv '+level+' · '+xp+' XP'};
  }
  return {read,stage};
})();
if (typeof module!=='undefined') module.exports=Progress;
