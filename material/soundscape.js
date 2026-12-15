// Original short motifs. Each floor has its own root, tempo and melody.
const Soundscape=(()=>{
  const tracks=[
    [60,88,[0,4,7,11,9,7,4,2]], [62,104,[7,9,12,16,14,9,7,4]],
    [57,98,[0,7,10,12,10,7,5,3]], [52,112,[0,3,7,12,10,7,3,5]],
    [65,80,[4,7,9,12,11,7,4,0]], [55,116,[0,7,12,14,15,14,7,3]],
    [59,94,[0,2,3,7,10,7,5,2]], [63,74,[12,11,7,4,9,7,2,0]],
    [57,84,[7,4,0,2,4,9,7,2]]
  ];
  let context,output,room,nextNote=0,nextEffect=0,noise;
  function stop() {
    if (!output) return;
    output.gain.setTargetAtTime(0,context.currentTime,.015);
    output=null;
    room=null;
  }
  function play(source,start,length,volume,attack=.01) {
    const envelope=context.createGain();
    envelope.gain.setValueAtTime(.00001,start);
    envelope.gain.linearRampToValueAtTime(volume,start+attack);
    envelope.gain.exponentialRampToValueAtTime(.00001,start+length);
    source.connect(envelope).connect(output);
    source.start(start);
    source.stop(start+length);
  }
  function note(pitch,start,length,volume,type='triangle') {
    const osc=context.createOscillator();
    osc.type=type;
    osc.frequency.value=440*2**((pitch-69)/12);
    play(osc,start,length,volume);
  }
  function rustle(start,duration,rate,gain) {
    if (!noise || noise.sampleRate!==context.sampleRate) {
      noise=context.createBuffer(1,context.sampleRate,context.sampleRate);
      const data=noise.getChannelData(0);
      for (let i=0;i<data.length;i++) data[i]=2*Math.random()-1;
    }
    const source=context.createBufferSource();
    source.buffer=noise;
    source.loop=true;
    source.playbackRate.value=rate;
    play(source,start,duration,gain,duration*.33);
  }
  function tick(audio,state,prefs) {
    if (!audio || !prefs.sound || !prefs.volume || document.hidden) return stop();
    if (typeof MediaHub!=='undefined' && MediaHub.radio.isPlaying()) return stop();
    const {scene,player}=state;
    const now=audio.currentTime;
    if (room!==scene) {
      stop();
      context=audio;
      room=scene;
      output=audio.createGain();
      output.connect(audio.destination);
      output.gain.value=prefs.volume/100;
      nextNote=now+.12;
      nextEffect=now+.35;
      scene.beat??=0;
    }
    if (prefs.music && (scene.floor>=0 || player.seat) && scene.breakRoom!=='restroom' && now>=nextNote-.08) {
      const [root,bpm,pattern]=tracks[state.explore?.track??(player.seat||scene.breakRoom?8:scene.floor)];
      const t=Math.max(now,nextNote), step=30/bpm;
      const bar=Math.floor(scene.beat/8)%4, i=scene.beat%8;
      const bass=root+[0,-5,-7,0][bar];
      if (i%4===0) note(bass-12,t,step*3.5,.042,'sine');
      if (i===0 || i===4) note(bass+7,t,step*3,.011);
      if (i!==7 && (bar!==3 || i<4)) note(root+pattern[(i+bar*2)%8]+12,t,step*1.6,.014);
      scene.beat=(scene.beat+1)%32;
      nextNote=t+step;
    }
    if (!prefs.ambience || now<nextEffect) return;
    const coffee=scene.targets.find(t=>t.type==='coffee');
    if (scene.floor<0) {
      rustle(now,3.8,.065,.033); // passing traffic
      nextEffect=now+5+Math.random()*4;
    } else if (coffee && Math.hypot(player.x-coffee.x,player.y-coffee.y)<90) {
      rustle(now,1.25,.58,.016);
      note(76,now+1.1,.17,.012,'sine');
      nextEffect=now+6;
    } else if (scene.breakRoom) {
      note(85,now,.14,.01,'sine');
      nextEffect=now+4;
    } else {
      for (const offset of [0,.09,.15,.33]) {
        rustle(now+offset,.043,.32,.019);
        note(60+Math.floor(Math.random()*6),now+offset,.054,.016);
      }
      nextEffect=now+2+Math.random()*3;
    }
  }
  return {tick,stop};
})();
