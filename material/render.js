const View = (() => {
  const canvas = document.querySelector('#world');
  const ctx = canvas.getContext('2d', {alpha:false});
  const backgrounds={};
  const names=['studio-street',...Interiors.map(room=>room.image),'facilities','hem-club','cafe'];
  const load=index=>Art.load('art/pixel/'+names[index]+'.png').then(img=>backgrounds[index]=img);
  const startup=load(0);
  const ready=startup.then(()=>{
    document.fonts?.load('20px Popstar').catch(console.warn);
    const art=[Cast.ready,Art.load('art/desk-items.png').then(img=>decor=img)];
    // On the web, download room backgrounds only on first visit.
    if (location.protocol==='file:') art.push(...names.slice(1).map((_,i)=>load(i+1)));
    return Promise.allSettled(art);
  },()=>[]); // The startup handler in game.js reports a missing street.
  let decor, waiting=false;
  const roomImages={restroom:9,shop:10,cafe:11};
  function prepare(scene) {
    const index=roomImages[scene.breakRoom]??scene.floor+1;
    if (backgrounds[index]) return true;
    if (!waiting) {
      waiting=true;
      loadStatus('Opening '+document.getElementById('location').textContent+'…');
      const slow=setTimeout(()=>loadStatus('Still loading this room…',true),15000);
      load(index).then(()=>{
        waiting=false;
        loadStatus('');
      },()=>loadStatus('Could not load this room. Check your connection.',true))
        .finally(()=>clearTimeout(slow));
    }
    return false;
  }
  // Keep scenery at canvas resolution while sprites stay on the world pixel grid.
  const scale=3;
  const mapCanvas = document.createElement('canvas');
  mapCanvas.width=560*scale;
  mapCanvas.height=315*scale;
  const paint=mapCanvas.getContext('2d',{alpha:false});
  let cachedFloor;
  let reduced, cameraScene, cameraX, cameraY, cameraTime=0;
  const ink = '#271c3b';
  const gold = '#ffda43';
  const clamp = (v,min,max)=>Math.min(max,Math.max(min,v));
  const rect = (x,y,w,h,color)=>{
    ctx.fillStyle=color;
    ctx.fillRect(x,y,w,h);
  };
  function detail(target,floor,[x,y,w,h]) {
    const image=backgrounds[floor+1];
    if (!image) {
      target.width=target.height=1;
      const mode=target.closest('dialog')?.dataset.mode;
      return load(floor+1).then(()=>{
        if (target.width===1 && target.closest('dialog')?.dataset.mode===mode) detail(target,floor,[x,y,w,h]);
      }).catch(console.warn);
    }
    const sx=image.naturalWidth/560, sy=image.naturalHeight/315;
    target.width=Math.round(w*sx);
    target.height=Math.round(h*sy);
    target.getContext('2d').drawImage(image,x*sx,y*sy,w*sx,h*sy,0,0,target.width,target.height);
  }

  function drawPerson(actor,time,isHero,badge,onBreak=false,look) {
    const x=Math.round(actor.seat?.sx??actor.x), y=Math.round(actor.seat?.sy??actor.y);
    const id=actor.id;
    const step=Math.floor((actor.stride||0)/6);
    const blink=!reduced && (time+id*.47)%3.9<.14;
    const breath=!reduced && step===0 && (time+id*.33)%2.6<1.25 ? 1 : 0;
    rect(x-10,y-3,20,4,'#43224650');
    rect(x-7,y+1,14,1,'#43224642');
    let pose='';
    const phase=(time+id*3.7)%17;
    if (!reduced && !actor.stride && !actor.coffee && !(actor.sip>time) && !actor.seat) {
      if (isHero) {
        const idle=(actor.idle||0)%21;
        if (idle>5 && idle<7) pose='watch';
        if (idle>10 && idle<13) pose='phone';
        if (idle>17 && idle<18.5) pose='stretch';
      } else if (!onBreak && id!==8) {
        if (phase<3) pose='call';
        if (phase>7 && phase<11) pose=Math.floor(time*6)%2?'type':'tap';
      }
    }
    const facing=actor.seat||pose?'down':actor.dir||'down';
    const sprite=Cast.sprite(id,facing,step%4,blink,isHero&&badge,!!actor.running && !reduced,pose,look);
    const offset=actor.seat?6:0;
    ctx.drawImage(sprite,0,0,26,29,x-13,y-40+offset+breath,26,29);
    if (actor.seat && look && (look.shoe||look.bottom)) {
      ctx.drawImage(sprite,0,29,26,11,x-13,y-6,26,7);
    } else if (actor.seat) {
      for (const dx of [-7,1]) {
        rect(x+dx,y-6,6,6,ink);
        rect(x+dx+1,y-6,4,4,'#596a96');
        rect(x+dx,y-2,6,3,ink);
        rect(x+dx+1,y-1,4,1,'#fff1cd');
      }
    } else ctx.drawImage(sprite,0,29,26,11,x-13,y-11,26,11);
    if (actor.coffee || actor.sip>time || onBreak) {
      const cx=x+(actor.dir==='left' && !actor.seat?-9:5);
      const cy=y-17+offset-(actor.sip>time || (onBreak && time%3<1.3)?6:0);
      rect(cx,cy,7,8,ink);
      rect(cx+1,cy+1,5,6,'#ffe9bf');
      rect(cx+1,cy+3,5,2,'#d47240');
      rect(cx-1,cy,9,2,ink);
      rect(cx,cy,7,1,'#fffdeb');
      if (!reduced) rect(cx+3+Math.round(Math.sin(time*6)),cy-4,1,3,'#fff6ddbd');
    }
  }
  // Source rectangles in the transparent office atlas. World sizes are measured at the base.
  const sprites={
    plant:[10,18,346,330], lamp:[409,7,286,342], books:[721,54,347,290], frame:[1102,40,329,298],
    water:[81,365,201,351], tv:[364,393,347,297], printer:[720,396,350,294], radio:[1078,380,361,308],
    light:[43,736,275,337], recycle:[395,737,286,324], coffee:[722,723,333,347], cabinet:[1086,743,351,319]
  };
  function prop(c,key,x,y,width,height) {
    if (!decor) return;
    const [sx,sy,w,h]=sprites[key];
    height??=width*h/w;
    c.save();
    c.imageSmoothingEnabled=true;
    c.imageSmoothingQuality='high';
    c.fillStyle='#351c3966';
    c.beginPath();
    c.ellipse(x+1,y-.4,width*.45,Math.max(1,width*.09),0,0,Math.PI*2);
    c.fill();
    c.drawImage(decor,sx,sy,w,h,x-width/2,y-height,width,height);
    c.restore();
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
  function hallSign(label,right,cameraX) {
    const w=label==='WC'?27:43;
    const x=cameraX+(right?canvas.width/scale-3-w:3), y=197;
    rect(x+2,y+2,w,17,'#2b1d344f');
    rect(x,y,w,17,ink);
    rect(x+1,y+1,w-2,15,'#f7bf61');
    rect(x+2,y+2,w-4,13,'#373456');
    ctx.save();
    ctx.fillStyle='#fff1c2';
    ctx.font='7px Popstar';
    ctx.textAlign='center';
    ctx.fillText(label,x+Math.floor(w/2)+(right?-4:4),y+11,w-13);
    ctx.restore();
    for (let i=-3;i<=3;i++) rect(x+(right?w-6:5)+(right?-1:1)*Math.abs(i),y+8+i,2,1,gold);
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
  function daylight(scene,seconds) {
    const hour=Life.minutes(seconds)/60;
    const evening=clamp((hour-15)/4,0,1);
    const warm=clamp((12-hour)/3,0,1)+Math.max(0,1-Math.abs(hour-17)/2);
    ctx.save();
    if (evening) {
      ctx.globalAlpha=evening*(scene.floor<0 ? .36 : .21);
      rect(0,0,scene.width||560,315,'#34245e');
    }
    if (warm) {
      const light=ctx.createLinearGradient(0,0,490,220);
      light.addColorStop(0,'#ffb456');
      light.addColorStop(1,'#ffd78800');
      ctx.globalAlpha=warm*.23;
      rect(0,0,scene.width||560,315,light);
    }
    ctx.restore();
  }
  function particles(scene,t) {
    if (reduced) return;
    if (scene.breakRoom==='shop') return;
    if (scene.floor<0) {
      if (t%60>22 && t%60<46) {
        for (let i=0;i<70;i++) {
          const y=(t*159+i*37)%318;
          const x=Math.round((i*113+scene.width-y*.18)%scene.width);
          rect(x,Math.round(y),1,4,'#d9f7ff99');
          if (y>300) rect(x-2,Math.round(y),5,1,'#d9f7ff66');
        }
      }
      return;
    }
    for (let i=0;i<24;i++) {
      const x=34+(i*137)%425+Math.round(Math.sin(t*.5+i)*7);
      const y=22+Math.floor((i*71+t*3)%135);
      if (Math.sin(t+i)>0) rect(x,y,1,1,'#fff8c6ab');
    }
    const coffee=scene.targets.find(item=>item.type==='coffee');
    if (coffee) for (let i=0;i<4;i++) {
      const p=(t*.45+i*.25)%1;
      const top=scene.breakRoom==='cafe'?coffee.sy-9:coffee.y-20;
      rect((coffee.sx??coffee.x)+Math.round(Math.sin(p*9+i)*3),top-Math.round(14*p),2,2,'#fff9e5a8');
    }
  }
  function chatter(state,left) {
    const bubble=state.scene.bubble;
    if (!bubble || reduced || state.focusTarget?.id===bubble.speaker.id) return;
    const {speaker,line}=bubble;
    ctx.save();
    ctx.font='8px Popstar';
    const width=Math.ceil(ctx.measureText(line).width)+14;
    const x=clamp(Math.round(speaker.x-width/2),left+5,left+canvas.width/scale-5-width);
    const y=Math.round(speaker.y)-65;
    const tail=clamp(Math.round(speaker.x),x+6,x+width-7);
    rect(x,y,width,17,ink);
    rect(tail-3,y+16,7,4,ink);
    rect(x+1,y+1,width-2,15,'#fff4cf');
    rect(tail-2,y+15,5,4,'#fff4cf');
    ctx.fillStyle=ink;
    ctx.fillText(line,x+7,y+11);
    ctx.restore();
  }
  // Each point sits on the original desk surface. The third value limits item width.
  const surfaces=[null,
    [[107,109,7],[119,109,7],[145,109,7]],
    [[321,121,8],[330,124,8],[339,126,8]],
    [[341,104,9],[352,104,9],[363,104,9]],
    [[225,111,5],[231,111,5],[237,111,5]],
    [[230,129,7],[244,129,7],[258,129,7]],
    [[100,106,6],[110,109,6],[123,106,6]]
  ];
  function decorate(c,state,selected) {
    c.save();
    surfaces[state.scene.floor].forEach(([x,y,size],i)=>{
      const key=state.day.desk[i];
      if (key) prop(c,key,x,y,size);
      c.fillStyle=i===selected?gold:'#69e4d3';
      if (i===selected || i===1) c.fillRect(x-size/2,y+.5,size,1);
    });
    c.restore();
  }
  function deskPreview(canvas,state,selected) {
    const spots=surfaces[state.scene.floor];
    const width=64,x=(spots[0][0]+spots[2][0]-width)/2,y=spots[1][1]-19;
    canvas.width=width*6;
    canvas.height=Math.round(width*2.5);
    const c=canvas.getContext('2d');
    c.scale(6,6);
    c.translate(-x,-y);
    c.drawImage(mapCanvas,0,0,560,315);
    decorate(c,state,selected);
  }
  function desktopArt(floor,sheet) {
    const patch=(x,y,w,h,l,t,width,height)=>paint.drawImage(sheet,
      x*sheet.width/560,y*sheet.height/315,w*sheet.width/560,h*sheet.height/315,
      l*scale,t*scale,width*scale,height*scale);
    // Extend the wood grain on the two shallow worktops, keeping the base fixed.
    if (floor===1 || floor===5) {
      const [x,y,w,base]=floor===1?[101,103,64,126]:[220,122,50,140];
      if (floor===1) patch(158,99,4,4,x,y,w,8);
      else patch(239,117,4,6,x,y,w,8);
      patch(x,y+1,w,base-y-1,x,y+8,w,base-y-8);
      if (floor===5) {
        patch(239,117,4,6,292,122,47,8);
        patch(292,123,47,17,292,130,47,10);
        patch(316,121,21,6,316,122,21,6);
      }
    }
    if (floor===6) {
      // Move the notebook and pen towards the rear of the round table.
      patch(103,108,17,1,103,104,17,5);
      patch(102,99,1,9,103,98,1,10);
      patch(120,99,1,9,118,98,2,10);
      patch(103,97,17,12,104,97,14,7);
    }
  }
  function restroomBackground(sheet) {
    const half=sheet.height/2;
    // Repeat whole stall and basin bays to keep the fixtures in scale.
    let left=0;
    for (const [x,end] of [[0,126],[126,195],[126,195],[126,353],[353,419],[353,419],[353,560]]) {
      const right=left+end-x;
      const l=Math.round(left*mapCanvas.width/830),r=Math.round(right*mapCanvas.width/830);
      const band=(a,b,top,bottom)=>paint.drawImage(sheet,x*sheet.width/560,half+2+a*(half-4)/315,
        (end-x)*sheet.width/560,(b-a)*(half-4)/315,l,top*scale,r-l,(bottom-top)*scale);
      band(62,188,92,177);
      band(188,302,177,254);
      band(214,302,254,315);
      left=right;
    }
    paint.drawImage(sheet,0,half+2,sheet.width,62*(half-4)/315,0,0,mapCanvas.width,92*scale);
  }
  function shopBackground(sheet) {
    paint.fillStyle='#251d36';
    paint.fillRect(0,0,mapCanvas.width,mapCanvas.height);
    for (const x of [49,504]) {
      paint.fillStyle='#633d35';
      paint.fillRect(x*scale,0,7*scale,mapCanvas.height);
      paint.fillStyle='#d18a53';
      paint.fillRect((x+2)*scale,0,3*scale,mapCanvas.height);
    }
    const band=(a,b,top,bottom)=>paint.drawImage(sheet,0,a*sheet.height/315,
      sheet.width,(b-a)*sheet.height/315,56*scale,top*scale,448*scale,(bottom-top)*scale);
    band(0,192,27,181);
    band(192,202,181,225);
    band(202,315,225,315);
  }
  // Fit the two groups of tables to the junior. Stretch only open floor between rugs.
  function cafeBackground(sheet) {
    const panel=(x,y,w,h,left,top,width,height)=>paint.drawImage(sheet,
      x*sheet.width/560,y*sheet.height/315,w*sheet.width/560,h*sheet.height/315,
      left*scale,top*scale,width*scale,height*scale);
    panel(0,0,560,196,0,0,560,196);
    panel(0,196,560,33,0,196,560,56);
    const edges=[[0,0],[5,14],[207,184],[305,316],[555,527],[560,560]];
    for (let i=1;i<edges.length;i++) {
      const [x,left]=edges[i-1], [end,right]=edges[i];
      panel(x,229,end-x,86,left,252,right-left,63);
    }
  }
  function fixture(t,state,time) {
    const {x,y,device}=t;
    if (t.type==='find') {
      const near=Math.hypot(state.player.x-x,state.player.y-y)<94;
      const kind=state.scene.floor%3;
      if (kind===1) {
        rect(x-4,y-6,9,7,ink);rect(x-3,y-5,7,5,'#72f2db');
        rect(x-3,y-8,2,4,'#72f2db');rect(x+2,y-8,2,4,'#72f2db');
        rect(x-2,y-4,1,2,ink);rect(x+2,y-4,1,2,ink);
      } else if (kind===2) {
        rect(x-3,y-8,7,9,ink);rect(x-2,y-7,5,7,'#cf9cff');
        rect(x-1,y-6,3,2,'#fff5b9');rect(x-1,y-3,3,1,ink);
      } else {
        rect(x-4,y-5,9,6,ink);rect(x-3,y-6,7,8,ink);
        rect(x-3,y-4,7,4,'#ff9763');rect(x-2,y-5,5,6,'#ff9763');
        rect(x-1,y-4,3,2,'#fff5b9');
      }
      if (near && !reduced) sparkle(x+4,y-7,time*4);
      return;
    }
    if (device==='water') return prop(ctx,'water',x,y,20);
    if (device==='light') {
      if (state.explore.lights.includes(state.scene.floor)) {
        rect(x-4,t.sy-6,8,13,'#39294ae6');
        rect(x-3,t.sy-5,1,11,'#9890ae');
      }
      return;
    }
    prop(ctx,'cabinet',x,y,27,17);
    prop(ctx,device,x,y-14,{radio:24,printer:24,tv:27}[device]);
    if (device==='printer' && state.explore.printout) {
      rect(x-6,y-15,12,6,'#fff4d3');
      rect(x-4,y-13,8,1,'#978188');
    }
  }
  function focusCorners(target,seated) {
    if (!target || target.type==='stand') return;
    const person=target.type==='person';
    const sitting=person && seated?.id===target.id;
    let x=sitting?seated.x:target.sx??target.x;
    let y=sitting?seated.edge-13:person?target.y-20:target.sy??target.y;
    let w=person?15:13,h=sitting?16:person?23:10;
    if (target.type==='lift') [x,y,w,h]=[521,160,25,35];
    if (target.device==='light') {w=10;h=15}
    else if (target.type==='device') {y-=17;w=17;h=21}
    if (target.type==='inspect' && target.crop) {
      const [left,top,width,height]=target.crop;
      w=Math.round(width/2); h=Math.round(height/2);
      x=left+w; y=top+h;
    }
    for (const dx of [-1,1]) for (const dy of [-1,1]) {
      const a=x+dx*w,b=y+dy*h;
      for (const size of [3,1]) {
        const pad=(size-1)/2,color=size===3?ink:gold;
        rect(a-(dx>0?5:0)-pad,b-pad,5+size,size,color);
        rect(a-pad,b-(dy>0?5:0)-pad,size,5+size,color);
      }
    }
  }
  function render(state,time) {
    const {scene,player,role,met}=state;
    if (!prepare(scene)) return;
    reduced=Session.settings.reduced;
    const floor=scene.floor;
    const viewWidth=canvas.width/scale;
    const tx=clamp(player.x-viewWidth/2,0,(scene.width||560)-viewWidth);
    const ty=scene.breakRoom==='cafe'?24:scene.breakRoom==='shop'?27:
      clamp(floor===-1?player.y-167:((player.seat?.sy??player.y)-225)/3,0,27);
    if (cameraScene!==scene || reduced) {
      cameraX=tx; cameraY=ty; cameraScene=scene;
    } else {
      const weight=1-Math.exp(-14*(time-cameraTime));
      cameraX+=(tx-cameraX)*weight;
      cameraY+=(ty-cameraY)*weight;
    }
    cameraTime=time;
    const x=Math.round(cameraX), y=Math.round(cameraY);
    ctx.setTransform(scale,0,0,scale,-scale*x,-scale*y);
    const index=scene.breakRoom||floor+1;
    const width=scene.width||560;
    if (cachedFloor!==index) {
      if (mapCanvas.width!==width*scale) mapCanvas.width=width*scale;
      paint.imageSmoothingQuality='high';
      const sheet=backgrounds[roomImages[index]??index];
      if (scene.breakRoom==='restroom') restroomBackground(sheet);
      else if (scene.breakRoom==='shop') shopBackground(sheet);
      else if (scene.breakRoom==='cafe') cafeBackground(sheet);
      else {
        paint.drawImage(sheet,0,0,mapCanvas.width,mapCanvas.height);
        desktopArt(floor,sheet);
      }
      cachedFloor=index;
    }
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(mapCanvas,0,0,width,315);
    if (scene.breakRoom==='shop') {
      ctx.save();
      ctx.textAlign='center';
      ctx.font='8px Popstar';
      rect(258,293,44,13,ink);
      ctx.fillStyle='#ffdf90';
      ctx.fillText('EXIT ↓',280,303);
      ctx.restore();
    }
    else if (scene.breakRoom) hallSign('OFFICE',scene.breakRoom==='cafe',x);
    else {
      ambience(floor,time);
      if (floor>=0) {
        if (floor===0) hallSign('CAFE',false,x);
        hallSign('WC',true,x);
        prop(ctx,'recycle',541,240,20);
      }
      if (floor===3) prop(ctx,'coffee',scene.room.coffee[0],251,19);
    }
    const desk=Daily.seat(state);
    if (desk) decorate(ctx,state);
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
    const actors=[player,...scene.actors,...scene.targets.filter(t=>t.type==='device'||t.type==='find')];
    actors.sort((a,b)=>(a.seat?.sy??a.y)-(b.seat?.sy??b.y));
    for (const actor of actors) {
      if (actor.type) fixture(actor,state,time);
      else drawPerson(actor,time,actor===player,!!role,
        !reduced && scene.routine?.actor===actor && scene.routine.onBreak,actor===player?Wardrobe.look(state.day.wardrobe):null);
    }
    daylight(scene,state.elapsed);
    if (!scene.breakRoom && state.explore.lights.includes(floor)) rect(0,0,scene.width||560,315,'#17173b60');
    particles(scene,state.elapsed);
    chatter(state,x);
    focusCorners(state.focusTarget,seated);
    if (scene.breakRoom) return;
    if (state.helper) {
      const {x,y}=state.helper;
      rect(x-8,y-54,16,10,ink);
      rect(x-4,y-44,4,3,ink);
      rect(x-7,y-53,14,8,'#89f1d9');
      rect(x-3,y-45,2,3,'#89f1d9');
      for (const dx of [-5,-1,3]) rect(x+dx,y-50,2,2,ink);
    }
    if (floor===-1 && !role && player.y>205) indicator(280,168,time);
    if (floor===0 && !role) indicator(280,78,time);
    if (floor===0 && role && !met.has(role[1]) && !state.marker) indicator(521,151,time);
    if (state.marker) {
      const {x,y,type}=state.marker;
      if (type==='person' && seated?.id===state.marker.id) indicator(seated.x,seated.edge-28,time);
      else indicator(x,y-(type==='person'?44:type==='lift'?50:7),time);
    } else if (floor>0 && !met.has(floor)) {
      if (seated) indicator(seated.x,seated.edge-28,time);
      else indicator(scene.actors[0].x,scene.actors[0].y-44,time);
    }
  }
  return {ready,startup,prepare,render,detail,deskPreview,mapCanvas};
})();
