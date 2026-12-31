// 132 · Hull-local continuous stair/hold plan for the 20 m own cutter.
// Sketch only. All dimensions are existing cutter model units, not world
// coordinates. The same local frame rotates, heels and pitches with the hull.
export const SCALE=20/(.4*17.6),FLOOR=-.55;
export const STAIRS=Object.freeze({top:1.05,bottom:4.85,upperX:-1.55,lowerX:-1.10,half:.61,upperY:1.9074,lowerY:FLOOR});
export const RIBS=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mix=(a,b,t)=>a+(b-a)*t;
export const passage=.72,bodyHeight=1.96,bodyRadius=.24;
export const rooms=[{name:'Captain’s cabin',from:-6.8,to:-2.6},{name:'Crew quarters',from:-2.6,to:1.05},{name:'Cargo hold',from:1.05,to:5.55}];
export const fixtures=[
 {id:'berth',room:0,x:-1.23,z:-5.25,w:.70,d:2.04,h:.42,colour:'#547c87'},
 {id:'desk',room:0,x:1.24,z:-5.62,w:.72,d:1.05,h:.72,colour:'#956d46'},
 {id:'chart chest',room:0,x:1.17,z:-3.95,w:.66,d:.72,h:.58,colour:'#986441'},
 {id:'left bunk',room:1,x:-1.36,z:-.80,w:.72,d:1.88,h:.45,colour:'#bd9d78'},
 {id:'right bunk',room:1,x:1.37,z:-.80,w:.72,d:1.88,h:.45,colour:'#597e85'},
 {id:'cask',room:2,x:1.38,z:2.25,w:.67,d:.78,h:.85,colour:'#8d663f'},
 {id:'supply crate',room:2,x:1.20,z:4.10,w:.76,d:1.05,h:.65,colour:'#c09b64'}
];
export function ribAt(z){
 if(!Number.isFinite(z)||z<RIBS[0][0]||z>RIBS.at(-1)[0])return null;
 let i=1;while(i<RIBS.length-1&&z>RIBS[i][0])i++;
 const [a,w0,y0]=RIBS[i-1],[b,w1,y1]=RIBS[i],t=(z-a)/(b-a);
 return {w:mix(w0,w1,t),y:mix(y0,y1,t)};
}
export function insideHalf(z,y=FLOOR){
 const r=ribAt(z);if(!r)return 0;
 const h=clamp((y+1.3)/(r.y+1.3),0,1);
 return r.w*(.47+.45*h+.49*Math.sin(Math.PI*h)*(.59+h*.75))-.22;
}
// Interior liner ends inside the outer swept hull, with a small overlap
// between its waterway and floor. The ceiling follows the actual sheer.
export const LINER_FROM=-6.8,LINER_TO=5.55;
export function linerHalf(z,y=FLOOR){return insideHalf(z,y)+.13}
// Gallery underside is at 1.895; close its navy-painted lower face with timber
// liner just below it, not a lower imaginary floor. Blend back into the sheer.
export function ceilingAt(z){const sheer=(ribAt(z)?.y??1.85)-.13;return Math.min(sheer,mix(1.86,sheer,clamp((z+4.60)/.18,0,1)))}
export function cabinEye(x,y,z,stairs=false){
 z=clamp(z,LINER_FROM+.16,LINER_TO-.16);
 const roof=ceilingAt(z),open=stairs&&inStair(x,z,-.10);
 y=clamp(y,FLOOR+.30,open?Math.max(roof+.14,stairAt(z).y+1.75):roof-.10);
 const edge=linerHalf(z,Math.min(roof,y))-.20;
 return {x:clamp(x,-edge,edge),y,z};
}
export function stairAt(z){
 const t=clamp((z-STAIRS.top)/(STAIRS.bottom-STAIRS.top),0,1);
 return {t,x:mix(STAIRS.upperX,STAIRS.lowerX,t),y:mix(STAIRS.upperY,STAIRS.lowerY,t)};
}
export function inStair(x,z,extra=0){return z>=STAIRS.top-.001&&z<=STAIRS.bottom+.001&&Math.abs(x-stairAt(z).x)<=STAIRS.half+extra}
export function upperSurface(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))return null;
 if(z>=-8.03&&z<=-3.84&&Math.abs(x)<=2.05)return 5.62;
 if(z>=-4.05&&z<=-1.04&&x>=.74&&x<=1.84)return Math.min(5.62,2.35+(-1.04-z)*1.12);
 if(z< -1.15||z>6.1)return null;
 const width=z<2.9?2.65:2.65-(z-2.9)*.43;
 if(Math.abs(x)>width||Math.abs(x)<.61&&Math.abs(z)<.63)return null;
 return z<=-1?1.90:z<=2.9?1.85+(z+1)*.028:1.96+(z-2.9)*.165;
}
export function holdSurface(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z)||z<-6.8||z>5.55||Math.abs(x)>insideHalf(z)-bodyRadius)return null;
 if([-2.6,1.05].some(w=>Math.abs(z-w)<.20+bodyRadius&&Math.abs(x)>passage-bodyRadius))return null;
 if(fixtures.some(f=>Math.abs(x-f.x)<f.w/2+bodyRadius&&Math.abs(z-f.z)<f.d/2+bodyRadius))return null;
 // The descending stair is not a tunnel you can walk through; the head
 // of a captain below it needs real clearance from its underside.
 if(z>STAIRS.top+.12&&z<STAIRS.bottom-.11&&Math.abs(x-stairAt(z).x)<STAIRS.half+bodyRadius&&stairAt(z).y-FLOOR<bodyHeight+.15)return null;
 return FLOOR;
}
export function stateAt(level,x,z){
 let y;
 if(level==='stairs'){if(!inStair(x,z,-.035))return null;y=stairAt(z).y}
 else if(level==='hold')y=holdSurface(x,z);
 else if(level==='deck'){if(inStair(x,z,.02)&&z>STAIRS.top+.05)return null;y=upperSurface(x,z)}
 else return null;
 return y==null?null:{level,x,z,y};
}
function moveOne(s,x,z){
 if(s.level==='deck'){
  if(s.z<=STAIRS.top+.05&&z>STAIRS.top&&inStair(x,z,-.035))return stateAt('stairs',x,z);
  return stateAt('deck',x,z)
 }
 if(s.level==='stairs'){
  if(z<STAIRS.top)return stateAt('deck',x,z);
  if(z>STAIRS.bottom)return stateAt('hold',x,z);
  return stateAt('stairs',x,z)
 }
 if(s.level==='hold'){
  if(s.z>=STAIRS.bottom-.05&&z<STAIRS.bottom&&inStair(x,z,-.035))return stateAt('stairs',x,z);
  return stateAt('hold',x,z)
 }
 return null;
}
export function walk(state,dx,dz){
 if(!stateAt(state.level,state.x,state.z)||!Number.isFinite(dx)||!Number.isFinite(dz))return state;
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.065));let s=state;
 for(let i=0;i<n;i++){
  s=moveOne(s,s.x+dx/n,s.z)||s;
  s=moveOne(s,s.x,s.z+dz/n)||s;
 }
 return s
}
export function roomAt(s){return s.level==='hold'?rooms.find(r=>s.z>=r.from&&s.z<=r.to)?.name:'Main deck'}
export function restore(r){
 // Old saves marked "below" used to reopen on the hatch; never map the
 // old absolute cave coordinates into a new hull. Preserve deck saves.
 if(r?.below&&!r.level)return stateAt('deck',STAIRS.upperX,STAIRS.top-.15);
 const level=r?.level||'deck',s=stateAt(level,r?.u,r?.v);
 return s||stateAt('deck',STAIRS.upperX,STAIRS.top-.15);
}
