(() => {
  const $ = id=>document.getElementById(id);
  const {floors,roles,people,map,arrival,move,nearest} = Studio;
  const panel = $('panel');
  const profile=$('profile');
  const stand={label:'Stand up',type:'stand'};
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
    if (scene.breakRoom==='cafe') return 'Go right to return to the lobby';
    if (scene.breakRoom==='restroom') return state.washNeeded?'Wash your hands at the sink':'Go left to return to the office';
    const job=currentJob();
    if (job) return jobGoal(job);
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
    $('location').textContent=scene.breakRoom==='cafe'?'Café':scene.breakRoom?'WC':floors[floor]||'Studio Street';
    const story=state.story, node=story?.node;
    const job=currentJob();
    const helper=Office[floor]?.helper;
    state.helper=role && !scene.breakRoom && !job && !state.jobs.has(helper) && node?.at!==helper
      ?scene.actors.find(actor=>actor.id===helper):null;
    $('goal-title').textContent=scene.breakRoom?'Break time':job?people[job.owner][0]+' / '+(job.side?'Side job':'Team job'):
      node?(node.ending?'Outcome':story.unit.title):role && met.has(role[1])?'Free roam':'First day';
    state.marker=node && floor===node.floor
      ?scene.targets.find(t=>t.id===node.at)
      :node && floor>=0?scene.targets.find(t=>t.type==='lift'):null;
    if (job) state.marker=scene.targets.find(t=>job.back?t.id===job.owner:job.side?t.id===Office[floor].contact:t.type==='inspect');
    $('game').classList.toggle('station-left',state.marker?.type==='station' && state.marker.x<200 && state.marker.y>220);
    const guide=!scene.breakRoom && Learning[floor];
    $('learn').hidden=!guide;
    if (guide) {
      $('learn').querySelector('span').textContent=guide[0];
      $('learn').querySelector('small').textContent=guide[1];
    }
    $('goal').textContent=objective();
    updatePrompt();
  }
  // A station marked chair:true is used by sitting in the chair at its position.
  function chairOf(station) {
    return station?.chair && state.scene.targets.find(t=>t.type==='seat' && Math.hypot(t.x-station.x,t.y-station.y)<12);
  }
  function workStation(item) {
    const node=state.story?.node;
    if (item?.type!=='seat' || !node || node.floor!==state.scene.floor) return item;
    const station=state.scene.targets.find(t=>t.type==='station' && t.id===node.at);
    return chairOf(station)===item?station:item;
  }
  function updatePrompt() {
    const item=state.player.seat?stand:workStation(nearest(state.scene,state.player));
    if (item!==target) {
      target=item;
      if (item) $('prompt').querySelector('span').textContent=item.type==='coffee' && state.player.coffee?'Drink coffee':item.label;
    }
    $('prompt').hidden=!target || panel.open;
    const {x,y}=state.player;
    $('sip').hidden=!state.player.coffee || panel.open;
    $('game').classList.toggle('low',state.scene.floor>=0 && (state.player.seat?.sy??y)>241);
    $('game').classList.toggle('left',x<195);
  }

  function stop() {
    held.clear();
    state.player.stride=0;
  }
  function start(name,id) {
    Object.assign(state,{name,scene:map(-1),player:{id,x:158,y:224,dir:'down',stride:0},
      story:null,role:null,visited:new Set(),met:new Set(),jobs:new Map(),briefed:new Set(),
      recycled:new Set(),meal:null,can:false});
    Cast.portrait($('hero'),id);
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
    Object.assign(state.player,arrival(floor,from));
    if (floor>=0) state.visited.add(floor);
    $('hint').classList.add('gone');
    chime(523,659,784);
    updateHud();
    View.render(state,clock);
  }
  function changeRoom(kind) {
    stop();
    const {scene,player}=state;
    if (scene.breakRoom) {
      state.scene=scene.office;
      Object.assign(player,scene.origin);
    } else {
      const room=Studio.breakRoom(scene.floor,kind);
      state.scene={...room,office:scene,origin:{x:player.x,y:player.y,dir:kind==='cafe'?'right':'left'}};
      Object.assign(player,room.entry);
    }
    updateHud();
    View.render(state,clock);
  }
  function lunch() {
    const cook=44;
    state.met.add(cook);
    if (state.meal) return talk(cook,'Did you like your '+state.meal.replace(/^a /,'')+', '+state.name+'?',[
      ['Yes, thank you! It was lovely.',()=>say(cook,'That makes me happy, dear. Come back tomorrow for soup!')],
      ['What smells so good?',()=>say(cook,people[cook][2])],
      ['I have to go. See you tomorrow!']
    ]);
    const pick=meal=>()=>{
      state.meal=meal;
      state.can=true;
      personal('I had '+meal+' and a cold drink. I’ll put the empty can in the green bin in the lobby.');
    };
    talk(cook,'Welcome, '+state.name+'! I’m '+people[cook][0]+'. You must be hungry, dear. What would you like?',[
      ['A cheese sandwich, please.',pick('a cheese sandwich')],['A salad, please.',pick('a salad')],
      ['What smells so good?',()=>talk(cook,people[cook][2],[['Thank you! Can I see the menu?',lunch],['Thanks, '+people[cook][0]+'!']])]
    ]);
  }
  function recycle() {
    const floor=state.scene.floor;
    const choices=[];
    if (state.can) choices.push(['Recycle my empty can',()=>{
      state.can=false;
      personal('The can is in the metal bin. All done!');
    }]);
    if (!state.recycled.has(floor)) choices.push(['Recycle the old paper notes',()=>{
      state.recycled.add(floor);
      personal('I put the old notes in the paper bin.');
    }]);
    const text=choices.length?'This green bin has two parts. One is for paper and one is for metal.':'I have nothing left to recycle here.';
    show('talk',9,'Recycling',state.name,text,[...choices,['Go back',close]]);
  }

  function close() {
    if (mode==='welcome') return;
    panel.close();
    mode=null;
    stop();
    // Leaving a work chair's conversation stands the player up again.
    if (state.player?.working) Object.assign(state.player,{seat:null,working:false});
    (opener || $('world')).focus({preventScroll:true});
    updateHud();
  }
  function show(kind,portrait,caption,title,message,choices=[],entries=[]) {
    stop();
    if (!panel.open) opener=document.activeElement.closest('.tools button') || $('world');
    mode=kind;
    panel.dataset.mode=kind;
    panel.classList.toggle('reply',portrait===9 && ['talk','mission'].includes(kind));
    profile.hidden=kind!=='welcome';
    $('sip').hidden=true;
    $('prompt').hidden=true;
    $('caption').textContent=caption;
    $('heading').textContent=title;
    $('message').textContent=message;
    $('detail').hidden=kind!=='inspect';
    Cast.portrait($('speaker'),portrait===9?state.player.id:portrait,true);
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
  function personal(line) {
    show('talk',9,state.role?.[0]||'New hire',state.name,line,[['Continue',close]]);
  }
  function talk(id,line,answers) {
    const [name,job]=people[id];
    show('talk',id,job,name,line,answers.map(([answer,next=close],i)=>[answer,next,i+1]));
  }
  function say(id,line) {
    talk(id,line,[['Thanks, '+people[id][0]+'!']]);
  }
  function directions() {
    const node=state.story?.node;
    const job=currentJob();
    if (job) return jobGoal(job)+'. Follow the gold sign.';
    if (!state.role) return 'Look for Mina under the studio sign in the lobby. She’ll get you a badge.';
    if (node) {
      const hint=state.story.unit.hint?.(node);
      return 'Floor '+node.floor+' · '+node.goal+'. '+(hint||'Your notebook has your most recent decisions.');
    }
    const floor=state.role[1];
    return state.met.has(floor)?'You’ve met your lead. Take a break or explore another department. The question mark opens the guide on each team floor.':
      'Your team is on floor '+floor+'. Look for the gold marker over '+people[floor][0]+'. Walk over and press E to introduce yourself.';
  }
  function currentJob() {
    const {scene,jobs,story}=state;
    if (scene.breakRoom) return;
    return [...jobs.values()].find(j=>j.floor===scene.floor && !j.done &&
      !(j.owner===7 && story?.node.floor===7 && !story.node.ending));
  }
  function jobGoal(job) {
    if (job.back) return 'Go back to '+people[job.owner][0];
    if (job.side) return 'Ask '+people[Office[job.floor].contact][0];
    return 'Check the '+Interiors[job.floor].exhibit[2].toLowerCase();
  }
  function smallJob(id) {
    const floor=state.scene.floor, info=Office[floor];
    const side=id===info.helper;
    const job=state.jobs.get(id);
    if (job?.back) {
      job.done=true;
      updateHud();
      return say(id,side?'Thanks for asking! '+info.answer:info.result);
    }
    if (job) return say(id,job.done?'Thank you for your help today!':jobGoal(job)+'. Then come back to me.');
    const line=side?'Can you ask '+people[info.contact][0]+' a question for me? '+info.ask:info.task;
    talk(id,line,[['Sure! I’ll come back with the answer.',()=>{
      state.jobs.set(id,{floor,side,owner:id,back:false,done:false});
      close();
    }],['Maybe later.']]);
  }
  function department(id,next) {
    const story='Grand Test Auto is an open-world driving game. You can drive around the city, race cars or take jobs. In one job, you take a box from the port to a depot.';
    talk(id,'Hi, '+state.name+'! '+story+'\n'+Office[id].tools,[
      ['What do you need me to do?',()=>{state.briefed.add(id);next()}],
      ['What is a checkpoint?',()=>talk(id,'It’s a place where the game saves your progress. Load the save and you can start from there.',[
        ['Got it. What’s my job?',()=>{state.briefed.add(id);next()}],['Thanks. I’ll come back later.']])],
      ['I’ll look around first.']
    ]);
  }
  function chat(id) {
    if (id===8) return talk(8,state.role?'How was your first day?':'Hi! See the glass doors? Go inside and ask Mina for your badge.',[
      ['Thanks, Remy! Have a good day.'],
      ['Where should I go next?',()=>say(8,directions())],
      ['What do you do here?',()=>say(8,'I draw the shops and streets in Grand Test Auto. That bus stop is in the game too!')]
    ]);
    const floor=state.scene.floor, info=Office[floor];
    const job=currentJob();
    if (job?.owner===id) return smallJob(id);
    if (job?.side && !job.back && id===info.contact) {
      job.back=true;
      updateHud();
      return say(id,info.answer+' Please tell '+people[job.owner][0]+'.');
    }
    const k1Active=state.story?.unit.floor===1 && !state.story.node.ending;
    if (!job && id===floor && info.task && !state.briefed.has(id) && !k1Active) return department(id,()=>smallJob(id));
    const [name,,line]=people[id];
    const hello=id===18?'I’m Tess. I help new people find their way.':
      id===19?'I’m Arda. I record sounds for the game.':
      id===state.role?.[1]?'I’m '+name+'. Welcome to '+floors[id]+'! You’re our new '+state.role[0]+', right?':
      'Good to see you! Have a minute?';
    const coffee=state.player.coffee?'You found the good coffee!':'Looking for a break?';
    const canAsk=state.role && !job && !state.jobs.has(id) && (id===info.helper || id===floor && info.task && !k1Active);
    talk(id,'Hi, '+state.name+'! '+hello,[
      ['How’s your day going?',()=>talk(id,line,[['Good to know. Thanks!'],['Where can I take a break?',()=>say(id,coffee+' The café is on the left in the lobby on G. The WC is on the right on every floor.')]])],
      ['I’m a little lost. What should I do next?',()=>say(id,directions())],
      canAsk?['Do you have a job for me?',()=>smallJob(id)]:
        id===floor?['What tools do you use?',()=>say(id,info.tools)]:['Just saying hello. See you later!']
    ]);
  }
  function showStep() {
    const story=state.story, node=story.node;
    const [name,job]=people[node.speaker];
    if (node.speaker!==9) state.met.add(node.speaker);
    updateHud();
    View.render(state,clock);
    if (node.worksheet) {
      show('worksheet',node.speaker,story.unit.title,node.goal,node.text);
      EvidenceDesk.open(panel,story,report=>{
        if (story.choose(node,0,report)) close();
      });
      return;
    }
    if (node.ending) {
      return show('ending',node.speaker,name+' / '+job,node.ending,node.text,[
        ['Review my notebook',notebook],['Play another day',welcome],['Stay in the studio',close]
      ]);
    }
    const choices=node.options.map((choice,index)=>[choice.label,()=>{
      if (!story.choose(node,index)) return;
      if (node.floor===story.node.floor && node.at===story.node.at) showStep();
      else close();
    },index+1]);
    // The junior's own actions take place at a station, so its short name heads the panel.
    const station=story.unit.stations?.find(s=>s.id===node.at);
    const place=station?station.label.split(' · ')[0]:state.name;
    show('mission',node.speaker,node.speaker===9?place+' / '+story.unit.title:job+' / '+story.unit.title,
      node.speaker===9?state.name:name,node.text,choices);
  }
  function guide() {
    if (state.scene.breakRoom) return;
    const info=Learning[state.scene.floor];
    if (info) show('guide',9,'Field notes / '+info[0],info[1],floors[state.scene.floor],[],info[2]);
  }
  function reception() {
    state.met.add(0);
    talk(0,'Good morning! Welcome to Popstar Games. I’m Mina. Is today your first day?',[
      ['Yes! I’m '+state.name+'. I’m here to pick up my badge.',badges],
      ['I’m '+state.name+'. Could you show me around first?',()=>talk(0,
        'Of course! The elevator is to your right, and the coffee by the doors is free. I can print your badge whenever you’re ready.',[
          ['Thanks, Mina. Let’s get that badge!',badges],['I’ll have a look around first. See you in a bit!']])]
    ]);
  }
  function badges() {
    show('badge',0,'Mina / Reception','Choose your badge',
      'Nice to meet you, '+state.name+'! Which role should I put on your badge?',
      roles.map(role=>[role[0],()=>{
        state.role=role;
        updateHud();
        talk(0,'Here you go, '+state.name+'! Your badge says '+role[0]+'. Take the elevator on the right to floor '+role[1]+
          '. Go say hello to '+people[role[1]][0]+' in '+floors[role[1]]+'.',[
            ['Thank you, Mina! I’ll go introduce myself.'],
            ['How will I find them?',()=>say(0,directions())]
          ]);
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
      ['Name',state.name],
      ['Badge',role?role[0]:'Visitor'],['Team',role?floors[role[1]]+' / Floor '+role[1]:'Check in at reception'],
      ['Floors',visited.size+' / 8 visited'],['Met',contacts||'No introductions yet'],
      ...(state.scene.floor>=0?[['Team',people[state.scene.floor][0]+' leads this floor. Ask '+people[Office[state.scene.floor].helper][0]+' for a side job.']]:[]),
      ['Break','Café · Left side of the lobby on G. WC · Right side of each floor. Press E to enter. '+(state.meal?'Lunch · '+state.meal+'. ':'')+(state.can?'Recycle your can in a green bin.':'')],
      ...[...state.jobs.values()].map(job=>[people[job.owner][0],'Floor '+(job.floor||'G')+' · '+(job.done?'Done':jobGoal(job))]),
      ...(story?[
        ...(story.node.ending?[['Outcome',story.node.ending]]:[]),
        ...(story.unit.records?.(story.data)||[]),
        ...story.history.map((event,i)=>['Choice '+(i+1),event.log])
      ]:[['Evidence','No records yet']])
    ]);
  }
  function pause() {
    show('pause',9,'How to Test Your Junior?','Paused',
      'Walk with WASD or the arrow keys. Hold Shift to run. Press E to talk, get coffee, sit or stand up. Press C to sip. Tab opens your notebook. Use H for the floor guide and M for sound.',
      [['Resume',close],['Start over',()=>show('reset',9,'Day 01','Start over?',
        'Your badge, choices and records will be cleared.',[['Keep playing',close],['Restart day',welcome]])]]);
  }
  function coffee() {
    const player=state.player;
    if (player.coffee) {
      player.coffee=false;
      player.sip=clock+.85;
      chime(440,330);
    } else {
      player.coffee=true;
      player.sip=0;
      chime(392,523,659);
    }
    target=null;
    updatePrompt();
    $('world').focus({preventScroll:true});
  }
  function interact() {
    if (!target || panel.open) return;
    chime(523);
    const node=state.story?.node;
    if (node?.ending && currentJob()?.back && target.id===currentJob().owner) return smallJob(target.id);
    if (node && node.floor===state.scene.floor && node.at===target.id) {
      const chair=chairOf(target);
      if (chair) {
        stop();
        Object.assign(state.player,{seat:chair,working:true});
      }
      return showStep();
    }
    switch (target.type) {
      case 'cafe':
      case 'restroom':
      case 'return': return changeRoom(target.type);
      case 'lunch': return lunch();
      case 'recycle': return recycle();
      case 'wc':
        state.scene.washNeeded=true;
        return personal('I used the restroom. I’ll wash my hands at the sink on the right.');
      case 'sink':
        state.scene.washNeeded=false;
        return personal('I washed my hands with soap. All clean!');
      case 'stand':
      case 'seat':
        stop();
        state.player.seat=target===stand?null:target;
        return updatePrompt();
      case 'coffee': return coffee();
      case 'station': return show('talk',9,state.role[0],target.label,objective()+'.',[['Step away',close]]);
      case 'enter': return travel(0);
      case 'exit': return travel(-1);
      case 'lift': return elevator();
      case 'inspect':
        const job=currentJob();
        if (job && !job.side) {
          job.back=true;
          updateHud();
        }
        View.detail($('detail'),state.scene.floor,target.crop);
        return show('inspect',9,floors[state.scene.floor],target.label,target.description,[['Back to the tour',close]]);
      case 'arcade': return show('arcade',9,'Break room','Star Hopper',
        'Today’s high score is 42,800. Someone taped a note over the coin slot. “Free play on Fridays!”',[['Step away',close]]);
      case 'person': {
        const id=target.id;
        if (id===44) return lunch();
        if (id===0 && !state.role) return reception();
        if (!state.story && state.role && id===state.scene.floor && Missions.units.has(id)) {
          return department(id,()=>{
            state.story=Missions.begin(id,state.role[0],state.name);
            showStep();
          });
        }
        state.met.add(id);
        updateHud();
        if (id===7 && node && currentJob()?.owner!==7) return say(7,'I need your results first. '+node.goal+' on floor '+node.floor+'.');
        chat(id);
        break;
      }
    }
  }

  panel.oncancel=event=>{event.preventDefault();close()};
  $('prompt').onclick=interact;
  $('sip').onclick=coffee;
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
    if (!state.player || mode==='welcome' || mode==='worksheet') return;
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
      if ((mode==='mission'||mode==='talk') && /^[1-3]$/.test(key)) {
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
    if (key.toLowerCase()==='c' && state.player.coffee && !e.repeat) return coffee();
    if (key==='Enter' && e.target.closest?.('.tools button')) return;
    // Holding Shift runs. The keyup listener and stop() release it.
    if (key==='Shift') return held.add(key);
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
      const floor=state.player.seat?null:move(state.scene,state.player,dx,dy,dt,held.has('Shift')?1.75:1);
      if (dx||dy) $('hint').classList.add('gone');
      if (floor!==null) travel(floor);
      updatePrompt();
      View.render(state,clock);
    }
    requestAnimationFrame(tick);
  }
  function welcome() {
    profile.reset();
    start('',16);
    View.render(state,0);
    show('welcome',9,'Popstar Games / New hire','Your first day',
      'Grand Test Auto launches soon. Meet Mina at reception to choose your job, then introduce yourself to your team.');
    $('help').innerHTML='<kbd>WASD</kbd> Walk <kbd>Shift</kbd> Run <kbd>E</kbd> Talk or inspect <kbd>Tab</kbd> Notebook';
    $('first-name').focus();
  }
  profile.onchange=()=>{
    state.player.id=Number(profile.elements.look.value);
    Cast.portrait($('hero'),state.player.id);
    View.render(state,0);
  };
  profile.onsubmit=e=>{
    e.preventDefault();
    start($('first-name').value.trim(),Number(profile.elements.look.value));
    mode=null;
    close();
  };
  View.ready.then(()=>{
    Cast.portrait($('woman'),16,true);
    Cast.portrait($('man'),17,true);
    welcome();
    requestAnimationFrame(tick);
  }).catch(()=>{
    $('goal').textContent='Could not load the art folder. Extract all files and reopen index.html.';
  });
})();
