(() => {
  const $ = id=>document.getElementById(id);
  const {floors,roles,people,map,arrival,move,nearest} = Studio;
  const panel = $('panel');
  const profile=$('profile');
  const stand={label:'Stand up',type:'stand'};
  const held = new Set();
  const settings=Session.settings;
  const state = {};
  const arcade=Arcade.connect({state,show,close,chime});
  const extras=Explore.connect({state,show,close,chime,refresh:()=>{
    updateHud();
    View.render(state,clock);
    Session.save(state);
  }});
  let mode, target, audio, clock=0, last=0, opener, stepDistance=0, saveTime=0;

  function chime(...notes) {
    if (!settings.sound || !settings.volume || !window.AudioContext) return;
    audio ??= new AudioContext();
    if (audio.state==='suspended') audio.resume();
    notes.forEach((frequency,i)=>{
      const oscillator=audio.createOscillator(), gain=audio.createGain();
      const t=audio.currentTime+i*.075;
      oscillator.type='triangle';
      oscillator.frequency.value=frequency;
      gain.gain.setValueAtTime(.001*settings.volume,t);
      gain.gain.exponentialRampToValueAtTime(.001,t+.19);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start(t);
      oscillator.stop(t+.2);
    });
  }

  function footstep() {
    if (!settings.sound || !settings.volume || !audio) return;
    const {scene,player}=state;
    const pitch=scene.floor===-1?112:scene.breakRoom?215:scene.floor===0?172:138;
    const t=audio.currentTime, tone=audio.createOscillator(), gain=audio.createGain();
    tone.type='triangle';
    tone.frequency.setValueAtTime(pitch+(player.stride<12?9:0),t);
    tone.frequency.exponentialRampToValueAtTime(pitch*.48,t+.065);
    gain.gain.setValueAtTime(.0001,t);
    gain.gain.linearRampToValueAtTime(settings.volume*(player.running ? .00065 : .00043),t+.005);
    gain.gain.exponentialRampToValueAtTime(.0001,t+.075);
    tone.connect(gain).connect(audio.destination);
    tone.start(t);
    tone.stop(t+.08);
  }
  function objective() {
    const {role,scene,met}=state;
    if (scene.breakRoom==='shop') return 'Browse racks or counter · Exit south';
    if (scene.floor===-1) return role?'Return to the studio':'Enter Popstar Games';
    if (scene.breakRoom==='cafe') return 'Go right to return to the lobby';
    if (scene.breakRoom==='restroom') return scene.washNeeded?'Wash your hands at the sink':'Go left to return to the office';
    const job=currentJob();
    if (job) return jobGoal(job);
    if (!role) return 'Get your badge at reception';
    const node=state.story?.node;
    if (node) return node.floor===scene.floor?node.goal:'Take the elevator to floor '+node.floor;
    if (met.has(role[1])) return 'Explore the studio';
    if (scene.floor===role[1]) return 'Meet '+people[scene.floor][0];
    return 'Take the elevator to floor '+role[1];
  }
  function vitals() {
    const {energy,credits}=state.day;
    const label=(state.player.seat?'Resting + ':'Energy ')+Math.round(energy)+'%';
    if ($('energy').textContent!==label) {
      $('energy').textContent=label;
      $('energy').classList.toggle('low-energy',energy<25);
    }
    const pay=credits+' cr';
    if ($('money').textContent!==pay) $('money').textContent=pay;
  }
  function updateHud() {
    vitals();
    $('time').textContent=Life.timeLabel(state.elapsed);
    const {scene,role,met} = state;
    const floor=scene.floor;
    $('floor').textContent=floor===-1?'':'Floor '+(floor||'G');
    $('location').textContent=scene.breakRoom==='shop'?'Hem Club':scene.breakRoom==='cafe'?'Café':scene.breakRoom?'WC':floors[floor]||'Studio Street';
    const story=state.story, node=story?.node;
    const job=currentJob();
    const helper=Office[floor]?.helper;
    state.helper=role && !scene.breakRoom && !job && !state.jobs.has(helper) && node?.at!==helper
      ?scene.actors.find(actor=>actor.id===helper):null;
    $('goal-title').textContent=scene.breakRoom==='shop'?'Hem Club':scene.breakRoom?'Break time':job?people[job.owner][0]+' / '+(job.side?'Side job':'Team job'):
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
    const progress=Progress.read(state);
    const {percent,label}=job?{percent:job.back?50:0,label:job.back?'Report back':'Help a colleague'}:progress.task;
    $('milestone').hidden=!role;
    $('case-progress').value=percent;
    $('phase').textContent=label+' · '+percent+'%';
    $('career').textContent=progress.summary;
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
    state.focusTarget=item;
    if (item!==target) {
      target=item;
      if (item) $('prompt').querySelector('span').textContent=item===Daily.seat(state)?'My desk':
        item.type==='coffee' && state.scene.breakRoom==='cafe'?'Coffee and cookies':
        item.type==='coffee' && state.player.coffee?'Drink coffee':item.label;
    }
    $('prompt').hidden=!target || panel.open;
    const {x,y}=state.player;
    $('sip').hidden=!state.player.coffee || panel.open;
    $('game').classList.toggle('low',(state.scene.floor>=0 || state.scene.breakRoom==='shop') && (state.player.seat?.sy??y)>241);
    $('game').classList.toggle('left',x<195);
    $('game').classList.toggle('cafe',state.scene.breakRoom==='cafe');
    $('game').classList.toggle('shop',state.scene.breakRoom==='shop');
  }

  function stop() {
    held.clear();
    releasePad();
    stepDistance=0;
    if (state.player) {
      state.player.running=false;
      state.player.stride=0;
    }
  }
  function start(name,id) {
    Object.assign(state,{name,career:name?Session.carry(name):null,reviewed:false,elapsed:0,day:Daily.create(),explore:Explore.create(),scene:map(-1),player:{id,x:158,y:224,dir:'down',stride:0},
      story:null,role:null,visited:new Set(),met:new Set(),jobs:new Map(),briefed:new Set(),
      recycled:new Set(),meal:null,can:false});
    Cast.portrait($('hero'),id);
    $('hint').classList.remove('gone');
    updateHud();
  }
  function passage(from,to) {
    const overlay=$('passage');
    overlay.hidden=true;
    if (settings.reduced) return;
    const lift=from>=0 && to>=0;
    overlay.className=lift?'ride':'fade';
    // Keep the departing scene visible until the two doors meet.
    const still=overlay.querySelector('canvas');
    still.getContext('2d').drawImage($('world'),0,0);
    const display=overlay.firstElementChild;
    if (lift) {
      const numbers=[];
      for (let n=from;n!==to;n+=Math.sign(to-from)) numbers.push(n||'G');
      numbers.push(to||'G');
      display.replaceChildren(...numbers.map((n,i)=>{
        const label=document.createElement('b');
        label.textContent=(to>from?'▲ ':'▼ ')+n;
        label.style.animationDelay=(i*.46/(numbers.length-1))+'s';
        return label;
      }));
    }
    overlay.hidden=false;
    for (const animation of overlay.getAnimations({subtree:true})) animation.currentTime=0;
  }
  function travel(floor) {
    const from=state.scene.floor;
    if (floor===from) return;
    stop();
    passage(from,floor);
    state.scene=Session.floorMap(floor,0,state.explore.found);
    Object.assign(state.player,arrival(floor,from));
    if (floor>=0) state.visited.add(floor);
    $('hint').classList.add('gone');
    chime(523,659,784);
    updateHud();
    View.render(state,clock);
  }
  function changeRoom(kind) {
    stop();
    passage();
    const {scene,player}=state;
    if (scene.breakRoom) {
      state.scene=scene.office;
      Object.assign(player,scene.origin);
    } else {
      const room=Studio.breakRoom(scene.floor,kind);
      state.scene={...room,office:scene,origin:{x:player.x,y:player.y,dir:kind==='shop'?'down':kind==='cafe'?'right':'left'}};
      Object.assign(player,room.entry);
    }
    updateHud();
    View.render(state,clock);
  }
  function lunch() {
    const cook=44;
    state.met.add(cook);
    function cookies() {
      Daily.bond(state.day,cook,'chat');
      const first=!state.day.rosieGift;
      if (first) {
        state.day.rosieGift=true;
        state.day.cookies++;
      }
      const line=first?people[cook][2]+'\n+1 apple cookie in your bag.':
        'Apple cookies with a little cinnamon. You can get more at the coffee bar!';
      if (state.meal) return say(cook,line);
      talk(cook,line,[['Thank you! Can I see the menu?',lunch],['Thanks, Rosie!']]);
    }
    if (state.meal) return talk(cook,'Did you like your '+state.meal.replace(/^a /,'')+', '+state.name+'?',[
      ['Yes, thank you! It was lovely.',()=>say(cook,'That makes me happy, dear. Come back tomorrow for soup!')],
      ['What smells so good?',cookies],
      ['I have to go. See you tomorrow!']
    ]);
    const pick=key=>()=>{
      if (!Daily.buy(state,key)) return personal('I need more credits. I can rest on a bench or get free filter coffee.');
      personal('I had '+state.meal+' and a cold drink. I’ll put the empty can in the green bin in the lobby.');
    };
    talk(cook,'Welcome, '+state.name+'! I’m '+people[cook][0]+'. What would you like? You have '+state.day.credits+' credits. The coffee bar sells cookies to go.',[
      ['Cheese sandwich · 7 cr · +35 energy',pick('sandwich')],['Salad · 6 cr · +30 energy',pick('salad')],
      ['What smells so good?',cookies]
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

  function zoomLook(expanded,body=false) {
    panel.classList.toggle('zoomed',expanded);
    panel.classList.toggle('full-look',expanded && body);
    for (const [id,label] of [['zoom-look','portrait'],['zoom-body','outfit']]) {
      const toggle=$(id),active=expanded && body===(id==='zoom-body');
      toggle.setAttribute('aria-expanded',String(active));
      toggle.setAttribute('aria-label',(active?'Shrink ':'Enlarge ')+label);
      toggle.textContent=active?'−':'+';
    }
  }
  $('zoom-look').onclick=()=>zoomLook(!panel.classList.contains('zoomed'));
  $('zoom-body').onclick=()=>zoomLook(!panel.classList.contains('zoomed'),true);
  function close() {
    if (panel.classList.contains('zoomed')) return zoomLook(false);
    if (mode==='menu') return;
    if (mode==='arcade') arcade.leave();
    if (['app','editor','atlas','photo','phone-shell','pc-shell'].includes(mode) && extras.back()) return;
    extras.closeDevice?.();
    if (mode==='people') return bag();
    if (mode==='settings') return state.name?pause():mainMenu();
    if (['welcome','credits','replace'].includes(mode)) return mainMenu();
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
    Soundscape.stop();
    Session.save(state);
    $('passage').hidden=true;
    if (!panel.open) opener=document.activeElement?.closest?.('.tools button') || $('world');
    mode=kind;
    panel.dataset.mode=kind;
    zoomLook(false);
    $('zoom-look').hidden=kind!=='style';
    panel.classList.toggle('reply',portrait===9 && ['talk','mission'].includes(kind));
    profile.hidden=kind!=='welcome';
    $('sip').hidden=true;
    $('prompt').hidden=true;
    $('caption').textContent=caption;
    $('heading').textContent=title;
    $('message').textContent=message;
    $('detail').hidden=kind!=='inspect';
    Cast.portrait($('speaker'),portrait===9?state.player.id:portrait,true,portrait===9?Wardrobe.look(state.day.wardrobe):null);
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
      choices.length>1?'↑ / ↓ to select   ·   Enter to confirm   ·   Esc to cancel':'Enter to continue   ·   Esc to close';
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
      const hint=state.story.unit.hint?.(node,settings.interact);
      return 'Floor '+node.floor+' · '+node.goal+'. '+(hint||'Your notebook has your most recent decisions.');
    }
    const floor=state.role[1];
    return state.met.has(floor)?'You’ve met your lead. Take a break or explore another department. The question mark opens the guide on each team floor.':
      'Your team is on floor '+floor+'. Look for the gold marker over '+people[floor][0]+'. Walk over and press '+settings.interact+' to introduce yourself.';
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
      ['What do you do here?',()=>{Daily.bond(state.day,id,'chat');say(8,'I draw the shops and streets in Grand Test Auto. That bus stop is in the game too!')}]
    ]);
    const floor=state.scene.floor, info=Office[floor];
    const job=currentJob();
    if (job?.owner===id) return smallJob(id);
    if (job?.side && !job.back && id===info.contact) {
      job.back=true;
      updateHud();
      return say(id,info.answer+' Please tell '+people[job.owner][0]+'.');
    }
    const storyActive=Boolean(state.story && !state.story.node.ending);
    if (!job && id===floor && info.task && !state.briefed.has(id) && !storyActive) return department(id,()=>smallJob(id));
    const [name,,line]=people[id];
    const hello=id===18?'I’m Tess. I help new people find their way.':
      id===19?'I’m Arda. I record sounds for the game.':
      id===state.role?.[1]?'I’m '+name+'. Welcome to '+floors[id]+'! You’re our new '+state.role[0]+', right?':
      'Good to see you! Have a minute?';
    const coffee=state.player.coffee?'You found the good coffee!':'Looking for a break?';
    const canAsk=state.role && !job && !state.jobs.has(id) && (id===info.helper || id===floor && info.task && !storyActive);
    const greeting=state.day.friends[id]?.gift?'Thanks again for the cookie, '+state.name+'! ': 'Hi, '+state.name+'! ';
    talk(id,greeting+hello,[
      ['How’s your day going?',()=>{
        Daily.bond(state.day,id,'chat');
        talk(id,line,[['Good to know. Thanks!'],['Where can I take a break?',()=>say(id,coffee+' The café is on the left in the lobby on G. The WC is on the right on every floor.')]]);
      }],
      ['I’m a little lost. What should I do next?',()=>say(id,directions())],
      canAsk?['Do you have a job for me?',()=>smallJob(id)]:
        id===floor?['What tools do you use?',()=>say(id,info.tools)]:['Just saying hello. See you later!']
    ]);
  }
  function showStep() {
    const story=state.story, node=story.node;
    const [name,job]=people[node.speaker];
    if (node.speaker!==9) state.met.add(node.speaker);
    const before=node.ending && Progress.read(state);
    if (node.ending) {
      state.reviewed=true;
      Session.save(state);
    }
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
      const progress=Progress.read(state);
      const reward=progress.rank!==before.rank?'Promoted to Associate! ':progress.level>before.level?'Level up! ':'';
      const feedback=progress.task.declined?'Handoff complete · No case XP':
        progress.success?'Evidence endorsed · '+story.unit.title:'Review complete · Check the feedback in your notebook';
      return show('ending',node.speaker,name+' / '+job,node.ending,node.text+'\n'+reward+feedback+' · '+progress.summary,[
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
    const {task,summary}=Progress.read(state);
    $('help').textContent=task.percent+'% · '+task.label+' · '+summary+(mobile?'':' · Esc to close');
    const bar=$('case-progress').cloneNode();
    bar.removeAttribute('id');
    bar.value=task.percent;
    $('help').prepend(bar);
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
    const progress=Progress.read(state);
    const phases=progress.task;
    const contacts=[...met].map(n=>people[n][0]).join(', ');
    show('book',9,'Day 01 / Popstar Games','Map & notebook',objective()+'.',[],[
      ['Street','West to east · Bus stop → Popstar Games → Coffee → Hem Club'],
      ['Name',state.name],
      ['Career',progress.summary+' · '+(50-progress.xp%50)+' XP to next level'],
      ['Promotion',progress.rank==='Associate'?'Associate earned. Your case badge still sets your training role.':
        'Associate requires 150 XP and endorsements in three departments. You have '+progress.endorsed+' of 3.'],
      ['Best results',progress.scores.map((v,i)=>'K'+(i+1)+' '+v+(v===50?' ★':'')).join(' · ')+' XP'],
      ['How to earn XP','10 per case milestone, 10 for strong evidence and 5 per unique help request. Only improvements count. Keep the same name next day.'],
      ...(story?[[story.unit.title+' · '+phases.percent+'%',phases.path.map(label=>label===phases.label?'['+label+']':label).join(' → ')+'\n'+objective()]]:[]),
      ['Badge',role?role[0]:'Visitor'],['Team',role?floors[role[1]]+' / Floor '+role[1]:'Check in at reception'],
      ['Floors',visited.size+' / 8 visited'],['Met',contacts||'No introductions yet'],
      ...(state.scene.floor>=0?[['Team',people[state.scene.floor][0]+' leads this floor. Ask '+people[Office[state.scene.floor].helper][0]+' for a side job.']]:[]),
      ['Break','Café · Left side of the lobby on G. WC · Right side of each floor. Press '+settings.interact+' to enter. '+(state.meal?'Lunch · '+state.meal+'. ':'')+(state.can?'Recycle your can in a green bin.':'')],
      ...[...state.jobs.values()].map(job=>[people[job.owner][0],'Floor '+(job.floor||'G')+' · '+(job.done?'Done · 100%':jobGoal(job)+(job.back?' · 50%':' · 0%'))]),
      ...(story?[
        ...(story.node.ending?[['Outcome',story.node.ending]]:[]),
        ...(story.unit.records?.(story.data)||[]),
        ...story.history.map((event,i)=>['Choice '+(i+1),event.log])
      ]:[['Evidence','No records yet']])
    ]);
    District.map($('detail'),state);
    $('message').textContent='You are here · '+$('location').textContent+'   /   '+objective()+'.';
  }
  function pause() {
    show('pause',9,'How to Test Your Junior?','Paused',
      mobile?'Slide your thumb on the arrows to walk. Tap Run to change pace. Approach a person or object and tap the gold prompt.':settings.layout+' or arrows to walk · '+settings.run+' to run · '+settings.interact+' to interact · B for bag · P for phone · N for mini map · C to sip · Tab for map and notes · H for help · M for sound · F for fullscreen.',
      [['Resume',close],['Start over',()=>show('reset',9,'Day 01','Start over?',
        'Starting a new day replaces this save.',[['Keep playing',close],['Restart day',welcome]])],
        ['Settings',options],['Main menu',mainMenu]]);
    $('help').textContent=Session.available?'Progress saved on this browser':'Storage unavailable · progress lasts until you reload';
  }
  function budget() {
    return Math.round(state.day.energy)+'% energy · '+state.day.credits+' credits';
  }
  function bag(section='Food') {
    const {day,player,role}=state;
    const person=target?.type==='person' && state.met.has(target.id)?target.id:null;
    const home=Daily.seat(state);
    const tabs=['Food','Wardrobe','Keepsakes','Studio'];
    const choices=tabs.map(label=>[label,()=>bag(label)]);
    if (section==='Food' && player.coffee) choices.push(['Drink '+Daily.items[player.coffee].name,()=>{close();coffee()}]);
    if (section==='Food' && day.cookies) {
      choices.push(['Eat apple cookie',()=>{
        day.cookies--;
        Daily.gain(day,Daily.items.cookie.energy);
        bag();
      },null,'+10 energy']);
      if (person!==null && !day.friends[person]?.gift) choices.push(['Share a cookie with '+people[person][0],()=>{
        if (Daily.bond(day,person,'gift')) say(person,'An apple cookie! Thanks, '+state.name+'. That made my day.');
      }]);
    }
    if (home && (target===home||player.seat===home)) choices.push(['My desk',()=>desk(home)]);
    choices.push(['People I know',contacts,null,state.met.size+' met'],['Back',close]);
    const tips=home?'Find the mint nameplate at the '+(home.x<165?'upper left':home.x<210?'second upper':'upper middle')+' desk.':
      role?'Your desk is on floor '+role[1]+'. Look for a mint nameplate.':'Pick up a badge to get a desk.';
    const purchases=Wardrobe.inventory(day.wardrobe);
    const groups={
      Food:['Share a cookie near someone you know, or eat one for energy.',[
        ['Snacks',day.cookies+' apple cookie'+(day.cookies===1?'':'s')],
        ['Drink',player.coffee?Daily.items[player.coffee].name:'No drink'],
        ...(state.can?[['Recycling','Empty can']]:[])
      ]],
      Wardrobe:['Visit Hem Club to change your outfit for free with pieces you own.',
        purchases.length?purchases:[['Closet','No purchases yet. Find Hem Club east of the studio.']]],
      Keepsakes:['Inspect landmarks and look for hidden objects on each floor.',[
        ['Postcards',day.cards.length?day.cards.map(f=>floors[f]).join(', '):'Inspect a landmark to collect a card.'],
        ['Collection',state.explore.found.map(i=>Studio.finds[i][2]).join(', ')||'Look around the studio for keepsakes.'],
        ...(state.explore.printout?[['Printout',state.explore.printout]]:[])
      ]],
      Studio:[tips,[
        ['Badge',role?.[0]||'Visitor'],
        ['Desk',day.desk.map(key=>Daily.decor[key]||'Empty').join(' · ')],
        ['Pay','24 cr starting budget · '+(day.paid?'12 cr noon pay received':'12 cr due at noon')]
      ]]
    };
    const [message,entries]=groups[section];
    show('bag',9,budget(),'My bag',message,choices,entries);
    const buttons=$('contents').querySelectorAll('button');
    tabs.forEach((label,i)=>{
      buttons[i].className='bag-tab';
      buttons[i].setAttribute('aria-pressed',label===section);
      if (label===section) buttons[i].focus({preventScroll:true});
    });
    if (section==='Wardrobe') {
      $('detail').hidden=false;
      Portrait.figure($('detail'),player.id,Wardrobe.look(day.wardrobe));
    }
  }
  function contacts() {
    show('people',9,'Studio directory','People I know','Ask about a colleague’s day or share an apple cookie. Each counts once per person.',
      [],[...state.met].map(id=>[people[id][0],Daily.rank(state.day,id)]));
    $('help').textContent='↑ / ↓ to scroll · Esc to return to your bag';
  }
  function desk(seat,slot) {
    const places=['Left','Middle','Right'];
    const {day,player}=state;
    const choices=slot==null?places.map((label,i)=>[label,()=>desk(seat,i),null,Daily.decor[day.desk[i]]||'Empty']):
      Object.entries(Daily.decor).map(([key,label])=>[label,()=>{
        Daily.place(day,slot,key);
        desk(seat);
      },null,key==='frame'&&!day.cards.length?'Find a postcard':'',key==='frame'&&!day.cards.length]);
    if (slot==null) {
      choices.push(['Use computer',extras.desktop]);
      if (!player.seat) choices.push(['Sit and recharge',()=>{player.seat=seat;close()}]);
      choices.push(['Back to office',close]);
    } else {
      choices.push(['Clear this spot',()=>{Daily.place(day,slot,null);desk(seat)}],['Back',()=>desk(seat)]);
    }
    show('desk',9,floors[state.scene.floor],state.name+'’s desk',
      slot==null?'Choose a spot to decorate.':places[slot]+' · Choose an item. Placed items swap spots.',choices);
    View.deskPreview($('detail'),state,slot);
    $('detail').hidden=false;
    View.render(state,clock);
  }
  function counter() {
    const cafe=state.scene.breakRoom==='cafe';
    const keys=cafe?['filter','espresso','latte','cookie']:['filter','espresso','latte'];
    const choices=keys.map(key=>{
      const item=Daily.items[key];
      const full=key!=='cookie' && state.player.coffee;
      return [item.name,()=>{
        if (!Daily.buy(state,key)) return;
        chime(392,523,659);
        target=null;
        if (key==='cookie') counter();
        else close();
      },null,full?'Cup full':(item.price?item.price+' cr':'Free')+' · +'+item.energy,!!full||state.day.credits<item.price];
    });
    if (state.player.coffee) choices.push(['Drink my coffee',()=>{close();coffee()}]);
    choices.push(['Leave',close]);
    show('counter',9,budget(),cafe?'Café counter':'Coffee bar',
      (mobile?'Carry one cup. Tap Sip coffee to drink it.':'Carry one cup. Press C to drink it.')+
        (cafe?' Cookies in your bag: '+state.day.cookies+'.':''),choices);
  }
  function coffee() {
    const player=state.player;
    if (!player.coffee) return counter();
    Daily.gain(state.day,Daily.items[player.coffee].energy);
    state.explore.coffee=true;
    player.coffee=false;
    player.sip=clock+.85;
    chime(440,330);
    vitals();
    target=null;
    updatePrompt();
    $('world').focus({preventScroll:true});
  }
  function interact() {
    if (!target || panel.open) return;
    chime(523);
    const node=state.story?.node;
    if (currentJob()?.back && target.id===currentJob().owner) return smallJob(target.id);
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
      case 'shop':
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
        if (target===Daily.seat(state)) return desk(target);
        state.player.seat=target===stand?null:target;
        vitals();
        return updatePrompt();
      case 'style': return Wardrobe.open(state,show,close,target.rail,target.slot);
      case 'coffee': return state.scene.breakRoom==='cafe'?counter():coffee();
      case 'station': return show('talk',9,state.role[0],target.label,objective()+'.',[['Step away',close]]);
      case 'enter': return travel(0);
      case 'exit': return travel(-1);
      case 'lift': return elevator();
      case 'inspect': {
        const found=!state.day.cards.includes(state.scene.floor);
        if (found) state.day.cards.push(state.scene.floor);
        const job=currentJob();
        if (job && !job.side) {
          job.back=true;
          updateHud();
        }
        View.detail($('detail'),state.scene.floor,target.crop);
        return show('inspect',9,floors[state.scene.floor],target.label,
          target.description+(found?'\nPostcard added to your bag. Display it at your desk!':''),[['Back to the tour',close]]);
      }
      case 'arcade': return arcade.open();
      case 'find': return extras.collect(target);
      case 'device': return extras.device(target);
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
  $('bag').onclick=()=>bag();
  $('phone').onclick=extras.phone;
  $('mini').onclick=()=>extras.atlas(null);
  $('learn').onclick=guide;
  function syncSettings() {
    Soundscape.stop();
    const audible=settings.sound && settings.volume>0;
    $('sound').setAttribute('aria-pressed',String(audible));
    $('sound').title=audible?'Mute sounds':'Enable sounds';
    $('game').classList.toggle('large',settings.large);
    $('game').classList.toggle('still',settings.reduced);
    $('prompt').querySelector('kbd').textContent=settings.interact;
    $('hint').querySelectorAll('kbd').forEach((key,i)=>key.textContent=settings.layout[i]||settings.interact);
    $('world').setAttribute('aria-label',settings.layout+' or arrows to walk. '+settings.run+' to run. '+settings.interact+' or Enter to interact. Tab for map and notes. Escape to pause.');
  }
  $('sound').onclick=()=>{
    settings.sound=!settings.sound || !settings.volume;
    if (!settings.volume) settings.volume=75;
    syncSettings();
    Session.saveSettings();
    MediaHub.radio.syncSound();
    chime(784);
    $('world').focus();
  };
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      if (panel.open) $('help').textContent='Fullscreen is unavailable in this browser.';
    }
  }
  function options(index=0) {
    const toggle=(label,key,values,format=String)=>[label,()=>{
      settings[key]=values[(values.indexOf(settings[key])+1)%values.length];
      if (key==='volume') settings.sound=true;
      syncSettings();
      Session.saveSettings();
      if (settings.sound && settings.volume>0 && (!audio || key==='volume')) chime(640);
      options(rows.findIndex(row=>row[0]===label));
    },null,format(settings[key])];
    const rows=[
      toggle('Volume','volume',[0,25,50,75,100],n=>settings.sound?n+'%':'Muted'),
      toggle('Movement','layout',['WASD','IJKL']),
      toggle('Interact','interact',['E','Q']),
      toggle('Run','run',['Shift','Space']),
      toggle('Reduced motion','reduced',[false,true],v=>v?'On':'Off'),
      toggle('Panel text','large',[false,true],v=>v?'Large':'Standard'),
      toggle('Music','music',[false,true],v=>v?'On':'Off'),
      toggle('Ambient sounds','ambience',[false,true],v=>v?'On':'Off'),
      ['Toggle fullscreen',fullscreen,null,'F'],['Back',close]
    ];
    show('settings',9,'Preferences','Settings','Select a row to change it. Arrow keys and Enter always work.',rows);
    $('contents').children[index].focus();
  }
  function mainMenu() {
    Session.save(state);
    start('',16);
    View.render(state,clock);
    const saved=Session.load();
    const resume=()=>{
      Object.assign(state,saved);
      Cast.portrait($('hero'),state.player.id,false,Wardrobe.look(state.day.wardrobe));
      $('hint').classList.add('gone');
      mode=null;
      close();
      View.render(state,clock);
    };
    const newDay=()=>saved?show('replace',9,'New game','Replace saved day?',
      'Starting a new day will replace '+saved.name+'’s day. Use the same name to keep career XP.',[['Go back',mainMenu],['New game',welcome]]):welcome();
    const credits=()=>show('credits',9,'Popstar Games','Credits',
      'How to Test Your Junior?\nCreated by the SENG 440 project team.\n\nBuilt with JavaScript, HTML Canvas and original studio pixel art.',[['Back',mainMenu]]);
    show('menu',9,'Popstar Games','How to Test Your Junior?',
      saved?saved.name+' · '+(saved.scene.breakRoom==='shop'?'Hem Club':saved.scene.breakRoom==='cafe'?'Café':saved.scene.breakRoom?'WC':floors[saved.scene.floor]||'Studio Street')+' · '+(saved.role?.[0]||'Visitor'):
      'Your first day at Popstar Games starts here.',[
        ...(saved?[['Continue',resume,'▶']]:[]),['New game',newDay,'+'],['Settings',()=>options(),'≡'],['Credits',credits,'★']
      ]);
    $('help').textContent=Session.available?'↑ / ↓  Select   ·   Enter  Start   ·   F  Fullscreen':'Storage unavailable · progress lasts until you reload';
  }
  function keyName(e) {
    const letter=/^Key([A-Z])$/.exec(e.code)?.[1] || e.key.toUpperCase();
    const index=settings.layout.indexOf(letter);
    if (index>=0) return ['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'][index];
    if (e.key===(settings.run==='Space'?' ':settings.run)) return 'Run';
    return e.key;
  }
  window.addEventListener('keydown',e=>{
    if (!state.player || !loading.hidden || mode==='worksheet') return;
    if (e.target.tagName==='TEXTAREA' || (e.target.tagName==='INPUT' && !['radio','checkbox','button','submit'].includes(e.target.type))) {
      if (e.key==='Escape') {e.preventDefault();close()}
      return;
    }
    if (e.ctrlKey||e.metaKey||e.altKey) return;
    if (mode==='welcome') {
      if (e.key==='Escape') { e.preventDefault(); mainMenu(); }
      return;
    }
    if (e.key.toLowerCase()==='f') {
      if (!e.repeat) fullscreen();
      return;
    }
    const key=keyName(e);
    if (mode==='arcade') {
      if (e.key==='Escape') { e.preventDefault(); close(); }
      else if (e.key===' ' || key==='ArrowLeft' || key==='ArrowRight') {
        e.preventDefault();
        if (!e.repeat) arcade.key(e.key===' '?' ':key);
      }
      return;
    }
    const confirm=key==='Enter'||key.toUpperCase()===settings.interact;
    if (key==='Run' && !panel.open) {
      e.preventDefault();
      if (!e.repeat) held.add('Run');
      return;
    }
    const arrow=key.startsWith('Arrow');
    if (key==='?'||key.toLowerCase()==='h') {
      if (!e.repeat && !panel.open) guide();
      else if (!e.repeat && mode==='guide') close();
      return;
    }
    if (panel.open) {
      if (key.toLowerCase()==='p' && ['phone','phone-shell'].includes(mode) && !e.repeat) { extras.closeDevice?.(); return close(); }
      if (mode==='style' && panel.classList.contains('zoomed') && arrow) {
        e.preventDefault();
        return;
      }
      if (key.toLowerCase()==='b' && ['bag','people'].includes(mode) && !e.repeat) return close();
      if ((mode==='mission'||mode==='talk') && /^[1-3]$/.test(key)) {
        if (!e.repeat) $('contents').querySelectorAll('button')[Number(key)-1]?.click();
        return;
      }
      if (key==='Tab' && mode!=='book') return;
      if (mode==='app' && arrow && $('contents').querySelectorAll('button').length===1) {
        e.preventDefault();
        panel.scrollBy(0,key==='ArrowDown'||key==='ArrowRight'?48:-48);
        return;
      }
      if (!confirm && !arrow && !['Tab','Escape'].includes(key)) return;
      e.preventDefault();
      if (e.repeat) return;
      if (key==='Escape'||key==='Tab') return close();
      if (confirm) return (document.activeElement?.closest?.('#panel button') || $('contents').querySelector('button:enabled') || $('close'))?.click();
      const choices=[...$('contents').querySelectorAll('button:enabled')].filter(b=>b.offsetParent!==null);
      if (choices.length) {
        const step=key==='ArrowDown'||key==='ArrowRight'?1:-1;
        const next=(choices.indexOf(document.activeElement)+step+choices.length)%choices.length;
        choices[next].focus();
      } else panel.scrollBy(0,key==='ArrowDown'||key==='ArrowRight'?48:-48);
      return;
    }
    if (key.toLowerCase()==='m' && !e.repeat) return $('sound').click();
    if (key.toLowerCase()==='p' && !e.repeat) return extras.phone();
    if (key.toLowerCase()==='n' && !e.repeat) {
      state.explore.mini=!state.explore.mini;
      return extras.update();
    }
    if (key.toLowerCase()==='b' && !e.repeat) return bag();
    if (key.toLowerCase()==='c' && state.player.coffee && !e.repeat) return coffee();
    if (key==='Enter' && e.target.closest?.('.tools button,#mini')) return;
    if (!confirm && !arrow && !['Tab','Escape'].includes(key)) return;
    e.preventDefault();
    if (e.repeat) return;
    if (key==='Escape') pause();
    else if (key==='Tab') notebook();
    else if (confirm) interact();
    else {
      $('world').focus({preventScroll:true});
      $('passage').hidden=true;
      held.add(key);
    }
  });
  window.addEventListener('keyup',e=>held.delete(keyName(e)));
  window.addEventListener('blur',()=>{stop();arcade.blur()});
  document.addEventListener('visibilitychange',()=>{stop();Soundscape.stop();if(document.hidden)MediaHub.radio.syncSound()});
  window.addEventListener('pagehide',()=>Session.save(state));
  document.addEventListener('visibilitychange',()=>{if (document.hidden) Session.save(state)});
  const pad=$('touch'),run=$('run');
  const compact=matchMedia('(pointer: coarse) and (max-width: 1024px), (pointer: coarse) and (max-height: 540px)');
  let mobile, padPointer, padX=0, padY=0, running=false;
  function releasePad() {
    padPointer=null;
    padX=padY=0;
    for (const button of pad.children) button.classList.remove('pressed');
  }
  function sizeControls() {
    releasePad();
    mobile=compact.matches;
    pad.hidden=!navigator.maxTouchPoints && !mobile;
    run.hidden=!mobile;
    $('game').classList.toggle('mobile',mobile);
    const width=mobile && innerHeight>innerWidth?900:1536;
    if ($('world').width!==width) {
      $('world').width=width;
      $('passage').querySelector('canvas').width=width;
      if (state.scene) View.render(state,clock);
    }
  }
  sizeControls();
  window.addEventListener('resize',sizeControls);
  run.onclick=()=>{
    running=!running;
    run.setAttribute('aria-pressed',String(running));
  };
  function steer(e) {
    if (padPointer!==e.pointerId || panel.open) return;
    const box=pad.getBoundingClientRect();
    const dx=e.clientX-box.left-box.width/2;
    const dy=e.clientY-box.top-box.height/2;
    const threshold=Math.max(7,Math.hypot(dx,dy)*.38);
    padX=Math.abs(dx)>threshold?Math.sign(dx):0;
    padY=Math.abs(dy)>threshold?Math.sign(dy):0;
    if (!mobile) {
      // Wide touch displays retain the original two-row arrow layout.
      padX=dy<0?0:padX;
      padY=padX?0:padY;
    }
    [padY<0,padX<0,padY>0,padX>0].forEach((active,i)=>pad.children[i].classList.toggle('pressed',active));
  }
  pad.onpointerdown=e=>{
    if (padPointer!=null || panel.open) return;
    e.preventDefault();
    $('passage').hidden=true;
    padPointer=e.pointerId;
    pad.setPointerCapture(e.pointerId);
    steer(e);
  };
  pad.onpointermove=steer;
  pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=e=>{
    if (padPointer===e.pointerId) releasePad();
  };

  function tick(now) {
    const dt=Math.min((now-last)/1000,.08);
    last=now;
    if (mode==='arcade' && !document.hidden) arcade.tick(dt);
    if (!panel.open && !document.hidden && View.prepare(state.scene)) {
      clock+=dt;
      const dx=padX || Number(held.has('ArrowRight'))-Number(held.has('ArrowLeft'));
      const dy=padY || Number(held.has('ArrowDown'))-Number(held.has('ArrowUp'));
      const p=state.player, x=p.x, y=p.y;
      const sprint=held.has('Run') || (mobile && running && (padX || padY));
      const floor=p.seat?null:move(state.scene,p,dx,dy,dt,sprint?1.6:1);
      stepDistance+=Math.hypot(p.x-x,p.y-y);
      if (stepDistance>=12) { footstep(); stepDistance%=12; }
      if (dx||dy) $('hint').classList.add('gone');
      if (floor!==null) travel(floor);
      const minute=Life.minutes(state.elapsed);
      Life.tick(state,dt,settings.reduced);
      Daily.tick(state,Math.hypot(p.x-x,p.y-y),dt);
      vitals();
      if (minute!==Life.minutes(state.elapsed)) $('time').textContent=Life.timeLabel(state.elapsed);
      Soundscape.tick(audio,state,settings);
      updatePrompt();
      extras.update();
      View.render(state,clock);
    }
    if (now-saveTime>750) { Session.save(state); saveTime=now; }
    requestAnimationFrame(tick);
  }
  function welcome() {
    profile.reset();
    start('',16);
    View.render(state,0);
    show('welcome',9,'Popstar Games / New hire','Your first day',
      'Grand Test Auto launches soon. Meet Mina at reception to choose your job, then introduce yourself to your team.');
    $('help').textContent=settings.layout+'  Walk · '+settings.run+'  Run · '+settings.interact+'  Interact · Tab  Map & notes';
    if (!mobile) $('first-name').focus();
  }
  profile.onchange=()=>{
    state.player.id=Number(profile.elements.look.value);
    Cast.portrait($('hero'),state.player.id,false,Wardrobe.look(state.day.wardrobe));
    View.render(state,0);
  };
  profile.onsubmit=e=>{
    e.preventDefault();
    start($('first-name').value.trim(),Number(profile.elements.look.value));
    Session.save(state);
    chime(523,784);
    mode=null;
    close();
  };
  View.startup.then(()=>{
    Cast.portrait($('woman'),16,true);
    Cast.portrait($('man'),17,true);
    syncSettings();
    mainMenu();
    clearTimeout(slowStart);
    loadStatus('');
    requestAnimationFrame(tick);
  }).catch(error=>{
    clearTimeout(slowStart);
    console.error(error);
    loadStatus(location.protocol==='file:'?'Check the art folder next to index.html.':'The studio could not load. Check your connection.',true);
  });
})();
