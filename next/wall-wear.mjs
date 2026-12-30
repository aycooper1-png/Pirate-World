// 040: Original periodic masonry masks. An opt-in experiment inspired by
// the resource audit's noise idea, not derived from FastNoise Lite code.
// One 128² RGBA image; no per-frame CPU noise or extra geometry.
// R damp patches, G vertical rain trails, B pinholes, A muted lichen.
export const WALL_WEAR_SIZE=128;
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const smooth=(a,b,x)=>ease((x-a)/(b-a));
const mix=(a,b,t)=>a+(b-a)*t;
const wrap=(x,n)=>(x%n+n)%n;
function hash(x,y,seed){
 let a=Math.imul(x+19,0x9e3779b1)^Math.imul(y+43,0x85ebca77)^seed;
 a=Math.imul(a^(a>>>16),0x7feb352d);
 a=Math.imul(a^(a>>>15),0x846ca68b);
 return ((a^(a>>>16))>>>0)/4294967296;
}
function value(u,v,nx,ny,seed){
 const x=u*nx,y=v*ny,X=Math.floor(x),Y=Math.floor(y),a=ease(x-X),b=ease(y-Y);
 const s=(i,j)=>hash(wrap(i,nx),wrap(j,ny),seed);
 return mix(mix(s(X,Y),s(X+1,Y),a),mix(s(X,Y+1),s(X+1,Y+1),a),b)
}
export function wearMasks(u,v,seed=520401){
 const n=(x,y,k)=>value(u,v,x,y,seed^k);
 const damp=.58*n(4,4,17)+.27*n(8,8,41)+.15*n(16,16,91);
 const trails=.73*n(24,3,157)+.27*n(48,6,301);
 const pits=.68*n(64,64,701)+.32*n(32,32,907);
 const growth=.66*n(7,7,1009)+.34*n(22,22,1201);
 return [
  smooth(.36,.76,damp),
  smooth(.54,.83,trails)*(.30+.70*smooth(.30,.67,damp)),
  smooth(.67,.93,pits),
  smooth(.56,.79,growth)*smooth(.38,.66,damp)
 ];
}
export function makeWallWear(seed=520401){
 const size=WALL_WEAR_SIZE,data=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const m=wearMasks((x+.5)/size,(y+.5)/size,seed);
  for(let c=0;c<4;c++)data[4*(y*size+x)+c]=Math.round(m[c]*255)
 }
 return data
}
// CPU copy used only for quantitative tests of the shader blend's bounds.
export function wearBlend(m,vertical,distance){
 const w=(1-smooth(.24,.48,Math.abs(vertical)))*(1-smooth(130,340,distance));
 const wet=w*(.12*m[0]+.17*m[1]+.08*m[2]),lichen=w*m[3]*.12,chalk=w*m[2]*(1-m[1])*.075;
 return {w,wet,lichen,chalk,roughness:w*(.19*m[2]+.15*m[3]-.17*m[1])}
}
