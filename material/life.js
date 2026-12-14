// Short out-and-back walks stay clear of the main aisle, leads and job contacts.
const Life=(()=>{
  // Walker, break spot, conversation partner, two lines exchanged nearby.
  const routes=[
    [22,456,253,21,'Coffee, Ayla?','Just a small one!'],
    [24,323,250,25,'A taxi for a cat?','Give it a tiny seat!'],
    [28,400,145,27,'Any slides today?','Just one question.'],
    [30,394,234,19,'Fresh coffee?','After this build!'],
    [33,405,150,32,'Headset check?','Loud and clear!'],
    [36,302,160,35,'Sunset or noon?','Try golden hour.'],
    [39,389,145,38,'One more lap?','I’ll time it.'],
    [42,305,248,43,'Lunch upstairs?','Meet by the lift!']
  ];
  const afternoon=[
    ['More coffee?','Decaf this time.'],['How’s the bike lane?','Ready for a spin!'],
    ['Time for a break?','Meet you outside.'],['Last build today?','Fingers crossed.'],
    ['How was lunch?','Try the soup!'],['The sky looks great!','I added pink clouds.'],
    ['Got the photos?','Both versions!'],['Lift or stairs?','Stairs today.']
  ];
  function minutes(seconds) { return Math.min(19*60,540+Math.floor(seconds/2)); }
  function timeLabel(seconds) {
    const n=minutes(seconds);
    return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  }
  function prepare(scene,age=0) {
    const route=routes[scene.floor];
    if (!route || scene.breakRoom) return;
    const [id,x,y]=route;
    const actor=scene.actors.find(a=>a.id===id);
    const target=scene.targets.find(t=>t.id===id);
    const duration=Math.hypot(x-actor.x,y-actor.y)/31;
    scene.routine={actor,target,route,x:actor.x,y:actor.y,duration,age};
    place(scene.routine,age);
  }
  function place(r,age,player) {
    const {actor,target,route,duration}=r;
    const phase=age-3;
    const fraction=Math.max(0,Math.min(1,phase/duration,(2*duration+4-phase)/duration));
    const x=r.x+(route[1]-r.x)*fraction,y=r.y+(route[2]-r.y)*fraction;
    const dist=Math.hypot(x-actor.x,y-actor.y);
    if (player && dist && Math.abs(x-player.x)<15 && Math.abs(y-player.y)<12) {
      actor.stride=0;
      return;
    }
    actor.dir=dist?(x>actor.x?'right':'left'):'down';
    actor.stride=dist && player?((actor.stride||0)+dist)%24:0;
    actor.x=target.x=x;
    actor.y=target.y=y;
    actor.body[0]=x-6;
    actor.body[1]=y-4;
    r.age=age;
    r.onBreak=fraction===1;
  }
  function tick(state,dt,reduced) {
    const {scene,player}=state;
    state.elapsed+=dt;
    player.idle=player.stride||player.seat?0:(player.idle||0)+dt;
    const r=scene.routine;
    scene.bubble=null;
    if (!r) return;
    if (reduced) {
      r.actor.stride=0;
      return;
    }
    const hour=minutes(state.elapsed)/60;
    const cycle=7+2*r.duration+(hour<12?12:hour<14?6:hour<17?15:9);
    place(r,r.age+dt>=cycle?0:r.age+dt,player);
    const speaking=r.age-3-r.duration;
    if (speaking<0 || speaking>=4) return;
    const other=scene.actors.find(a=>a.id===r.route[3]);
    const speaker=speaking<2?r.actor:other;
    if (Math.hypot(speaker.x-player.x,speaker.y-player.y)<245) {
      const index=speaking<2?0:1;
      const line=hour<12?r.route[4+index]:afternoon[scene.floor][index];
      scene.bubble={speaker,line};
    }
  }
  return {prepare,tick,timeLabel,minutes};
})();
if (typeof module!=='undefined') module.exports=Life;
