import {visitorDeckOutline} from './visitor-deck.js';
// 030e design pilot: shared measurements for external hull and walkable encounter decks.
// No imports from game state. Keep the original own cutter and story-boarding plan intact.
// Approved lineup uses 0.4 m per world unit (own cutter's convention).
export const NEEDLEFIN_SCALE=2.5;
const profiles=Object.freeze({
 needlefin:Object.freeze({id:'needlefin',name:'Needlefin',role:'Coastal fishing boat',L:8,W:3.2,H:.8,stern:.13,bow:.30,transom:.56,rig:'fishing',masts:[{z:0,h:5.8,w:3.8}],hull:'#9c724b',band:'#467a62',sail:'#d4b985',deck:'#b58e5e',speed:.6,turn:1.2,guns:0,drift:34,clearance:14,overlapFore:36,alongsideFore:14,alongsideLimit:31,actorScale:NEEDLEFIN_SCALE,planRows:['#####','#...#','#...#','#...#','#...#','#...#','#...#','#...#','##.##','#####']}),
 bluecant:Object.freeze({id:'bluecant',name:'Blue Cant',role:'Marine inspection cutter',L:22,W:6.4,H:2.4,actorScale:2.5,clearance:18,overlapFore:56,alongsideFore:25,alongsideLimit:44,stern:.38,bow:.39,transom:.28,rig:'schooner',masts:[{z:-.23,h:14,w:7.5},{z:.18,h:17,w:8.5}],hull:'#cedde1',band:'#245d84',sail:'#f5f3e9',deck:'#ba956a',speed:1.10,turn:1.05,guns:3,drift:65,planRows:['#########','###...###','##.....##','##.....##','#.......#','#.......#','#.......#','#.......#','#.......#','#.......#','##.....##','##.....##','###...###','####.####','#########']}),
 hearthbell:Object.freeze({id:'hearthbell',name:'Hearthbell',role:'Merchant trader',L:21,W:9.2,H:2.65,actorScale:2.5,clearance:22,overlapFore:55,alongsideFore:25,alongsideLimit:48,stern:.20,bow:.18,transom:.75,rig:'square',masts:[{z:-.22,h:15,w:10},{z:.22,h:12,w:8}],hull:'#7b482d',band:'#c7a543',sail:'#e7ba6b',deck:'#a87848',speed:.76,turn:.65,guns:2,drift:47,planRows:['#############','##.........##','#...........#','#...........#','#...........#','#...........#','#...........#','#...........#','##.........##','###.......###','####.....####','#####...#####','######.######','#############']}),
 patchwake:Object.freeze({id:'patchwake',name:'Patchwake',role:'Wrecker salvage hulk',L:24,W:8.6,H:2.9,actorScale:2.5,clearance:21,overlapFore:58,alongsideFore:27,alongsideLimit:47,stern:.40,bow:.20,transom:.49,rig:'patch',list:-.14,masts:[{z:-.28,h:13,w:9},{z:.28,h:3.2,w:7,broken:true}],hull:'#5a3737',band:'#cf793e',sail:'#9a644f',deck:'#ac7549',speed:.87,turn:.78,guns:3,drift:53,planRows:['#############','##.........##','#...........#','#...........#','#...........#','#...........#','#...........#','#...........#','#...........#','#...........#','##.........##','###.......###','####.....####','#####...#####','######.######','#############']}),
 crownhold:Object.freeze({id:'crownhold',name:'Crownhold',role:'Great Marine flagship',L:32,W:10.5,H:5.625,actorScale:2.5,overlapFore:70,alongsideFore:34,alongsideLimit:57,stern:.45,bow:.45,transom:.60,rig:'flagship',masts:[{z:-.27,h:27.81,w:12},{z:0,h:35.535,w:13},{z:.28,h:26.265,w:10}],hull:'#bacbd1',band:'#274c72',sail:'#f4e0b1',deck:'#b78f63',speed:.74,turn:.58,guns:5,drift:42,clearance:24,planRows:['###############','###.........###','##...........##','#.............#','#.............#','#.............#','#.............#','#.............#','#.............#','#.............#','#.............#','#.............#','#.............#','##...........##','##...........##','###.........###','####.......####','#####.....#####','######...######','###############']})
});
export const vesselProfile=id=>profiles[id]||null;
export const vesselIds=Object.freeze(Object.keys(profiles));
export function hullWidth(p,t){const u=(t+1)/2,round=Math.pow(Math.sin(Math.PI*Math.max(.012,Math.min(.999,u))),p.rig==='square'?.28:.61),transom=t<-.55?p.transom*Math.pow((-t-.55)/.45,1.2):0;return p.W*.5*Math.max(round,transom)*(1+.09*Math.sin(t*Math.PI))}
export const hullTop=(p,t)=>p.H+(t<0?p.stern:p.bow)*Math.pow(Math.abs(t),3)*p.H;
// Shared fishing hull outline, 20 x 8 world units, same shape as its sea model.
function fishingDeck(p){
 const cell=2.5,center=5,stern=2.5,bow=stern+p.L*NEEDLEFIN_SCALE;
 const width=z=>z<stern||z>bow?-1:hullWidth(p,2*(z-stern)/(bow-stern)-1)*NEEDLEFIN_SCALE;
 const outline={center,stern,bow,width,contains(x,z,radius=0){
  for(let i=0;i<16;i++){const a=i*Math.PI/8;if(Math.abs(x+radius*Math.cos(a)-center)>width(z+radius*Math.sin(a)))return false}return true
 }};
 const item=(x,z,kind,w,d,tint,rot=0)=>({x,z,kind,w,d,tint,rot});
 const rooms=[{x:center,z:8.3,d:0,name:'Quarter boarding gate',kind:'exit'},{x:3.0,z:12.8,d:1,name:'Fishing deck',kind:'view'},{x:center,z:15.9,d:2,name:'Foredeck catch hatch',kind:'view'},{x:center,z:20,d:3,name:'Bow lookout',kind:'view'}];
 const hatch={x:center,z:17.8},hatchStand={x:center,z:15.9};
 return {cell,map:p.planRows.slice(),outline,rooms,people:[],fixtures:[
  item(center,5.2,'fishcuddy',3.2,2.9,p.band),
  item(center,12.5,'fishmast',.65,.65,p.sail),
  item(center+2.55,13.45,'fishnet',.45,2.2,'#cab88e'),
  {...item(hatch.x,hatch.z,'fishhatch',1.25,1.15,p.band),walkable:true}
 ],hatch,hatchStand,boardingGate:{side:-1,z:8.3,half:.65},lamps:[],cutaway:true,boarding:true,visitor:true,flag:p.id,deckTint:p.deck,hullTint:p.hull,bandTint:p.band,railTint:p.band,waterDepth:p.H*NEEDLEFIN_SCALE,radius:1.12,exit:rooms[0]};
}
function fishingHold(p){
 const cell=2.5,center=5,map=['#####','#...#','#...#','#...#','#...#','#...#','#...#','#####'];
 const rooms=[{x:center,z:2.5,d:0,name:'Cuddy ladder'},{x:center,z:8.1,d:1,name:'Low berth and stores'},{x:center,z:14.5,d:2,name:'Catch boxes'}];
 return {cell,map,rooms,people:[],fixtures:[
  {x:2.65,z:7.3,kind:'fishberth',w:1.65,d:4.3,tint:'#839c7e'},
  {x:7.3,z:11.4,kind:'fishbox',w:1.45,d:1.8,tint:'#a78255'},
  {x:7.3,z:14.25,kind:'fishbox',w:1.45,d:1.8,tint:'#95734b'}
 ],lamps:[],cutaway:true,boarding:false,visitor:true,visitorHold:true,lowCuddy:true,flag:p.id,deckTint:p.deck,radius:1.12,headroom:3.6,exit:rooms[0]};
}
// 100c pilot: Blue Cant has the same 22 m x 6.4 m shape at sea and underfoot.
// Keep an open axial walkway from ladder to bow, with equipment along the sides.
function blueDeck(p){
 const cell=4.5,center=18,stern=4.5,bow=stern+p.L*p.actorScale;
 const width=z=>z<stern||z>bow?-1:hullWidth(p,2*(z-stern)/(bow-stern)-1)*p.actorScale;
 const outline={center,stern,bow,width,contains(x,z,radius=0){
  for(let i=0;i<16;i++){const a=i*Math.PI/8;if(Math.abs(x+radius*Math.cos(a)-center)>width(z+radius*Math.sin(a)))return false}return true
 }};
 const item=(x,z,kind,w,d,tint,rot=0)=>({x,z,kind,w,d,tint,rot});
 const room=(x,z,name,kind,d)=>({x,z,name,kind,d});
 const rooms=[room(center-2,14,'Port ladder','exit',0),room(center,22,'Inspection table','manifest',1),room(center,39,'Command deck','captain',2),room(center,52,'Lookout bow','view',3)];
 const people=[{x:center+2.7,z:23,id:'inspector',name:'Officer Ada Mere',role:'Marine customs officer',marine:true,seed:87},{x:center-2.7,z:39,id:'bosun',name:'Rook Pelly',role:'Deckhand',marine:true,seed:98}];
 const hatch={x:center,z:47},hatchStand={x:center,z:44.5};
 return {cell,map:p.planRows.slice(),outline,rooms,people,layoutVersion:2,fixtures:[
  item(center,10,'deckwheel',2.4,.8,'#d7bb76'),item(center-3.4,21,'shipdesk',2.1,1.6,'#95b0b9'),
  item(center,25,'deckmast',1.65,1.65,'#dfe9e6'),item(center,42,'deckmast',1.65,1.65,'#dfe9e6'),
  item(center-5,30,'deckcannon',2,3.6,'#b6c9d0',-Math.PI/2),item(center+5,30,'deckcannon',2,3.6,'#b6c9d0',Math.PI/2),
  item(center+4.2,36,'deckcannon',2,3.6,'#b6c9d0',Math.PI/2),item(center-4,45,'deckbarrels',2.65,2.1,'#a78d62'),
  {...item(hatch.x,hatch.z,'deckhatch',1.7,1.5,p.band),walkable:true}
 ],hatch,hatchStand,boardingGate:{side:-1,z:14,half:1.1},lamps:[{x:center-3,z:18},{x:center+3,z:40}],cutaway:true,boarding:true,visitor:true,flag:p.id,deckTint:p.deck,hullTint:p.hull,bandTint:p.band,railTint:p.band,waterDepth:p.H*p.actorScale,radius:1.12,exit:rooms[0]};
}
// 100d: merchant hull uses the same metres-to-world convention on sea and deck.
function hearthDeck(p){
 const cell=4.5,center=27,stern=4.5,bow=stern+p.L*p.actorScale;
 const width=z=>z<stern||z>bow?-1:hullWidth(p,2*(z-stern)/(bow-stern)-1)*p.actorScale;
 const outline={center,stern,bow,width,contains(x,z,radius=0){
  for(let i=0;i<16;i++){const a=i*Math.PI/8;if(Math.abs(x+radius*Math.cos(a)-center)>width(z+radius*Math.sin(a)))return false}return true
 }};
 const item=(x,z,kind,w,d,tint,rot=0)=>({x,z,kind,w,d,tint,rot});
 const room=(x,z,name,kind,d)=>({x,z,name,kind,d});
 const rooms=[room(center-3,14,'Port gangway','exit',0),room(center,27,'Trading aisle','manifest',1),room(center,37,'Cargo counter','captain',2),room(center,51,'Forward rail','view',3)];
 const people=[{x:center+3.5,z:27,id:'merchant',name:'Bettine Harrow',role:'Trader',seed:45},{x:center-3.5,z:37,id:'mate',name:'Milo Quirn',role:'Cargo steward',seed:93}];
 const hatch={x:center+3,z:48},hatchStand={x:center+3,z:45.5};
 const fixtures=[item(center,10,'deckwheel',2.4,.8,'#c69b65'),
  ...p.masts.map(m=>item(center,stern+p.L*p.actorScale*(m.z+.5),'deckmast',1.65,1.65,'#d6bb8d')),
  item(center+6,29,'shipdesk',2.1,1.6,'#b58a54'),
  ...[-1,1].flatMap(side=>[item(center+side*6.5,24,'crate',1.8,1.8,'#bd8b54'),item(center+side*6.5,33,'deckbarrels',2.65,2.1,'#8d6138'),item(center+side*6.5,40,'crate',1.8,1.8,'#b29465')]),
  ...[-1,1].flatMap(side=>[item(center+side*8,19,'deckcannon',2,3.6,'#806950',side*Math.PI/2),item(center+side*8,36,'deckcannon',2,3.6,'#806950',side*Math.PI/2)]),
  {...item(hatch.x,hatch.z,'deckhatch',1.7,1.5,p.band),walkable:true}];
 return {cell,map:p.planRows.slice(),outline,rooms,people,layoutVersion:2,fixtures,hatch,hatchStand,boardingGate:{side:-1,z:14,half:1.1},lamps:[{x:center-5,z:26},{x:center+5,z:42}],cutaway:true,boarding:true,visitor:true,flag:p.id,deckTint:p.deck,hullTint:p.hull,bandTint:p.band,railTint:p.band,waterDepth:p.H*p.actorScale,radius:1.12,exit:rooms[0]};
}
// 100e: salvage hulk uses its sea hull at 0.4 m per world unit.
// Keep the broken rig a genuine obstacle, without obstructing the voyage's salvage route.
function patchDeck(p){
 const cell=4.5,center=27,stern=4.5,bow=stern+p.L*p.actorScale;
 const width=z=>z<stern||z>bow?-1:hullWidth(p,2*(z-stern)/(bow-stern)-1)*p.actorScale;
 const outline={center,stern,bow,width,contains(x,z,radius=0){
  for(let i=0;i<16;i++){const a=i*Math.PI/8;if(Math.abs(x+radius*Math.cos(a)-center)>width(z+radius*Math.sin(a)))return false}return true
 }};
 const item=(x,z,kind,w,d,tint,rot=0)=>({x,z,kind,w,d,tint,rot});
 const room=(x,z,name,kind,d)=>({x,z,name,kind,d});
 const mastZ=m=>stern+p.L*p.actorScale*(m.z+.5);
 const rooms=[room(center-2.5,13,'Rope bridge','exit',0),room(center,29,'Salvage deck','manifest',1),room(center+1.5,43,'Rigging station','captain',2),room(center,59,'Broken bow rail','view',3)];
 const people=[{x:center+3.5,z:29,id:'salvor',name:'Captain Sabine Vell',role:'Salvage captain',seed:68},{x:center+3.5,z:43,id:'rigger',name:'Orris Fen',role:'Rigging hand',seed:92}];
 const hatch={x:center+2.5,z:55.5},hatchStand={x:center+2.5,z:53.5};
 const fixtures=[item(center,9.5,'deckwheel',2.4,.8,'#a18b61'),
  item(center-4.2,22.3,'deckbarrels',2.65,2.1,'#867155'),item(center+4.5,23,'crate',2.8,2.6,'#865c42'),
  item(center,mastZ(p.masts[0]),'deckmast',1.65,1.65,'#aa7656'),item(center-4.5,33.5,'rope',2.8,2.2,'#bfa77d'),
  item(center,mastZ(p.masts[1]),'brokenmast',1.7,1.7,'#936345'),item(center-3.5,47.5,'fallen-yard',3.4,2.1,'#9a644f'),item(center+4.6,46,'crate',2.5,2.5,'#ac7f56'),
  ...[-1,1].flatMap(side=>Array.from({length:p.guns},(_,i)=>{const z=stern+p.L*p.actorScale*(.25+(i+.5)*.65/p.guns);return item(center+side*width(z)*.70,z,'deckcannon',2,3.6,'#80715d',side*Math.PI/2)})),
  {...item(hatch.x,hatch.z,'deckhatch',1.7,1.5,p.band),walkable:true}];
 return {cell,map:p.planRows.slice(),outline,rooms,people,fixtures,layoutVersion:2,hatch,hatchStand,boardingGate:{side:-1,z:13,half:1.1},lamps:[{x:center-3,z:25},{x:center+3,z:41}],cutaway:true,boarding:true,visitor:true,flag:p.id,deckTint:p.deck,hullTint:p.hull,bandTint:p.band,railTint:p.band,waterDepth:p.H*p.actorScale,radius:1.12,exit:rooms[0]};
}
// 100f: all three visitor levels match the approved physical flagship envelope.
// The upper command stern is a separate walkable cutaway, entered by its aft stair.
function crownDeck(p){
 const cell=4.5,center=31.5,stern=4.5,bow=stern+p.L*p.actorScale;
 const width=z=>z<stern||z>bow?-1:hullWidth(p,2*(z-stern)/(bow-stern)-1)*p.actorScale;
 const outline={center,stern,bow,width,contains(x,z,radius=0){
  for(let i=0;i<16;i++){const a=i*Math.PI/8;if(Math.abs(x+radius*Math.cos(a)-center)>width(z+radius*Math.sin(a)))return false}return true
 }};
 const item=(x,z,kind,w,d,tint,rot=0)=>({x,z,kind,w,d,tint,rot});
 const room=(x,z,name,kind,d)=>({x,z,name,kind,d});
 const rooms=[room(center-3,15,'Main boarding ladder','exit',0),room(center-4,24,'Quarterdeck stair','command',1),room(center+3,49,'Battery and mainmast','battery',2),room(center,77,'Forward command platform','view',3)];
 const people=[{x:center+4,z:27,id:'flagofficer',name:'Lieutenant Cora Sedge',role:'Flagship watch officer',marine:true,seed:121},{x:center+4,z:63,id:'gunner',name:'Gunner Pell',role:'Battery steward',marine:true,seed:123}];
 const hatch={x:center+4,z:58},hatchStand={x:center+4,z:55.5};
 const commandStair={x:center-4,z:19},commandStand={x:center-4,z:21.5};
 const fixtures=[
  item(center,10,'deckwheel',2.6,1,'#d7bb76'),
  ...p.masts.map(m=>item(center,stern+p.L*p.actorScale*(m.z+.5),'deckmast',2,2,'#dfe9e6')),
  item(center+6.2,24,'shipdesk',2.2,1.6,'#95b0b9'),
  item(center-5,36.5,'deckbarrels',2.65,2.1,'#a78d62'),
  item(center-5,53,'rope',2.6,2.2,'#ae9c79'),
  ...[-1,1].flatMap(side=>Array.from({length:p.guns},(_,i)=>{const z=stern+p.L*p.actorScale*(.25+(i+.5)*.65/p.guns);return item(center+side*width(z)*.72,z,'deckcannon',2,3.6,'#607b8d',side*Math.PI/2)})),
  {...item(hatch.x,hatch.z,'deckhatch',1.7,1.5,p.band),walkable:true},
  {...item(commandStair.x,commandStair.z,'deckhatch',2.2,2.1,p.band),walkable:true}];
 return {cell,map:p.planRows.slice(),outline,rooms,people,fixtures,layoutVersion:2,hatch,hatchStand,commandStair,commandStand,boardingGate:{side:-1,z:15,half:1.3},lamps:[{x:center-5,z:25},{x:center+5,z:48},{x:center-5,z:64}],cutaway:true,boarding:true,visitor:true,flag:p.id,deckTint:p.deck,hullTint:p.hull,bandTint:p.band,railTint:p.band,waterDepth:p.H*p.actorScale,radius:1.12,exit:rooms[0]};
}
export function visitPlan(id){const p=vesselProfile(id);if(!p)return null;if(id==='needlefin')return fishingDeck(p);if(id==='bluecant')return blueDeck(p);if(id==='hearthbell')return hearthDeck(p);if(id==='patchwake')return patchDeck(p);if(id==='crownhold')return crownDeck(p);const cell=4.5,at=(x,z)=>({x:x*cell,z:z*cell}),map=p.planRows.slice(),center=(map[0].length-1)/2;
 const fixture=(x,z,kind,w,d,tint,rot=0)=>({...at(x,z),kind,w,d,tint,rot});
 const fixtures=[],rooms=[],people=[];
 const station=(x,z,name,kind)=>rooms.push({...at(x,z),d:rooms.length,name,kind});
 if(id==='bluecant'){
  station(center,2,'Port ladder','exit');station(center,4,'Inspection table','manifest');station(center,7.3,'Command deck','captain');station(center,11,'Lookout bow','view');
  fixtures.push(fixture(center,1.0,'deckwheel',2.4,.8,'#d7bb76'),fixture(2,4.1,'shipdesk',2.1,1.6,'#95b0b9'),fixture(center,6,'deckmast',1.65,1.65,'#dfe9e6'),fixture(2,5.8,'deckcannon',2,3.6,'#b6c9d0',-Math.PI/2),fixture(6,5.8,'deckcannon',2,3.6,'#b6c9d0',Math.PI/2),fixture(2,8.2,'deckcannon',2,3.6,'#b6c9d0',-Math.PI/2),fixture(6,8.2,'deckcannon',2,3.6,'#b6c9d0',Math.PI/2),fixture(2.3,9.8,'deckbarrels',2.65,2.1,'#a78d62'));
  people.push({...at(center+1,4),id:'inspector',name:'Officer Ada Mere',role:'Marine customs officer',marine:true,seed:87},{...at(center-1,7.4),id:'bosun',name:'Rook Pelly',role:'Deckhand',marine:true,seed:98});
 }else if(id==='crownhold'){
  station(center,2,'Main boarding ladder','exit');station(center,4,'Quarterdeck stair','command');station(center,8,'Battery and mainmast','battery');station(center,15,'Forward command platform','view');
  for(const x of [2,12])for(const z of [5,8,11,13])fixtures.push(fixture(x,z,'deckcannon',2,3.6,'#607b8d',x===2?-Math.PI/2:Math.PI/2));
  fixtures.push(fixture(center,1.05,'deckwheel',2.6,1,'#d7bb76'),fixture(center,6.1,'deckmast',2,2,'#dfe9e6'),fixture(center,10,'deckmast',2.1,2.1,'#dfe9e6'),fixture(center,13.5,'deckmast',2,2,'#dfe9e6'),fixture(center-3,3.7,'shipdesk',2.1,1.6,'#95b0b9'),fixture(center+3,7.0,'deckbarrels',2.65,2.1,'#a78d62'),fixture(center-3,10.4,'rope',2.6,2.2,'#ae9c79'));
  people.push({...at(center+1,4),id:'flagofficer',name:'Lieutenant Cora Sedge',role:'Flagship watch officer',marine:true,seed:121},{...at(center+2,12),id:'gunner',name:'Gunner Pell',role:'Battery steward',marine:true,seed:123});
 }else if(id==='patchwake'){
  station(center,2,'Rope bridge','exit');station(center,4,'Salvage deck','manifest');station(center+2,7,'Rigging station','captain');station(center,12,'Broken bow rail','view');
  fixtures.push(fixture(center,1,'deckwheel',2.4,.8,'#a18b61'),
   fixture(center-3,3.5,'deckbarrels',2.65,2.1,'#867155'),fixture(center+3,3.5,'crate',2.8,2.6,'#865c42'),
   fixture(center,5.7,'deckmast',1.65,1.65,'#aa7656'),fixture(center-3,6.8,'rope',2.8,2.2,'#bfa77d'),
   fixture(center-1,8.5,'brokenmast',1.7,1.7,'#936345'),
   fixture(center-3,9.3,'fallen-yard',3.4,2.1,'#9a644f'),
   fixture(center+3,10,'crate',2.5,2.5,'#ac7f56'));
  people.push({...at(center+1,4),id:'salvor',name:'Captain Sabine Vell',role:'Salvage captain',seed:68},{...at(center+1,7.1),id:'rigger',name:'Orris Fen',role:'Rigging hand',seed:92});
 }else{
  station(center,2,'Gangway','exit');station(center,4,'Trading aisle','manifest');station(center,7.2,'Cargo counter','captain');station(center,10,'Forward rail','view');
  fixtures.push(fixture(center,1.0,'deckwheel',2.4,.8,'#c69b65'),fixture(center-2,3.1,'crate',1.8,1.8,'#bd8b54'),fixture(center+2,3.1,'crate',1.8,1.8,'#c29666'),fixture(center-2,4.8,'deckbarrels',2.65,2.1,'#8d6138'),fixture(center+2,4.8,'deckbarrels',2.65,2.1,'#86643b'),fixture(center,6,'deckmast',1.65,1.65,'#d6bb8d'),fixture(center-2,7.4,'crate',1.8,1.8,'#b29465'),fixture(center+2,7.4,'crate',1.8,1.8,'#ae8452'),fixture(center+1.5,8.4,'shipdesk',2.1,1.6,'#b58a54'),fixture(center,9,'deckmast',1.65,1.65,'#c4a574'));
  people.push({...at(center+1,4),id:'merchant',name:'Bettine Harrow',role:'Trader',seed:45},{...at(center-1,7.1),id:'mate',name:'Milo Quirn',role:'Cargo steward',seed:93});
 }
 const hatch=id==='crownhold'?at(center+2,9.6):id==='bluecant'?at(center,10.1):id==='patchwake'?at(center+2,8.8):at(center-.65,8.0);const hatchStand=id==='crownhold'?at(center+2,8.85):id==='bluecant'?at(center,9.4):id==='patchwake'?at(center+2,8.05):at(center-.65,7.25);fixtures.push({...hatch,kind:'deckhatch',w:1.7,d:1.5,tint:p.band});
 const commandStair=id==='crownhold'?at(center-2,3):null,commandStand=commandStair?at(center-2,3.8):null;if(commandStair)fixtures.push({...commandStair,kind:'deckhatch',w:2.2,d:2.1,tint:p.band});
 return {cell,map,outline:visitorDeckOutline(map,cell),fixtures,rooms,people,hatch,hatchStand,commandStair,commandStand,lamps:[at(center-2.4,3),at(center+2.4,7.7)],cutaway:true,boarding:true,visitor:true,flag:id,deckTint:p.deck,hullTint:p.hull,bandTint:p.band,radius:1.12,exit:rooms[0]};
}
export function visitorHold(id){const p=vesselProfile(id);if(!p)return null;if(id==='needlefin')return fishingHold(p);const wide=id==='crownhold',cell=wide?3.4:id==='bluecant'||id==='patchwake'?3.2:id==='hearthbell'?3.4:4.3,map=wide?['#########','#.......#','#.......#','#.......#','###...###','#.......#','#.......#','#.......#','#.......#','###...###','#.......#','#.......#','#.......#','#.......#','#.......#','#########']:['#######','#.....#','#.....#','###.###','#.....#','#.....#','###.###','#.....#','#.....#','#.....#','#######'],at=(x,z)=>({x:x*cell,z:z*cell}),fixtures=[],rooms=[],people=[];
 const put=(x,z,kind,w,d,tint)=>fixtures.push({...at(x,z),kind,w,d,tint,rot:0});const station=(z,name)=>rooms.push({...at(wide?4:3,z),d:rooms.length,name});
 if(id==='crownhold'){
  station(1,'Magazine');station(6.5,'Gun deck');station(12,'Crew quarters');
  put(1,1.4,'shipdesk',2.1,1.6,'#a2b7bb');put(7,1.4,'crate',2.3,2.3,'#9b8b6a');
  for(const x of [1,7]){put(x,3,'deckbarrels',2.1,1.7,'#8a7157');put(x,5.7,'deckcannon',2,3.6,'#92a6ac');put(x,7.5,'deckcannon',2,3.6,'#92a6ac');put(x,11.3,'shipbunk',2.25,4.9,'#99afb7');put(x,13.7,'shipbunk',2.25,4.9,'#99afb7')}
 }
 else if(id==='patchwake'){
  station(1,'Wreck chart and ladder');station(4.5,'Winch and salvage');station(8.5,'Recovered lockers');
  put(1,1.3,'shipdesk',2.1,1.6,'#b68c63');put(5,1.8,'rope',2.1,2.4,'#c5ac7e');
  put(1,4.5,'crate',2.2,2.1,'#886746');put(5,4.6,'deckbarrels',2.65,2.1,'#705c4a');
  put(1,8.3,'shipbunk',2.25,4.9,'#8b7762');put(5,7.6,'crate',2,1.9,'#936f48');put(5,9,'crate',1.6,1.4,'#a08052');
 }
 else if(id==='hearthbell'){station(1,'Galley and ladder');station(4.5,'Trade stores');station(8.5,'Cargo hold');put(1,1.4,'shipdesk',2.1,1.6,'#b58a54');put(5,1.4,'barrel',1.8,1.8,'#b09054');put(1,4.4,'crate',1.8,1.8,'#b99462');put(5,4.7,'deckbarrels',2.65,2.1,'#956b45');put(1,7.5,'crate',1.8,1.8,'#ae7940');put(1,8.6,'barrel',1.8,1.8,'#9b713e');put(5,7.7,'crate',1.8,1.8,'#bf9659');put(5,8.8,'rope',2,1.8,'#dbb77d');}
 else{station(1,'Watch quarters and ladder');station(4.5,'Armoury');station(8.5,'Custody berth');put(1,1.6,'shipbunk',2.25,4.9,'#91bdc8');put(5,1.6,'shipdesk',2.1,1.6,'#bcb9a5');put(1,4.9,'deckcannon',2,3.6,'#a7bac9');put(5,4.5,'crate',1.8,1.8,'#9ea7a3');put(1,8.3,'shipbunk',2.25,4.9,'#b0b5a6');put(5,8.6,'shipbunk',2.25,4.9,'#b0b5a6');}
 return {cell,map,fixtures,rooms,people,lamps:wide?[at(4,2.1),at(4,6.5),at(4,12)]:[at(1.5,2.1),at(3,5.6),at(3,9.15)],cutaway:true,boarding:false,visitor:true,visitorHold:true,flag:id,layoutVersion:id==='bluecant'||id==='hearthbell'||id==='patchwake'||id==='crownhold'?2:undefined,deckTint:p.deck,radius:1.12,exit:rooms[0]};
}
// Same radius and nearest-cell computation as P.enterCave, kept separate to regression-test the plan.
export function visitorCommand(id){
 if(id!=='crownhold')return null;
 const p=vesselProfile(id),cell=2.8,center=11.2,stern=2.8,bow=stern+(p.L*.22+.2)*p.actorScale,half=(p.W*.62+.2)*p.actorScale/2;
 // The outer command platform is the same rectangular footprint as the model's cap.
 const width=z=>z<stern||z>bow?-1:half-.65*Math.max(0,1-Math.min(z-stern,bow-z)/1.3);
 const outline={center,stern,bow,width,contains(x,z,radius=0){
  for(let i=0;i<16;i++){const a=i*Math.PI/8;if(Math.abs(x+radius*Math.cos(a)-center)>width(z+radius*Math.sin(a)))return false}return true
 }};
 const map=['#########','##.....##','#.......#','#.......#','#.......#','#.......#','##.....##','###...###','#########'];
 const fixtures=[
  {x:center-4.5,z:10,kind:'shipdesk',w:2.5,d:1.7,tint:'#bccad0'},
  {x:center+5,z:10,kind:'crate',w:2,d:2,tint:'#b99364'},
  {x:center,z:18,kind:'deckwheel',w:2.5,d:.8,tint:'#d7bb76'}];
 const rooms=[{x:center,z:5,d:0,name:'Main-deck stairs'},{x:center,z:11.5,d:1,name:'Convoy chart'},{x:center,z:15,d:2,name:'Raised command stern'}];
 const people=[{x:center+4.5,z:15,id:'admiral',name:'Commodore Iven Hale',role:'Convoy commander',marine:true,seed:130}];
 return {cell,map,outline,fixtures,rooms,people,lamps:[{x:center-4,z:8},{x:center+4,z:17}],cutaway:true,boarding:true,visitor:true,visitorCommand:true,flag:id,layoutVersion:2,deckTint:p.deck,hullTint:p.hull,bandTint:p.band,railTint:p.band,radius:1.12,exit:rooms[0]};
}
export function deckBlocked(plan,x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))return true;
 const r=plan.radius,cell=plan.cell;
 if(plan.outline){
  if(!plan.outline.contains(x,z,r))return true;
 }else{
  for(const [u,v] of [[r,0],[-r,0],[0,r],[0,-r]]){
   const tile=plan.map[Math.round((z+v)/cell)]?.[Math.round((x+u)/cell)];
   if(tile==null||tile==='#')return true;
  }
 }
 return plan.fixtures.some(f=>!f.walkable&&Math.abs(x-f.x)<f.w/2+r&&Math.abs(z-f.z)<f.d/2+r)
}
// Relative bearing and velocity: measured alongside, not contact or facing opposite.
// Caller already knows whether the sea and the current quest allow a social boarding.
export function alongside(ship,target){
 if(!ship||!target||![ship.x,ship.z,ship.course,ship.speed,target.x,target.z,target.angle,target.speed].every(Number.isFinite))return {ready:false,overlap:false};
 const ux=Math.sin(target.angle),uz=Math.cos(target.angle),dx=ship.x-target.x,dz=ship.z-target.z,fore=dx*ux+dz*uz,signed=dx*uz-dz*ux,wide=Math.abs(signed),angle=Math.abs(Math.atan2(Math.sin(Math.PI/2-ship.course-target.angle),Math.cos(Math.PI/2-ship.course-target.angle)));
 const p=vesselProfile(target.kind),gap=p?.clearance||16,limit=p?.alongsideLimit||55,foreLimit=p?.alongsideFore||32,overlap=wide<gap&&Math.abs(fore)<(p?.overlapFore||40),ready=wide>gap+2&&wide<limit&&Math.abs(fore)<foreLimit&&angle<.62&&ship.speed>20&&Math.abs(ship.speed-target.speed)<38;
 return {ready,overlap,wide,fore,angle,signed,ux,uz,gap};
}
