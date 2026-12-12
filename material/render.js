const View = (() => {
  const canvas = document.querySelector('#world');
  const ctx = canvas.getContext('2d', {alpha:false});
  const backgrounds = ['street2',...Interiors.map(room=>room.image)].map(name => {
    const img = new Image();
    img.src = 'art/pixel/'+name+'.png';
    return img;
  });
  const ready = Promise.all([...backgrounds.map(img=>img.decode()),Cast.ready,document.fonts.load('20px Popstar')]);
  // Keep scenery at canvas resolution while sprites stay on the world pixel grid.
  const scale=3;
  const mapCanvas = document.createElement('canvas');
  mapCanvas.width=560*scale;
  mapCanvas.height=315*scale;
  const paint=mapCanvas.getContext('2d',{alpha:false});
  paint.imageSmoothingQuality='high';
  let cachedFloor;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ink = '#271c3b';
  const gold = '#ffda43';
  const clamp = (v,min,max)=>Math.min(max,Math.max(min,v));
  const rect = (x,y,w,h,color)=>{
    ctx.fillStyle=color;
    ctx.fillRect(x,y,w,h);
  };
  function detail(target,floor,[x,y,w,h]) {
    const image=backgrounds[floor+1];
    const sx=image.naturalWidth/560, sy=image.naturalHeight/315;
    target.width=Math.round(w*sx);
    target.height=Math.round(h*sy);
    target.getContext('2d').drawImage(image,x*sx,y*sy,w*sx,h*sy,0,0,target.width,target.height);
  }

  function drawPerson(actor,time,isHero,badge) {
    const x=Math.round(actor.x), y=Math.round(actor.y);
    const id=isHero?9:actor.id;
    const step=Math.floor((actor.stride||0)/6);
    const blink=!reduced && (time+id*.47)%3.9<.14;
    const breath=!reduced && step===0 && (time+id*.33)%2.6<1.25 ? 1 : 0;
    rect(x-10,y-3,20,4,'#43224650');
    rect(x-7,y+1,14,1,'#43224642');
    const sprite=Cast.sprite(id,actor.dir||'down',step,blink,isHero&&badge);
    ctx.drawImage(sprite,0,0,26,29,x-13,y-40+breath,26,29);
    ctx.drawImage(sprite,0,29,26,11,x-13,y-11,26,11);
  }
  function indicator(x,y,time) {
    // A small brass marker leaves the architectural landmarks visible.
    y+=reduced?0:Math.round(1.5*Math.sin(time*3.6));
    for(let i=-7;i<=7;i++) {
      const r=7-Math.abs(i);
      rect(x-r-1,y+i-7,2*r+3,1,ink);
      if (r) rect(x-r,y+i-7,2*r+1,1,i<0?'#ffe99b':'#ffa63c');
    }
    rect(x-1,y-11,2,5,ink);
    rect(x-1,y-5,2,2,ink);
  }

  function sparkle(x,y,t) {
    const r=Math.round(2.4*Math.sin(t));
    if (r<1) return;
    rect(x-r,y,2*r+1,1,'#fff5ba');
    rect(x,y-r,1,2*r+1,'#fffce0');
  }
  function ambience(floor,t) {
    if (reduced) return;
    if (floor===-1) {
      breeze(t);
    } else if (floor===0) {
      sparkle(227,106,t*2);
      sparkle(243,47,t*1.6+1);
    } else if (floor===1 || floor===7) {
      // Water in the city model and the real harbor outside the executive office.
      const left=floor===1?278:299, top=floor===1?121:51;
      for(let i=0;i<22;i++) {
        const x=left+i*17%40;
        const y=top+i*11%8;
        const w=Math.round(3*Math.sin(i*37+t*2.5));
        if (w>0) rect(x,y,w,1,'#fff6bba0');
      }
    } else if (floor===2) {
      const a=t*Math.PI/30;
      for(let r=0;r<11;r++) rect(282+Math.round(Math.sin(a)*r),17-Math.round(Math.cos(a)*r),1,1,'#b53d25');
    } else if (floor===3) {
      const tick=Math.floor(t*3);
      for (const x of [43,89,135]) {
        for (const y of [58,68,78,89,99]) {
          const k=(x*y+tick*7)%11;
          if (k<6) rect(x+k*2,y,2,1,k===2?gold:'#54fef0');
        }
      }
    } else if (floor===4) {
      // Steam from the coffee bar.
      for(let i=0;i<3;i++) {
        const p=(t*.55+i/3)%1;
        rect(384+Math.round(Math.sin(p*8)*2),99-Math.round(11*p),2,2,'#fff8d78c');
      }
    } else if (floor===5) {
      for(const y of [125,132]) {
        const a=t*4;
        for(let i=0;i<3;i++) {
          const phi=a+i*2*Math.PI/3;
          rect(168+Math.round(2*Math.cos(phi)),y+Math.round(2*Math.sin(phi)),1,1,'#dcffff');
        }
      }
    } else if (floor===6) {
      sparkle(87,264,t*1.4);
      sparkle(359,95,t*1.7+2);
    }
  }

  function breeze(time) {
    if (reduced) return;
    for (let i=0;i<6;i++) {
      const t=(time+i*3.7)%11;
      const x=Math.floor((i*203+t*14+Math.sin(t*3)*5)%580)-10;
      const y=Math.floor(86+t*16+i%3*8);
      if (x>146 && x<410 && y<170) continue;
      rect(x,y,3,2,i%2?'#f49d2f':'#bfcd3e');
      rect(x+Math.round(Math.sin(t*5)*2),y-1,2,1,'#fff095');
    }
    for (const [x,y] of [[206,89],[106,58],[379,126],[483,149]]) sparkle(x,y,time*2+x);
  }
  function render(state,time) {
    const {scene,player,role,met}=state;
    const floor=scene.floor;
    const x=clamp(Math.round(player.x-256),0,48);
    const y=floor===-1 ? clamp(Math.round(player.y-167),0,27)
      : clamp(Math.round((player.y-225)/3),0,27);
    ctx.setTransform(scale,0,0,scale,-scale*x,-scale*y);
    if (cachedFloor!==floor) {
      paint.drawImage(backgrounds[floor+1],0,0,mapCanvas.width,mapCanvas.height);
      cachedFloor=floor;
    }
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(mapCanvas,0,0,560,315);
    ambience(floor,time);
    const seated=scene.room?.seated;
    if (seated) {
      // The desk edge occludes the seated colleague, not the player's sprite.
      ctx.save();
      ctx.beginPath();
      ctx.rect(seated.x-14,seated.edge-40,28,40);
      ctx.clip();
      drawPerson({x:seated.x,y:seated.edge+14,id:seated.id},time,false,false);
      ctx.restore();
    }
    const actors=[player,...scene.actors];
    actors.sort((a,b)=>a.y-b.y);
    for (const actor of actors) drawPerson(actor,time,actor===player,!!role);
    if (floor===-1 && !role && player.y>205) indicator(280,168,time);
    if (floor===0 && !role) indicator(280,78,time);
    if (floor===0 && role && !met.has(role[1]) && !state.marker) indicator(521,151,time);
    if (state.marker) {
      const {x,y,type}=state.marker;
      if (type==='person' && seated) indicator(seated.x,seated.edge-28,time);
      else indicator(x,y-(type==='person'?44:type==='lift'?50:7),time);
    } else if (floor>0 && !met.has(floor)) {
      if (seated) indicator(seated.x,seated.edge-28,time);
      else indicator(scene.actors[0].x,scene.actors[0].y-44,time);
    }
  }
  return {ready,render,detail};
})();
