const View = (() => {
  const canvas = document.querySelector('#world');
  const ctx = canvas.getContext('2d', {alpha:false});
  const backgrounds = ['studio-street',...Interiors.map(room=>room.image),'facilities'].map(name => {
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
    if (actor.seat) {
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
  function espresso(x,y) {
    rect(x-13,y-3,28,4,'#22163177');
    rect(x-11,y-22,22,22,ink);
    rect(x-10,y-21,20,20,'#a74235');
    rect(x-9,y-21,18,5,'#f47a4b');
    rect(x-8,y-15,16,12,'#432438');
    rect(x-9,y-3,18,2,'#a5abbe');
    rect(x-4,y-15,8,3,'#827587');
    rect(x-3,y-15,4,2,'#ede4c5');
    rect(x-4,y-9,8,6,'#ffedc7');
    rect(x+4,y-8,2,3,'#ffedc7');
    rect(x-7,y-20,8,2,ink);
    rect(x+5,y-20,2,2,'#69f2bf');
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
    const x=cameraX+(right?509-w:3), y=197;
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
  function recyclingBin(x,y) {
    rect(x-12,y-2,25,4,'#23172d55');
    rect(x-9,y-20,18,21,ink);
    rect(x-8,y-18,16,17,'#136566');
    rect(x-8,y-18,13,16,'#289871');
    rect(x-11,y-23,22,6,ink);
    rect(x-10,y-22,20,4,'#70d496');
    rect(x-6,y-21,12,2,ink);
    rect(x-7,y-16,1,13,'#73d4a0');
    const icon=['...###..','..##.##.','.....###','.##...#.','###.....','.##...##','..#.###.','...####.'];
    icon.forEach((line,j)=>[...line].forEach((p,i)=>{if(p==='#') rect(x-4+i,y-14+j,1,1,'#fff4cd')}));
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
      rect(coffee.x+Math.round(Math.sin(p*9+i)*3),coffee.y-20-Math.round(14*p),2,2,'#fff9e5a8');
    }
  }
  function chatter(state,left) {
    const bubble=state.scene.bubble;
    if (!bubble || reduced || state.focusTarget?.id===bubble.speaker.id) return;
    const {speaker,line}=bubble;
    ctx.save();
    ctx.font='8px Popstar';
    const width=Math.ceil(ctx.measureText(line).width)+14;
    const x=clamp(Math.round(speaker.x-width/2),left+5,left+507-width);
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
  function ornament(c,x,y,item) {
    const palette={'#':ink,g:'#267563',G:'#7fcf76',o:'#c36a48',O:'#ffb371',w:'#fff3c5',
      y:'#ffca5e',b:'#346488',B:'#68d3d0',r:'#e86661'};
    const icons={
      plant:['..##.....','.#GG#..#.','..#g#.#G#','.#.#g#G#.','#GG#g#...','..#gg###.','.#######.','.#OOOOO#.','..#Ooo#..','..#####..'],
      lamp:['..#####..','..#yyy#..','.#yyyyy#.','.#wwwww#.','.#######.','....#....','....#....','....#....','..#BBB#..','.#######.'],
      books:['..#####..','..#rww#..','..#####..','.#######.','.#wwwBy#.','.#######.','########.','#gGwwww#.','########.'],
      frame:['#########','#wwwwwww#','#wBBByBw#','#wBgGGBw#','#wgggggw#','#wwwwwww#','#########','....#....','..#####..']
    };
    const rows=icons[item];
    if (!rows) return;
    c.fillStyle='#41253a55';
    c.fillRect(x-5,y-1,11,2);
    rows.forEach((row,j)=>[...row].forEach((pixel,i)=>{
      if (palette[pixel]) {
        c.fillStyle=palette[pixel];
        c.fillRect(x-4+i,y-rows.length+j,1,1);
      }
    }));
  }
  function deskPreview(canvas,day,selected) {
    canvas.width=156; canvas.height=56;
    const c=canvas.getContext('2d');
    const block=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
    block(0,0,156,56,'#685676');
    for (let i=0;i<156;i+=13) block(i,0,1,28,'#534363');
    block(0,25,156,31,'#935242');
    for (let i=0;i<3;i++) {
      block(0,26+i*8,156,7,'#e8a562');
      block(0,26+i*8,156,1,'#ffcf89');
      block(6+i*48,48,44,7,ink);
      block(7+i*48,49,42,5,'#be714e');
      block(22+i*48,49,12,2,'#ffcf89');
    }
    block(55,3,46,23,ink); block(57,5,42,19,'#207e91');
    block(59,7,38,3,'#4bc1bc'); block(60,13,20,2,'#95f2d8'); block(60,17,11,2,'#ffe5a3');
    block(75,26,6,3,ink); block(69,29,18,2,ink);
    for (const x of [12,124]) {
      block(x,6,16,12,ink); block(x+1,7,14,10,'#ffcf66');
      block(x+3,10,9,1,'#b86b4a'); block(x+3,13,6,1,'#b86b4a');
    }
    day.desk.forEach((item,i)=>{
      const x=28+i*50;
      block(x-16,43,32,2,selected===i?gold:'#b97049');
      c.save();
      c.translate(x,41);
      c.scale(2,2);
      ornament(c,0,0,item);
      c.restore();
    });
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
    rect(x-15,y-2,30,5,'#29193665');
    rect(x-12,y-13,24,14,ink);
    rect(x-10,y-11,20,10,'#b46748');
    rect(x-10,y-11,20,2,'#fbb67b');
    rect(x-2,y-7,4,2,'#ffda76');
    if (device==='water') {
      rect(x-8,y-25,16,26,ink);rect(x-6,y-23,12,22,'#fff4d1');
      rect(x-6,y-36,12,14,ink);rect(x-5,y-35,10,12,'#5bbce2');
      rect(x-4,y-34,2,8,'#c5fbfa');rect(x-4,y-18,8,9,'#4c5475');
      rect(x-3,y-19,2,3,'#337fcd');rect(x+1,y-19,2,3,'#e77955');
    } else if (device==='tv') {
      rect(x-16,y-34,32,22,ink);rect(x-14,y-32,25,18,'#67ccdc');
      rect(x-14,y-19,25,5,'#468660');rect(x+4,y-30,4,4,'#ffe57c');
      rect(x-10,y-24,8,5,'#fff6d8');rect(x-7,y-27,3,8,'#bd645e');
      rect(x+12,y-29,2,3,gold);rect(x+12,y-24,2,3,'#e2827c');
    } else if (device==='printer') {
      rect(x-8,y-32,16,14,ink);rect(x-7,y-31,14,10,'#fff8da');
      rect(x-13,y-25,26,14,ink);rect(x-11,y-23,22,10,'#ada8b6');
      rect(x-9,y-18,18,4,ink);rect(x+7,y-22,3,2,'#46ffd6');
      if (state.explore.printout) rect(x-7,y-16,14,9,'#fff7cb');
    } else if (device==='radio') {
      rect(x-15,y-28,30,17,ink);rect(x-14,y-26,28,13,'#dd8358');
      for (const dx of [-12,4]) {
        rect(x+dx,y-24,8,9,ink);rect(x+dx+2,y-22,4,5,'#68648a');
      }
      rect(x-3,y-24,6,4,'#61ede2');rect(x-2,y-18,4,2,ink);
    } else {
      rect(x-2,y-32,4,20,ink);rect(x-9,y-34,18,11,ink);
      rect(x-8,y-33,16,9,state.explore.lights.includes(state.scene.floor)?'#8e819e':gold);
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
    if (target.type==='device') {y-=17;w=17;h=21}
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
    reduced=Session.settings.reduced;
    const floor=scene.floor;
    const tx=clamp(player.x-256,0,(scene.width||560)-512);
    const ty=clamp(floor===-1?player.y-167:((player.seat?.sy??player.y)-225)/3,0,27);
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
      if (scene.breakRoom==='shop') District.interior(paint,scale);
      else if (scene.breakRoom) {
        const sheet=backgrounds.at(-1), half=sheet.naturalHeight/2;
        const top=scene.breakRoom==='cafe'?0:half;
        paint.drawImage(sheet,0,top+2,sheet.naturalWidth,half-4,0,0,mapCanvas.width,mapCanvas.height);
      } else paint.drawImage(backgrounds[index],0,0,mapCanvas.width,mapCanvas.height);
      cachedFloor=index;
    }
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(mapCanvas,0,0,width,315);
    if (scene.breakRoom==='shop') indicator(280,107,time);
    else if (scene.breakRoom) hallSign('OFFICE',scene.breakRoom==='cafe',x);
    else {
      ambience(floor,time);
      if (floor>=0) {
        if (floor===0) hallSign('CAFE',false,x);
        hallSign('WC',true,x);
        recyclingBin(541,240);
      }
      if (floor===3) espresso(425,250);
    }
    const desk=Daily.seat(state);
    if (desk) {
      const y=desk.sy-30;
      state.day.desk.forEach((item,i)=>ornament(ctx,desk.sx+(i-1)*14,y,item));
      rect(desk.sx-7,y+2,15,5,ink);
      rect(desk.sx-6,y+3,13,3,'#69e4d3');
    }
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
  return {ready,render,detail,deskPreview};
})();
