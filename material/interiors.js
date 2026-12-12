// Scene art uses the same 560 by 315 world coordinates as the sprites.
// The first row follows the back wall. Each [left,right,bottom] marks the
// front edge of a furnishing. Islands can be walked around on every open side.
const Interiors = [
  {
    image:'lobby2',
    wall:[[0,124,147],[124,194,114],[194,362,152],[362,478,114]],
    islands:[[12,152,43,38],[59,150,55,33],[468,181,19,15],
      [80,263,22,47],[107,281,61,26],[389,281,61,26],[461,271,80,39]],
    seated:{id:0,x:280,edge:105},
    exhibit:[92,260,'Studio directory',[78,255,25,55],
      'Reception keeps the ground floor open to visitors. The six departments are upstairs, and the Project Manager works on floor 7.']
  },
  {
    image:'f1',
    wall:[[0,97,144],[97,174,132],[174,385,151],[394,478,126]],
    islands:[[28,250,35,53],[72,248,95,36],[77,284,109,23],[355,263,178,40]],
    colleague:[190,180],
    partner:[10,410,166],
    arcade:[47,245],
    exhibit:[285,155,'City model',[174,66,212,86],
      'The painted line on the wall map crosses the suspension bridge. On the model, a second route ducks through a tunnel under the hill.']
  },
  {
    image:'f2',
    wall:[[0,168,151],[176,199,120],[203,354,150],[233,332,162],[364,478,118]],
    islands:[[24,263,145,43],[378,273,14,11],[397,251,111,37],[424,285,49,17]],
    colleague:[374,177],
    partner:[11,114,177],
    exhibit:[280,166,'Sprint board',[208,33,151,61],
      'The team moves a card after each handoff. A row of yellow notes at the bottom leaves room for ideas from Friday’s play session.']
  },
  {
    image:'f3',
    wall:[[0,175,132],[190,233,143],[233,333,109],[265,301,144],[333,374,143],[386,458,117]],
    islands:[[13,258,177,47],[383,250,114,45],[456,294,34,8],[510,279,30,20]],
    colleague:[292,177],
    partner:[12,409,173],
    exhibit:[104,136,'Server racks',[21,38,149,86],
      'Blue cables run from the build machines to the test benches. Each blinking row belongs to a different machine.']
  },
  {
    image:'f4',
    wall:[[0,49,150],[49,354,138],[356,478,137]],
    islands:[[49,132,7,17],[87,132,25,13],[147,132,12,17],[186,132,25,13],[245,132,12,17],
      [285,132,25,13],[345,132,8,20],[36,278,14,10],[50,248,95,38],[65,286,97,22],
      [145,264,32,30],[373,265,142,43],[408,243,71,24],[471,181,18,15]],
    colleague:[146,181],
    partner:[13,316,180],
    exhibit:[446,141,'Recording booth',[417,48,59,88],
      'Support records short walkthroughs here. The fabric panels keep keyboard clicks and conversations from the next desk out of the recording.']
  },
  {
    image:'f5',
    wall:[[0,196,144],[196,364,152],[366,478,140]],
    islands:[[34,257,37,46],[74,254,90,35],[79,285,61,22],[374,265,143,43]],
    colleague:[347,183],
    partner:[14,121,173],
    arcade:[53,250],
    exhibit:[253,157,'Concept art',[207,23,148,62],
      'The artist painted the last bend in the coastal road at sunset. Look for the same curve on the drawing tablet below.']
  },
  {
    image:'f6',
    wall:[[0,40,143],[40,183,141],[183,380,146],[380,478,127]],
    islands:[[33,257,144,48],[367,251,137,55],[384,241,100,13]],
    colleague:[153,176],
    partner:[15,421,166],
    exhibit:[303,150,'Evidence wall',[196,22,171,70],
      'A photograph of the harbor appears twice. The team keeps both views so they can compare the same streets at different times of day.']
  },
  {
    image:'f7',
    wall:[[0,155,142],[171,190,107],[204,373,139],[434,478,116]],
    islands:[[42,250,142,46],[84,286,57,18],[380,274,24,24],[413,252,112,49]],
    seated:{id:7,x:281,edge:91},
    exhibit:[81,146,'Meeting room',[22,11,123,122],
      'The long table faces the harbor. Through the glass you can see the bridge that inspired the model on the Game Design floor.']
  }
];
if (typeof module !== 'undefined') module.exports = Interiors;
