// Breakwater's two stone buildings. Entrance offsets match the south-facing
// facades in marine-fort.js. The watch owns the access check at each doorway.
const cell=4.3,radius=.9;
const point=(x,z)=>({x:x*cell,z:z*cell});
const fixture=(kind,x,z,w,d,tint,rot=0)=>({kind,...point(x,z),w,d,tint,rot});
const room=(name,x,z,d)=>({name,...point(x,z),d});

export const breakwaterDoors={stores:{u:-43,v:-24.8},command:{u:47,v:-24.8}};

export function breakwaterRoomPlan(door){
 if(door==='stores'){
  const entrance=room('Armoury',4,7,0);
  return {
   cell,radius,cutaway:true,rooms:[entrance,room('Barracks',4,2,1)],exit:entrance,
   map:['#########','#.......#','#.......#','#.......#','####.####','#.......#','#.......#','#.......#','#########'],
   fixtures:[
    fixture('shipbunk',1.35,1.30,2.3,4.75,'#afbec4'),fixture('shipbunk',1.35,2.95,2.3,4.75,'#bca68a'),
    fixture('shipbunk',7.05,1.30,2.3,4.75,'#afbec4'),fixture('shipbunk',7.05,2.95,2.3,4.75,'#bca68a'),
    fixture('shipdesk',2.5,1.35,2.2,1.65,'#9a7250'),fixture('barrel',1.35,5.55,1.7,1.7,'#9d694f'),
    fixture('deckcannon',7,5.65,2.0,3.7,'#526979',Math.PI/2),fixture('crate',1.35,7,2.1,1.9,'#a6855e'),
    fixture('deckbarrels',7,6.85,2.4,2.1,'#a2764c'),fixture('crate',6.15,5.0,2.1,1.9,'#887357')
   ],lamps:[point(3.25,1.42),point(5.7,6.35)]
  };
 }
 if(door==='command'){
  const entrance=room('Watch records',4,7,0);
  return {
   cell,radius,cutaway:true,rooms:[entrance,room('Commander’s office',4,2,1)],exit:entrance,
   map:['#########','#.......#','#.......#','#.......#','###...###','#.......#','#.......#','#.......#','#########'],
   fixtures:[
    fixture('shipdesk',4,1.26,2.5,1.65,'#91684b'),fixture('shipdesk',1.35,2.75,2.4,1.65,'#a27955'),
    fixture('book',6.50,1.55,1.15,.95,'#68534a'),fixture('crate',7.0,2.95,2.0,1.55,'#a48b68'),
    fixture('shipdesk',1.50,5.8,2,2.15,'#ac8057',Math.PI/2),fixture('clock',7,5.40,.75,.75,'#686b6a'),
    fixture('crate',7,7,2.2,1.45,'#b39a73'),fixture('letter',3,6.1,1.0,.8,'#a94b3e')
   ],lamps:[point(3,2),point(6.2,6.2)]
  };
 }
 return null;
}
