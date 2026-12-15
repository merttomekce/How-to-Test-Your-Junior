// Native 26 x 40 sprites for the world. Dialogue sheets use the same IDs.
const Cast = (() => {
  const ink = '#291d3c';
  const styles = [
    // hair, highlights, jacket, light, shadow, accessory
    ['#512a48','#994661','#6353a3','#ab91ee','#413778','bun'],
    ['#873c29','#e07c38','#348770','#65cf91','#28535e','glasses'],
    ['#362238','#754057','#be4353','#fa8671','#772c4a','bun'],
    ['#2d324e','#495884','#4364ad','#75b7f9','#344066','cap'],
    ['#6a3834','#bc6251','#c74c76','#ff8ba0','#832c57','phones'],
    ['#3b2860','#835cb2','#117d82','#27c5b0','#235279','glasses'],
    ['#263047','#40557b','#8547a7','#ce81df','#512e81','phones'],
    ['#5f5974','#b1abbf','#384568','#586992','#26304c','tie'],
    ['#4c3050','#884a64','#e27331','#ffbc43','#a44142','cap'],
    ['#542a36','#a84b30','#008789','#38d3bc','#254e68','hood'],
    ['#a84225','#ee8736','#cc7621','#ffd166','#763d2c','bob'],
    ['#432338','#784038','#823048','#cc5667','#592039','glasses'],
    ['#312439','#5a3e50','#dc7826','#ffbd41','#7f442c','bob'],
    ['#372136','#6e4338','#338877','#9ad7ac','#215958','waves'],
    ['#28203e','#47427b','#c23b43','#fc7360','#87334a','glasses'],
    ['#3d2936','#705040','#42734b','#8da752','#294645','beard'],
    ['#53203e','#a33e64','#158c92','#46d5cb','#175575','clips'],
    ['#542a36','#a84b30','#158c92','#46d5cb','#175575','hood'],
    ['#362031','#6b3d54','#385da2','#7296d0','#263963','glasses'],
    ['#372439','#764862','#713556','#b56780','#482940','waves']
  ];
  const staffLooks=[
    // Hair and coat palettes from the original team, accessory and complexion.
    [14,1,'glasses',0],[10,3,'bun',1],[7,11,'beard',2],[14,10,'bob',0],
    [1,14,'phones',0],[6,5,'cap',1],[10,5,'bun',0],[13,8,'waves',2],
    [6,6,'glasses',1],[13,1,'phones',0],[10,7,'bob',0],[14,11,'glasses',0],
    [6,10,'phones',1],[7,1,'bob',0],[14,8,'hood',0],[10,14,'bob',0],
    [6,18,'glasses',1],[0,5,'bun',2],[7,10,'glasses',0],[10,3,'bun',0],
    [13,5,'beard',2],[14,14,'glasses',0],[7,11,'bun',1],[9,7,'tie',0],
    [7,10,'glasses',0]
  ];
  for (const [hair,coat,kind] of staffLooks) {
    styles.push([...styles[hair].slice(0,2),...styles[coat].slice(2,5),kind]);
  }
  for (const id of [26,35]) styles[id].splice(0,2,'#b46931','#ffda83');
  const faces = [
    ['#ffcf92','#dc805b','#ff9673'], ['#bf7051','#8a4342','#d45850'],
    ['#f6b57c','#ba6051','#ed775e']
  ];
  const front = [
    '.........##...##......',
    '......###hh###h#......',
    '....##hhhHHhhhh###....',
    '...#hhHHHHHhHHHhhh#...',
    '..#hHHHHHHHHHHHHhhh#..',
    '..#HHhHHHHHHHHHhHhh#..',
    '.#hHHHHHHHHhHHHHhhh#..',
    '.#hhHHHHHhhshHHHhhhh#.',
    '.#hhHHHhhsssshHHhhhhh#',
    '#hhhHhhssffffshhhh#h#.',
    '.#hhhssfffffffsshh#...',
    '.#hhff##ffffff##fh#...',
    '.#hhff##ffffff##fh#...',
    '.#ssfF##ffffff##ff#...',
    '.#fsffrrffffffrrfs#...',
    '..##sfffffssffffs#....',
    '....#ssffffffffs#.....',
    '.....##sssssss##......',
    '.......#######........'
  ];
  const side = [
    '........##...##.......',
    '......##hh###h##......',
    '....##hhhHHhhhhh##....',
    '...#hhHHHHHHHHHHhh#...',
    '..#hhHHHHHHHHHHHHhh#..',
    '..#hHHHHHHHHHhHHHhh#..',
    '.#hhHHHHHHHHHHHHHhhh#.',
    '.#hhHhHHHHHHhhHHhHh#..',
    '.#hhhHHHHHhhhshHhh#...',
    '.#hhhhhHhhhhfsshhf#...',
    '.#hhhhhhhhhhfffssf#...',
    '.#hhhhhhsshhffff###...',
    '.#hhhhhsffshffff###...',
    '..#hhhhsffsfffff###...',
    '..#hhhhsfsfffffrrf#...',
    '...#hhhhssfffffff#....',
    '....#hhhhsffffffs#....',
    '.....####sssss##......',
    '.........#####........'
  ];
  const torso = [
    '.....#########....',
    '...##LLLddLLL##...',
    '..#LLLdssssLdLL#..',
    '..#LdLLLddLLLdL#..',
    '.#LLddLLccLLddcL#.',
    '.#Lc#cWccccWc#cc#.',
    '.#Lc#cYccccYc#cc#.',
    '.#cc#cccccccc#cd#.',
    '.#cd#ccLLLLcc#dd#.',
    '.#dd#cdccccdc#dd#.',
    '.#ff#cddddddc#fs#.',
    '.#ss#dddddddd#ss#.',
    '..##h########h##..'
  ];
  const bag = [
    '..######..',
    '.#YYYYOo#.',
    '#YWWYYYOO#',
    '#YYOOOOOo#',
    '#Oooooooo#',
    '#OYYYYYYo#',
    '#OYWWYYOo#',
    '#OOOOOOOo#',
    '.#oooooo#.',
    '..######..'
  ];
  const cache = new Map();
  // Each colleague has a prop or silhouette visible even without the nameplate.
  function details(id,stamp,rect) {
    switch (id) {
      case 0: // Mina's scarf and star pin
        stamp(['LccccccL','LLWWWWLL','.LLLLLL.','..cLLc..','..L..L..'],9,20);
        stamp(['.Y.','YWY','.O.'],5,7);
        break;
      case 1: // Leo's folded map and pencil
        stamp(['..#..','.###.','#YYY#','#OOO#','#ooo#','#YYY#'],4,5);
        stamp(['.#####.','#WWWWW#','#WLLLW#','#WWLWW#','#WLWLW#','.#####.'],3,25);
        break;
      case 2: // Ada's curls and planner
        for (const [x,y] of [[1,9],[2,5],[6,2],[11,1],[15,2],[19,5],[20,9],[2,15],[19,15]]) {
          stamp(['.###.','#HHh#','#Hhh#','#hhh#','.###.'],x,y);
        }
        stamp(['######','#Lddd#','#LYYY#','#Lddd#','#Lddd#','#WWWW#','######'],3,25);
        break;
      case 3: // Owen's tool belt
        rect('h',7,28,12,2);
        rect('O',11,28,3,2);
        stamp(['#####','#OOO#','#oYo#','#ooo#','#####'],5,28);
        break;
      case 4: // June's long hair and microphone
        for (const x of [3,19]) stamp(['#Hh#','#Hh#','#Hh#','#hh#','#hh#','#h#.','.#..'],x,17);
        rect('#',16,17,5);
        rect('#',15,16,2,2);
        break;
      case 5: // Kai's side sweep and paint-stained overalls
        stamp(['......####.','....##HHH#.','..##HHHHh#.','.#HHHHHhh#.','#HHHHHHhh#.'],5,0);
        stamp(['P.....P','P.....P','PPPPPPP','PPWPPPP','PPPPYPP','PRPPPPP','PPPPPPP'],9,23);
        break;
      case 6: // Zoe's braided hair and checklist
        for (let y=17;y<26;y+=3) stamp(['#Hh#','#hh#','.##.'],3,y);
        rect('Y',4,25,2);
        stamp(['.#####.','#WdddW#','#WWWWW#','#WLWPW#','#WWWWW#','#WLWPW#','#WWWWW#','.#####.'],15,24);
        break;
      case 7: // Sam's silver beard, suit and tie
        stamp(['H..........H','HH........HH','.HHHHHHHHHH.','..hhHHHHhh..','....hhhh....'],7,16);
        stamp(['dWWWWWWd','cdWRRWdc','ccdRRdcc','ccdRRdcc','ccdRRdcc','ccdRRdcc','ccddddcc'],9,22);
        break;
      case 8: // Remy's shoulder bag
        for(let i=0;i<8;i++) rect('h',8+i,21+i,2,1);
        stamp(['#######','#YYYYY#','#OOYOO#','#ooooo#','#######'],14,28);
        break;
    }
  }

  function sprite(id,dir,step,blink,badge,running=false,pose='',look) {
    const key = [id,dir,step,blink,badge,running,pose,look?.key].join('/');
    if (cache.has(key)) return cache.get(key);
    const cell = document.createElement('canvas');
    cell.width = 26;
    cell.height = 40;
    const ctx = cell.getContext('2d');
    const [h,H]=look?.hair || styles[id];
    const [c,L,d]=look?.coat || styles[id].slice(2);
    const kind=look?.extra || styles[id][5];
    const cut=look?.cut || styles[id][5];
    const [f,s,r] = look?.skin || faces[id>=20?staffLooks[id-20][3]:[2,0,1,2,0,2,1,0,1,0,0,1,2,1,0,2,2,0,1,2][id]];
    const junior=id===9 || id===16 || id===17;
    const colors = {'#':ink,h,H,c,L,d,f,F:f,s,r,W:'#fff7db',Y:'#ffdc51',O:'#f59534',o:'#ad4c35',
      p:'#384469',P:'#58699a',R:'#dc4543',C:'#7af4eb'};
    const pants=look?.bottom?.[2], shoe=look?.shoe?.[2];
    if (pants) [colors.p,colors.P]=look.bottom;
    if (shoe) [colors.b,colors.B]=look.shoe;
    function backpack(x) {
      if (look?.pack==='off') return;
      if (!look?.pack) return stamp(bag,x,21);
      [colors.g,colors.G]=look.pack;
      stamp(['..######..','.#GGGGGG#.','#GggggggG#','#gggWWggg#','#GGGGGGGG#',
        '#gggggggg#','#gGGGGGGg#','#gGggggGg#','.########.'],x,21);
    }
    function rect(color,x,y,w=1,t=1) {
      ctx.fillStyle = colors[color];
      ctx.fillRect(x,y,w,t);
    }
    function stamp(rows,x,y) {
      rows.forEach((row,j) => [...row].forEach((pixel,i) => {
        if (pixel !== '.') rect(pixel,x+i,y+j);
      }));
    }
    const profile = dir==='left' || dir==='right';
    const back = dir==='up';
    if (dir==='left') {
      ctx.translate(26,0);
      ctx.scale(-1,1);
    }
    const stride = step===1 ? 1 : step===3 ? -1 : 0;
    const bob = stride ? (running?-2:-1) : 0;
    for (const sign of [-1,1]) {
      const phase = sign*stride;
      const x = 10+(profile ? phase*(running?6:4) : sign*3);
      const y = 30+(phase===-1 ? (running?-4:-2) : 0);
      rect('#',x,y-2,6,10);
      rect('p',x+1,y,4,6);
      rect('P',x+1,y,2,4);
      if (pants==='cargo') stamp(['PPPP','p##p','pppp'],x+1,y+1);
      if (pants==='short' || pants==='skirt') rect('f',x+1,y+3,4,3);
      if (pants==='stripe') rect('P',x+3,y,1,6);
      if (pants==='rip') stamp(['WWp.','.ppW','pWW.'],x+1,y+1);
      if (pants==='cuff') rect('P',x+1,y+4,4);
      if (pants==='flare') stamp(['#Pppp#','#PPpp#','PPpppp'],x,y+3);
      rect('#',x-(profile?0:1),y+5,7,5);
      if (shoe) {
        const rise=shoe==='boot'?3:shoe==='high'?2:0;
        rect('b',x+1,y+6-rise,4,2+rise);
        if (rise) rect('B',x+1,y+6-rise,4);
        if (shoe==='open') rect('f',x+1,y+6,4);
        if (shoe==='sport') rect('B',x+1,y+6,3);
        if (shoe==='low') rect('B',x+2,y+6,2);
        rect('B',x,y+8,profile?6:5);
        if (shoe!=='low') rect('W',x+4,y+7);
        continue;
      }
      rect(junior?'R':'h',x+1,y+6,4,2);
      rect('W',x,y+8,profile?6:5);
      rect('W',x+3,y+6,2);
    }
    ctx.translate(0,bob);
    if (pants==='skirt') {
      rect('#',5,29,16,6);
      rect('p',6,29,14,5);
      for (let x=7;x<20;x+=3) rect('P',x,30,1,4);
      rect('P',6,33,14);
    }
    if (profile) {
      rect('#',7,17,12,15);
      rect('c',8,18,10,12);
      rect('L',17,21,1,8);
      if (junior) backpack(3);
      const arm = 11-3*stride;
      rect('#',arm,21,6,10);
      rect('L',arm+1,22,4,3);
      rect(look?.shortSleeves?'f':'c',arm+1,24,4,3);
      rect(look?.shortSleeves?'s':'d',arm+1,27,4);
      rect('f',arm+1,28,4,2);
    } else {
      stamp(torso,4,18);
      if (!back && look?.patch) stamp(look.patch,9,22);
      // Opposite arms swing past the jacket hem on a planted step.
      if (stride) {
        for (const sign of [-1,1]) {
          const x=sign<0?5:17;
          const swing=sign*stride*(back?-1:1);
          rect('c',x+1,25,2,4);
          rect('d',x+1,27+swing,2);
          rect('f',x+1,28+swing,2);
          rect('s',x+1,29+swing,2);
          rect('#',x+1,30+swing,2);
          if (swing<0) ctx.clearRect(x,30,4,2);
        }
      }
      if (look?.shortSleeves) for (const x of [6,18]) {
        rect('f',x,25,2,3);
      }
      if (junior && back) backpack(8);
      if (!back && (badge || !junior)) {
        rect('#',14,24,4,5);
        rect('W',14,25,4,3);
        rect('Y',15,24,2,2);
      }
    }
    const neck=look?.neck;
    if (neck==='scarf'||neck==='wrap') {
      const color=neck==='wrap'?'C':'R';
      rect(color,6,19,14,3);
      rect(color,profile?8:9,22,3,6);
      rect('W',profile?8:9,25,3);
    }
    if (!back) {
      const x=profile?16:10;
      if (neck==='tie') stamp(['CCC','.C.','.C.','CCC','.C.'],x+1,21);
      if (neck==='bow') stamp(['RR..RR','RRYYRR','RR..RR'],x,21);
      if (neck==='charm') stamp(['Y...Y','.Y.Y.','..Y..','.YYY.','..Y..'],x,21);
    }
    if (cut==='bun' && !look?.hat) {
      stamp(['..#####..','.#HHHHH#.','#HHHHHhh#','#HHHhhhh#','.#hhhhh#.'],3,0);
    }
    stamp(profile?side:front,2,2);
    if (cut==='crop') {
      ctx.clearRect(0,0,26,8);
      stamp(['.....########.....','...##hhHHHhhh##...','..#hhHHHHHhhhhh#..',
        '.#hHHHhhhhhhHHhh#.','.#HhhhHHhhhhhhhH#.','#hhhhhhhhhhhhhhhh#'],4,3);
      if (!back) stamp(['...hhhhhssssss','..hhssffffffff','.hhssfffffffff'],6,9);
    }
    if (cut==='bob') {
      for (const x of [3,19]) stamp(['#Hh#','#Hh#','#Hh#','#Hh#','#hh#','###.'],x,14);
      if (id===12) {
        ctx.fillStyle='#44c7bb';
        ctx.fillRect(6,10,4,2); ctx.fillRect(9,8,3,2);
        stamp(['.##......##.','#YO######OY#','#YO#....#OY#','.##......##.'],7,20);
      } else if (!junior) stamp(['..WW#','.WWs#','WWs#.','Ws#..','s#...'],4,23);
    }
    if (id===11) {
      ctx.clearRect(0,0,26,11);
      stamp(['....########....','..##ffffffff##..','.#fFFFffffffff#.','#ffffffffffffff#','#ffffffffffffff#','#ffffffffffffff#'],5,5);
    }
    if (id===13 || id===27) stamp(['hhhhh','hh.hh'],11,16);
    if (id===11 || id===25 || id===36 || kind==='beard') stamp(['h..........h','hh........hh','.hhhffffhhh.','..hhhhhhhh..','....hhhh....'],7,16);
    if ([28,32,39,41].includes(id)) for (const x of [3,19]) stamp(['#Hh#','#hh#','#Hh#','#hh#','#Hh#','.#h#','.##.'],x,15);
    if (id===43) stamp(['dWWWWWWd','cdWRRWdc','ccdRRdcc','ccdRRdcc','ccddddcc'],9,22);
    if (id===14) {
      stamp(['.####.','#HHhh#','#hhhh#','.####.'],5,0);
      rect('h',6,10,13,2);
    }
    if (back) {
      rect('h',5,10,15,8);
      rect('H',6,9,12,3);
      rect('H',8,12,6,1);
      rect('h',7,18,10,1);
      rect('h',9,19,6,1);
    } else if (blink) {
      for (const x of profile?[18]:[8,16]) rect('f',x,13,2,2);
    } else {
      for (const x of profile?[18]:[8,16]) rect('W',x,13);
    }
    if (cut==='hood') {
      rect('O',7,6,4); rect('O',6,7,2); rect('O',13,6,2);
      if (!profile && !back) {
        rect('Y',6,10,2); rect('Y',7,9,2);
      }
    }
    const sides=profile?[3]:[3,19];
    if (cut==='braid'||cut==='mane') for (const x of sides) {
      if (cut==='braid') stamp(['#HH#','#hh#','.HH#','#hh.','.HH#','#hh.','.YY.','.hh.'],x,15);
      else stamp(['#Hhh#','#Hhh#','#hhh#','#hHh#','#hHh#','#hhh#','#hHh#','.#hh#','..##.'],x-1,13);
    }
    if (cut==='mane' && back) rect('h',6,16,14,6);
    if (cut==='crest') stamp(['.#..##..#.', '#H##HH##H#','#HHHHHHHH#','.#HhhhhH#.','.#hhhhhh#.'],8,0);
    if (cut==='puffs'||cut==='curl'||cut==='tail') {
      const locks=cut==='puffs'?[1,17]:cut==='tail'?[2]:[2,7,12,17];
      for (const x of locks) stamp(['..####..','.#HHHH#.','#HHhHhh#','#HhhhhH#','#hhHHhh#','.#hhhh#.','..####..'],x,cut==='curl'?3+x%2:0);
      if (cut==='tail') stamp(['#Hhh#','#Hhh#','#hhh#','#Hhh#','#Hhh#','#hhh#','#hHh#','#hhh#','.#hh#','.#hh#','..##.'],0,6);
    }
    if (cut==='wave') stamp(['....HHHHHHHH','..HHHHHHHHhh','.HHHHHhhhhh.','HHHHhhhh....','Hhhhh.......','hhh.........'],6,6);
    if (cut==='fringe' && !back) {
      rect('h',6,7,14,5);
      for (let x=7;x<20;x+=3) rect('H',x,8,1,3);
    }
    const hat=look?.hat;
    if (hat) {
      ctx.clearRect(0,0,26,6);
      ctx.clearRect(0,6,4,2);
      ctx.clearRect(22,6,4,2);
    }
    if (hat && hat!=='cap') {
      const tint=({wool:'C',brim:'Y',beret:'R',bucket:'O'})[hat];
      rect('#',5,2,16,6);rect(tint,6,3,14,5);
      rect('#',3,6,20,4);rect(tint,4,7,18,2);
      if (hat==='wool') stamp(['.WW.','WWWW','.WW.'],11,0);
      if (hat==='beret') {rect('R',3,3,8,4);rect('#',10,1,2,2)}
      if (hat==='brim') {rect('o',5,5,16,2);rect('Y',0,7,26,2)}
      if (hat==='bucket') {rect('O',2,8,22,3);rect('W',5,6,16)}
    }
    if (kind==='cap'||hat==='cap') {
      if (hat==='cap') [colors.c,colors.L,colors.d]=styles[16].slice(2,5);
      stamp(['....##########....','..##LLLLLLLccc##..','.#LLLccYYYccccc#..',
        '.#LLcccYYYccccc#..','.#cccccccccccccc#.','##################','.dddddddddddddddd.'],profile?6:4,3);
    }
    if (kind==='glasses' && (!junior || !back)) {
      for (const x of junior && profile?[16]:[6,14]) {
        rect('#',x,12,6); rect('#',x,16,6); rect('#',x,12,1,4); rect('#',x+5,12,1,4);
        rect('W',x+1,15);
      }
      rect('#',12,13,junior && profile?4:2);
    }
    if (kind==='phones') {
      rect('#',6,4,13); rect('L',8,3,9);
      for (const x of [3,19]) {
        rect('#',x,10,4,7); rect('L',x+1,11,2,4);
      }
      rect('#',17,17,4); rect('#',16,16,2);
    }
    if (cut==='clips') {
      for (const x of profile?[3]:[2,19]) stamp(['#HHhh','#Hhh#','#hhH#','#hHHh','#hhH#','.hh##','..##.'],x,13);
      if (!back && dir!=='right' && !hat && !look?.extra) stamp(['YY..','.YY.','YY..','.YY.'],5,7);
      if (back) rect('h',6,17,14,3);
    }
    if (id===17 && !look?.cut && !back && !hat) stamp(['...Y','..YY','.YY.','YY..'],10,4);
    if (kind==='band') rect('R',4,9,18,2);
    if (kind==='star') stamp(['..Y..','YYYYY','.YYY.','Y...Y'],4,9);
    if (kind==='rose') stamp(['.RRR.','RRWRR','.RRR.','C.C..'],4,10);
    if (kind==='hoop'||kind==='stud') for (const x of profile?[9]:[4,19]) {
      stamp(kind==='hoop'?['YYY','Y.Y','YYY']:['.W.','.C.','CCC','.C.'],x,16);
    }
    if (!back) {
      if (kind==='mask') stamp(['##########','#CCCCCCCC#','#CWWWWWWC#','.########.'],profile?12:8,16);
      if (kind==='patch') stamp(['######','#hhhh#','#hhhH#','.####.'],profile?16:6,12);
      if (kind==='visor') {rect('#',5,12,17,4);rect('C',6,13,15,2);rect('W',17,13,2)}
      if (kind==='shade') {
        rect('#',5,12,17,2);
        for (const x of profile?[16]:[6,14]) stamp(['######','#Pppp#','.####.'],x,13);
      }
    }
    if (id===18) {
      stamp(['.....########.....','...##YYYYYOOO##...','..#YOOOOOOOOOo#...','.#YOOOOOOOOOOoo#..','.#OOOOOOOOOOOOo#..','##################','#YOYOYOYOYOYOYOoO#','#OOOOOOOOOOOOOOoo#','##################'],4,1);
      for (const x of [3,19]) stamp(['#Hh#','#hh#','.#hh#','#hh#','.##.'],x,15);
    }
    if (id===19) {
      stamp(['hhh.hhh','hh...hh'],10,16);
      stamp(['.###....###.','#RRR####RRR#','#RoR#..#RoR#','.###....###.'],7,20);
    }
    if (id===44) {
      colors.T='#159b98';
      colors.H='#f1dbcd';
      stamp(['...#####...','..#HHHHH#..','.#HHHHHhh#.','#HHHhhhhh#.','#HHhhhhhh#.','.#hhRRRWRRR','..#RRWRRRR.','..RRRR.....'],2,0);
      stamp(['.....HHHHHH','...HHHHHHh.','.HHHHHHhh..','HHHHhhh....','HHhh.......'],6,5);
      for (const x of [4,20]) rect('Y',x,16,2,2);
      stamp(['#..#','.##.'],11,17);
      stamp(['TWWWWWWT','TTWWWWTT','TTTTTWWT','TTTTWYYW','TTTTTWWT','TTTTTTTT','TTTTTTTT'],9,21);
    }
    if (!junior) details(id,stamp,rect);
    // Hands and props use the same palette and foot anchor as the walking frames.
    if (pose==='phone'||pose==='call') {
      const call=pose==='call', x=call?19:14,y=call?12:21;
      rect('#',x-1,y+5,7,call?11:5);
      rect('c',x,y+6,5,call?9:3);
      rect('#',x,y,5,9);
      rect(call?'p':'C',x+1,y+1,3,5);
      rect('W',x+2,y+7);
      rect('f',x-1,y+4,2,3);
    } else if (pose==='watch') {
      rect('#',6,23,13,6);
      rect('L',7,24,8,3);
      rect('f',14,24,4,3);
      rect('#',10,23,4,5);
      rect('W',11,24,2,2);
    } else if (pose==='stretch') {
      for (const x of [0,22]) {
        rect('#',x,10,4,16);
        rect('f',x+1,11,2,4);
        rect('L',x+1,16,2,9);
        rect('c',x===0?3:20,22,3,4);
      }
    } else if (pose==='type'||pose==='tap') {
      rect('#',4,25,18,7);
      rect('P',5,26,16,5);
      for (let x=6;x<21;x+=3) rect('W',x,28,2,1);
      const tap=pose==='tap'?1:0;
      rect('f',6,24+tap,4,3);
      rect('f',16,25-tap,4,3);
      rect('#',4,29,18,4);
      rect('p',5,30,16,2);
      rect('Y',12,30,2,2);
    }
    if (cache.size>=1200) cache.clear();
    cache.set(key,cell);
    return cell;
  }
  const portraits=new WeakMap();
  function portrait(canvas,id,large=false,look) {
    const player=id===16 || id===17;
    const request={};
    portraits.set(canvas,request);
    if (player && Portrait.available) return Portrait.draw(canvas,id,look||{});
    // Show a sprite while loading, and never paint a late response over the next speaker.
    canvas.width=canvas.height=24;
    canvas.getContext('2d').drawImage(sprite(id,'down',0,false,false,false,'',look),-1,0);
    if (!large && !player) return;
    const [name,cols,rows,slot]=id===44?['rosie',1,1,0]:id>=20?['staff',6,4,id-20]:id>=16?['new-team',2,2,id-16]:['portraits',4,4,id];
    const fallback=()=>Art.load('art/'+name+'.png').then(sheet=>{
      if (portraits.get(canvas)!==request) return;
      const w=sheet.naturalWidth/cols, h=sheet.naturalHeight/rows;
      canvas.width=canvas.height=300;
      canvas.getContext('2d').drawImage(sheet,(slot%cols)*w+3,Math.floor(slot/cols)*h+3,w-6,h-6,0,0,300,300);
    }).catch(console.warn);
    if (!player) return fallback();
    Portrait.ready.then(()=>{
      if (portraits.get(canvas)===request) Portrait.draw(canvas,id,look||{});
    },fallback);
  }
  return {sprite,portrait,get ready(){return Portrait.ready}};
})();
