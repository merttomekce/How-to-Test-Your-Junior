const Explore=(()=>{
  const $=id=>document.getElementById(id);
  const {people,floors,finds}=Studio;
  const awards=[
    ['First sip','Drink your first coffee.',s=>s.explore.coffee],
    ['Studio tour','Visit all eight office floors.',s=>s.visited.size===8],
    ['Full house','Meet all 42 people, including Rosie and Remy.',s=>s.met.size>=42],
    ['Pocket museum','Find all eight keepsakes.',s=>s.explore.found.length===8],
    ['Wish upon a star','Catch six stars in one arcade run.',s=>s.explore.best>=6],
    ['Postmaster','Collect every landmark postcard.',s=>s.day.cards.length===8],
    ['First draft','Print your desk note.',s=>s.explore.printout],
    ['Good company','Make a close friend.',s=>[...s.met].some(id=>Daily.rank(s.day,id)==='Close friend')]
  ];
  const validIds=(list,count=8)=>Array.isArray(list)?[...new Set(list.filter(n=>Number.isInteger(n)&&n>=0&&n<count))]:[];
  function create(saved={}) {
    return {found:validIds(saved.found),lights:validIds(saved.lights),water:validIds(saved.water),
      earned:validIds(saved.earned,awards.length),coffee:!!saved.coffee,mini:!!saved.mini,
      best:Number.isInteger(saved.best)?saved.best:0,note:String(saved.note||'').slice(0,180),
      printout:String(saved.printout||'').slice(0,180),reply:!!saved.reply,trash:!!saved.trash,
      pcWallpaper:MediaHub.photos.valid(saved.pcWallpaper)?saved.pcWallpaper:'',
      phoneWallpaper:MediaHub.photos.valid(saved.phoneWallpaper)?saved.phoneWallpaper:'',
      track:[0,1,2,3,4,5,6,7].includes(saved.track)?saved.track:null};
  }
  function map(canvas,state) {
    const {scene,player}=state, c=canvas.getContext('2d');
    const width=canvas.width, height=canvas.height, street=!!scene.width;
    const mini=canvas.parentElement?.id==='mini';
    const worldWidth=scene.width||560, top=street?38:74;
    const sx=width/worldWidth, sy=height/(315-top);
    const px=x=>Math.max(15,Math.min(width-15,x*sx));
    const py=y=>Math.max(15,Math.min(height-15,(y-top)*sy));
    // Use the same static painted room as the world, without dialogue or sprites.
    const bg=View.mapCanvas;
    c.imageSmoothingEnabled=true;
    const crop=Math.round(top*bg.height/315);
    c.drawImage(bg,0,crop,bg.width,bg.height-crop,0,0,width,height);
    c.fillStyle='#14143275';
    c.fillRect(0,0,width,height);
    function dot(x,y,r,fill,outline='#231b37') {
      c.beginPath();
      c.arc(x,y,r,0,Math.PI*2);
      c.fillStyle=fill;c.fill();
      c.strokeStyle=outline;c.lineWidth=2;c.stroke();
    }
    const desk=Daily.seat(state);
    c.textAlign='center';c.textBaseline='middle';
    c.font='bold 16px monospace';
    for (const t of scene.targets) {
      const x=px(t.x), y=py(t.y);
      if (t.type==='person') {
        dot(x,y,6,'#68ebcb');
        continue;
      }
      if (t.type==='lift' && t.x<500) continue;
      const label=t===desk?'D':({lift:'L',arcade:'A',station:'S',device:'+',inspect:'★',return:'↩',
        shop:'H',style:'$',cafe:'C',restroom:'W',enter:'↑',exit:'↓',coffee:'☕',lunch:'C'})[t.type];
      if (!label || (mini && ['device','coffee','lunch'].includes(t.type))) continue;
      const yy=street?y-26:y;
      dot(x,yy,12,t===desk?'#75ead2':t.type==='lift'||t.type==='shop'?'#ffca61':'#fff2d1');
      c.fillStyle='#241c3c';c.fillText(label,x,yy+1);
    }
    const x=px(player.seat?.sx??player.x),y=py(player.seat?.sy??player.y);
    dot(x,y,15,'#ff745455','#ffffff77');
    dot(x,y,9,'#ee473a','#fff8d9');
    c.save();
    c.translate(x,y);
    c.rotate(['up','right','down','left'].indexOf(player.dir)*Math.PI/2);
    c.fillStyle='#fffbe1';
    c.beginPath();c.moveTo(0,-7);c.lineTo(5,4);c.lineTo(0,2);c.lineTo(-5,4);c.fill();
    c.restore();
    if (mini && canvas.nextElementSibling.textContent!==$('location').textContent) {
      canvas.nextElementSibling.textContent=$('location').textContent;
    }
  }
  function connect({state,show,close,chime,refresh}) {
    let back,notice,until=0,lastMap=-1,activeDevice=null;
    const phoneUI=Phone.connect({state,show,close,chime,refresh,drawMap:map,awardsList:awards});
    const pcUI=DesktopPC.connect({state,show,close,chime,refresh});
    function screen(mode,title,message,choices,entries=[],parent=null) {
      activeDevice=null;
      back=parent;
      show(mode,9,mode==='pc'?'Popstar OS  •  LOCAL':Life.timeLabel(state.elapsed)+'  /  Popstar',title,message,
        parent?[...choices,['Back',parent]]:choices,entries);
      $('help').textContent='↑ / ↓  Select · Enter  Open · Esc  Back';
    }
    function phone() {
      screen('phone','Pocket Star',$('location').textContent+'  ·  '+state.day.credits+' cr',[
        ['Messages',()=>mail(phone),'✉'],['Contacts',contacts,'@'],['Floor map',atlas,'⌖'],
        ['Gallery',()=>gallery(phone),'▣'],['Collection',collection,'◆'],['Awards',trophies,'★']
      ]);
    }
    function mail(parent) {
      const data=state.explore;
      const entries=[['Tess','I hid a keepsake on each floor. Look for a glint near the furniture. Want a hint?']];
      if (data.reply) entries.push(['You','Yes, please!'],['Tess','Start on G. Look just to the right of the reception counter.']);
      if (state.role) entries.push(['Mina','Your computer is at the mint nameplate on floor '+state.role[1]+'.']);
      if (data.best) entries.push(['Star Hopper','Your best run today caught '+data.best+' stars.']);
      screen('app','Messages','Studio inbox',data.reply?[]:[['Reply to Tess',()=>{data.reply=true;mail(parent)}]],entries,parent);
    }
    function contacts() {
      const entries=[...state.met].map(id=>[people[id][0],people[id][1]+' · '+Daily.rank(state.day,id)]);
      screen('app','Contacts',entries.length?'Your studio directory':'Introduce yourself to add a contact.',[],entries,phone);
    }
    function atlas(parent=phone) {
      const data=state.explore;
      screen('atlas',$('location').textContent,'Red arrow · You     Mint dots · Staff     L · Lift     D · Desk\n★ · Landmark     A · Arcade     S · Station     + · Device\nC · Café     W · Restroom     H · Hem Club     $ · Counter     Arrows · Doors',[
        [data.mini?'Hide mini map':'Pin mini map',()=>{data.mini=!data.mini;back=null;close()}]
      ],[],parent);
      const canvas=$('detail');
      canvas.width=560;canvas.height=228;canvas.hidden=false;
      map(canvas,state);
    }
    function gallery(parent) {
      screen('app','Gallery','Inspect a landmark to save a postcard.',state.day.cards.map(f=>[floors[f],()=>photo(f,()=>gallery(parent))]),[],parent);
    }
    function photo(f,returnTo) {
      const [,,name,crop,description]=Interiors[f].exhibit;
      screen('photo',name,description,[],[],returnTo);
      View.detail($('detail'),f,crop);
      $('detail').hidden=false;
    }
    function collection() {
      const data=state.explore;
      screen('app','Collection',data.found.length+' / 8 keepsakes · Best arcade score '+data.best,[],
        finds.map(([, ,name],i)=>[floors[i],data.found.includes(i)?name:'Still hidden']),phone);
    }
    function trophies() {
      const data=state.explore;
      screen('app','Awards',data.earned.length+' / '+awards.length+' earned today',[],
        awards.map(([title,rule],i)=>[title,(data.earned.includes(i)?'★ Earned · ':'')+rule]),phone);
    }
    function desktop() {
      screen('pc','Popstar OS',state.name+'  /  '+state.role[0],[
        ['Notepad',notes,'01'],['Inbox',()=>mail(desktop),'02'],['Photo viewer',()=>gallery(desktop),'03'],
        ['Music player',()=>music(desktop),'04'],['Shut down',close,'×']
      ]);
    }
    function notes() {
      const field=document.createElement('textarea');
      field.value=state.explore.note;
      field.maxLength=180;field.setAttribute('aria-label','Desk note');
      screen('editor','Notepad','Save a note for the printers on floors 2 and 6.',[
        ['Save note',()=>{state.explore.note=field.value.trim();desktop()}]
      ],[],desktop);
      $('contents').prepend(field);
      field.focus();
    }
    function music(parent) {
      const data=state.explore;
      const set=track=>{
        data.track=track;
        Session.settings.music=true;
        Session.saveSettings();
        back=null;
        close();
      };
      screen('app','Music player','Plays while you explore. '+(data.track===null?'Following the current floor.':'Selected · '+floors[data.track]),
        [['Follow current floor',()=>set(null)],...floors.map((name,f)=>[name,()=>set(f)])],[],parent);
    }
    function device(t) {
      const data=state.explore, f=state.scene.floor;
      switch(t.device) {
        case 'radio':return music(null);
        case 'tv':return screen('app','Studio TV','Select a channel to watch a studio feature.',
          [1,4,7].map(i=>[Interiors[i].exhibit[2],()=>photo(i,()=>device(t))]));
        case 'printer':return screen('app','Print station',data.note||'Write a note on your desk computer first.',
          data.note?[['Print a copy',()=>{data.printout=data.note;refresh();close()}]]:[['Step away',close]]);
        case 'water': return screen('app','Water cooler',data.water.includes(f)?'Refill used today.':'Free refill · +10 energy',
          data.water.includes(f)?[['Step away',close]]:[['Drink water',()=>{Daily.gain(state.day,10);data.water.push(f);close()}]]);
        case 'light':
          data.lights=data.lights.includes(f)?data.lights.filter(n=>n!==f):[...data.lights,f];
          refresh();return;
      }
    }
    function collect(t) {
      const {scene,explore}=state;
      if (!explore.found.includes(scene.floor)) explore.found.push(scene.floor);
      const idx=scene.targets.indexOf(t);
      if (idx>=0) scene.targets.splice(idx,1);
      chime(660,880,1100);
      refresh();
      screen('app',finds[scene.floor][2],'Added to your collection · '+explore.found.length+' / 8',[['Keep exploring',close]]);
    }
    function update() {
      const data=state.explore;
      if ($('mini').hidden===data.mini) $('mini').hidden=!data.mini;
      if (data.mini && Math.abs(state.elapsed-lastMap)>.06) {
        map($('mini').firstElementChild,state);
        lastMap=state.elapsed;
      }
      if (notice!==data) {
        $('award').hidden=true;
        notice=data;
      }
      if (!$('award').hidden && state.elapsed<until) return;
      if (!$('award').hidden) $('award').hidden=true;
      const i=awards.findIndex(([, ,check],index)=>!data.earned.includes(index)&&check(state));
      if (i<0) return;
      data.earned.push(i);
      until=state.elapsed+2.5;
      $('award').textContent='★  '+awards[i][0];
      $('award').hidden=false;
      chime(659,988);
    }
    return {
      phone:()=>{activeDevice='phone';phoneUI.open()},
      atlas:(parent=phone)=>{activeDevice='phone';phoneUI.atlas(parent)},
      desktop:()=>{activeDevice='pc';pcUI.open()},
      device,collect,update,
      closeDevice:()=>{activeDevice=null;phoneUI.closeAll();pcUI.closeAll()},
      back:()=>{
        if (activeDevice==='phone') return phoneUI.back();
        if (activeDevice==='pc') return pcUI.back();
        if (!back) return false;
        back();
        return true;
      }
    };
  }
  return {create,connect};
})();
