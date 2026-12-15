// Stable item IDs are stored with the day's wallet. The first item resets a slot.
const Wardrobe=(()=>{
  const catalog={
    coat:['Tops',[
      ['studio','Studio teal',0],
      ['vice','Sunset Bypass',4,['#ce487a','#ffb777','#742f65'],'Five stars for parallel parking.'],
      ['dust','Last Train West',5,['#a34a31','#ffbd5a','#58283a'],'One more job before the orchard.'],
      ['portal','Paired Doors',3,['#4360c1','#80eaff','#292c68'],'The cake is in the other break room.'],
      ['moss','Extra Life',3,['#48844e','#bfe359','#224856'],'Found under a very large mushroom.'],
      ['polo','Fairway polo',2,['#f3c66a','#fff3c1','#b96b4d']],
      ['stripe','Pier knit',3,['#345b97','#84dbec','#292b59']],
      ['vest','Field vest',3,['#597347','#acc974','#314439']],
      ['tee','Arcade tee',2,['#48385d','#9262ba','#2b2343']],
      ['flannel','Cabin flannel',3,['#bc4543','#ff8b59','#5f273b']],
      ['jersey','Away jersey',2,['#178891','#6cf7bf','#24496b']],
      ['suit','Velvet blazer',4,['#522853','#ad5984','#321d3d']]
    ]],
    bottom:['Bottoms',[
      ['denim','Studio jeans',0],
      ['cargo','Trail cargo',3,['#52623e','#aeb567','cargo']],
      ['short','Board shorts',2,['#2390a1','#7af4eb','short']],
      ['pleat','Berry pleats',3,['#a83b67','#fc89a4','skirt']],
      ['track','Relay pants',2,['#3c3570','#ffbc4e','stripe']],
      ['chino','Sand chinos',2,['#b68151','#ffdb91','cuff']],
      ['tartan','Highland kilt',3,['#236060','#85de97','skirt']],
      ['ripped','Faded denim',3,['#457cbb','#a9defa','rip']],
      ['bike','Bike shorts',2,['#482859','#f677c8','short']],
      ['sail','Sailor flares',3,['#9e9bbc','#fff8da','flare']],
      ['utility','Tool pockets',3,['#995435','#ffc453','cargo']],
      ['disco','Disco bells',3,['#6e43ac','#ee93ff','flare']]
    ]],
    shoe:['Shoes',[
      ['kicks','Studio reds',0],
      ['hike','Hiking boots',3,['#91452d','#ffb34a','boot']],
      ['mint','Mint runners',2,['#168b8d','#6effda','sport']],
      ['loaf','Loafers',2,['#40253d','#ffd166','low']],
      ['rain','Rain boots',3,['#f79425','#fff05a','boot']],
      ['skate','Skate highs',2,['#7041b1','#fab3ff','high']],
      ['court','Court whites',2,['#fff8df','#5bb6fc','sport']],
      ['sandals','Sun sandals',1,['#9c563e','#ffbe6e','open']],
      ['punk','Night boots',3,['#302d49','#e66294','boot']],
      ['ruby','Ruby flats',2,['#e63260','#ffb995','low']],
      ['retro','Retro highs',2,['#265a97','#ffdf67','high']],
      ['lime','Lime sprint',2,['#38723e','#c8ff53','sport']]
    ]],
    hat:['Hats',[
      ['bare','No hat',0],['cap','Rookie cap',2,'cap'],['wool','Snow day',2,'wool'],
      ['beret','Left bank',2,'beret'],['brim','Prairie sun',2,'brim'],['bucket','Rain check',2,'bucket']
    ]],
    neck:['Neckwear',[
      ['plain','No neckwear',0],['scarf','Ember scarf',2,'scarf'],['bow','Bow tie',1,'bow'],
      ['tie','Ocean tie',1,'tie'],['charm','Sun pendant',1,'charm'],['wrap','Mint wrap',2,'wrap']
    ]],
    pack:['Bags',[
      ['school','Studio pack',0],['lightpack','No bag',0,'off'],
      ['canvas','Canvas pack',2,['#ab6247','#ffe0a4']],
      ['reef','Reef pack',2,['#226786','#62e5cb']],
      ['violet','Plum pack',2,['#703572','#ffa7da']],
      ['signal','Signal pack',2,['#32314b','#ff754c']]
    ]],
    cut:['Haircuts',[
      ['original','First day',0],['bun','Orbit knot',2,'bun'],
      ['bob','Vinyl bob',2,'bob'],['crop','Short circuit',2,'crop'],
      ['braid','Twin braids',2,'braid'],['crest','Voltage crest',2,'crest'],
      ['puffs','Cloud puffs',2,'puffs'],['wave','Side sweep',2,'wave'],
      ['mane','Long layers',2,'mane'],['curl','Soft curls',2,'curl'],
      ['tail','High pony',2,'tail'],['fringe','Blunt fringe',2,'fringe']
    ]],
    extra:['Accessories',[
      ['none','No accessory',0],['glasses','Proofreader frames',1,'glasses'],
      ['phones','Night radio',2,'phones'],
      ['shade','Daybreak shades',2,'shade'],['star','Star clip',1,'star'],
      ['hoop','Gold hoops',1,'hoop'],['visor','Neon visor',2,'visor'],
      ['mask','Street mask',1,'mask'],['rose','Rose pin',1,'rose'],
      ['patch','Deckhand patch',1,'patch'],['stud','Ice drops',1,'stud'],
      ['band','Sprint band',1,'band']
    ]],
    hair:['Hair color',[
      ['natural','Original',0],['ink','Midnight',0,['#242036','#504975']],
      ['amber','Copper',0,['#943e26','#ff9c47']],['ice','Frost',0,['#77739b','#ede5ff']],
      ['berry','Mulberry',0,['#76276c','#f172af']],['surf','Lagoon',0,['#165969','#47daca']],
      ['honey','Honey',0,['#c88029','#ffe693']],['sage','Sage',0,['#47775c','#b3ec96']],
      ['lilac','Lilac',0,['#8354ac','#dfacff']],['cherry','Cherry',0,['#a62942','#ff6973']],
      ['latte','Chestnut',0,['#704331','#ce9160']],['sky','Sky blue',0,['#385bad','#89dafa']]
    ]],
    skin:['Skin tone',[
      ['base','Original',0],['deep','Deep',0,['#703d33','#492539','#a25148']],
      ['brown','Rich brown',0,['#a75840','#703438','#c16855']],
      ['tan','Tan',0,['#cb8053','#975044','#e38a69']],
      ['warm','Warm beige',0,['#efab77','#b76353','#ef8569']],
      ['light','Light',0,['#ffe0ba','#d28c73','#ffad99']]
    ]]
  };
  const patches={
    polo:['WWcccWW','.WWcWW.','...W...','...d...'],
    stripe:['WWWWWWW','ccccccc','WWWWWWW','ccccccc','WWWWWWW'],
    vest:['LddWddL','LLdWdLL','ddcWcdd','YYcWcYY','ddcWcdd'],
    tee:['.CC.CC.','CCCCCCC','CCCCCCC','.CCCCC.','..CCC..','...C...'],
    flannel:['dLddLdd','LLLLLLL','dLddLdd','dLddLdd','LLLLLLL'],
    jersey:['WWWWWWW','ccWcccW','ccWcccW','ccWcccW','ccWcccW'],
    suit:['LWWYWWL','cLWRWLc','ccLRLcc','cccYccc','cccdccc'],
    vice:['.YY..','YYYY.','OOOOO','ccccc','LLcLL'],
    dust:['W.....W','LW...WL','dLWWWLd','..dYd..','...Y...'],
    portal:['.CCC.','C...C','C...C','.OOO.'],
    moss:['.RRR.','RWRWR','RRRRR','.WWW.','.W#W.']
  };
  const cutsByPlayer={
    16:['bun','bob','braid','puffs','mane','tail'],
    17:['crop','crest','wave','curl','fringe']
  };
  // Crown accessories share space with hats. Glasses and earrings can stay.
  const onCrown=extra=>['band','star','rose','phones'].includes(extra);
  function tryPiece(worn,slot,id) {
    const next={...worn,[slot]:id};
    if (slot==='hat' && id!=='bare' && onCrown(next.extra)) next.extra='none';
    if (slot==='extra' && onCrown(id)) next.hat='bare';
    return next;
  }
  function restore(saved,playerId) {
    const owned=[], worn={};
    for (const [slot,[,items]] of Object.entries(catalog)) {
      for (const [id,,price] of items) {
        if (price && !(Array.isArray(saved?.owned) && saved.owned.includes(id))) continue;
        if (price) owned.push(id);
        // Preserve old purchases, but only equip a cut drawn for this player.
        if (slot==='cut' && price && cutsByPlayer[playerId] && !cutsByPlayer[playerId].includes(id)) continue;
        if (saved?.worn?.[slot]===id) worn[slot]=id;
      }
    }
    // The original catalog kept the rookie cap in the accessory slot.
    if (!worn.hat && saved?.worn?.extra==='cap' && owned.includes('cap')) worn.hat='cap';
    if (worn.hat && worn.hat!=='bare' && onCrown(worn.extra)) worn.extra='none';
    return {owned,worn};
  }
  function look({worn}) {
    const result={}, ids=[];
    for (const [slot,[,items]] of Object.entries(catalog)) {
      const item=items.find(([id])=>id===worn[slot]) || items[0];
      result[slot]=item[3];
      ids.push(item[0]);
    }
    return Object.values(result).some(Boolean)?{...result,top:worn.coat,shortSleeves:['tee','polo','jersey'].includes(worn.coat),patch:patches[worn.coat],key:ids.join('-')}:null;
  }
  // The counter shows everything. Each rail offers a smaller edit of the same catalog.
  const rails={
    All:null,
    Men:['vice','dust','polo','vest','flannel','suit','cargo','chino','track','utility','hike','loaf','court','retro','cap','brim','tie','bow','canvas','signal'],
    Women:['portal','stripe','polo','jersey','suit','flannel','pleat','bike','sail','ripped','disco','ruby','punk','mint','sandals','beret','wool','wrap','charm','violet','reef'],
    Kids:['moss','tee','jersey','stripe','short','track','tartan','rain','skate','lime','bucket','cap','scarf','bow','reef','violet']
  };
  function inventory({owned,worn}) {
    return Object.entries(catalog).flatMap(([slot,[title,items]])=>{
      const names=items.filter(([id])=>owned.includes(id))
        .map(([id,name])=>name+(id===worn[slot]?' · wearing':''));
      return names.length?[[title,names.join(' / ')]]:[];
    });
  }
  function showSprites(id,badge,preview) {
    const canvas=document.getElementById('sprite-look');
    const ctx=canvas.getContext('2d');
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#55315855';
    ['down','right','up'].forEach((dir,i)=>{
      const x=6+i*33;
      ctx.fillRect(x+3,41,20,2);
      ctx.drawImage(Cast.sprite(id,dir,0,false,badge,false,'',preview),x,2);
    });
  }
  function open(state,show,close,rail='All',initialSlot='coat') {
    const {day,player}=state, {owned,worn}=day.wardrobe;
    let draft={...worn};
    function browse(slot,focus) {
      const [title,all]=catalog[slot];
      const shared=['hair','skin','cut','extra'].includes(slot);
      const items=all.filter(([id],i)=>slot==='cut' ? !i || cutsByPlayer[player.id].includes(id) :
        !i || shared || !rails[rail] || rails[rail].includes(id) || id===draft[slot]);
      const selected=items.find(([id])=>id===draft[slot])||items[0];
      const [id,name,,,note]=selected;
      const changes=Object.entries(catalog).flatMap(([key,[,list]])=>{
        const item=list.find(([value])=>draft[key]===value);
        return item && item[0]!== (worn[key]||list[0][0])?[item]:[];
      });
      const cost=changes.reduce((sum,[key,,price])=>sum+(owned.includes(key)?0:price),0);
      const preview=look({worn:draft});
      function equip() {
        if (day.credits<cost || !changes.length) return;
        day.credits-=cost;
        for (const [key,,price] of changes) if (price && !owned.includes(key)) owned.push(key);
        Object.assign(worn,draft);
        Cast.portrait(document.getElementById('hero'),player.id,false,preview);
        browse(slot);
      }
      const sections=Object.keys(rails).map(label=>[label,()=>{
        rail=label;
        browse('coat',label);
      }]);
      const tabs=Object.entries(catalog).map(([key,[label]])=>[label,()=>browse(key,label)]);
      const tiles=items.map(([key,label,value])=>[label,()=>{
        draft=tryPiece(draft,slot,key);
        browse(slot,label);
      },null,key===(worn[slot]||all[0][0])?'Wearing':owned.includes(key)?'Owned':value?value+' cr':'Free']);
      const summary=changes.length?changes.map(item=>item[1]).join(' + '):note||'Try on a few pieces together.';
      show('style',9,'Hem Club · '+day.credits+' cr / '+title,name,summary,[
        ...sections,...tabs,...tiles,
        ['Reset',()=>{draft={...worn};browse(slot)},null,null,!changes.length],
        [!changes.length?'Wearing':cost?'Buy & wear':'Wear',equip,null,
          cost>day.credits?'Need '+(cost-day.credits)+' cr more':changes.length?cost+' cr':null,!changes.length||cost>day.credits],
        ['Done',close]
      ]);
      const buttons=[...document.querySelectorAll('#contents button')];
      const mark=(button,kind,selected)=>{
        button.className=kind;
        button.setAttribute('aria-pressed',String(selected));
      };
      sections.forEach(([label],i)=>mark(buttons[i],'rail',label===rail));
      tabs.forEach(([label],i)=>mark(buttons[sections.length+i],'category',label===title));
      const offset=sections.length+tabs.length;
      items.forEach(([key],i)=>{
        const button=buttons[offset+i];
        mark(button,'piece',key===id);
        const icon=document.createElement('canvas');
        const sample=tryPiece(draft,slot,key);
        if (['hair','cut','skin'].includes(slot)) {
          delete sample.hat;
          delete sample.extra;
        }
        if (slot==='shoe') delete sample.bottom;
        if (slot==='coat') delete sample.neck;
        Portrait.swatch(icon,player.id,look({worn:sample}),slot);
        button.prepend(icon);
      });
      const chosen=buttons[offset+items.indexOf(selected)];
      (buttons.find(b=>b.textContent===focus)||chosen).focus({preventScroll:true});
      Cast.portrait(document.getElementById('speaker'),player.id,true,preview);
      const canvas=document.getElementById('detail');
      canvas.hidden=false;
      Portrait.figure(canvas,player.id,preview);
      showSprites(player.id,!!state.role,preview);
    }
    browse(initialSlot);
  }
  return {restore,look,open,inventory};
})();
