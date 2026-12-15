// Hem Club and the district directory share a palette and storefront signs.
const District=(()=>{
  const ink='#271e40',plum='#583452',rose='#c84b60',peach='#ff9668',cream='#ffe6ac',
    mint='#70ebcd',teal='#247783',blue='#364573',gold='#ffca53';
  function tools(c) {
    function box(x,y,w,h,color) {
      c.fillStyle=color;
      c.fillRect(x,y,w,h);
    }
    function frame(x,y,w,h,color,edge=ink) {
      box(x,y,w,h,edge);
      box(x+2,y+2,w-4,h-4,color);
    }
    function label(text,x,y,size,color=cream) {
      c.font=size+'px Popstar';
      c.textAlign='center';
      c.fillStyle=color;
      c.fillText(text,x,y);
    }
    function jacket(x,y,color) {
      box(x-2,y-7,4,9,ink);
      frame(x-12,y,24,16,color);
      frame(x-8,y,16,22,color);
      box(x-1,y+3,2,17,cream);
      box(x-4,y+2,8,3,ink);
      box(x+3,y+9,3,2,gold);
    }
    function plant(x,y) {
      frame(x-12,y-17,24,17,rose);
      box(x-10,y-14,20,3,peach);
      for (let i=-2;i<=2;i++) {
        const top=y-40+Math.abs(i)*6;
        frame(x+i*6-5,top,10,y-14-top,teal);
        box(x+i*6-3,top+2,4,5,mint);
      }
    }
    return {box,frame,label,jacket,plant};
  }
  function interior(c,s) {
    c.save();
    c.scale(s,s);
    const {box,frame,label,jacket,plant}=tools(c);
    box(0,0,560,315,ink);
    frame(44,16,472,294,plum,peach);
    frame(54,27,452,96,teal);
    for (let x=60;x<500;x+=16) box(x,30,2,89,'#205667');
    for (let y=122;y<302;y+=12) {
      box(55,y,450,11,y%24===2?'#c47958':'#d88b5e');
      for (let x=60+y%24*3;x<505;x+=72) box(x,y,2,11,'#9b5050');
    }
    frame(178,159,204,119,rose,plum);
    frame(183,164,194,109,rose,gold);
    for (const x of [194,366]) for (let y=179;y<266;y+=18) label('+',x,y,9,cream);
    frame(209,43,142,42,ink,peach);
    label('HEM CLUB',280,64,15);
    label('STUDIO GOODS',280,77,7,mint);
    for (const x of [72,420]) {
      frame(x,44,68,72,blue);
      frame(x+5,49,58,62,plum,peach);
      for (let i=0;i<4;i++) {
        box(x+10,60+i*13,48,4,ink);
        box(x+14,54+i*13,36,6,[gold,mint,rose,peach][i]);
      }
      frame(x-7,127,82,78,plum);
      for (const y of [136,169]) {
        box(x-3,y,74,3,gold);
        for (let i=0;i<3;i++) jacket(x+10+24*i,y+6,[rose,mint,gold,blue][(i+y)%4]);
      }
    }
    for (const x of [181,379]) plant(x,123);
    frame(211,121,138,33,plum);
    frame(209,115,142,12,peach);
    frame(224,98,28,20,blue);
    box(229,102,18,8,mint);
    label('SHOP',280,144,10,cream);
    for (let i=0;i<3;i++) box(312,110-i*5,28,5,[mint,rose,gold][i]);
    frame(242,281,76,27,ink,gold);
    label('EXIT v',280,299,10);
    c.restore();
  }
  function map(canvas,{scene,player}) {
    canvas.hidden=false;
    canvas.width=640;
    canvas.height=288;
    const {box,frame,label}=tools(canvas.getContext('2d'));
    box(0,0,640,288,'#255465');
    for (let x=0;x<640;x+=20) for (let y=0;y<288;y+=20) box(x,y,2,2,teal);
    frame(14,229,612,48,blue);
    for (let x=24;x<615;x+=24) box(x,251,12,3,cream);
    box(23,210,590,19,'#ce986c');
    frame(98,10,291,204,plum);
    for (let f=0;f<8;f++) {
      const y=187-f*24,here=scene.floor===f;
      frame(103,y,281,25,here?gold:blue);
      label(String(f||'G'),121,y+17,12,here?ink:mint);
      label(Studio.floors[f],243,y+17,12,here?ink:cream);
      label(here?'YOU':'WC',361,y+17,9,here?ink:mint);
    }
    frame(21,175,77,39,teal);
    label('CAFE',59,199,12);
    label('BUS',65,272,10);
    frame(430,137,172,77,rose);
    for (let i=0;i<10;i++) box(426+i*18,131,18,18,i%2?rose:cream);
    label('HEM CLUB',516,177,16);
    label('Clothes & hair',516,197,10);
    label('Coffee',329,272,10);
    label('STUDIO STREET',191,272,12);
    label('POPSTAR',508,49,18,gold);
    label('DISTRICT',508,70,18);
    label('Lift & WC on every floor',510,98,9,mint);
    if (scene.floor<0 || scene.breakRoom) {
      const [x,y]=scene.breakRoom==='shop'?[516,209]:scene.breakRoom==='cafe'?[59,208]:
        scene.breakRoom?[385,199-scene.floor*24]:[24+Math.round(player.x*590/920),219];
      frame(x-8,y-8,16,16,rose,cream);
      box(x-2,y-2,4,4,cream);
    }
  }
  return {interior,map};
})();
