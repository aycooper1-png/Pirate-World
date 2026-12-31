// Card studio for AJ's character designs (AI: Claude). Never part of the game or the trial.
// Everything is written in body measures: soles at 0, crown at 6.28, front is +z.
import * as T from 'three';
import {outfit} from '../../next/painted-cast/players.js';
export {T};
export const PI=Math.PI,{sin,cos,abs,max,min}=Math,lerp=(a,b,t)=>a+(b-a)*t;
const cache=new Map();
export function mat(c,r=.85,m=0,glow=0,o={}){const k=JSON.stringify([c,r,m,glow,o]);if(!cache.has(k))cache.set(k,new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,emissive:c,emissiveIntensity:glow||.05,side:T.DoubleSide,...o}));return cache.get(k)}
export const lit=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1,side:T.DoubleSide});
const AN={hips:[0,3.08,0],chest:[0,3.48,0],head:[0,5.21,0]};
for(const s of [-1,1]){const k=s<0?'-':'+';AN['thigh'+k]=[s*.335,3.08,0];AN['shin'+k]=[s*.35,1.668,.07];AN['foot'+k]=[s*.36,.296,0];AN['upper'+k]=[s*.755,4.765,0];AN['forearm'+k]=[s*.951,3.853,-.06];AN['hand'+k]=[s*1.035,3.05,.122]}
// dye(kind,color,y) paints the plain body under the new clothes.
export function body(o){
 const actor=outfit({hero:false,kind:'human',seed:22,i:0,b:{id:0},job:'none',skin:'#dba786',hair:'#4a3a33',iris:'#5d7d86',female:false,rank:0,plain:false,quality:'ultra',...o});
 const g=actor.group,B=g.userData.bones,mesh=g.children.find(m=>m.isSkinnedMesh)||g.children[0];
 const a=mesh.geometry.attributes,C=a.color,F=a.finishId,P=a.position,q=new T.Color(),d=new T.Color();
 const keep=[1,4,9];
 for(let i=0;i<C.count;i++){const k=F.getX(i),y=P.getY(i),x=abs(P.getX(i));if(keep.includes(k))continue;
  q.fromBufferAttribute(C,i);const L=.62+.55*Math.pow(q.r*.3+q.g*.5+q.b*.2,.5);
  const c=y<1.27?o.boots||'#3b2c28':y<(o.high||3.34)&&x<.8?o.legs||'#2d3038':x>.72&&y>3.3&&o.arm?o.arm:x>.8&&y<3.8?o.cuffs||o.shirt||'#ddd':k===2?o.metal||o.shirt||'#ddd':k===3?o.belt||'#3b2c28':o.shirt||'#ddd';
  d.set(c).multiplyScalar(L);C.setXYZ(i,d.r,d.g,d.b)}
 C.needsUpdate=true;
 if(o.cut){const ix=mesh.geometry.index,arr=[];for(let i=0;i<ix.count;i+=3){const v=[0,1,2].map(j=>ix.getX(i+j));if(!v.some(j=>o.cut(F.getX(j),P.getX(j),P.getY(j),P.getZ(j))))arr.push(...v)}mesh.geometry.setIndex(arr)}
 if(o.face)paintFace(mesh.material.userData.portrait.value,o.face);
 const root=new T.Group();root.add(g);
 const on={};for(const k in AN){const h=new T.Group();h.position.set(...AN[k]).negate();B[k].add(h);on[k]=h}
 return {root,g,B,on,mesh,
  pose(p){for(const k in B)B[k].rotation.set(0,0,0);for(const k in p)if(B[k])B[k].rotation.set(...p[k]);if(p.y)root.position.y=p.y;g.updateMatrixWorld(true)}}
}
export function put(p,geo,m,x=0,y=0,z=0){const a=new T.Mesh(geo,m);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;p.add(a);return a}
export function ell(p,m,x,y,z,w,h=w,d=w){const a=put(p,new T.SphereGeometry(1,22,14),m,x,y,z);a.scale.set(w,h,d);return a}
export function box(p,m,x,y,z,w,h,d){return put(p,new T.BoxGeometry(w,h,d),m,x,y,z)}
export function rod(p,m,a,b,r=.03,r2=r){const u=new T.Vector3(...a),v=new T.Vector3(...b),d=v.clone().sub(u),q=put(p,new T.CylinderGeometry(r2,r,d.length(),10),m,...u.clone().lerp(v,.5).toArray());q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return q}
export function line(p,m,pts,r=.025,n=30,closed=false){return put(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)),closed),n,r,7,closed),m)}
// rows: [y,width,depth,shiftZ,flutes depth]. start..end in radians, 0 is the front.
export function cloth(p,m,rows,start=-PI,end=PI,o={}){
 const seg=o.seg||64,N=o.flutes||9,pos=[],idx=[],uv=[];
 const c=new T.CatmullRomCurve3(rows.map((r,i)=>new T.Vector3(r[1],r[0],r[2]))),c2=new T.CatmullRomCurve3(rows.map(r=>new T.Vector3(r[3]||0,r[4]||0,r[5]||0)));
 const J=(rows.length-1)*5;
 for(let j=0;j<=J;j++){const v=c.getPoint(j/J),s=c2.getPoint(j/J);for(let i=0;i<=seg;i++){const t=i/seg,a=lerp(start,end,t),f=s.y*(cos(N*a+v.y*.7)+.45*cos(4.3*a-v.y*1.6));const rag=o.rag&&j===J?o.rag*(sin(i*2.7)+sin(i*1.31)):0;
  pos.push((v.x+f)*sin(a)+(o.x||0)+s.z,v.y+rag+(o.dip||0)*(j/J)*cos(a),(v.z+f)*cos(a)+s.x);uv.push(t,j/J);if(i&&j){const n=pos.length/3-1,w=seg+1;idx.push(n-w-1,n-w,n,n-w-1,n,n-1)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return put(p,g,m)
}
// A straight or flared sleeve, upper and lower half on their own bones.
export function sleeves(A,m,{top=.31,mid=.27,end=.33,cuff=null,side=[-1,1],fold=.014,low=3.1}={}){for(const s of side){const k=s<0?'-':'+';
 cloth(A.on['upper'+k],m,[[4.98,.12,.12,0,0,s*.60],[4.88,top*.86,top*.9,0,0,s*.70],[4.68,top,top,-.01,fold,s*.79],[4.3,(top+mid)/2,(top+mid)/2,-.03,fold,s*.87],[3.72,mid,mid,-.06,fold,s*.96]],-PI,PI,{seg:28,flutes:5});
 cloth(A.on['forearm'+k],m,[[3.98,mid*.97,mid*.97,-.055,0,s*.945],[3.6,mid,mid,0,fold,s*.99],[low,end,end,.105,fold*1.5,s*1.035]],-PI,PI,{seg:28,flutes:5});
 if(cuff)cloth(A.on['forearm'+k],cuff,[[low+.17,end*1.05,end*1.05,.09,0,s*1.03],[low-.01,end*1.09,end*1.09,.108,0,s*1.035]],-PI,PI,{seg:28})}}
// Upper body of a coat or gown, and its skirt to the given hem.
export const TORSO=[[5.03,.30,.27,0],[4.93,.56,.33,-.005],[4.78,.76,.43,.01],[4.5,.75,.50,.045],[4.1,.66,.46,.03],[3.75,.60,.42,.0],[3.42,.67,.49,-.005]];
export function coat(A,m,{open=0,hem=.75,flare=.95,waist=.0,fold=.03,rag=0,flutes=11,tail=0,upper=true,lower=true}={}){
 const rows=TORSO.map(([y,w,d,z])=>[y,w+(y<4?waist:0),d+(y<4?waist:0),z,.004]);
 if(upper)cloth(A.on.chest,m,rows,open*.55,2*PI-open*.55,{seg:60});
 if(lower)cloth(A.on.hips,m,[[3.62,.63+waist,.45+waist,0,.004],[3.3,.70+waist,.53+waist,0,.008],[2.6,lerp(.72,flare,.45),lerp(.56,flare*.8,.5),-.02-tail*.2,fold*.6],[1.6,lerp(.74,flare,.8),flare*.76,-.04-tail*.5,fold],[hem,flare,flare*.84,-.05-tail,fold*1.2]],open,2*PI-open,{seg:90,flutes,rag})
}
export function rope(p,c,pts,r=.05,n=60){const m=mat(c,.95),k=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),L=k.getLength();for(let h=0;h<3;h++){const q=[];for(let i=0;i<=n;i++){const t=i/n,v=k.getPointAt(t),d=k.getTangentAt(t),u=new T.Vector3(.31,.2,.93).cross(d).normalize(),w=d.clone().cross(u),a=h*2*PI/3+L*t*(1.2/r)*.55;q.push(v.addScaledVector(u,cos(a)*r*.55).addScaledVector(w,sin(a)*r*.55))}put(p,new T.TubeGeometry(new T.CatmullRomCurve3(q),n*2,r*.62,6),m)}}
export function glowLine(p,c,pts,r=.03,o=1){const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),60,r,6);const a=new T.Mesh(g,lit('#fffbe8',o));p.add(a);const b=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),60,r*3.4,8),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.33*o,blending:T.AdditiveBlending,depthWrite:false}));p.add(b)}
export function halo(p,c,x,y,z,r,o=.6){const k=document.createElement('canvas');k.width=k.height=128;const g=k.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,c);q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(0,0,128,128);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(k),transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));s.position.set(x,y,z);s.scale.setScalar(r*2);p.add(s);return s}

// Work on the painted face: x from the middle, y down from the crown, in thousandths.
function paintFace(tex,f){const k=tex.image,g=k.getContext('2d'),W=k.width;g.setTransform(W/1000,0,0,W/1080,W/2,0);
 const st=(c,w,a,d)=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke(new Path2D(d));g.globalAlpha=1};
 const spot=(c,x,y,w,h,a)=>{g.save();g.translate(x,y);g.scale(w,h);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,c);q.addColorStop(1,c+'00');g.globalAlpha=a;g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()};
 if(f.pale){g.globalCompositeOperation='color';g.globalAlpha=f.pale;g.fillStyle=f.tone;for(const [x,y,w,h] of [[-500,600,1000,480],[-500,0,1000,470],[-500,470,265,130],[235,470,265,130]])g.fillRect(x,y,w,h);g.globalCompositeOperation='source-over';g.globalAlpha=1}
 if(f.dark){g.fillStyle=f.dark;g.fillRect(-500,0,1000,1080);spot('#2f5a45',0,900,330,190,.35);for(const s of [-1,1]){spot('#2b4d3d',s*330,650,120,300,.4);spot('#35ff7c',s*160,560,62,44,.55);g.fillStyle='#7dffab';g.beginPath();g.ellipse(s*160,560,20,17,0,0,7);g.fill();g.fillStyle='#f0fff4';g.beginPath();g.ellipse(s*160,560,10,9,0,0,7);g.fill()}}
 for(const s of [-1,1]){g.save();g.scale(s,1);const L=f.ink||'#4a2620';
  if(f.old){const a=f.old;st(L,7,.42*a,'M62 742 Q150 800 142 880');st(L,5,.36*a,'M75 612 Q160 650 238 604');st(L,4,.3*a,'M85 632 Q160 672 228 630');for(const [x,y] of [[262,528],[270,556],[264,584]])st(L,4,.34*a,`M${x} ${y} q34 ${(y-556)*.5} 58 ${(y-556)*.9}`);st(L,5,.36*a,'M0 352 Q120 330 226 362');st(L,5,.32*a,'M0 392 Q120 372 210 400');st(L,4,.28*a,'M0 312 Q110 296 190 322');st(L,5,.4*a,'M22 440 Q14 470 24 498');spot(L,250,775,72,120,.30*a)}
  if(f.gaunt){spot(L,238,770,84,150,.52*f.gaunt);spot(L,165,604,104,42,.42*f.gaunt);spot(L,95,520,60,60,.3*f.gaunt)}
  if(f.flat){for(let i=0;i<3;i++)spot(f.flat,112,812,58,34,1);spot(L,96,842,20,12,.5)}
  if(f.stern){st(f.brow||'#3a2a22',20,.95,'M52 494 Q140 446 262 462');st(L,6,.45*f.stern,'M20 452 Q26 480 20 506');spot(L,160,500,125,38,.45*f.stern)}
  g.restore();
  if(f.eye){g.save();g.beginPath();g.ellipse(s*160,560,48,38,0,0,7);g.clip();g.globalCompositeOperation='color';g.fillStyle=f.eye;g.beginPath();g.ellipse(s*160,560,37,38,0,0,7);g.fill();g.globalCompositeOperation='screen';g.globalAlpha=.42;g.fill();g.restore();g.globalAlpha=1;g.fillStyle='#10131a';g.beginPath();g.ellipse(s*160,558,14,17,0,0,7);g.fill();g.fillStyle='#ffffff';g.beginPath();g.ellipse(s*160-11,547,7,7,0,0,7);g.fill()}}
 tex.needsUpdate=true}
