// To add a game: put its HTML in games/, a picture in assets/<id>.jpg, and add one entry here.
// pace: 'calm' or 'challenge'. category: extra filter names (may be empty).
const BRAND='ClickCalm';
const GAMES=[
{id:'quiet-snow',title:'Quiet snow',pace:'calm',category:['Build & create','Flick & throw'],controls:'Drag, flick and hold',featured:true,color:'#26345c',description:'Roll snowballs, build a snowman and pour snow on a winter night.'},
{id:'pebble-river',title:'Pebble river',pace:'calm',category:['Flick & throw'],controls:'Drag and flick',featured:true,color:'#1f5f73',description:'Flick pebbles across a sunny river and watch them skip.'},
{id:'monkey-rope-climb',title:'Monkey rope climb',pace:'challenge',category:[],controls:'Rapid clicking',description:'Click fast to get seven monkeys up the rope. Each one is heavier.'},
{id:'cracker-night',title:'Cracker night',pace:'calm',category:[],controls:'Click and hold',color:'#1c1a3d',description:'Light anar, chakri, rockets, sky shots, bombs and sparklers on a Diwali night.'},
{id:'kite-fight',title:'Kite fight',pace:'challenge',category:[],controls:'Move mouse and hold',color:'#2b6fa8',description:'Steer your kite, hold to pull your string and cut rivals across nine rounds.'}
].map(g=>({file:`games/${g.id}.html`,thumb:`assets/${g.id}.jpg`,...g}));
