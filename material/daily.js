// Optional office activities never gate movement or mission choices.
const Daily=(()=>{
  const items={
    filter:{name:'Filter coffee',price:0,energy:8},
    espresso:{name:'Espresso',price:3,energy:16},
    latte:{name:'Latte',price:5,energy:24},
    cookie:{name:'Apple cookie',price:2,energy:10},
    sandwich:{name:'Cheese sandwich',price:7,energy:35},
    salad:{name:'Salad',price:6,energy:30}
  };
  const decor={plant:'Potted fern',lamp:'Desk lamp',books:'Books',frame:'Studio postcard'};
  const seats=[null,130,245,282,194,281,140];
  function create(saved={},playerId) {
    const safe=n=>Number.isFinite(n)?Math.max(0,n):0;
    return {energy:Math.min(100,safe(saved.energy??80)),credits:Math.floor(safe(saved.credits??24)),
      wardrobe:typeof Wardrobe==="undefined"?undefined:Wardrobe.restore(saved.wardrobe,playerId),
      paid:!!saved.paid,rosieGift:!!saved.rosieGift,cookies:Math.floor(safe(saved.cookies)),cards:Array.isArray(saved.cards)?saved.cards:[],
      friends:saved.friends||{},desk:['plant',null,'lamp'].map((item,i)=>{
        const value=saved.desk?.[i];
        return value===null||Object.hasOwn(decor,value)?value:item;
      })};
  }
  function seat(state) {
    const {scene,role}=state;
    if (!role || scene.breakRoom || role[1]!==scene.floor) return null;
    return scene.targets.find(t=>t.type==='seat' && t.x===seats[scene.floor]);
  }
  function gain(day,amount) {
    day.energy=Math.min(100,Math.max(0,day.energy+amount));
  }
  function tick(state,distance,dt) {
    const {day,player,elapsed}=state;
    gain(day,player.seat?dt*3:-distance*(player.running ? .006 : .0025));
    if (!day.paid && elapsed>=360) {
      day.credits+=12;
      day.paid=true;
    }
  }
  function buy(state,key) {
    const {day,player}=state;
    const item=items[key];
    if (!item || day.credits<item.price) return false;
    if (key==='cookie') day.cookies++;
    else if (key==='sandwich'||key==='salad') {
      if (state.meal) return false;
      state.meal='a '+item.name.toLowerCase();
      state.can=true;
      gain(day,item.energy);
    } else {
      if (player.coffee) return false;
      player.coffee=key;
      player.sip=0;
    }
    day.credits-=item.price;
    return true;
  }
  function bond(day,id,action) {
    const record=day.friends[id]??={};
    if (record[action]) return false;
    if (action==='gift') {
      if (!day.cookies) return false;
      day.cookies--;
    }
    record[action]=true;
    return true;
  }
  function rank(day,id) {
    const friend=day.friends[id];
    return ['Met','Friendly','Close friend'][Number(!!friend?.chat)+Number(!!friend?.gift)];
  }
  function place(day,slot,item) {
    if (item==='frame'&&!day.cards.length) return;
    if (item) {
      const old=day.desk.indexOf(item);
      if (old>=0) day.desk[old]=day.desk[slot];
    }
    day.desk[slot]=item;
  }
  return {items,decor,create,seat,gain,tick,buy,bond,rank,place};
})();
if (typeof module!=='undefined') module.exports=Daily;
