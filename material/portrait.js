// Keep optional art off the critical path. file:// works without fetch or CORS.
const Art=(()=>{
  const pending=new Map();
  function load(src) {
    if (!pending.has(src)) pending.set(src,new Promise((resolve,reject)=>{
      const image=new Image();
      image.onload=()=>resolve(image);
      image.onerror=()=>{pending.delete(src); reject(new Error('Missing image: '+src.slice(0,70)))};
      image.src=src;
    }));
    return pending.get(src);
  }
  return {load};
})();
// Assemble a full outfit once, then crop it for portraits and item thumbnails.
const Portrait=(()=>{
  let sheets, pending;
  function load() {
    return pending??=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='art/portraits-data.js';
      script.onload=()=>typeof PortraitSheets==='undefined'?reject(new Error('Invalid portrait data')):resolve(PortraitSheets);
      script.onerror=()=>reject(new Error('Missing portrait sheets'));
      document.head.append(script);
    }).then(sources=>Promise.all(sources.map(Art.load))).then(images=>{sheets=images});
  }
  const cuts=[undefined,'bun','bob','crop','braid','crest','puffs','wave','mane','curl','tail','fringe'];
  // All layers share a waist at (180,434). Each source column has its own
  // neck, hem, cuffs and ankle coordinates, measured on the illustrated sheets.
  const models=[
    // hip center, neck center, chin, collar, left and right sleeve ends, hem
    [302,288,169,203,239,379,442], [637,618,158,191,568,711,442],
    [994,983,168,211,927,1061,430], [1339,1325,158,202,1266,1413,436],
    [303,288,169,202,232,375,439], [635,618,158,189,559,708,437],
    [994,983,168,209,929,1060,423], [1339,1325,158,197,1254,1411,439]
  ];
  const heads=[
    // Left eye x, y within the original sheet. Register accessories to facial landmarks.
    [[191,174],[545,174],[905,174],[1271,174],[190,487],[550,491],[904,494],[1274,493],
     [191,840],[544,840],[923,841],[1270,842]],
    [[195,180],[553,180],[919,180],[1272,180],[194,508],[553,512],[920,512],[1273,513],
     [201,893],[550,893],[924,893],[1274,894]]
  ];
  const ink='#25162f';
  const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const layers=new Map();
  function layer(key,w,h,paint) {
    if (layers.has(key)) return layers.get(key);
    const canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;
    paint(canvas.getContext('2d',{willReadFrequently:true}));
    if (layers.size>=44) layers.delete(layers.keys().next().value);
    layers.set(key,canvas);
    return canvas;
  }
  function shape(c,d,fill,stroke=ink,width=3) {
    const p=new Path2D(d);
    c.lineJoin=c.lineCap='round';
    if (fill) {c.fillStyle=fill;c.fill(p)}
    if (stroke) {c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
  }
  function oval(c,x,y,w,h,fill,stroke=ink,width=3) {
    c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);
    c.fillStyle=fill;c.fill();
    if (stroke) {c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
  }
  // Re-map the source inks without washing out seams, shadows or highlights.
  function tint(c,part,look,shortSleeves=false) {
    const {width,height}=c.canvas;
    const fabric=look[{top:'coat',hair:'hair',legs:'bottom',feet:'shoe',pack:'pack'}[part]];
    const skin=look.skin&&rgb(look.skin[0]);
    if (!fabric && !skin) return;
    const mid=fabric&&rgb(fabric[0]),high=fabric&&rgb(fabric[1]);
    const low=part==='top'&&fabric?rgb(fabric[2]):[29,19,43];
    const image=c.getImageData(0,0,width,height),p=image.data;
    for(let i=0;i<p.length;i+=4) {
      if (!p[i+3]) continue;
      const r=p[i],g=p[i+1],b=p[i+2],x=i/4%width,y=Math.floor(i/4/width);
      const flesh=r>g+24 && g>b+8 && r>93;
      if (skin && flesh && (part==='hair'||part==='top'&&(y<200 || y>(shortSleeves?283:464) && (x<124||x>246))||part==='legs'&&y>201||part==='feet'&&['open','low'].includes(look.shoe?.[2])&&y<66&&r>180)) {
        p[i]=r*skin[0]/253;p[i+1]=g*skin[1]/170;p[i+2]=b*skin[2]/115;
        continue;
      }
      if (!mid || part==='feet' && flesh && y<66 && r>180 && ['open','low'].includes(fabric[2])) continue;
      let value;
      if (part==='hair' && b>g+9 && r>g+7 && r>36) value=(r+b)*.5;
      else if (part==='top' && b>r+16 && g>r+14 && g>b*.56) {
        value=(b+g)*.5;
        if (look.top==='stripe' && (y+6*Math.sin(x*.025)+Math.round(x*.04))%28<9) {
          p[i]=value*1.5+40;p[i+1]=value*1.5+47;p[i+2]=value*1.55+48;continue;
        }
      } else if (part==='legs') {
        const kind=fabric[2];
        if (kind==='skirt' && r>g+13 && b>g+8) value=r*.84;
        else if (kind==='short' && g>r+15) value=g*.86;
        else if (kind==='cargo' && g>b && r>40 && !flesh) value=g*1.2;
        else if (kind==='flare' && b>r+8) value=b*.85;
        else if (!['skirt','short','cargo','flare'].includes(kind) && b>r+9) value=b*1.22;
        if (kind==='skirt' && value && fabric[0]==='#236060' && (x%25<4||y%26<4)) value*=1.4;
      } else if (part==='pack') {
        value=(r+g)*.5;
      } else if (part==='feet' && r>32 && Math.min(r,g,b)<170 && (r>g+5||b>r+10)) {
        value=Math.max(r,g,b)*.85;
      }
      if (value===undefined) continue;
      const pivot=part==='hair'?85:119;
      const t=Math.min(1,value<pivot?value/pivot:(value-pivot)/102);
      for (let j=0;j<3;j++) p[i+j]=value<pivot?low[j]+(mid[j]-low[j])*t:mid[j]+(high[j]-mid[j])*t;
    }
    c.putImageData(image,0,0);
  }
  function head(id,look) {
    const sex=id-16, slot=Math.max(0,cuts.indexOf(look.cut));
    const hair=look.hair||(sex?['#632f36','#db8244']:null);
    return layer(['head',id,slot,hair,look.skin].join('/'),410,400,c=>{
      const [ex,ey]=heads[sex][slot];
      const x=[0,368,715,1090][slot%4],end=[368,715,1090,1448][slot%4];
      const y=slot<4?0:slot<8?320:sex?730:slot===8?694:660;
      const bottom=slot<4?320:slot<8?(slot===4?(sex?729:693):653):1086;
      c.drawImage(sheets[sex],x,y,end-x,bottom-y,202+x-ex,189+y-ey,end-x,bottom-y);
      tint(c,'hair',{hair,skin:look.skin});
    });
  }
  function upper(id,look) {
    const sex=id-16;
    // Keep the men's polo on the male short-sleeve drawing.
    const model=({suit:4,flannel:5,polo:sex?3:6,vest:7})[look.top]??(look.shortSleeves?2+sex:sex);
    const [hip,neck,chin,collar,l,r,hem]=models[model];
    const source=layer(['top',model,look.top,look.skin].join('/'),360,570,c=>{
      c.save();
      c.translate(180-hip,0);
      // Follow each collar up to the neck, then keep the sleeves outside the waist.
      const shoulder=([181,154,196,181,191,164,193,172])[model];
      c.beginPath();
      c.moveTo(hip-145,shoulder);c.lineTo(neck-23,shoulder);
      c.lineTo(neck-23,chin-27);c.lineTo(neck+25,chin-27);
      c.lineTo(neck+25,shoulder);c.lineTo(hip+142,shoulder);
      const longHand=model%2===0;
      const right=hip+(longHand?77:76), thumb=hip-(longHand?58:60);
      c.lineTo(hip+142,563);c.lineTo(right,563);c.lineTo(right,490);c.lineTo(r+2,470);
      c.lineTo(r-1,hem-6);c.quadraticCurveTo(hip+13,hem+5,l+2,hem-5);
      c.lineTo(l-3,471);
      c.quadraticCurveTo(thumb,493,thumb,512);
      c.lineTo(thumb,longHand?541:537);c.lineTo(thumb-7,longHand?544:539);
      c.lineTo(thumb-13,526);c.lineTo(thumb-13,542);c.lineTo(thumb-4,557);
      c.lineTo(thumb-6,562);c.lineTo(hip-145,562);c.closePath();c.clip();
      c.drawImage(sheets[2+(model>>2)],0,0);
      c.restore();
      tint(c,'top',model<4?look:{skin:look.skin},look.shortSleeves);
    });
    // The four specialty shirts were drawn on alternating models. Fit the
    // collar, shoulders and side seams to the player, keeping the hands and
    // trouser waist anchored to the same points as the base shirt.
    if (model%2===sex) return {body:source,neck:180+neck-hip,chin,collar,model};
    const shift=models[sex][2]-chin;
    const body=layer(['fit',id,model,look.skin].join('/'),360,570,c=>{
      for (let y=120;y<565;y++) {
        const torso=Math.max(0,Math.min(1,(440-y)/195));
        const width=360*(1+(sex ? .12 : -.12)*torso);
        const dy=Math.round(shift*torso);
        const next=Math.round(shift*Math.max(0,Math.min(1,(439-y)/195)));
        const height=1+next-dy;
        if (height) c.drawImage(source,0,y,360,1,180-width/2,y+dy,width,height);
      }
    });
    return {body,neck:180+(neck-hip)*(sex?1.12:.88),chin:chin+shift,collar:collar+shift,model};
  }
  function trousers(look) {
    const cut=look.bottom?.[2];
    const model=({skirt:4,short:5,cargo:6,flare:7})[cut]||0;
    const [hip,,,,l,r]=models[model];
    return layer(['legs',look.bottom,look.skin].join('/'),360,490,c=>{
      c.save();
      c.translate(180-hip,-400);
      c.beginPath();
      c.moveTo(l+3,418);c.lineTo(r-4,418);c.lineTo(hip+74,561);
      c.lineTo(hip+134,564);c.lineTo(hip+134,866);c.lineTo(hip-132,866);
      c.lineTo(hip-132,563);c.lineTo(l+4,558);c.closePath();c.clip();
      c.drawImage(sheets[2+(model>>2)],0,0);
      c.restore();
      if (cut==='short' || model===0) {
        // Keep the source shirt off the waistband of shorter tops.
        c.drawImage(c.canvas,115,40,133,6,115,18,133,22);
      }
      // Continue the cloth hidden by the original hands under narrower sleeves.
      const seam=180+l+17-hip;
      c.save();
      c.translate(2*seam,0);c.scale(-1,1);
      c.beginPath();
      const edge=cut==='skirt'?79:cut==='flare'?91:92;
      c.moveTo(seam,22);c.lineTo(2*seam-116,22);c.lineTo(2*seam-edge,163);
      c.lineTo(seam,163);c.clip();
      c.drawImage(c.canvas,seam,22,60,141,seam,22,60,141);
      c.restore();
      shape(c,'M116 33L'+edge+' 163M'+(180+r-hip-4)+' 35L254 161',null,ink,2.5);
      tint(c,'legs',look);
      if (cut==='stripe') shape(c,'M112 52L110 178L94 240L77 418M242 55L237 260L239 418',null,look.bottom[1],5);
      if (cut==='rip') shape(c,'M89 244L135 237M104 252L128 248M197 230L238 237',null,look.bottom[1],6);
      if (cut==='cuff') shape(c,'M72 442L133 446M194 445L247 440',null,look.bottom[1],9);
    });
  }
  function shoes(look) {
    const style=look.shoe?.[2],bare=['skirt','short'].includes(look.bottom?.[2]);
    const model=({low:4,open:5,boot:6,high:7})[style]||0;
    return layer(['shoes',look.shoe,bare,look.skin].join('/'),360,142,c=>{
      const start=model===6?852:model===7?868:bare && model!==0?857:865;
      const left=models[model][0]-180;
      const shift=bare && model===6 ? -8 : 0;
      c.drawImage(sheets[2+(model>>2)],left,start,324,948-start,shift,start-810,324,948-start);
      tint(c,'feet',look);
    });
  }

  function accessories(c,look,id) {
    const {hat,extra}=look;
    const gold='#ffc850', cream='#fff5ca';
    const draw=(d,fill,stroke=ink,width=5)=>shape(c,d,fill,stroke,width);
    const dot=(x,y,w,h,fill,stroke=ink)=>oval(c,x,y,w,h,fill,stroke,5);
    if (hat) {
      // Source and destination bounds follow each crown and brim.
      const bounds={
        cap:[67,93,487,330,52,0,312,151],
        wool:[578,22,400,434,56,-35,270,184],
        beret:[1025,85,464,348,47,4,270,142],
        brim:[14,515,531,443,18,-10,356,188],
        bucket:[546,519,492,416,26,-9,336,179]
      };
      c.save();
      const fit=['crop','crest','wave'].includes(look.cut) ? .92 : look.cut==='puffs' ? 1.09 : 1;
      c.translate(196,145);c.scale(fit,fit);c.translate(-196,-145);
      c.drawImage(sheets[4],...bounds[hat]);
      c.restore();
    }
    // Register jewelry and eyewear to each face instead of the hair outline.
    const ear=id===16?157:146;
    if (extra==='band') draw('M61 160Q164 89 314 129',null,'#ca284b',18);
    if (extra==='hoop') dot(ear,254,9,14,'transparent',gold);
    if (extra==='stud') dot(ear,245,7,8,'#84ebfa');
    if (extra==='star') draw('M107 106L114 126L136 127L119 142L124 164L106 152L87 164L93 142L76 127L99 126Z',gold);
    if (extra==='rose') {
      for(let i=0;i<5;i++) dot(103+16*Math.cos(i*1.257),137+16*Math.sin(i*1.257),11,11,'#ef5167');
      dot(103,137,9,9,gold);
    }
    if (extra==='phones') {
      draw('M122 221Q52 12 230 57',null,ink,22);
      draw('M122 221Q52 12 230 57',null,'#67cfd6',11);
      dot(133,219,31,40,'#2d223f');dot(129,218,23,31,'#267580');dot(126,216,9,15,gold);
    }
    if (extra==='mask') {
      draw('M148 222L186 237M143 215L187 250',null,cream,5);
      draw('M173 223L263 233L299 217L295 265L266 286L189 270Z','#60c5c6');
      draw('M196 240L265 251L298 238',null,'#d4ffff',4);
    }
    if (extra==='patch') draw('M144 139L299 225M169 171L236 163Q241 221 195 212L172 198Z',ink);
    if (extra==='visor') draw('M151 176L321 150L315 196L177 216Z','#48defcc9');
    if (extra==='glasses'||extra==='shade') {
      const lens=extra==='shade'?'#251835f5':'#bfeeff24';
      draw('M138 203L171 190M237 181Q244 174 255 177',null,ink,6);
      dot(204,188,34,26,lens);dot(281,177,27,24,lens);
      draw('M181 187L194 174M266 177L278 165',null,'#fff9',4);
    }
  }
  function dressed(id,look) {
    return layer(['outfit',id,look.key].join('/'),360,1010,c=>{
      c.translate(0,42);
      const {body,neck,chin,collar,model}=upper(id,look);
      const pack=look.pack!=='off';
      const [bag,trim]=Array.isArray(look.pack)?look.pack:['#c76b28','#ffc459'];
      if (pack) {
        const backpack=layer('bag/'+bag,153,204,b=>{
          b.drawImage(sheets[4],1070,463,424,520,0,0,153,204);
          if (look.pack) tint(b,'pack',look);
        });
        c.save();
        c.translate(180,216);
        c.scale(-1,1);
        c.drawImage(backpack,0,0);
        c.restore();
      }
      const legHeight=look.shoe?.[2]==='boot'?449:490;
      c.drawImage(trousers(look),0,0,360,legHeight,0,405,360,legHeight);
      c.drawImage(shoes(look),0,810);
      c.drawImage(body,0,0);
      if (look.top==='polo' && model===3) {
        c.save();
        c.translate(neck,chin);
        shape(c,'M-31 11Q-9 37 31 42L39 19L52 38L48 60L35 50L27 90L10 88L10 52L-8 63L-44 29Z','#fff3da');
        shape(c,'M-31 11L11 52L25 45L35 51L39 19M25 45L19 86',null,'#ac855b',2);
        for (const y of [58,74]) oval(c,25,y,2.4,2.4,ink);
        c.restore();
      }
      if (look.patch && model<4 && !['stripe','jersey','polo'].includes(look.top)) {
        const x=235,y=245;
        const colors={Y:'#ffcc56',W:'#fff6ce',O:'#f78445',C:'#70eaf5',R:'#ee4360',L:look.coat[1]};
        oval(c,x,y,17,17,look.coat[0]);
        look.patch.forEach((row,j)=>[...row].forEach((bit,i)=>{
          if (!colors[bit]) return;
          c.fillStyle=colors[bit]; c.fillRect(x+(i-row.length/2)*4,y-10+j*4,4,4);
        }));
      }
      if (look.top==='jersey') shape(c,'M170 270H210L184 328',null,'#fff4d3',12);
      if (pack) {
        shape(c,'M78 221Q92 202 123 197Q156 216 146 315L139 353L124 347Q146 214 78 221Z',bag);
        shape(c,'M90 216Q145 194 138 292L131 344',null,trim,3);
        shape(c,'M125 290L149 293L147 307L124 305Z',trim);
      }
      // The collar follows the base of the neck, independent of the shirt hem.
      const wrap=look.neck==='wrap'?'#48b9ab':'#ce364d';
      c.save();
      c.translate(neck,chin+7);
      c.scale(id===17?1.08:1,1);
      if (look.neck==='bow'||look.neck==='tie') {
        const color=look.neck==='tie'?'#3fbdc7':'#c73650';
        shape(c,'M-28 -3Q-12 19 26 18Q38 16 37 -5L43 4Q43 30 25 31Q-9 30 -31 9Z',color);
        if (look.neck==='tie') {
          shape(c,'M13 16L40 16L34 34L45 114L28 132L15 113L22 34Z',color);
          shape(c,'M22 34L34 34M22 108L38 94',null,'#186981',3);
        } else {
          shape(c,'M26 20L-5 7L-3 43L27 30L60 40L56 6Z',color);
          oval(c,26,25,9,9,'#ffbf42');
        }
      }
      if (look.neck==='charm') {
        shape(c,'M-26 0Q-12 57 27 87Q53 43 36 0',null,'#6a3e2c',6);
        shape(c,'M-26 0Q-12 57 27 87Q53 43 36 0',null,'#ffd05b',3);
        oval(c,27,88,9,10,'#ffc245');
      }
      if (look.neck==='scarf'||look.neck==='wrap') {
        shape(c,'M-33 10L-2 28L-23 116L-56 102Z',wrap);
        shape(c,'M-32 -16Q-12 6 30 4L38 -12Q55 1 48 25Q35 50 -34 23Q-49 6 -32 -16Z',wrap);
        shape(c,'M-37 5Q12 36 48 11M-50 90L-22 101',null,'#ffe8a3',4);
        shape(c,'M-29 22Q-12 30 3 31L-9 42Z','#38224155',null);
      }
      c.restore();
      const scale=id===16 ? .55 : .52;
      c.translate(neck-202*scale,chin-(id===16?294:310)*scale);
      c.scale(scale,scale);
      c.save();
      if (look.hat) {
        // Tuck high styles under the crown without cutting the locks below it.
        c.clip(new Path2D('M0 217Q60 187 84 112Q185 46 293 102L330 143Q370 214 410 240V400H0Z'));
      }
      c.drawImage(head(id,look),0,0);
      c.restore();
      accessories(c,look,id);
    });
  }
  function preview(canvas,id,look,slot='full') {
    const model=dressed(id,look||{});
    const crops={
      full:[0,0,360,1010],portrait:[37,24,284,284],
      cut:[47,23,242,234],hair:[47,23,242,234],skin:[47,23,242,234],
      extra:[62,63,214,168],hat:[55,21,221,135],neck:[102,205,159,110],
      bottom:[30,468,286,389],shoe:[37,863,289,132],pack:[10,217,154,277],coat:[54,219,256,265]
    };
    const [x,y,w,h]=crops[slot];
    canvas.width=canvas.height=slot==='portrait'?300:w;
    if (slot!=='portrait') canvas.height=h;
    const c=canvas.getContext('2d');
    const bg=c.createLinearGradient(0,0,0,canvas.height);
    bg.addColorStop(0,'#b38bcb');bg.addColorStop(1,slot==='full'?'#f9d5ad':'#dac2e8');
    c.fillStyle=bg;c.fillRect(0,0,canvas.width,canvas.height);
    if (slot==='full') oval(c,178,977,138,15,'#58335544',null);
    c.drawImage(model,x,y,w,h,0,0,canvas.width,canvas.height);
  }
  function draw(canvas,id,look) {preview(canvas,id,look,'portrait')}
  const pendingPreview=new WeakMap();
  function figure(canvas,id,look,slot) {
    if (sheets) return preview(canvas,id,look,slot);
    const request={};
    pendingPreview.set(canvas,request);
    load().then(()=>{
      if (pendingPreview.get(canvas)===request && canvas.isConnected) preview(canvas,id,look,slot);
    }).catch(()=>{canvas.hidden=true});
  }
  return {figure,swatch:figure,get ready(){return load()},get available(){return !!sheets},draw};
})();
