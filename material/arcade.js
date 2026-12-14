// A short three-lane score chase. A run is local to the open cabinet.
const Arcade=(()=>{
  function connect({state,show,close,chime}) {
    const screen=document.getElementById('detail');
    let run;
    function open() {
      run=null;
      show('cabinet',9,'Free play','Star Hopper',
        'Catch gold stars and dodge purple rocks. You have three shields and 12 waves.\nBest today · '+state.explore.best,
        [['Start run',start],['Step away',close]]);
    }
    function move(dir) {
      if (run && !run.paused) run.lane=Math.max(0,Math.min(2,run.lane+dir));
    }
    function pause() {
      run.paused=!run.paused;
      document.querySelector('#contents button:nth-child(2)').textContent=run.paused?'Resume':'Pause';
      draw();
    }
    function start() {
      run={lane:1,star:1,rock:0,phase:0,wave:1,score:0,lives:3,paused:false};
      show('arcade',9,'Popstar Arcade','Star Hopper','',[
        ['◀ Left',()=>move(-1)],['Pause',pause],['Right ▶',()=>move(1)]
      ]);
      screen.width=240;screen.height=116;screen.hidden=false;
      document.getElementById('help').textContent='← / →  Move   ·   Space  Pause   ·   Esc  Leave';
      draw();
    }
    function draw() {
      const c=screen.getContext('2d');
      const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
      const {lane,phase,star,rock,wave,lives,score,paused}=run;
      rect(0,0,240,116,'#141431');
      for (let i=0;i<64;i++) rect(i*83%240,(i*47)%116,1,1,'#7775bb');
      for(let i=0;i<3;i++) {
        const x=40+i*80,y=Math.round(10+phase*87);
        if (i>0) for(let j=0;j<116;j+=8) rect(x-40,j,1,4,'#454566');
        if (i===star) {
          rect(x-2,y-8,4,16,'#ffa326');rect(x-8,y-2,16,4,'#ffcf40');
          rect(x-5,y-5,10,10,'#ffdf60');rect(x-2,y-3,4,5,'#fffde0');
        }
        if (i===rock) {
          rect(x-6,y-8,12,16,'#d476de');rect(x-8,y-5,16,11,'#a958c7');
          rect(x-5,y-4,4,4,'#5b367f');rect(x+2,y,4,4,'#673778');
        }
        if (lane===i) {
          rect(x-13,106,26,3,'#219cb2');rect(x-9,101,18,5,'#74faff');
          rect(x-5,95,10,7,'#fff7ce');rect(x-3,96,6,5,'#3197cb');
          rect(x-3,109,6,5,'#ff945f');
        }
      }
      if (paused) {
        rect(63,42,114,28,'#292047');
        c.font='12px Popstar';c.textAlign='center';c.fillStyle='#ffe88e';c.fillText('PAUSED',120,60);
      }
      const text='Wave '+wave+'/12  ·  Stars '+score+'  ·  Shields '+lives;
      const line=document.getElementById('message');
      if (line.textContent!==text) line.textContent=text;
    }
    function tick(dt) {
      if (!run || run.paused) return;
      run.phase+=dt/(1.57-run.wave*.055);
      if (run.phase>=1) {
        if (run.lane===run.star) {run.score++;chime(784,988)}
        if (run.lane===run.rock) {run.lives--;chime(165,110)}
        if (!run.lives || run.wave===12) {
          state.explore.best=Math.max(state.explore.best,run.score);
          show('cabinet',9,'Star Hopper',run.lives?'Orbit complete':'Out of shields',
            'Stars caught · '+run.score+' / 12\nBest today · '+state.explore.best,[['Play again',start],['Step away',close]]);
          run=null;
          return;
        }
        run.wave++;run.phase-=1;
        run.star=Math.floor(Math.random()*3);
        run.rock=(run.star+1+Math.floor(Math.random()*2))%3;
      }
      draw();
    }
    function key(key) {
      if (key==='ArrowLeft') move(-1);
      else if (key==='ArrowRight') move(1);
      else if (key===' ') pause();
      else return false;
      return true;
    }
    return {open,tick,key,blur(){if (run && !run.paused) pause()},leave(){run=null}};
  }
  return {connect};
})();
