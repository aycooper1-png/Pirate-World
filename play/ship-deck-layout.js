// Model-space deck collision and fixed cutaway plan for our cutter.
// The waterline is 8.6 units aft and 9 units forward of the pivot.
// Each world unit represents 0.4 metres in the approved ship lineup.
export const CUTTER=Object.freeze({scale:20/(.4*17.6),stern:8.6,bow:9});
export const WHEEL=Object.freeze({x:0,z:-6.15});
export const HATCH=Object.freeze({x:-1.55,z:2.7});
export const LADDER=Object.freeze({x:0,z:-1.10});
export const LOOKOUT=Object.freeze({x:0,z:-1.10,y:16.62});
export function lookoutSurface(x,z){
 const r=Math.hypot(x,z);return Number.isFinite(r)&&r>=.67&&r<=1.47?LOOKOUT.y:null
}
export function lookoutStep(state,dx,dz){
 if(!Number.isFinite(dx)||!Number.isFinite(dz))return state;
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));let x=state.x,z=state.z;
 for(let i=0;i<n;i++){const u=x+dx/n,v=z+dz/n;if(lookoutSurface(u,z)!=null)x=u;if(lookoutSurface(x,v)!=null)z=v}
 return {x,z,y:LOOKOUT.y}
}

export function deckSurface(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))return null;
 if(z>=-8.03&&z<=-3.84&&Math.abs(x)<=2.05)return 5.62;
 // The actual eight starboard stair treads: a smooth foot-height interpolation
 // between the tops avoids stepping through the cabin face.
 if(z>=-4.05&&z<=-1.04&&x>=.74&&x<=1.84)return Math.min(5.62,2.35+(-1.04-z)*1.12);
 if(z< -1.15||z>6.1)return null;
 const width=z<2.9?2.65:2.65-(z-2.9)*.43;
 if(Math.abs(x)>width||Math.abs(x)<.61&&Math.abs(z)<.63)return null;
 return z<=-1?1.90:z<=2.9?1.85+(z+1)*.028:1.96+(z-2.9)*.165;
}
export function deckStep(state,dx,dz){
 if(!Number.isFinite(dx)||!Number.isFinite(dz))return state;
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.16));let x=state.x,z=state.z;
 for(let i=0;i<n;i++){const u=x+dx/n,v=z+dz/n;if(deckSurface(u,z)!=null)x=u;if(deckSurface(x,v)!=null)z=v}
 return {x,z,y:deckSurface(x,z)};
}
export function holdPlan(){
 const cell=4.3,map=['#####','#...#','#...#','##.##','#...#','#...#','##.##','#...#','#...#','#...#','#####'];
 const at=(x,z)=>({x:x*cell,z:z*cell});
 const fixtures=[
  {...at(1,1.62),kind:'shipbunk',w:2.25,d:4.9,tint:'#e9d6b1',rot:0},
  {...at(3,1.1),kind:'shipdesk',w:2.1,d:1.6,tint:'#b47b42',rot:0},
  {...at(3,2.05),kind:'chest',w:1.8,d:1.2,tint:'#e9be68',rot:0},
  {...at(1,4.55),kind:'shipbunk',w:2.25,d:4.9,tint:'#7a9caa',rot:0},
  {...at(3,4.55),kind:'shipbunk',w:2.25,d:4.9,tint:'#be976c',rot:0},
  {...at(1,7.3),kind:'crate',w:1.8,d:1.8,tint:'#b98148',rot:0},
  {...at(3,7.5),kind:'barrel',w:1.8,d:1.8,tint:'#d5b980',rot:0},
  {...at(1,8.7),kind:'rope',w:2.0,d:1.8,tint:'#d4a96c',rot:0},
  {...at(3,9.05),kind:'crate',w:1.8,d:1.8,tint:'#99633b',rot:0}
 ];
 const rooms=[{...at(2,1),d:0,name:'Captain’s cabin'},{...at(2,4.5),d:1,name:'Crew quarters'},{...at(2,8.5),d:2,name:'Cargo hold'}];
 const lamps=[at(1.5,2.2),at(2,5.8),at(2,9.25)];
 return {cell,map,rooms,fixtures,lamps,cutaway:true,radius:1.12,exit:{...at(2,1)}}
}

// A larger mail cutter: embark at the stern, fight through the open waist,
// investigate the two cargo stations, then face the captain on the bow.
// Coordinates belong to the deck, never the navigation map or world islands.
export function boardingPlan(flag='company'){
 const cell=5,map=['#########','##.....##','#.......#','#.......#','#.......#','#.......#','#.......#','#.......#','#.......#','#.......#','#.......#','#.......#','##.....##','###...###','####.####','#########'];
 const at=(x,z)=>({x:x*cell,z:z*cell});
 const fixtures=[
  {...at(1.35,2.65),kind:'deckcannon',w:2,d:3.6,tint:'#b6c9d0',rot:-Math.PI/2},
  {...at(6.65,2.65),kind:'deckcannon',w:2,d:3.6,tint:'#b6c9d0',rot:Math.PI/2},
  {...at(1.35,6.2),kind:'deckbarrels',w:2.65,d:2.1,tint:'#9a653e'},
  {...at(6.65,6.2),kind:'deckbarrels',w:2.65,d:2.1,tint:'#9a653e'},
  {...at(4,6.7),kind:'deckmast',w:1.65,d:1.65,tint:'#e2e4db'},
  {...at(1.35,9.1),kind:'deckcannon',w:2,d:3.6,tint:'#b6c9d0',rot:-Math.PI/2},
  {...at(6.65,9.1),kind:'deckcannon',w:2,d:3.6,tint:'#b6c9d0',rot:Math.PI/2},
  {...at(4,1.18),kind:'deckwheel',w:2.4,d:.8,tint:'#c49050'}
 ];
 const rooms=[
  {...at(4,2),d:0,name:'Afterdeck'}, {...at(4,3),d:1,name:'Quarterdeck'},
  {...at(4,4.9),d:2,name:'Main deck'}, {...at(2.1,8.0),d:3,name:'Port manifest table'},
  {...at(5.9,8.0),d:4,name:'Starboard manifest table'}, {...at(4,11.3),d:5,name:'Foredeck'}
 ];
 const lamps=[at(1.1,4.2),at(6.9,7.7)];
 return {cell,map,fixtures,rooms,lamps,cutaway:true,boarding:true,flag,radius:1.12,exit:rooms[0]};
}
