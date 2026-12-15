// World coordinates are native pixels. Feet occupy a 10 by 6 rectangle.
const Studio = (() => {
  const floors = ['Reception', 'Game Design', 'Production', 'Build & Release',
    'Player Support', 'Engineering & Art', 'Quality Assessment', "Manager's Office"];
  const roles = [
    ['Junior Game Designer', 1], ['Junior Producer', 2],
    ['Junior Build & Release Engineer', 3], ['Junior Player Support Specialist', 4],
    ['Junior Game Programmer', 5], ['Junior Technical Artist', 5], ['Junior QA Tester', 6]
  ];
  const people = [
    ['Mina', 'Receptionist', 'Your badge opens the elevator on the right. Come back down to G whenever you want to head outside.'],
    ['Leo', 'Game Designer', 'We draw the city first. I made that small park on my first day.'],
    ['Ada', 'Producer', 'We plan our week on this board. The yellow notes are ideas for Friday.'],
    ['Owen', 'Build Engineer', 'Can you hear the test PC? We keep it near the window to stay cool.'],
    ['June', 'Support Lead', 'Welcome to Support! We keep a spare headset for new teammates. You can sit with me on your first call.'],
    ['Kai', 'Technical Artist', 'Artists and game developers work here. I make the windows shine.'],
    ['Zoe', 'QA Lead', 'Welcome to QA! I keep a notebook for everything that surprises me in a game. Sometimes it’s my favorite part.'],
    ['Sam', 'Project Manager', 'We meet here to see if the game is ready. Say hello to your team first.'],
    ['Remy', 'Studio Artist', 'First day? Look for the glass doors under the studio sign. Mina has your badge at the front desk.'],
    ['Junior','New hire',''],
    ['Pia','Level Architect','There are two roads to the port. If the bridge is closed, try the tunnel.'],
    ['Ben','Release Planner','I save time at the end of the day. We may need to test a fix.'],
    ['Noor','Save Archivist','I keep the save files here. Tell me the game version and the last thing the player did.'],
    ['Dev','Support Trainer','We make videos here. Show me where you started and what happened next.'],
    ['Iris','Gameplay Programmer','Kai drew the map pin. I check if it comes back when you load a save.'],
    ['Emre','Process Auditor','I read the notes for two jobs. Did the team use the same test steps?'],
    // Portrait slots 16 and 17 are the two selectable player designs.
    null,null,
    ['Tess','Studio Coordinator','I left a sketchbook on the table. Draw a picture for us!'],
    ['Arda','Sound Designer','The elevator sound in our game comes from this building. I still turn around when I hear it!'],
    ['Can','IT Support','I set up three laptops today. I put a green star on yours.'],
    ['Ayla','Office Assistant','I made the new café menu. Try the cheese sandwich!'],
    ['Ali','Office Manager','I fixed the coffee machine. The blue button makes a small cup.'],
    ['Ece','City Artist','I drew a fish on the wall at the port. Can you find it in the game?'],
    ['Max','Level Designer','I test every new road on a bike first. Some turns are hard to see.'],
    ['Jay','Mission Writer','The taxi driver in our game loves cats. My cat gave me the idea.'],
    ['Lina','Team Planner','I keep Friday free for games. We test together after lunch.'],
    ['Cem','Team Coordinator','We have a short meeting at ten. No slides, just one question per team.'],
    ['Nia','Data Analyst','I made a chart of our busiest days. We find most bugs on Fridays.'],
    ['Deniz','Build Technician','I set up the test PCs. The first thing I check is the game version.'],
    ['Maya','Test Engineer','I keep a map next to my screen. I can still drive to the port if the map pin is gone.'],
    ['Ken','Support Agent','A player sent us a photo of a car on a roof. I have so many questions.'],
    ['Joy','Player Coach','I show new players how to save. I always let them try it first.'],
    ['Selin','Help Writer','I write short tips. A good tip fits on a phone screen.'],
    ['Eren','Tools Developer','I made a button that shows every bus stop in the game.'],
    ['Lara','Car Artist','I used the café chairs to pick the color of our new taxi.'],
    ['Noah','Game Developer','I work on traffic lights. One bus used to wait all day!'],
    ['İpek','QA Analyst','I check the test notes. A clear date helps me find the right file.'],
    ['Omar','Test Coach','I ask two people to try the same steps. Do they get the same result?'],
    ['Duru','QA Assistant','I took pictures of the city before and after the update.'],
    ['Bora','Project Assistant','I set up the room before each meeting. Sam likes a map on the table.'],
    ['Mei','Finance Lead','I check our costs. More test time can save money later.'],
    ['Grace','Studio Director','I still play our first game. We made it in one small room.'],
    ['Alex','Team Lead','I help the teams share news. We all need the same game version.'],
    ['Rosie','Café Cook','I baked some apple cookies this morning. I saved one for you!']
  ];
  const street = -1;
  const lift = {x:521, y:201, label:'Elevator', type:'lift', range:32};
  const call = {x:473, y:152, label:'Elevator', type:'lift', range:21};
  const door = {x:280, y:182, label:'Enter studio', type:'enter', range:28};
  const exit = {x:280, y:303, label:'Go outside', type:'exit', range:27};
  const desk = {x:280, y:152, label:'Talk to Mina', type:'person', id:0, range:43};
  const rooms = typeof module !== 'undefined' ? require('./interiors.js') : Interiors;
  const cabin = [477,90,82,105];
  // Each side room has its own map, but keeps the office floor and visit count.
  function breakRoom(floor,kind) {
    if (floor===street && kind==='shop') return {
      floor, breakRoom:kind, actors:[], entry:{x:280,y:255,dir:'up',stride:0},
      solids:[[83,110,95,71],[382,110,95,71],[205,107,150,48],
        [72,249,101,56],[173,262,26,43],[367,249,121,56]],
      targets:[
        {type:'style',label:'Browse the collection',x:280,y:160,sx:284,sy:109,range:60},
        {type:'return',label:'Exit to Studio Street',x:280,y:300,range:35},
        {type:'style',label:'Browse men’s clothes',rail:'Men',x:133,y:186,sy:149,range:38},
        {type:'style',label:'Browse women’s clothes',rail:'Women',x:430,y:186,sy:149,range:38},
        {type:'style',label:'Browse kids’ clothes',rail:'Kids',x:422,y:243,sy:262,range:38},
        {type:'style',label:'Try on shoes',slot:'shoe',x:139,y:243,sy:260,range:32},
        {type:'seat',label:'Sit on the bench',x:186,y:256,sx:184,sy:297,range:24}
      ]
    };
    const cafe=kind==='cafe';
    if (!rooms[floor] || (cafe ? floor!==0 : kind!=='restroom')) throw Error('No such room on this floor');
    const targets=cafe ? [
      {x:146,y:173,sx:136,sy:125,type:'lunch',range:53,label:'Get lunch'},
      {x:226,y:173,type:'person',id:44,range:54,label:'Talk to '+people[44][0]},
      {x:368,y:173,sx:370,sy:122,type:'coffee',range:61,label:'Get coffee'},
      ...[30,78,114,160,337,384,416,463].map(x=>({
        x,y:258,sx:x,sy:292,type:'seat',range:25,label:'Sit at the table'
      }))
    ] : [
      ...[62,109,155,202,248].map(x=>({x,y:182,sy:142,type:'wc',range:30,label:'Use restroom'})),
      ...[309,354,399,443,488].map(x=>({x,y:179,sy:148,type:'sink',range:32,label:'Wash hands'}))
    ];
    targets.push({x:cafe?533:27,y:212,type:'return',range:29,label:'Back to floor '+(floor||'G')});
    return {floor,breakRoom:kind,actors:[],targets,
      room:cafe?{seated:{id:44,x:225,edge:129}}:null,
      entry:{x:cafe?513:47,y:212,dir:cafe?'left':'right'},
      solids:cafe
        ? [[0,0,89,156],[89,0,377,170],[466,0,94,156],
          [18,264,72,34],[102,264,71,34],[326,264,70,34],[405,264,70,34],[481,255,47,42]]
        : [[0,0,272,177],[272,0,288,174]]};
  }

  // One small keepsake per floor. Keep the main aisle free for through traffic.
  const finds=[
    [331,160,'Sun sticker'],[215,157,'Taxi figurine'],[175,175,'Calendar card'],
    [440,148,'Floppy disk sticker'],[260,155,'Headset figurine'],[184,169,'Palette card'],
    [200,158,'Checkmark sticker'],[436,162,'Harbor figurine']
  ];
  const devices=[
    [215,'water','Water cooler'],[283,'tv','Studio TV'],[320,'printer','Print station'],
    [445,'light','Desk lights'],[319,'water','Water cooler'],[288,'radio','Music system'],
    [283,'printer','Print station'],[260,'tv','Studio TV']
  ];
  function map(floor,found=[]) {
    const room=rooms[floor];
    if (!room) {
      const actor={x:455,y:212,id:8};
      return {floor,width:920,actors:[actor],solids:[[449,208,12,8]],
        targets:[door,{...actor,type:'person',range:27,label:'Talk to Remy'},
          {x:740,y:189,type:'shop',range:39,label:'Enter Hem Club'},
          {x:464,y:189,type:'coffee',range:22,label:'Get coffee'},
          ...[68,165,388,496].map(x=>({x,y:189,sx:x,sy:186,type:'seat',range:22,label:'Sit on the bench'}))]};
    }
    const solids=[cabin,...room.islands,
      ...room.wall.map(([left,right,bottom])=>[left,0,right-left,bottom])];
    const targets=[lift,call,
      {x:548,y:211,type:'restroom',range:16,label:'Enter WC'},
      {x:541,y:239,type:'recycle',range:24,label:'Recycle'}];
    solids.push([532,235,18,8]);
    if (!floor) targets.push(desk,exit,{x:22,y:212,type:'cafe',range:29,label:'Enter café'});
    if (floor===7) targets.push({x:283,y:142,type:'person',id:7,range:37,label:'Talk to Sam'});
    const actors=[];
    const team=room.colleague ? [[floor,...room.colleague],room.partner] : [];
    team.push(...room.staff);
    for (const [id,x,y] of team) {
      const body=[x-6,y-4,12,8];
      const actor={x,y,id,body};
      actors.push(actor);
      solids.push(body);
      targets.push({x,y,id,type:'person',range:27,label:'Talk to '+people[id][0]});
    }
    for (const [x,y,sx,sy,kind] of room.seats) {
      targets.push({x,y,sx,sy,type:'seat',range:23,label:'Sit on the '+kind});
    }
    if (room.coffee) {
      const [x,y]=room.coffee;
      targets.push({x,y,sy:floor===3?242:y,type:'coffee',range:24,label:'Get coffee'});
    }
    if (room.arcade) {
      const [x,y]=room.arcade;
      targets.push({x,y,range:23,type:'arcade',label:'Arcade machine'});
    }
    const [x,y,label,crop,description]=room.exhibit;
    targets.push({x,y,label,crop,description,range:25,type:'inspect'});
    const [px,device,title]=devices[floor];
    // The lamp is already painted on the archive cabinet beside the coffee machine.
    if (device==='light') targets.push({x:px,y:247,sy:236,type:'device',device,label:title,range:23});
    else {
      solids.push([px-12,282,24,6]);
      targets.push({x:px,y:285,type:'device',device,label:title,range:23});
    }
    const [fx,fy,name]=finds[floor];
    if (!found.includes(floor)) targets.push({x:fx,y:fy,type:'find',label:'Pick up '+name,range:16});
    return {floor,actors,solids,targets,room};
  }

  function clear(scene, x, y, marginX = 5, marginY = 3) {
    if (scene.breakRoom==='shop' && (x<62 || x>498 || y<124 || y>296)) return false;
    if (x < 12 || x > (scene.width||560)-12) return false;
    if (!scene.breakRoom && scene.floor === street) return y >= (Math.abs(x-280) <= 27 ? 177 : 189) && y <= 253;
    if (y < 109 || y > 306) return false;
    return !scene.solids.some(([a,b,w,h]) =>
      x+marginX > a && x-marginX < a+w && y+marginY > b && y-marginY < b+h);
  }

  function nearest(scene, player) {
    let selected = null, best = Infinity;
    for (const item of scene.targets) {
      const dx = item.x-player.x, dy = item.y-player.y;
      const distance = Math.hypot(dx,dy);
      if (distance > item.range || distance >= best) continue;
      if (item === desk && player.y < 153) continue;
      if (item === lift && player.y < 197) continue;
      let blocked = false;
      for (let d=2; d<distance-6; d+=2) {
        if (!clear(scene, player.x+dx*d/distance, player.y+dy*d/distance, 0, 0)) {
          blocked = true;
          break;
        }
      }
      if (!blocked) {
        selected = item;
        best = distance;
      }
    }
    return selected;
  }

  // speed scales the walking pace, e.g. 1.6 while Shift is held.
  function move(scene, p, dx, dy, seconds, speed = 1) {
    const length = Math.hypot(dx,dy);
    const distance = length ? Math.min(seconds,0.08)*85*speed : 0;
    const steps = Math.ceil(distance/2);
    let traveled = 0;
    if (length) {
      const horizontal = dx < 0 ? 'left' : 'right';
      const vertical = dy < 0 ? 'up' : 'down';
      if (Math.abs(dx) !== Math.abs(dy) || ![horizontal,vertical].includes(p.dir)) {
        p.dir = Math.abs(dx)>Math.abs(dy) ? horizontal : vertical;
      }
    }
    for (let i=0;i<steps;i++) {
      const x = p.x, y = p.y;
      const nextX = x + distance*dx/(length*steps), nextY = y + distance*dy/(length*steps);
      if (clear(scene,nextX,y)) p.x = nextX;
      if (clear(scene,p.x,nextY)) p.y = nextY;
      traveled += Math.hypot(p.x-x,p.y-y);
    }
    p.running=speed>1 && traveled>0;
    p.stride = traveled ? (p.stride+traveled)%24 : 0;
    if (!scene.breakRoom && scene.floor === street && Math.abs(p.x-280)<=27 && p.y<=180) return 0;
    if (!scene.breakRoom && scene.floor === 0 && Math.abs(p.x-280)<=54 && p.y>=304) return street;
    return null;
  }
  function arrival(floor, from) {
    if (floor === street) return {x:280,y:199,dir:'down',stride:0};
    if (from === street) return {x:280,y:265,dir:'up',stride:0};
    return {x:498,y:212,dir:'left',stride:0};
  }
  return {floors,roles,people,street,map,breakRoom,clear,nearest,move,arrival,finds};
})();
if (typeof module !== 'undefined') module.exports = Studio;
