// Local-only storage. Rebuild maps and play back choices instead of serializing live scenes.
const Session=(()=>{
  const slot='popstar.day.v1', preferences='popstar.settings.v1';
  const defaults={sound:true,volume:75,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,
    music:true,ambience:true,large:false,layout:'WASD',interact:'E',run:'Shift'};
  let available=true, last;
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch (error) { if (!(error instanceof SyntaxError)) available=false; return null; }
  }
  function write(key,value) {
    try { localStorage.setItem(key,value); }
    catch { available=false; }
  }
  const settings={...defaults}, stored=read(preferences);
  for (const key of ['sound','reduced','large','music','ambience']) if (typeof stored?.[key]==='boolean') settings[key]=stored[key];
  for (const [key,choices] of Object.entries({layout:['WASD','IJKL'],interact:['E','Q'],run:['Shift','Space'],volume:[0,25,50,75,100]})) {
    if (choices.includes(stored?.[key])) settings[key]=stored[key];
  }
  function floorMap(floor,age=0,found=[]) {
    const scene=Studio.map(floor,found);
    Life.prepare(scene,age);
    for (const station of Missions.units.get(floor)?.stations||[]) scene.targets.push({...station,type:'station'});
    return scene;
  }
  function carry(name) {
    const previous=last?JSON.parse(last):read(slot);
    return name && previous?.name===name ? previous.career : null;
  }
  function save(state) {
    if (!state.name) return;
    const {name,player,role,scene,story,visited,met,briefed,recycled,jobs,meal,can}=state;
    const {id,x,y,dir,coffee,seat}=player;
    const {scores,helped}=Progress.read(state);
    const json=JSON.stringify({name,id,x,y,dir,coffee,career:{scores,helped},reviewed:!!state.reviewed,assessing:!!story?.assessing,seat:player.working?-1:scene.targets.indexOf(seat),
      elapsed:Math.floor(state.elapsed),age:(scene.office||scene).routine?.age,day:state.day,explore:state.explore,
      floor:scene.floor,room:scene.breakRoom,origin:scene.origin,washNeeded:scene.washNeeded,
      badge:Studio.roles.indexOf(role),visited:[...visited],met:[...met],briefed:[...briefed],
      recycled:[...recycled],jobs:[...jobs],meal,can,unit:story?.unit.floor,
      path:story?.history.map(({id,label,submission})=>submission ? [id,label,submission] : [id,label])});
    if (available && json!==last) write(slot,json);
    last=json;
  }
  function load() {
    const record=last?JSON.parse(last):read(slot);
    if (!record) return null;
    try {
      const {name,id,x,y,dir,coffee,seat,floor,room,origin,washNeeded,badge,unit,path,meal,can}=record;
      if (typeof name!=='string'||!name.trim()||![16,17].includes(id)||
          !Number.isInteger(floor)||floor< -1||floor>7||![x,y].every(Number.isFinite)) return null;
      const role=Studio.roles[badge]||null;
      if (badge!==-1 && !role) return null;
      const elapsed=Number.isFinite(record.elapsed)?Math.max(0,record.elapsed):0;
      const explore=Explore.create(record.explore);
      const office=floorMap(floor,Number.isFinite(record.age)?record.age:0,explore.found);
      if (room && (!origin || !Studio.clear(office,origin.x,origin.y))) return null;
      const scene=room?{...Studio.breakRoom(floor,room),office,origin,washNeeded}:office;
      // An older save may be standing exactly where the new cabinet was added.
      const device=scene.targets.find(t=>t.type==='device');
      let py=y;
      if (!record.explore && device && Math.abs(device.x-x)<17 && Math.abs(device.y-y)<6) py=273;
      // Older saves can land inside a new display or café table. Return to the aisle.
      if ((room==='shop'||room==='cafe') && !Studio.clear(scene,x,y)) py=206;
      if (!Studio.clear(scene,x,py)) return null;
      const player={id,x,y:py,dir,coffee:coffee===true?'filter':['filter','latte','espresso'].includes(coffee)?coffee:false,stride:0};
      if (scene.targets[seat]?.type==='seat') player.seat=scene.targets[seat];
      const story=unit==null?null:Missions.begin(unit,role[0],name);
      if (unit!=null && !story) return null;
      for (const [node,label,submission] of path||[]) {
        if (story.node.id!==node || !story.choose(story.node,story.node.options.findIndex(o=>o.label===label),submission)) return null;
      }
      if (story?.node.worksheet) story.assessing=!!record.assessing;
      const jobs=new Map(record.jobs);
      for (const job of jobs.values()) if (!Studio.people[job.owner] || !Office[job.floor]) return null;
      return {name,player,scene,role,story,career:record.career,reviewed:!!record.reviewed,meal,can,jobs,elapsed,explore,day:Daily.create(record.day,id),visited:new Set(record.visited),
        met:new Set(record.met),briefed:new Set(record.briefed),recycled:new Set(record.recycled)};
    } catch { return null; } // A stale choice or map must not prevent starting a new day.
  }
  return {settings,save,load,carry,floorMap,get available(){return available},
    saveSettings(){write(preferences,JSON.stringify(settings))}};
})();
