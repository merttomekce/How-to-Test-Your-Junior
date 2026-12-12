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
    ['Leo', 'Game Designer', 'Welcome to Design! We draw city blocks on the board before we build them. That little park was my first contribution.'],
    ['Ada', 'Producer', 'We plan our week on the wall. The yellow notes are ideas for our Friday play session. Bring one of your own!'],
    ['Owen', 'Build Engineer', 'Hear that hum? That’s our build station. It always gets the best spot by the air conditioner.'],
    ['June', 'Support Lead', 'Welcome to Support! We keep a spare headset for new teammates. You can sit with me on your first call.'],
    ['Kai', 'Technical Artist', 'Artists and programmers share this floor. Pull up a chair and I’ll show you how we make those windows sparkle.'],
    ['Zoe', 'QA Lead', 'Welcome to QA! I keep a notebook for everything that surprises me in a game. Sometimes it’s my favorite part.'],
    ['Sam', 'Project Manager', 'Welcome to Popstar Games! We meet here to review each release. Take a look around, then introduce yourself to your team.'],
    ['Remy', 'Studio Artist', 'First day? Look for the glass doors under the studio sign. Mina has your badge at the front desk.'],
    ['Junior','New hire',''],
    ['Pia','Level Architect','Try tracing both roads on the city model. You can reach the docks through the hills even when the bridge is closed.'],
    ['Ben','Release Planner','Every note here costs someone time. I keep the last slot open in case we need a retest.'],
    ['Noor','Save Archivist','I keep the saves beside the test rigs. Tell me the build and the last completed step and I can find the right file.'],
    ['Dev','Support Trainer','We record walkthroughs in the booth. A good report tells me where to start and exactly what happened next.'],
    ['Iris','Gameplay Programmer','Kai drew the marker. I make sure it comes back when you load a save. We check the two parts separately.'],
    ['Emre','Process Auditor','One successful run tells a story. I look for the same steps in records from more than one mission.']
  ];
  const street = -1;
  const lift = {x:521, y:201, label:'Elevator', type:'lift', range:32};
  const call = {x:473, y:152, label:'Elevator', type:'lift', range:21};
  const door = {x:280, y:182, label:'Enter studio', type:'enter', range:28};
  const exit = {x:280, y:303, label:'Go outside', type:'exit', range:27};
  const desk = {x:280, y:152, label:'Talk to Mina', type:'person', id:0, range:43};
  const rooms = typeof module !== 'undefined' ? require('./interiors.js') : Interiors;
  const cabin = [477,90,82,105];

  function map(floor) {
    const room=rooms[floor];
    if (!room) {
      const actor={x:455,y:212,id:8};
      return {floor,actors:[actor],solids:[[449,208,12,8]],
        targets:[door,{...actor,type:'person',range:27,label:'Talk to Remy'}]};
    }
    const solids=[cabin,...room.islands,
      ...room.wall.map(([left,right,bottom])=>[left,0,right-left,bottom])];
    const targets=[lift,call];
    if (!floor) targets.push(desk,exit);
    if (floor===7) targets.push({x:283,y:142,type:'person',id:7,range:37,label:'Talk to Sam'});
    const actors=[];
    for (const [id,x,y] of room.colleague ? [[floor,...room.colleague],room.partner] : []) {
      const actor={x,y,id};
      actors.push(actor);
      solids.push([x-6,y-4,12,8]);
      targets.push({...actor,type:'person',range:27,label:'Talk to '+people[id][0]});
    }
    if (room.arcade) {
      const [x,y]=room.arcade;
      targets.push({x,y,range:23,type:'arcade',label:'Arcade machine'});
    }
    const [x,y,label,crop,description]=room.exhibit;
    targets.push({x,y,label,crop,description,range:25,type:'inspect'});
    return {floor,actors,solids,targets,room};
  }

  function clear(scene, x, y, marginX = 5, marginY = 3) {
    if (x < 12 || x > 548) return false;
    if (scene.floor === street) return y >= (Math.abs(x-280) <= 27 ? 177 : 189) && y <= 253;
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

  function move(scene, p, dx, dy, seconds) {
    const length = Math.hypot(dx,dy);
    const distance = length ? Math.min(seconds,0.08)*85 : 0;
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
    p.stride = traveled ? (p.stride+traveled)%24 : 0;
    if (scene.floor === street && Math.abs(p.x-280)<=27 && p.y<=180) return 0;
    if (scene.floor === 0 && Math.abs(p.x-280)<=54 && p.y>=304) return street;
    return null;
  }
  function arrival(floor, from) {
    if (floor === street) return {x:280,y:199,dir:'down',stride:0};
    if (from === street) return {x:280,y:265,dir:'up',stride:0};
    return {x:498,y:212,dir:'left',stride:0};
  }
  return {floors,roles,people,street,map,clear,nearest,move,arrival};
})();
if (typeof module !== 'undefined') module.exports = Studio;
