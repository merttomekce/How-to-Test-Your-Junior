// Native 26 x 40 cells. The same sprites are cropped for the HUD and conversations.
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
    ['#542a36','#a84b30','#008789','#38d3bc','#254e68','hood']
  ];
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

  function sprite(id,dir,step,blink,badge) {
    const key = [id,dir,step,blink,badge].join('/');
    if (cache.has(key)) return cache.get(key);
    const cell = document.createElement('canvas');
    cell.width = 26;
    cell.height = 40;
    const ctx = cell.getContext('2d');
    const [h,H,c,L,d,kind] = styles[id];
    const [f,s,r] = faces[[2,0,1,2,0,2,1,0,1,0][id]];
    const colors = {'#':ink,h,H,c,L,d,f,F:f,s,r,W:'#fff7db',Y:'#ffdc51',O:'#f59534',o:'#ad4c35',
      p:'#384469',P:'#58699a',R:'#dc4543'};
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
    const bob = stride ? -1 : 0;
    for (const sign of [-1,1]) {
      const phase = sign*stride;
      const x = 10+(profile ? phase*4 : sign*3);
      const y = 30+(phase===-1 ? -2 : 0);
      rect('#',x,y-2,6,10);
      rect('p',x+1,y,4,6);
      rect('P',x+1,y,2,4);
      rect('#',x-(profile?0:1),y+5,7,5);
      rect(id===9?'R':'h',x+1,y+6,4,2);
      rect('W',x,y+8,profile?6:5);
      rect('W',x+3,y+6,2);
    }
    ctx.translate(0,bob);
    if (profile) {
      rect('#',7,17,12,15);
      rect('c',8,18,10,12);
      rect('L',17,21,1,8);
      if (id===9) stamp(bag,3,20);
      const arm = 11-3*stride;
      rect('#',arm,21,6,10);
      rect('L',arm+1,22,4,3);
      rect('c',arm+1,24,4,3);
      rect('d',arm+1,27,4);
      rect('f',arm+1,28,4,2);
    } else {
      stamp(torso,4,18);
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
      if (id===9 && back) stamp(bag,8,21);
      if (!back && (badge || id!==9)) {
        rect('#',14,24,4,5);
        rect('W',14,25,4,3);
        rect('Y',15,24,2,2);
      }
    }
    if (kind==='bun') {
      stamp(['..#####..','.#HHHHH#.','#HHHHHhh#','#HHHhhhh#','.#hhhhh#.'],3,0);
    }
    stamp(profile?side:front,2,2);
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
    if (kind==='hood') {
      rect('O',7,6,4); rect('O',6,7,2); rect('O',13,6,2);
      if (!profile && !back) {
        rect('Y',6,10,2); rect('Y',7,9,2);
      }
    }
    if (kind==='cap') {
      stamp(['....##########....','..##LLLLLLLccc##..','.#LLLccYYYccccc#..',
        '.#LLcccYYYccccc#..','.#cccccccccccccc#.','##################','.dddddddddddddddd.'],profile?6:4,3);
    }
    if (kind==='glasses') {
      for (const x of [6,14]) {
        rect('#',x,12,6); rect('#',x,16,6); rect('#',x,12,1,4); rect('#',x+5,12,1,4);
        rect('W',x+1,15);
      }
      rect('#',12,13,2);
    }
    if (kind==='phones') {
      rect('#',6,4,13); rect('L',8,3,9);
      for (const x of [3,19]) {
        rect('#',x,10,4,7); rect('L',x+1,11,2,4);
      }
      rect('#',17,17,4); rect('#',16,16,2);
    }
    if (id!==9) details(id,stamp,rect);
    cache.set(key,cell);
    return cell;
  }
  function portrait(canvas,id) {
    canvas.width=24;
    canvas.height=24;
    canvas.getContext('2d').drawImage(sprite(id,'down',0,false,false),-1,0);
  }
  return {sprite,portrait};
})();
