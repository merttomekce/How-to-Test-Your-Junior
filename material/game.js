(() => {
  const $ = id=>document.getElementById(id);
  const {floors,roles,people,map,arrival,move,nearest} = Studio;
  const panel = $('panel');
  const held = new Set();
  const arrows = {w:'ArrowUp',a:'ArrowLeft',s:'ArrowDown',d:'ArrowRight'};
  const state = {};
  let mode, target, sound=true, audio, clock=0, last=0, opener;

  function chime(...notes) {
    if (!sound || !window.AudioContext) return;
    audio ??= new AudioContext();
    if (audio.state==='suspended') audio.resume();
    notes.forEach((frequency,i)=>{
      const oscillator=audio.createOscillator(), gain=audio.createGain();
      const t=audio.currentTime+i*.075;
      oscillator.type='triangle';
      oscillator.frequency.value=frequency;
      gain.gain.setValueAtTime(.08,t);
      gain.gain.exponentialRampToValueAtTime(.001,t+.19);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start(t);
      oscillator.stop(t+.2);
    });
  }

  function objective() {
    const {role,scene,met}=state;
    if (scene.floor===-1) return role?'Return to the studio':'Enter Popstar Games';
    if (!role) return 'Get your badge at reception';
    const node=state.story?.node;
    if (node) return node.floor===scene.floor?node.goal:'Take the elevator to floor '+node.floor;
    if (met.has(role[1])) return 'Explore the studio';
    if (scene.floor===role[1]) return 'Meet '+people[scene.floor][0];
    return 'Take the elevator to floor '+role[1];
  }
  function updateHud() {
    const {scene,role,met} = state;
    const floor=scene.floor;
    $('floor').textContent=floor===-1?'':'Floor '+(floor||'G');
    $('location').textContent=floors[floor]||'Studio Street';
    const story=state.story, node=story?.node;
    $('goal-title').textContent=node?(node.ending?'Outcome':story.unit.title):role && met.has(role[1])?'Free roam':'First day';
    state.marker=node && floor===node.floor
      ?scene.targets.find(t=>t.id===node.at)
      :node && floor>=0?scene.targets.find(t=>t.type==='lift'):null;
    $('game').classList.toggle('station-left',state.marker?.type==='station' && state.marker.x<200 && state.marker.y>220);
    const guide=Learning[floor];
    $('learn').hidden=!guide;
    if (guide) {
      $('learn').querySelector('span').textContent=guide[0];
      $('learn').querySelector('small').textContent=guide[1];
    }
    $('goal').textContent=objective();
    updatePrompt();
  }
  function updatePrompt() {
    const item=nearest(state.scene,state.player);
    if (item!==target) {
      target=item;
      if (item) $('prompt').querySelector('span').textContent=item.label;
    }
    $('prompt').hidden=!target || panel.open;
    const {x,y}=state.player;
    $('game').classList.toggle('low',state.scene.floor>=0 && y>241);
    $('game').classList.toggle('left',x<165);
  }

  function stop() {
    held.clear();
    state.player.stride=0;
  }
  function start() {
    Object.assign(state,{scene:map(-1),player:{x:158,y:224,dir:'down',stride:0},
      story:null,role:null,visited:new Set(),met:new Set()});
    $('hint').classList.remove('gone');
    updateHud();
  }
  function travel(floor) {
    const from=state.scene.floor;
    if (floor===from) return;
    stop();
    state.scene=map(floor);
    const unit=Missions.units.get(floor);
    for (const station of unit?.stations||[]) state.scene.targets.push({...station,type:'station'});
    state.player=arrival(floor,from);
    if (floor>=0) state.visited.add(floor);
    $('hint').classList.add('gone');
    chime(523,659,784);
    if (unit && state.role && !state.story) {
      state.story=Missions.begin(floor,state.role[0]);
      return showStep();
    }
    updateHud();
  }

  function close() {
    panel.close();
    mode=null;
    stop();
    (opener || $('world')).focus({preventScroll:true});
    updateHud();
  }
  function show(kind,portrait,caption,title,message,choices=[],entries=[]) {
    stop();
    if (!panel.open) opener=document.activeElement.closest('.tools button') || $('world');
    mode=kind;
    panel.dataset.mode=kind;
    $('prompt').hidden=true;
    $('caption').textContent=caption;
    $('heading').textContent=title;
    $('message').textContent=message;
    $('detail').hidden=kind!=='inspect';
    Cast.portrait($('speaker'),portrait,true);
    const contents=$('contents');
    contents.replaceChildren();
    function tag(parent,element,value) {
      const node=document.createElement(element);
      node.textContent=value;
      parent.append(node);
    }
    for (const [name,value] of entries) {
      const row=document.createElement('div');
      row.className='entry';
      tag(row,'b',name);
      row.append(value);
      contents.append(row);
    }
    for (const [label,action,code,detail,disabled] of choices) {
      const button=document.createElement('button');
      if (code!=null) tag(button,'b',code);
      button.append(label);
      if (detail) tag(button,'small',detail);
      button.disabled=!!disabled;
      button.onclick=()=>{chime(640);action()};
      contents.append(button);
    }
    $('help').textContent=kind==='book'?'Tab or Esc to close':kind==='guide'?'H or Esc to close':
      choices.length>1?'W / S to select   ·   E to confirm   ·   Esc to cancel':'E to continue   ·   Esc to close';
    if (!panel.open) panel.showModal();
    panel.scrollTop=0;
    (contents.querySelector('button:enabled')||$('close')).focus({preventScroll:true});
  }
  function say(id,line) {
    const [name,job,defaultLine]=people[id];
    show('talk',id,job,name,line||defaultLine,[['Continue',close]]);
  }
  function showStep() {
    const story=state.story, node=story.node;
    const [name,job]=people[node.speaker];
    state.met.add(node.speaker);
    updateHud();
    View.render(state,clock);
    if (node.ending) {
      return show('ending',node.speaker,name+' / '+job,node.ending,node.text,[
        ['Review my notebook',notebook],['Play another day',()=>{start();close()}],['Stay in the studio',close]
      ]);
    }
    const choices=node.options.map((choice,index)=>[choice.label,()=>{
      if (!story.choose(node,index)) return;
      if (node.floor===story.node.floor && node.at===story.node.at) showStep();
      else close();
    },index+1]);
    show('mission',node.speaker,job+' / '+story.unit.title,name,node.text,choices);
  }
  function guide() {
    const info=Learning[state.scene.floor];
    if (info) show('guide',9,'Field notes / '+info[0],info[1],floors[state.scene.floor],[],info[2]);
  }
  function reception() {
    show('badge',0,'Mina / Reception','Choose your badge',
      'Welcome to Popstar Games! Which team are you joining? You’ll keep this badge for the day.',
      roles.map(role=>[role[0],()=>{
        state.role=role;
        updateHud();
        say(0,'Here’s your badge! Take the elevator on the right to floor '+role[1]+
          '. '+people[role[1]][0]+' will show you around '+floors[role[1]]+'.');
      },role[1]]));
  }
  function elevator() {
    if (!state.role) return say(0,'You’ll need a staff badge. Come see me at the desk under the studio sign!');
    show('lift',9,'Popstar Games','Elevator',objective()+'.',floors.map((name,n)=>{
      const current=n===state.scene.floor;
      const detail=current?'Here':n===state.role[1]?'Home':state.visited.has(n)?'Visited':'';
      return [name,()=>{close();travel(n)},n||'G',detail,current];
    }));
  }
  function notebook() {
    const {role,visited,met,story}=state;
    const contacts=[...met].map(n=>people[n][0]).join(', ');
    show('book',9,'Day 01 / Popstar Games','Notebook',objective()+'.',[],[
      ['Badge',role?role[0]:'Visitor'],['Team',role?floors[role[1]]+' / Floor '+role[1]:'Check in at reception'],
      ['Floors',visited.size+' / 8 visited'],['Met',contacts||'No introductions yet'],
      ...(story?[
        ...(story.node.ending?[['Outcome',story.node.ending]]:[]),
        ...(story.unit.records?.(story.data)||[]),
        ...story.history.map((event,i)=>['Choice '+(i+1),event.log])
      ]:[['Evidence','No records yet']])
    ]);
  }
  function pause() {
    show('pause',9,'How to Test Your Junior?','Paused',
      'Walk with WASD or the arrow keys. Press E or Enter to interact. Tab opens your notebook. Use H for the floor guide and M for sound.',
      [['Resume',close],['Start over',()=>show('reset',9,'Day 01','Start over?',
        'Your badge, choices and records will be cleared.',[['Keep playing',close],['Restart day',()=>{start();close()}]])]]);
  }
  function interact() {
    if (!target || panel.open) return;
    chime(523);
    const node=state.story?.node;
    if (node && node.floor===state.scene.floor && node.at===target.id) return showStep();
    switch (target.type) {
      case 'station': return show('talk',9,state.role[0],target.label,objective()+'.',[['Step away',close]]);
      case 'enter': return travel(0);
      case 'exit': return travel(-1);
      case 'lift': return elevator();
      case 'inspect':
        View.detail($('detail'),state.scene.floor,target.crop);
        return show('inspect',9,floors[state.scene.floor],target.label,target.description,[['Back to the tour',close]]);
      case 'arcade': return show('arcade',9,'Break room','Star Hopper',
        'Today’s high score is 42,800. Someone taped a note over the coin slot. “Free play on Fridays!”',[['Step away',close]]);
      case 'person': {
        const id=target.id;
        if (id===0 && !state.role) return reception();
        if (id>0 && id!==8) state.met.add(id);
        updateHud();
        if (id===7 && node) return say(7,'I’ll need your findings first. '+node.goal+' on floor '+node.floor+'.');
        say(id,id===8 && state.role?'That badge looks good on you. See you upstairs!':null);
        break;
      }
    }
  }

  panel.oncancel=event=>{event.preventDefault();close()};
  $('prompt').onclick=interact;
  $('close').onclick=close;
  $('pause').onclick=pause;
  $('book').onclick=notebook;
  $('learn').onclick=guide;
  $('sound').onclick=()=>{
    sound=!sound;
    $('sound').setAttribute('aria-pressed',String(sound));
    $('sound').title=sound?'Mute sounds':'Enable sounds';
    chime(784);
    $('world').focus();
  };
  const keyName=e=>arrows[e.key.toLowerCase()]||e.key;
  window.addEventListener('keydown',e=>{
    if (e.ctrlKey||e.metaKey||e.altKey) return;
    const key=keyName(e);
    const confirm=key==='Enter'||key.toLowerCase()==='e';
    const arrow=key.startsWith('Arrow');
    if (key==='?'||key.toLowerCase()==='h') {
      if (!e.repeat && !panel.open) guide();
      else if (!e.repeat && mode==='guide') close();
      return;
    }
    if (panel.open) {
      if (mode==='mission' && /^[1-3]$/.test(key)) {
        if (!e.repeat) $('contents').querySelectorAll('button')[Number(key)-1]?.click();
        return;
      }
      if (key==='Tab' && mode!=='book') return;
      if (!confirm && !arrow && !['Tab','Escape'].includes(key)) return;
      e.preventDefault();
      if (e.repeat) return;
      if (key==='Escape'||key==='Tab') return close();
      if (confirm) return document.activeElement.click();
      const choices=[...$('contents').querySelectorAll('button:enabled')];
      if (choices.length) {
        const step=key==='ArrowDown'||key==='ArrowRight'?1:-1;
        const next=(choices.indexOf(document.activeElement)+step+choices.length)%choices.length;
        choices[next].focus();
      } else panel.scrollBy(0,key==='ArrowDown'?48:-48);
      return;
    }
    if (key.toLowerCase()==='m' && !e.repeat) return $('sound').click();
    if (key==='Enter' && e.target.closest?.('.tools button')) return;
    if (!confirm && !arrow && !['Tab','Escape'].includes(key)) return;
    e.preventDefault();
    if (e.repeat) return;
    if (key==='Escape') pause();
    else if (key==='Tab') notebook();
    else if (confirm) interact();
    else {
      $('world').focus({preventScroll:true});
      held.add(key);
    }
  });
  window.addEventListener('keyup',e=>held.delete(keyName(e)));
  window.addEventListener('blur',stop);
  document.addEventListener('visibilitychange',stop);
  $('touch').hidden=!navigator.maxTouchPoints;
  for (const button of $('touch').children) {
    button.onpointerdown=e=>{
      button.setPointerCapture(e.pointerId);
      held.add(button.dataset.key);
    };
    button.onlostpointercapture=()=>held.delete(button.dataset.key);
  }

  function tick(now) {
    const dt=Math.min((now-last)/1000,.08);
    last=now;
    if (!panel.open) {
      clock+=dt;
      const dx=Number(held.has('ArrowRight'))-Number(held.has('ArrowLeft'));
      const dy=Number(held.has('ArrowDown'))-Number(held.has('ArrowUp'));
      const floor=move(state.scene,state.player,dx,dy,dt);
      if (dx||dy) $('hint').classList.add('gone');
      if (floor!==null) travel(floor);
      updatePrompt();
      View.render(state,clock);
    }
    requestAnimationFrame(tick);
  }
  Cast.portrait($('hero'),9);
  start();
  View.ready.then(()=>{
    View.render(state,0);
    show('welcome',9,'How to Test Your Junior?', 'Your first day',
      'Welcome to Popstar Games! You’re the new junior, and the team is getting ready to launch Grand Test Auto.\n\n' +
      'Meet Mina at reception to choose one of seven jobs. Take the elevator to your team, then explore the studio. Each floor has something to inspect.\n\n' +
      ([...Missions.units.values()].map(u=>u.invite).join('\n') || 'Find the ? on each department floor for a short field guide.'),
      [['Start my day',close]]);
    $('help').innerHTML='<kbd>WASD</kbd> Walk <kbd>E</kbd> Talk or inspect <kbd>Tab</kbd> Notebook';
    requestAnimationFrame(tick);
  }).catch(()=>{
    $('goal').textContent='Could not load the art folder. Extract all files and reopen index.html.';
  });
})();
