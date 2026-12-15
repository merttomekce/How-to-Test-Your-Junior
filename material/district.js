// District directory for the notebook.
const District=(()=>{
  const ink='#271e40',plum='#583452',rose='#c84b60',cream='#ffe6ac',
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
    return {box,frame,label};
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
  return {map};
})();
