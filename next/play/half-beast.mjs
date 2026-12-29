// 084 · Half animal: a body of its own on the captain's skeleton, so that every walk, roll and cut of the captain works for it.
// Sculpted from soft forms that melt into each other, skinned to the same bones; hat and colours of the clothes come from the captain.
// halfBeast(figure, kind, painted) → {show(on)}.   kinds: bear
import {leave} from './sculpted.mjs';
import {Group,BufferGeometry,Float32BufferAttribute,Uint16BufferAttribute,SkinnedMesh,Skeleton,Matrix4,Vector3,Color,MeshLambertMaterial,DoubleSide} from 'three';
const {min,max,sqrt,abs,exp,sin,cos,floor,hypot,PI}=Math,mix=(a,b,t)=>a+(b-a)*t,sat=t=>max(0,min(1,t));
const hash=(x,y,z)=>{const s=sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-floor(s)};
const noise=(x,y,z)=>{const X=floor(x),Y=floor(y),Z=floor(z),f=t=>t*t*(3-2*t),u=f(x-X),v=f(y-Y),w=f(z-Z),h=(i,j,k)=>hash(X+i,Y+j,Z+k);return mix(mix(mix(h(0,0,0),h(1,0,0),u),mix(h(0,1,0),h(1,1,0),u),v),mix(mix(h(0,0,1),h(1,0,1),u),mix(h(0,1,1),h(1,1,1),u),v),w)};
import {featherWings} from './feather-wing.mjs';
import {freeArms} from './free-arms.mjs';
// ---- Soft forms: ball(bone,colour,centre,radii) and limb(bone,colour,from,to,r1,r2). k = how far it melts into its neighbours.
export const ball=(bone,col,c,r,k=.28)=>({bone,col,k,d:(x,y,z)=>{const a=(x-c[0])/r[0],b=(y-c[1])/r[1],e=(z-c[2])/r[2],l=hypot(a,b,e),g=hypot(a/r[0],b/r[1],e/r[2]);return g<1e-6?-min(...r):l*(l-1)/g}});
export const limb=(bone,col,a,b,r1,r2,k=.28)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=u[0]**2+u[1]**2+u[2]**2;return {bone,col,k,a,b,d:(x,y,z)=>{const t=sat(((x-a[0])*u[0]+(y-a[1])*u[1]+(z-a[2])*u[2])/L);return hypot(x-a[0]-u[0]*t,y-a[1]-u[1]*t,z-a[2]-u[2]*t)-mix(r1,r2,t)}}};
export const both=f=>[-1,1].flatMap(s=>f(s,s<0?'-':'+'));

export const kinds={
 bear:{scale:1.42,lean:.12,box:[[-3,-.05,-2.1],[3,7.3,2.9]],cell:.125,
  // where the joints of this body are, in the captain's rest pose
  joints:{'upper-':[-1.42,4.85,0],'upper+':[1.42,4.85,0],'forearm-':[-1.95,3.62,-.05],'forearm+':[1.95,3.62,-.05],'hand-':[-2.1,2.35,.22],'hand+':[2.1,2.35,.22],'thigh-':[-.72,3.06,0],'thigh+':[.72,3.06,0],head:[0,5.45,.35]},
  fur:{pelt:'#a4643f',light:'#d79a62',dark:'#6b4334',belly:'#e3b27c',nose:'#241a1c',ear:'#a8646a'},
  forms:[
   ball('chest','pelt',[0,4.62,-.02],[1.62,1.2,1.08],.5),ball('chest','light',[0,5.5,-.6],[1.18,.78,.8],.5),ball('hips','pelt',[0,3.42,.02],[1.42,1.12,1.08],.5),ball('hips','belly',[0,3.55,.48],[1.0,.98,.74],.3),ball('chest','belly',[0,4.62,.62],[.98,.78,.56],.3),
   limb('chest','pelt',[0,5.15,.0],[0,5.55,.85],1.06,.9,.45),
   ball('head','pelt',[0,5.72,1.12],[.88,.76,.84],.35),limb('head','light',[0,5.56,1.72],[0,5.5,2.34],.45,.33,.2),ball('head','nose',[0,5.72,2.62],[.22,.15,.14],.05),
   ball('head','nose',[0,5.27,2.1],[.27,.1,.42],.04),limb('head','light',[0,5.16,1.55],[0,5.1,2.22],.3,.2,.1),
   ...both(s=>[ball('head','pelt',[s*.6,5.42,1.12],[.42,.5,.52],.25),limb('head','dark',[s*.12,5.98,1.93],[s*.62,6.24,1.62],.13,.15,.1),ball('head','dark',[s*.72,6.36,.78],[.3,.3,.15],.12),ball('head','ear',[s*.72,6.36,.92],[.17,.18,.08],.04)]),
   ...both((s,k)=>[
    ball('upper'+k,'pelt',[s*1.6,4.95,-.05],[.84,.82,.84],.45),limb('upper'+k,'pelt',[s*1.72,4.7,-.02],[s*2.0,3.66,-.08],.7,.5,.25),
    ball('forearm'+k,'pelt',[s*2.06,3.2,.0],[.68,.66,.7],.3),limb('forearm'+k,'dark',[s*2.06,3.1,.02],[s*2.14,2.36,.24],.62,.55,.3),ball('hand'+k,'dark',[s*2.14,1.98,.36],[.56,.46,.56],.25),ball('hand'+k,'ear',[s*2.1,1.82,.62],[.3,.22,.3],.06),
    limb('thigh'+k,'pelt',[s*.7,2.9,.02],[s*.8,1.75,.2],.86,.66,.4),limb('shin'+k,'dark',[s*.8,1.6,.2],[s*.8,.55,.02],.55,.44,.3),ball('foot'+k,'dark',[s*.82,.26,.36],[.5,.3,.78],.2)]),
   ball('hips','pelt',[0,2.95,-1.1],[.34,.32,.34],.15)],
  claws:both((s,k)=>[...[-1.5,-.5,.5,1.5].map(i=>['hand'+k,[s*2.14+i*.23,1.72,.78],[0,-.55,.5],.1,.42]),...[-1,0,1].map(i=>['foot'+k,[s*.82+i*.28,.2,1.06],[0,-.12,1],.1,.32])]),
  tufts:[['chest','light',[0,5.3,-.6],1.3,.8,18,.62],...both((s,k)=>[['forearm'+k,'pelt',[s*2.05,3.2,-.1],.55,.6,9,.42],['head','light',[s*.72,5.3,1.0],.4,.55,7,.42],['upper'+k,'pelt',[s*1.75,5.0,-.3],.75,.6,9,.5]])],
  eyes:[[.35,5.9,1.86],.115],band:[6.22,1.0,.93,.9],teeth:both(s=>[[[s*.17,5.4,2.42],[0,-1,.1],.055,.2],[[s*.15,5.2,2.3],[0,1,.1],.05,.17]]),hat:{at:[0,6.38,.86],size:1.14,tilt:-.02},scarf:{at:[0,5.0,.36],r:1.26,tube:.19,tilt:.62}},
 // The albatross: wings where a man has arms (they are drawn by cloudkeel-art), a deep white breast, bird's legs.
 albatross:{scale:1.24,box:[[-2.2,-.05,-3.1],[2.2,7.4,3.1]],cell:.115,shine:.5,
  joints:{'thigh-':[-.55,3.06,0],'thigh+':[.55,3.06,0],head:[0,5.35,.2]},
  fur:{pelt:'#f1ead8',light:'#fffaf0',dark:'#2c4660',belly:'#fffaf0',nose:'#e39a3f',ear:'#d8793a',web:'#d98b3c'},
  forms:[
   ball('chest','pelt',[0,4.55,.08],[1.22,1.2,1.08],.5),ball('chest','belly',[0,4.35,.55],[.98,1.05,.78],.3),ball('hips','pelt',[0,3.45,-.05],[1.05,.95,.98],.5),ball('chest','dark',[0,4.75,-.72],[1.02,1.0,.5],.35),
   ...both(s=>[ball('chest','dark',[s*1.08,5.0,-.32],[.52,.5,.52],.35)]),
   limb('chest','pelt',[0,5.1,.05],[0,5.75,.38],.8,.62,.4),ball('head','light',[0,6.02,.55],[.66,.62,.72],.3),
   limb('head','nose',[0,5.98,1.15],[0,5.94,2.12],.27,.17,.1),limb('head','nose',[0,5.93,2.05],[0,5.66,2.3],.17,.08,.08),limb('head','ear',[0,5.78,1.15],[0,5.7,1.9],.17,.1,.05),
   ...both(s=>[limb('head','dark',[s*.24,6.22,1.12],[s*.6,6.24,.72],.1,.12,.08)]),
   limb('hips','pelt',[0,3.3,-.6],[0,3.0,-1.5],.7,.4,.4),...[-2,-1,0,1,2].map(i=>limb('hips',i%2?'pelt':'dark',[i*.13,3.02,-1.35],[i*.42,2.72,-2.75],.16,.13,.1)),
   ...both((s,k)=>[limb('thigh'+k,'pelt',[s*.52,2.95,.02],[s*.58,1.95,.16],.72,.46,.35),limb('shin'+k,'web',[s*.58,1.8,.2],[s*.6,.4,-.02],.19,.15,.12),ball('shin'+k,'ear',[s*.58,1.66,.2],[.22,.2,.22],.1),
    ball('foot'+k,'web',[s*.62,.16,.1],[.24,.17,.3],.12),...[-1,0,1].map(i=>limb('foot'+k,'web',[s*.62,.13,.15],[s*.62+i*.42,.09,1.12],.14,.1,.16)),ball('foot'+k,'web',[s*.62,.07,.62],[.42,.07,.46],.12)])],
  claws:both((s,k)=>[-1,0,1].map(i=>['foot'+k,[s*.62+i*.42,.11,1.16],[i*.2,-.18,1],.07,.24])),
  tufts:[['chest','dark',[0,5.05,-.6],.95,.75,12,.5],['head','light',[0,5.95,-.05],.42,.55,7,.4],...both((s,k)=>[['thigh'+k,'light',[s*.58,2.15,.05],.5,.5,8,.4]])],
  eyes:[[.4,6.1,1.02],.105],band:[6.4,.7,.5,.72],hat:{at:[0,6.56,.42],size:1.02,tilt:-.08},scarf:{at:[0,5.32,.2],r:.86,tube:.17,tilt:.5},feather:1,wings:{at:[.92,5.02,-.34],span:1.12,colours:{white:'#f4eddc',mid:'#3d5b78',dark:'#26405a',black:'#141d2a'}}},
 // The stag: long face, high neck with a mane, hooves for hands and feet, a full crown with small flames.
 stag:{scale:1.3,box:[[-2.3,-.05,-2.0],[2.3,7.5,2.75]],cell:.105,shine:.4,blade:true,
  joints:{'upper-':[-1.12,5.0,0],'upper+':[1.12,5.0,0],'forearm-':[-1.5,3.95,0],'forearm+':[1.5,3.95,0],'hand-':[-1.6,2.95,.16],'hand+':[1.6,2.95,.16],'thigh-':[-.56,3.15,0],'thigh+':[.56,3.15,0],'shin-':[-.62,1.85,.3],'shin+':[.62,1.85,.3],head:[0,5.75,.12]},
  fur:{pelt:'#8f5b34',light:'#cfa777',dark:'#4c2f20',belly:'#ecd9b4',nose:'#2a1c1a',ear:'#d9a283',web:'#2c2320',mane:'#e2c79a'},
  forms:[
   ball('chest','pelt',[0,4.6,0],[1.18,1.12,.88],.5),ball('chest','belly',[0,4.5,.5],[.8,.85,.5],.3),ball('hips','pelt',[0,3.4,-.02],[.95,.9,.82],.45),ball('chest','mane',[0,5.35,.16],[.98,.72,.86],.4),
   limb('chest','mane',[0,5.2,.05],[0,5.95,.3],.86,.62,.35),ball('head','pelt',[0,6.4,.52],[.56,.58,.66],.3),limb('head','pelt',[0,6.3,.8],[0,5.98,1.78],.42,.27,.2),limb('head','light',[0,6.08,1.1],[0,5.8,1.72],.26,.2,.12),ball('head','nose',[0,6.0,1.98],[.21,.16,.13],.06),limb('head','dark',[0,6.62,.9],[0,6.24,1.66],.16,.12,.1),
   ...both(s=>[limb('head','pelt',[s*.4,6.62,.3],[s*1.02,6.72,.12],.19,.2,.12),limb('head','ear',[s*.55,6.62,.36],[s*.98,6.72,.22],.1,.1,.04),limb('head','pelt',[s*.95,6.72,.13],[s*1.32,6.62,.04],.18,.06,.1),ball('head','dark',[s*.36,6.56,.86],[.15,.12,.14],.08)]),
   ...both((s,k)=>[ball('upper'+k,'pelt',[s*1.18,4.98,0],[.56,.55,.56],.4),limb('upper'+k,'pelt',[s*1.25,4.8,0],[s*1.48,4.05,0],.44,.34,.2),limb('forearm'+k,'pelt',[s*1.5,3.88,.02],[s*1.58,3.2,.1],.4,.28,.2),limb('forearm'+k,'light',[s*1.58,3.2,.1],[s*1.6,2.95,.16],.27,.26,.12),
    ball('hand'+k,'web',[s*1.6,2.62,.26],[.31,.36,.36],.14),limb('hand'+k,'web',[s*1.46,2.45,.34],[s*1.46,2.24,.44],.16,.13,.06),limb('hand'+k,'web',[s*1.74,2.45,.34],[s*1.74,2.24,.44],.16,.13,.06),
    limb('thigh'+k,'pelt',[s*.55,3.0,-.05],[s*.62,1.95,.28],.68,.42,.35),limb('shin'+k,'pelt',[s*.62,1.85,.3],[s*.64,1.05,-.32],.38,.23,.2),limb('shin'+k,'dark',[s*.64,1.02,-.33],[s*.65,.42,-.06],.21,.18,.12),
    ball('shin'+k,'mane',[s*.65,.5,-.12],[.27,.2,.27],.12),limb('foot'+k,'web',[s*.52,.22,.0],[s*.52,.13,.34],.2,.15,.08),limb('foot'+k,'web',[s*.8,.22,.0],[s*.8,.13,.34],.2,.15,.08)]),
   limb('hips','dark',[0,3.45,-.7],[0,3.2,-1.12],.24,.16,.15),limb('hips','belly',[0,3.3,-.8],[0,3.05,-1.1],.18,.12,.1)],
  claws:[],
  tubes:both(s=>[
   {bone:'head',c:'horn',pts:[[s*.26,6.82,.42,.15],[s*.62,7.45,.12,.14],[s*1.15,8.15,.02,.125],[s*1.42,8.95,.12,.11],[s*1.3,9.75,.32,.05]]},
   {bone:'head',c:'horn',pts:[[s*.34,6.98,.36,.1],[s*.5,7.2,.86,.085],[s*.55,7.62,1.25,.03]]},{bone:'head',c:'horn',pts:[[s*.95,7.9,.05,.1],[s*.92,8.2,.55,.08],[s*.95,8.65,.82,.03]]},
   {bone:'head',c:'horn',pts:[[s*1.36,8.6,.07,.1],[s*1.85,8.95,.02,.075],[s*2.1,9.45,.12,.03]]},{bone:'head',c:'horn',pts:[[s*1.4,9.1,.14,.09],[s*1.05,9.5,.0,.06],[s*.92,9.95,.05,.025]]}]),
  flames:both(s=>[[s*1.3,9.72,.32],[s*.55,7.6,1.26],[s*.95,8.63,.82],[s*2.1,9.42,.12],[s*.92,9.93,.05]]),
  tufts:[['head','mane',[0,6.0,.25],.62,.62,16,.34],...both((s,k)=>[['shin'+k,'mane',[s*.65,.62,-.1],.24,.36,7,.2],['forearm'+k,'pelt',[s*1.5,3.75,-.1],.35,.42,7,.28]])],
  eyes:[[.42,6.52,.98],.095],band:[6.72,.62,.3,.6],hat:{at:[0,6.92,.35],size:.92,tilt:-.1},scarf:{at:[0,5.12,.12],r:1.0,tube:.17,tilt:.5},dress:dressStag},
 // The octopus: a mantle for a head, his own two hands, and four arms to stand on. The four free arms are drawn by eightwake-art.
 octopus:{scale:1.26,box:[[-2.75,-.05,-2.6],[2.75,8.7,2.6]],cell:.115,shine:.5,blade:true,smooth:1,
  joints:{'upper-':[-1.12,5.0,0],'upper+':[1.12,5.0,0],'forearm-':[-1.5,3.95,0],'forearm+':[1.5,3.95,0],'hand-':[-1.6,2.95,.14],'hand+':[1.6,2.95,.14],'thigh-':[-.6,3.0,0],'thigh+':[.6,3.0,0],'shin-':[-.95,1.7,.1],'shin+':[.95,1.7,.1],head:[0,5.6,.1]},
  fur:{pelt:'#2c3a66',light:'#48598f',dark:'#1b2444',belly:'#efb58e',nose:'#d98a6b',ear:'#efb58e',web:'#f2c4a0'},
  forms:[
   ball('chest','pelt',[0,4.6,0],[1.16,1.05,.86],.5),ball('chest','light',[0,4.6,.5],[.78,.8,.45],.3),ball('hips','pelt',[0,3.3,0],[1.1,.9,1.0],.5),limb('chest','pelt',[0,5.2,.02],[0,5.8,.15],.66,.6,.4),
   ball('head','pelt',[0,6.1,.28],[.86,.72,.8],.35),ball('head','pelt',[0,7.0,-.3],[1.08,1.1,1.12],.45),ball('head','light',[0,7.35,-.62],[.92,.92,.95],.4),ball('head','light',[0,6.05,.78],[.55,.42,.42],.25),
   ...both(s=>[ball('head','pelt',[s*.58,6.38,.72],[.34,.33,.34],.18),limb('head','dark',[s*.3,6.72,1.0],[s*.86,6.66,.72],.1,.1,.08)]),
   ...[-1.5,-.5,.5,1.5].map(i=>limb('head','pelt',[i*.24,5.86,.98],[i*.34,5.12-.12*abs(i),1.08],.17,.08,.1)),
   ...both((s,k)=>[ball('upper'+k,'pelt',[s*1.16,4.96,0],[.52,.52,.52],.35),limb('upper'+k,'pelt',[s*1.22,4.8,0],[s*1.48,4.05,0],.4,.32,.2),limb('forearm'+k,'pelt',[s*1.5,3.9,.02],[s*1.58,3.12,.1],.36,.26,.2),ball('hand'+k,'pelt',[s*1.6,2.72,.18],[.27,.33,.28],.14),...[-.13,.02,.17].map(i=>limb('hand'+k,'light',[s*(1.6+i),2.52,.22],[s*(1.6+i),2.22,.36],.1,.075,.05)),limb('hand'+k,'light',[s*1.42,2.75,.3],[s*1.36,2.5,.5],.1,.075,.05),
    ...[1,-1].flatMap(f=>[limb('thigh'+k,'pelt',[s*.55,2.9,f*.35],[s*.95,1.7,f*.68],.62,.45,.35),limb('shin'+k,'pelt',[s*.95,1.65,f*.68],[s*1.35,.55,f*1.02],.44,.33,.25),limb('foot'+k,'pelt',[s*1.35,.45,f*1.02],[s*1.85,.22,f*1.55],.32,.2,.2),limb('foot'+k,'light',[s*1.85,.22,f*1.55],[s*2.35,.3,f*1.72],.2,.12,.12),limb('foot'+k,'light',[s*2.35,.3,f*1.72],[s*2.42,.72,f*1.55],.12,.08,.1),
     limb('foot'+k,'web',[s*1.2,.2,f*.86],[s*1.9,.06,f*1.5],.2,.13,.05),limb('foot'+k,'web',[s*2.3,.38,f*1.6],[s*2.33,.7,f*1.45],.09,.06,.05)])])],
  claws:[],tufts:[],eyes:[[.66,6.42,1.0],.15],band:[6.86,1.02,-.06,1.04],hat:{at:[0,7.86,-.45],size:1.02,tilt:-.22},scarf:{at:[0,5.18,.05],r:.86,tube:.17,tilt:.42},arms:{at:[0,4.75,0],colours:{top:'#35467a',low:'#f0bd97'}},dress:dressSea}
};
// ---- The surface: one point per cell that the skin passes through, joined to a net (surface nets).
function sculpt(spec){
 const [lo,hi]=spec.box,h=spec.cell,n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/h)+1),[X,Y,Z]=n,F=new Float32Array(X*Y*Z),forms=spec.forms;
 const field=(x,y,z)=>{let d=1e3;for(const f of forms){const e=f.d(x,y,z),k=f.k,q=max(k-abs(d-e),0)/k;d=min(d,e)-q*q*k*.25}return d};
 // Coarse first: where the skin is far away, its cells are not looked at one by one.
 const S=4;F.fill(1);
 for(let k=0;k<Z;k+=S)for(let j=0;j<Y;j+=S)for(let i=0;i<X;i+=S){const c=field(lo[0]+(i+S/2)*h,lo[1]+(j+S/2)*h,lo[2]+(k+S/2)*h),far=abs(c)>S*h*1.15;for(let c3=k;c3<min(Z,k+S);c3++)for(let b=j;b<min(Y,j+S);b++)for(let a=i;a<min(X,i+S);a++)F[a+X*(b+Y*c3)]=far?c:field(lo[0]+a*h,lo[1]+b*h,lo[2]+c3*h)}
 const at=new Int32Array(X*Y*Z).fill(-1),pos=[],idx=[],E=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
 for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){const g=[];let m=0;for(let c=0;c<8;c++){const v=F[i+(c&1)+X*(j+(c>>1&1)+Y*(k+(c>>2)))];g.push(v);if(v<0)m|=1<<c}if(!m||m===255)continue;let x=0,y=0,z=0,q=0;for(const [a,b] of E){if((g[a]<0)===(g[b]<0))continue;const t=g[a]/(g[a]-g[b]);x+=mix(a&1,b&1,t);y+=mix(a>>1&1,b>>1&1,t);z+=mix(a>>2,b>>2,t);q++}at[i+X*(j+Y*k)]=pos.length/3;pos.push(lo[0]+(i+x/q)*h,lo[1]+(j+y/q)*h,lo[2]+(k+z/q)*h)}
 const V=(i,j,k)=>at[i+X*(j+Y*k)],quad=(a,b,c,d,flip)=>{if(min(a,b,c,d)<0)return;flip?idx.push(a,c,b,a,d,c):idx.push(a,b,c,a,c,d)};
 for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const o=F[i+X*(j+Y*k)]<0;if((F[i+1+X*(j+Y*k)]<0)!==o)quad(V(i,j-1,k-1),V(i,j,k-1),V(i,j,k),V(i,j-1,k),!o);if((F[i+X*(j+1+Y*k)]<0)!==o)quad(V(i-1,j,k-1),V(i-1,j,k),V(i,j,k),V(i,j,k-1),!o);if((F[i+X*(j+Y*(k+1))]<0)!==o)quad(V(i-1,j-1,k),V(i,j-1,k),V(i,j,k),V(i-1,j,k),!o)}
 return {pos,idx,field}
}
const normalAt=(f,x,y,z,e=.04)=>{const a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e),l=hypot(a,b,c)||1;return [a/l,b/l,c/l]};
const ready=new Map();
// Everything that doesn't depend on whose skeleton it is, made once per kind.
export function form(kind,cloth){
 const id=kind+JSON.stringify(cloth);if(ready.has(id))return ready.get(id);
 const spec=kinds[kind];const {pos,idx,field}=sculpt(spec),C=Object.fromEntries(Object.entries({...spec.fur,...cloth}).map(([k,v])=>[k,new Color(v)])),P=[],N=[],K=[],B=[],W=[],I=[];
 const put=(p,n,c,w)=>{P.push(...p);N.push(...n);K.push(c.r,c.g,c.b);const l=w.sort((a,b)=>b[1]-a[1]).slice(0,4);while(l.length<4)l.push([l[0][0],0]);const s=l.reduce((a,q)=>a+q[1],0);for(const [b,v] of l){B.push(b);W.push(v/s)}return P.length/3-1};
 const col=new Color(),dressed=spec.dress||dressBear;
 for(let v=0;v<pos.length;v+=3){let [x,y,z]=[pos[v],pos[v+1],pos[v+2]];const n=normalAt(field,x,y,z),near=spec.forms.map(f=>[f,f.d(x,y,z)]).sort((a,b)=>a[1]-b[1]),w=new Map();
  for(const [f,d] of near.slice(0,7)){const q=exp(-max(0,d-near[0][1])*5.5);if(q>.02)w.set(f.bone,max(w.get(f.bone)||0,q))}
  // colour: the nearest forms, melted a little, with strands that hang down
  col.setRGB(0,0,0);let s=0;for(const [f,d] of near.slice(0,4)){const q=exp(-max(0,d-near[0][1])*(spec.crisp||13));col.r+=C[f.col].r*q;col.g+=C[f.col].g*q;col.b+=C[f.col].b*q;s+=q}col.multiplyScalar(1/s);
  const bare=/nose|ear/.test(near[0][0].col),wear=dressed(x,y,z,n,near[0][0],C);let bump=0;
  if(wear){col.copy(wear.col);bump=wear.up||0;col.multiplyScalar(.93+.14*noise(x*5,y*5,z*5))}
  else if(spec.feather&&!/nose|ear|web/.test(near[0][0].col)){const row=y*3.4+.5*sin(x*7+z*6),t=row-floor(row);col.multiplyScalar(.84+.2*t+.1*noise(x*3,y*3,z*3));bump=.05*(1-t)}
  else if(spec.smooth){const spot=noise(x*3.2+4,y*3.2,z*3.2);col.multiplyScalar(.86+.32*spot);if(/pelt|light/.test(near[0][0].col)&&spot>.72)col.lerp(C.light,.45);bump=.03*(noise(x*9,y*9,z*9)-.5)}
  else if(!bare&&!/web/.test(near[0][0].col)){const strand=noise(x*7,y*2.1,z*7),clump=noise(x*2.6+9,y*1.6,z*2.6);col.multiplyScalar(.62+.5*strand+.28*clump-.12*sat(-n[1]));bump=.1*(strand-.4)+.08*(clump-.5)}
  put([x+n[0]*bump,y+n[1]*bump,z+n[2]*bump],n,col,[...w])}
 I.push(...idx);const soft=P.length/3;let eyes=[0,0];
 const spike=(bone,c,a,dir,r,len,sides=5)=>{const l=hypot(...dir)||1,d=dir.map(v=>v/l),u=abs(d[1])<.9?[d[2],0,-d[0]]:[1,0,0],ul=hypot(...u),U=u.map(v=>v/ul),V=[d[1]*U[2]-d[2]*U[1],d[2]*U[0]-d[0]*U[2],d[0]*U[1]-d[1]*U[0]],o=[];for(let i=0;i<sides;i++){const g=i/sides*2*PI,q=[0,1,2].map(j=>U[j]*cos(g)+V[j]*sin(g));o.push(put([0,1,2].map(j=>a[j]+q[j]*r),q,c,[[bone,1]]))}const t=put([0,1,2].map(j=>a[j]+d[j]*len),d,c,[[bone,1]]);for(let i=0;i<sides;i++)I.push(o[i],o[(i+1)%sides],t)};
 const ivory=new Color('#efe2c4');for(const [bone,a,d,r,l] of spec.claws)spike(bone,ivory,a,d,r,l);for(const [a,d,r,l] of spec.teeth||[])spike('head',ivory,a,d,r,l,4);
 // antlers: tubes along a line; and the small flames at their tips
 for(const {bone,c,pts} of spec.tubes||[]){const cc=new Color(c==='horn'?'#d9b98a':c),rows=[];for(let i=0;i<=(pts.length-1)*3;i++){const u=i/3,a=min(pts.length-2,floor(u)),t=u-a,q=k=>pts[max(0,min(pts.length-1,a+k))],v=[0,1,2,3].map(j=>.5*(2*q(0)[j]+(q(1)[j]-q(-1)[j])*t+(2*q(-1)[j]-5*q(0)[j]+4*q(1)[j]-q(2)[j])*t*t+(3*q(0)[j]-q(-1)[j]-3*q(1)[j]+q(2)[j])*t**3));rows.push(v)}
  const tube=rows.map((v,i)=>{const a=rows[max(0,i-1)],b=rows[min(rows.length-1,i+1)],d=[0,1,2].map(j=>b[j]-a[j]),l=hypot(...d)||1,D=d.map(x=>x/l),U0=abs(D[2])<.8?[-D[1],D[0],0]:[D[2],0,-D[0]],ul=hypot(...U0)||1,U=U0.map(x=>x/ul),V=[D[1]*U[2]-D[2]*U[1],D[2]*U[0]-D[0]*U[2],D[0]*U[1]-D[1]*U[0]];return Array.from({length:7},(_,g)=>{const w=g/7*2*PI,q=[0,1,2].map(j=>U[j]*cos(w)+V[j]*sin(w)),R=max(.012,v[3])*(1+.12*noise(g*2,i*.9,3));return put([0,1,2].map(j=>v[j]+q[j]*R),q,cc.clone().multiplyScalar((.72+.35*i/rows.length)*(g%2?.92:1.04)),[[bone,1]])})});
  for(let i=0;i<tube.length-1;i++)for(let g=0;g<7;g++){const a=tube[i][g],b=tube[i][(g+1)%7],d=tube[i+1][g],e=tube[i+1][(g+1)%7];I.push(a,b,d,b,e,d)}}
 for(const a of spec.flames||[])for(const [r,l,c] of [[.15,.62,[2.6,1.1,.25]],[.09,.38,[3,2.3,1.1]]]){const w=new Color();w.setRGB(...c);spike('head',w,a,[0,1,0],r*(spec.flameSize||1),l*(spec.flameSize||1),6)}
 // tufts: pointed locks that lie along the skin and break its outline
 for(const [bone,c,at,spread,len,n,r] of spec.tufts)for(let i=0;i<n;i++){const a=i/n*2*PI,b=hash(i,n,len),p=[at[0]+cos(a)*spread*(.6+.6*b),at[1]+sin(a)*spread*.55,at[2]-.2+.5*sin(a*2+b)*spread];for(let s=0;s<6;s++){const d=field(...p),q=normalAt(field,...p);for(let j=0;j<3;j++)p[j]-=q[j]*d}const q=normalAt(field,...p);if(q[2]>.75)continue;spike(bone,C[c].clone().multiplyScalar(.8+.35*b),p.map((v,j)=>v-q[j]*.2),[q[0]*.62,q[1]*.4-1,q[2]*.62-.12],r*.62,len*(.8+.6*b),5)}
 // eyes
 const orb=(bone,c,a,r)=>{const s=[];for(let j=0;j<=5;j++)for(let i=0;i<8;i++){const f=j/5*PI,g=i/8*2*PI,q=[sin(f)*cos(g),cos(f),sin(f)*sin(g)];s.push(put(a.map((v,k)=>v+q[k]*r),q,c,[[bone,1]]))}for(let j=0;j<5;j++)for(let i=0;i<8;i++){const a=s[j*8+i],b=s[j*8+(i+1)%8],d=s[j*8+8+i],e=s[j*8+8+(i+1)%8];I.push(a,b,d,b,e,d)}};
 if(spec.eyes){const [[ex,ey,ez],er]=spec.eyes;eyes=[I.length];for(const s of [-1,1]){orb('head',new Color('#f2b52e'),[s*ex,ey,ez],er);orb('head',new Color('#1a1214'),[s*ex*1.0,ey-.005,ez+er*.62],er*.62)}eyes.push(I.length)}
 // the red scarf, thrown round a thick neck
 if(spec.scarf){const sc=spec.scarf,red=C.scarf,ring=[],cols=spec.forms.filter(f=>/chest|head|neck/.test(f.bone)),fit=new Map(),neck=a=>{if(!fit.has(a)){let q=sc.r*1.25;const at=R=>[sc.at[0]+cos(a)*R,sc.at[1]-sin(a)*R*.92*sin(sc.tilt)*.55,sc.at[2]+sin(a)*R*.92];for(let i=0;i<16;i++)q-=min(...cols.map(f=>f.d(...at(q))))*.75;fit.set(a,max(sc.r*.6,min(sc.r*1.5,q)))}return fit.get(a)};for(let i=0;i<22;i++)for(let j=0;j<7;j++){const a=i/22*2*PI,b=j/7*2*PI,R=neck(a)+sc.tube*(.45+cos(b)),q=[cos(a)*cos(b),sin(b),sin(a)*cos(b)],x=cos(a)*R,z=sin(a)*R*.92,y=sin(b)*sc.tube*1.35-z*sin(sc.tilt)*.55;ring.push(put([sc.at[0]+x,sc.at[1]+y,sc.at[2]+z],q,red.clone().multiplyScalar(.82+.3*hash(i,1,1)),[['chest',1]]))}
 for(let i=0;i<22;i++)for(let j=0;j<7;j++){const a=ring[i*7+j],b=ring[(i+1)%22*7+j],c=ring[i*7+(j+1)%7],d=ring[(i+1)%22*7+(j+1)%7];I.push(a,c,b,b,c,d)}
 const tail=sc.tail||[0,0,0];for(const [k,l] of [[0,1.5],[1,1.15]]){const m=[];for(let i=0;i<=6;i++)for(const s of [-1,1]){const u=i/6;m.push(put([-.55-.25*k+s*(.16+.1*u)+tail[0],5.25-l*u*.75+tail[1],-1.0-.35*u-l*u*.55+tail[2]],[0,.3,-1],red.clone().multiplyScalar(.95-.2*k),[[u<.45?'scarf':'tip',1]]))}for(let i=0;i<6;i++)I.push(m[i*2],m[i*2+2],m[i*2+1],m[i*2+1],m[i*2+2],m[i*2+3])}}
 // belt
 const bt=[],core=spec.forms.filter(f=>/hips|chest|thigh/.test(f.bone)),trunk=(x,y,z)=>min(...core.map(f=>f.d(x,y,z)));if(spec.belt!==false){const br=new Color('#4a2c1f');for(let i=0;i<30;i++){const a=i/30*2*PI;let r=1.2;for(let s=0;s<14;s++)r-=trunk(cos(a)*r,2.92,sin(a)*r+.02)*.8;for(const [o,y] of [[.13,2.77],[.21,2.92],[.13,3.07]])bt.push(put([cos(a)*(r+o),y,sin(a)*(r+o)+.02],[cos(a),0,sin(a)],br,[['hips',1]]))}for(let i=0;i<30;i++)for(let j=0;j<2;j++){const a=bt[i*3+j],b=bt[(i+1)%30*3+j],c=a+1,d=b+1;I.push(a,c,b,b,c,d)}let z=1;for(let s=0;s<14;s++)z-=trunk(0,2.92,z)*.8;orb('hips',new Color('#d8ad52'),[0,2.92,z+.17],.2)}
 const out={spec,P,N,K,B,W,I,soft,eyes};ready.set(id,out);return out
}
// What is left of the captain's clothes on a bear: a waistcoat torn open at the front and the shoulders, breeches torn at the knee.
function dressBear(x,y,z,n,f,C){
 const rag=.16*(noise(x*3.1,1,z*3.1)-.5)+.1*sin(x*11+z*7),ax=abs(x);
 if(/thigh|shin/.test(f.bone)&&y>1.28+rag&&y<2.95||f.bone==='hips'&&y<2.92&&f.col!=='belly'&&z>-1.05)return z<-.92&&f.bone==='hips'?null:{col:C.breeches,up:.05};
 if(/chest|hips|upper/.test(f.bone)&&y>2.9&&y<5.18-.25*sat(z)+rag&&ax<1.72+rag){const open=.62+.16*(y-3)+rag*.6;if(z<.25||ax>open){const edge=z>=.25&&ax<open+.13||y>5.02-.25*sat(z)+rag;return {col:edge?C.trim:C.coat,up:.07}}}
 return null
}
// A stag's coat: open over the light throat, sleeves torn off at the elbow, breeches to the knee.
function dressStag(x,y,z,n,f,C){
 const rag=.12*(noise(x*3.1,1,z*3.1)-.5)+.08*sin(x*11+z*7),ax=abs(x);
 if(/thigh|shin/.test(f.bone)&&y>1.62+rag&&y<2.95||f.bone==='hips'&&y<2.92&&z>-.8)return {col:C.breeches,up:.05};
 if(/chest|hips|upper/.test(f.bone)&&f.col!=='mane'&&y>2.9&&!(f.bone.startsWith('upper')&&y<4.25+rag)){const open=.3+.2*max(0,y-3.2)+rag*.4;if(z<.2||ax>open){const edge=z>=.2&&ax<open+.12||f.bone.startsWith('upper')&&y<4.38+rag;return {col:edge?C.trim:C.coat,up:.06}}}
 return null
}
// A sailor's coat on an octopus: closed collar, long sleeves with a cuff, a short skirt over the arms he stands on.
function dressSea(x,y,z,n,f,C){
 const rag=.1*(noise(x*3.1,1,z*3.1)-.5),ax=abs(x);
 if(f.bone.startsWith('forearm')&&y>3.35)return {col:y<3.55?C.trim:C.coat,up:.06};
 if(f.bone.startsWith('thigh')&&y>2.25+rag&&y<2.95||f.bone==='hips'&&y<2.92)return {col:y<2.4+rag?C.trim:C.breeches,up:.07};
 if(/chest|hips|upper/.test(f.bone)&&y>2.9&&y<5.35){const open=.16+.24*max(0,y-3.6);if(z<.2||ax>open)return {col:z>=.2&&ax<open+.12?C.trim:C.coat,up:.07}}
 return null
}
const lower=(g,name)=>{const c=new Color();return '#'+c.setRGB(...name).getHexString()};
// The colours the captain is wearing, read from the captain's own body.
function clothesOf(mesh,bones){
 const g=mesh.geometry,a=g.attributes,names=mesh.skeleton.bones.map(b=>Object.keys(bones).find(k=>bones[k]===b)),pick=(re,lo,hi,want)=>{const l=[];for(let i=0;i<a.position.count;i+=3){let m=0;for(let j=1;j<4;j++)if(a.skinWeight.getComponent(i,j)>a.skinWeight.getComponent(i,m))m=j;const y=a.position.getY(i);if(!re.test(names[a.skinIndex.getComponent(i,m)])||y<lo||y>hi||!a.color)continue;const c=[a.color.getX(i),a.color.getY(i),a.color.getZ(i)];if(want(c))l.push(c)}if(!l.length)return null;l.sort((p,q)=>p[0]+p[1]+p[2]-q[0]-q[1]-q[2]);return lower(0,l[l.length>>1])};
 const blue=c=>max(...c)<.55;const lift=(c,k)=>'#'+new Color(c).multiplyScalar(k).lerp(new Color('#ffffff'),.03).getHexString();return {coat:lift(pick(/chest|upper/,3.6,5,blue)||'#1f3f6e',1.25),breeches:lift(pick(/thigh/,1.8,2.9,blue)||'#2a3350',1.25),scarf:'#c23a32',trim:'#d6a94e'}
}
// Fur drinks light: a part of its own colour shines back, so that a dark back still reads as fur in the shade.
export const skinOf=painted=>{const m=new MeshLambertMaterial({vertexColors:true,side:DoubleSide});m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vColor.rgb*'+(painted?'.40':'.24')+';')};m.customProgramCacheKey=()=>'half'+painted;return m};
// Another power, another shape: the one before goes, with all that was its own (the captain's own skin on the hat is not).
function retire(s){
 s.show(false);const own=s.captainSkin;for(const q of [s.mesh,s.hat,s.holder])q?.removeFromParent();if(s.hat){s.hat.geometry.dispose();if(s.hat.skeleton!==s.mesh.skeleton)s.hat.skeleton.dispose();if(s.hat.material!==own&&s.hat.material!==s.mesh.material&&s.hat.material!==s.skinWas)s.hat.material.dispose()}
 s.holder?.traverse(m=>{if(m.isMesh&&!m.geometry.userData.keep)m.geometry.dispose()});leave(s)
}
export function halfBeast(figure,kind,painted,wear){
 for(const s of figure.userData.forms||[])retire(s);figure.userData.forms=[];
 const bones=figure.userData.bones;let body=null;figure.traverse(o=>{if(!body&&o.isSkinnedMesh)body=o});if(!body||!kinds[kind])return null;
 const cloth=wear||clothesOf(body,bones),{spec,P,N,K,B,W,I,eyes}=form(kind,cloth),names=Object.keys(bones),list=names.map(k=>bones[k]);
 // Rest places of the joints: the captain's own, but wider where this body is wider.
 const own=new Map(body.skeleton.bones.map((b,i)=>[b,new Vector3().setFromMatrixPosition(body.skeleton.boneInverses[i].clone().invert())])),want=k=>spec.joints[k]?new Vector3(...spec.joints[k]):null,rest=new Map();
 const place=b=>{if(rest.has(b))return rest.get(b);const k=names.find(q=>bones[q]===b),p=own.has(b.parent)?place(b.parent):null,v=want(k)||(p?p.clone().add(own.get(b).clone().sub(own.get(b.parent))):own.get(b).clone());rest.set(b,v);return v};list.forEach(place);
 const inv=list.map(b=>new Matrix4().makeTranslation(...rest.get(b).toArray()).invert()),moved=list.filter(b=>own.has(b.parent)).map(b=>({b,was:b.position.clone(),to:rest.get(b).clone().sub(rest.get(b.parent))}));
 const g=new BufferGeometry(),order=B.map(k=>names.indexOf(k));g.setAttribute('position',new Float32BufferAttribute(P,3));g.setAttribute('normal',new Float32BufferAttribute(N,3));g.setAttribute('color',new Float32BufferAttribute(K,3));g.setAttribute('skinIndex',new Uint16BufferAttribute(order,4));g.setAttribute('skinWeight',new Float32BufferAttribute(W,4));g.setIndex(I);g.computeBoundingSphere();
 const m=new SkinnedMesh(g,skinOf(painted));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.name='half-'+kind;g.userData.eyes=eyes;
 const skeleton=new Skeleton(list,inv);m.bindMode='detached';m.bind(skeleton,new Matrix4());body.parent.add(m);
 // The captain's hat goes along.
 const a=body.geometry.attributes,ix=body.geometry.index,cnt=ix?ix.count:a.position.count,headI=body.skeleton.bones.indexOf(bones.head),keep=[],H=own.get(bones.head).y,line=H+1.02,isHat=i=>{let q=0;for(let j=0;j<4;j++)if(a.skinIndex.getComponent(i,j)===headI)q+=a.skinWeight.getComponent(i,j);return q>.6&&a.position.getY(i)>line};
 for(let i=0;i<cnt;i+=3){const t=[0,1,2].map(j=>ix?ix.getX(i+j):i+j);if(t.every(isHat))keep.push(...t)}
 let hat=null;if(keep.length>1800){const h=body.geometry.clone();h.morphAttributes={};h.setIndex(keep);const p=h.attributes.position=a.position.clone(),o=own.get(bones.head),s=spec.hat,to=rest.get(bones.head),v=new Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const x=(v.x-o.x)*s.size,y=(v.y-line)*s.size,z=(v.z-o.z)*s.size,c=cos(s.tilt),q=sin(s.tilt);p.setXYZ(i,s.at[0]+x,s.at[1]+y*c-z*q,s.at[2]+y*q+z*c)}
  const inv2=body.skeleton.bones.map(b=>new Matrix4().makeTranslation(...rest.get(b).toArray()).invert());hat=new SkinnedMesh(h,body.material);hat.frustumCulled=false;hat.castShadow=true;hat.name='half-hat';body.parent.add(hat);hat.bind(new Skeleton(body.skeleton.bones,inv2),new Matrix4())}
 if(!hat&&spec.band){const q=[],nn=[],c=[],si=[],sw=[],ii=[],red=new Color(cloth.scarf),[y,z,rx,rz]=spec.band,hi=names.indexOf('head');for(let i=0;i<=26;i++)for(const [dy,o] of [[-.13,0],[0,.05],[.13,0]]){const u=i/26*2*PI;q.push(sin(u)*(rx+o),y+dy+.16*cos(u),z+cos(u)*(rz+o));nn.push(sin(u),0,cos(u));c.push(red.r,red.g,red.b);si.push(hi,0,0,0);sw.push(1,0,0,0)}for(let i=0;i<26;i++)for(let j=0;j<2;j++){const k=i*3+j;ii.push(k,k+3,k+1,k+1,k+3,k+4)}const b=new BufferGeometry();b.setAttribute('position',new Float32BufferAttribute(q,3));b.setAttribute('normal',new Float32BufferAttribute(nn,3));b.setAttribute('color',new Float32BufferAttribute(c,3));b.setAttribute('skinIndex',new Uint16BufferAttribute(si,4));b.setAttribute('skinWeight',new Float32BufferAttribute(sw,4));b.setIndex(ii);hat=new SkinnedMesh(b,m.material);hat.frustumCulled=false;body.parent.add(hat);hat.bind(skeleton,new Matrix4());hat.bindMatrix.identity()}
 m.bindMode='attached';m.bindMatrix.identity();
 const size=figure.scale.clone();let on=false;
 const show=v=>{v=!!v;m.visible=v;if(hat)hat.visible=v;/* with hands a kind keeps the captain's weapon: only the body's own mesh is left out, not what hangs on its bones */if(spec.blade)body.layers.mask=v?0:1;else body.visible=!v;if(arms)arms.root.visible=v;if(wings)for(const w of wings.pair)w.arm.visible=v;if(v===on)return;on=v;figure.scale.copy(size);if(v)figure.scale.multiplyScalar(spec.scale);for(const q of moved)q.b.position.copy(v?q.to:q.was)};
 let wings=null,arms=null;if(spec.wings||spec.arms){if(spec.wings)wings=featherWings({...spec.wings,material:m.material});else arms=freeArms({...spec.arms,material:m.material});const c=rest.get(bones.chest),holder=new Group(),chest=bones.chest,own=holder.updateMatrixWorld;holder.name='half-wings';holder.matrixAutoUpdate=false;/* the bones hang under the hidden captain, so the wings stand beside him and follow the chest */holder.updateMatrixWorld=function(f){this.matrix.copy(this.parent.matrixWorld).invert().multiply(chest.matrixWorld);this.matrixWorldNeedsUpdate=true;own.call(this,f)};body.parent.add(holder);if(arms){arms.root.position.set(spec.arms.at[0]-c.x,spec.arms.at[1]-c.y,spec.arms.at[2]-c.z);arms.root.visible=false;holder.add(arms.root)}else for(const w of wings.pair){w.arm.position.set(spec.wings.at[0]*w.side-c.x,spec.wings.at[1]-c.y,spec.wings.at[2]-c.z);w.arm.visible=false;holder.add(w.arm)}}
 m.visible=false;if(hat)hat.visible=false;show(true);
 const s={wings,arms,show,mesh:m,names,cloth,hat,holder:wings||arms?body.parent.children.find(q=>q.name==='half-wings'):null,captainSkin:body.material,spec,triangles:I.length/3};(figure.userData.forms||=[]).push(s);return s
}
