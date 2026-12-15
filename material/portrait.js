// One illustrated bust per hairstyle. Tint the three source palettes separately
// so the shading survives changes to the player's colors.
const Portrait=(()=>{
  const sheets=PortraitSheets.map(src=>{
    const image=new Image();
    image.src=src;
    return image;
  });
  const ready=Promise.all(sheets.map(sheet=>sheet.decode()));
  const cuts=[undefined,'bun','bob','crop','braid','crest','puffs','wave','mane','curl','tail','fringe'];
  const shades=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const ink='#24152f',gold='#ffc24f';
  function tint(c,id,look) {
    const hair=(look.hair || (id===17?['#572735','#c16832']:null))?.map(shades);
    const coat=look.coat?.map(shades);
    const skin=look.skin?.map(shades);
    const image=c.getImageData(0,0,300,300), p=image.data;
    for (let i=0;i<p.length;i+=4) {
      const r=p[i],g=p[i+1],b=p[i+2],y=Math.floor(i/1200);
      if (hair && b>g+15 && r>g+10 && g<129 && r>38) {
        const v=(r+b)/2;
        for (let j=0;j<3;j++) p[i+j]=v<88?hair[0][j]*v/88:
          hair[0][j]+(hair[1][j]-hair[0][j])*(v-88)/100;
      } else if (coat && y>170 && b>r+18 && g>r+15 && g>b*.62) {
        const x=(i/4)%300;
        let v=(g+b)/2;
        if (look.top==='stripe' && (y+Math.floor(x/10))%23<8) v+=62;
        if (look.top==='flannel' && (x%24<5 || y%24<5)) v*=.52;
        for (let j=0;j<3;j++) p[i+j]=v<70?coat[2][j]*v/70:
          v<135?coat[2][j]+(coat[0][j]-coat[2][j])*(v-70)/65:
          coat[0][j]+(coat[1][j]-coat[0][j])*(v-135)/85;
      } else if (skin && y<232 && r>g+28 && g>b+9 && r>89) {
        p[i]=r*skin[0][0]/252;
        p[i+1]=g*skin[0][1]/170;
        p[i+2]=b*skin[0][2]/115;
      }
    }
    c.putImageData(image,0,0);
  }
  function details(c,id,{hat,extra,neck,coat,patch,top}) {
    function shape(path,fill,stroke=ink,width=3) {
      const p=new Path2D(path);
      if (fill) {c.fillStyle=fill;c.fill(p)}
      if (stroke) {c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
    }
    function oval(x,y,w,h,fill,stroke=ink) {
      c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);
      c.fillStyle=fill;c.fill();
      c.strokeStyle=stroke;c.lineWidth=3;c.stroke();
    }
    c.lineJoin='round';c.lineCap='round';
    const color=coat?.[0]||'#19878e';
    if (top==='suit'||top==='polo'||top==='flannel') {
      const collar=top==='polo'?'#fff2d1':coat[1];
      shape('M124 198L191 243L171 266L113 216Z',collar);
      shape('M191 243L211 219L225 238L207 264Z',collar);
      shape('M188 248L195 300',null,coat[2],5);
      oval(193,274,4,4,gold);
    }
    if (patch) {
      oval(252,273,19,19,color);
      const colors={Y:gold,W:'#fffae3',O:'#ef733a',C:'#7ef5fc',R:'#eb5360',d:coat[2],L:coat[1]};
      patch.forEach((line,y)=>[...line].forEach((bit,x)=>{
        if (!colors[bit]) return;
        c.fillStyle=colors[bit];c.fillRect(252+(x-line.length/2)*4,263+y*4,4,4);
      }));
    }
    if (neck==='tie') shape('M181 241L211 241L201 258L215 300H186L191 258Z','#48c5cc');
    if (neck==='bow') {
      shape('M196 247L168 233V264L196 255L225 264V233Z','#db4854');oval(196,249,8,9,gold);
    }
    if (neck==='charm') {
      shape('M142 222L198 274L229 216',null,gold,4);oval(198,274,9,10,gold);
    }
    if (neck==='scarf'||neck==='wrap') {
      const fabric=neck==='wrap'?'#49cbb6':'#d3414e';
      shape('M125 182Q151 215 207 213L218 233Q189 264 128 219L109 201Z',fabric);
      shape('M147 224L173 237L154 300H118Z',fabric);
      shape('M130 206Q176 240 208 225M129 276L155 285',null,'#ffe6af',4);
    }
    if (hat) {
      const fabric={cap:color,wool:'#55cfc6',beret:'#c63a50',brim:'#edaf52',bucket:'#d97132'}[hat];
      shape(hat==='beret'?'M45 60Q34 18 118 12Q213 -4 236 54L209 63Q116 51 66 92Z':
        'M56 94Q53 15 144 10Q220 0 232 64Q159 47 56 94Z',fabric);
      shape('M69 78Q142 40 224 54',null,'#ffffff60',5);
      if (hat==='wool') oval(137,11,16,12,'#fff3d6');
      if (hat==='cap') shape('M129 64Q212 35 267 67Q224 84 190 64Z',fabric);
      if (hat==='bucket'||hat==='brim') shape('M49 77Q153 33 239 57L266 80Q155 58 22 108Z',fabric);
    }
    if (extra==='band') shape('M59 86Q148 37 234 67',null,'#cf3346',12);
    if (extra==='rose'||extra==='star') {
      for (let i=0;i<5;i++) oval(88+11*Math.cos(i*1.257),76+11*Math.sin(i*1.257),7,7,extra==='rose'?'#ec495e':gold);
      oval(88,76,6,6,'#ffeb96');
    }
    const ear=id===16?109:107;
    if (extra==='hoop') oval(ear,158,8,13,'#0000',gold);
    if (extra==='stud') oval(ear,152,6,8,'#97edff');
    if (extra==='phones') {
      shape('M89 130Q66 4 189 15',null,ink,16);
      shape('M89 130Q66 4 189 15',null,color,10);
      oval(92,136,26,34,ink);oval(89,136,18,26,color);oval(89,136,9,15,gold);
    }
    if (extra==='mask') shape('M123 134L180 148L222 133L215 166L192 179L151 168Z','#65cfd0');
    if (extra==='patch') shape('M109 73L210 133M120 101L170 98Q167 143 131 126Z',ink);
    if (extra==='visor') shape('M105 106L228 88L220 118L118 133Z','#45dfeeab');
    if (extra==='glasses'||extra==='shade') {
      const lens=extra==='shade'?'#292039ef':'#d9fcff22';
      shape('M104 121L123 110M165 108L186 105',null,ink,5);
      oval(145,111,23,17,lens);oval(203,105,20,17,lens);
      shape('M131 110L140 101M193 103L200 97',null,'#ffffffb0',3);
    }
  }
  function draw(canvas,id,look) {
    const sheet=sheets[id-16], slot=Math.max(0,cuts.indexOf(look.cut));
    const w=sheet.naturalWidth/4,h=sheet.naturalHeight/3;
    canvas.width=canvas.height=300;
    const c=canvas.getContext('2d');
    c.drawImage(sheet,slot%4*w+3,Math.floor(slot/4)*h+3,w-6,h-6,0,0,300,300);
    tint(c,id,look);
    details(c,id,look);
  }
  return {ready,draw};
})();
