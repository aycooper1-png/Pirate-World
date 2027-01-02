// The tailor's kit behind AJ's kept people: bodies, coats, hair, ropes and light, in body measures (soles 0, crown 6.28, front +z). AI: Claude
import * as T from 'three';
import {outfit} from '../painted-cast/players.js';
export {T};
export const PI=Math.PI,{sin,cos,abs,max,min}=Math,lerp=(a,b,t)=>a+(b-a)*t;
export const rnd=(i,k=1)=>{const v=sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
const cache=new Map();
// The game's two looks are both painted on Lambert, so these people wear it too: physical material came out nearly black.
export function mat(c,r=.85,m=0,glow=0,o={}){const k=JSON.stringify([c,r,m,glow,o]);if(!cache.has(k))cache.set(k,new T.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:glow||(m>.3?.16:.05),side:T.DoubleSide,...o}));return cache.get(k)}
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
 // the plain body stays a little inside its new clothes
 for(let i=0;i<P.count;i++){const k=F.getX(i);if(keep.includes(k)&&k!==1)continue;const x=P.getX(i),y=P.getY(i),z=P.getZ(i),X=abs(x),sg=x<0?-1:1;if(k===1&&y<3.75)continue;if(X<.70&&y>3.02&&y<4.98){const f=1-.085*min(1,(y-3.02)/.2,(4.98-y)/.12);P.setX(i,x*f);P.setZ(i,z*f)}else if(X>=.70&&y>3.42&&y<4.86){const c=y>3.853?lerp(.951,.79,(y-3.853)/.85):lerp(1.035,.951,(y-3.05)/.8),f=.87;P.setX(i,sg*(c+(X-c)*f));P.setZ(i,-.03+(z+.03)*f)}}P.needsUpdate=true;
 {const user=o.cut,capped=o.capped;o={...o,cut:(k,x,y,z)=>(y>5.22&&![1,4,9].includes(k))||(capped&&k===4&&y>capped)||(user&&user(k,x,y,z))};const ix=mesh.geometry.index,arr=[];for(let i=0;i<ix.count;i+=3){const v=[0,1,2].map(j=>ix.getX(i+j));if(!v.some(j=>o.cut(F.getX(j),P.getX(j),P.getY(j),P.getZ(j))))arr.push(...v)}mesh.geometry.setIndex(arr)}
 if(o.face)paintFace(mesh.material.userData.portrait.value,o.face);
 const root=new T.Group();root.add(g);
 const on={};for(const k in AN){const h=new T.Group();h.position.set(...AN[k]).negate();B[k].add(h);on[k]=h}
 const grips=[];return {root,g,B,on,mesh,grips,
  // hold a prop (its +y) in a hand, pointing where you say, whatever the arm does
  grip(s,prop,dir=[0,1,0],roll=0){const w=new T.Group();w.add(prop);B['hand'+(s<0?'-':'+')].add(w);w.position.set(s*.985-s*1.035,2.76-3.05,.225-.122);grips.push([w,dir,roll]);return this},
  pose(p){for(const k in B)B[k].rotation.set(0,0,0);for(const k in p)if(B[k])B[k].rotation.set(...p[k]);if(p.y)root.position.y=p.y;root.updateMatrixWorld(true);const R=root.getWorldQuaternion(new T.Quaternion()).invert();for(const [w,d,r] of grips){const q=w.parent.getWorldQuaternion(new T.Quaternion()).premultiply(R).invert();w.quaternion.copy(q).multiply(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...d).normalize())).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),r));w.updateMatrixWorld(true)}}}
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
  if(f.old){const a=f.old;st(L,7,.42*a,'M62 742 Q150 800 142 880');st(L,5,.36*a,'M75 612 Q160 650 238 604');st(L,4,.3*a,'M85 632 Q160 672 228 630');for(const [x,y] of [[262,528],[270,556],[264,584]])st(L,4,.34*a,`M${x} ${y} q34 ${(y-556)*.5} 58 ${(y-556)*.9}`);st(L,5,.36*a,'M0 352 Q120 330 226 362');st(L,5,.32*a,'M0 392 Q120 372 210 400');st(L,4,.28*a,'M0 312 Q110 296 190 322');st(L,5,.4*a,'M22 440 Q14 470 24 498');spot(L,250,770,105,150,.13*a)}
  if(f.gaunt){spot(L,245,765,115,170,.24*f.gaunt);spot(L,165,604,112,46,.30*f.gaunt);spot(L,95,520,60,60,.3*f.gaunt)}
  if(f.flat){for(let i=0;i<3;i++)spot(f.flat,112,812,58,34,1);spot(L,96,842,20,12,.5)}
  if(f.stern){st(f.brow||'#3a2a22',20,.95,'M52 494 Q140 446 262 462');st(L,6,.45*f.stern,'M20 452 Q26 480 20 506');spot(L,160,500,125,38,.45*f.stern)}
  g.restore();
  if(f.eye){g.save();g.beginPath();g.ellipse(s*160,560,48,38,0,0,7);g.clip();g.globalCompositeOperation='color';g.fillStyle=f.eye;g.beginPath();g.ellipse(s*160,560,37,38,0,0,7);g.fill();g.globalCompositeOperation='screen';g.globalAlpha=.42;g.fill();g.restore();g.globalAlpha=1;g.fillStyle='#10131a';g.beginPath();g.ellipse(s*160,558,14,17,0,0,7);g.fill();g.fillStyle='#ffffff';g.beginPath();g.ellipse(s*160-11,547,7,7,0,0,7);g.fill()}}
 tex.needsUpdate=true}

// ---- clothes and props shared by many ----
export const G=f=>{const g=new T.Group();f(g);return g};
export function act(S,A,p,pos=[0,0,0],ry=0){A.pose(p);A.root.position.set(...pos);A.root.rotation.y=ry;S.add(A.root);A.root.updateMatrixWorld(true);return A}
export const handAt=(A,s,y=-.35)=>A.B['hand'+(s<0?'-':'+')].localToWorld(new T.Vector3(0,y,.1)).toArray();
export function suit(A,c,{lapel=c,shirt='#f0ebe0',tie=null,hem=2.55,flare=.74,open=.42,cuff=shirt,vest=null,buttons=null}={}){const m=mat(c,.9),l=mat(lapel,.8),w=mat(shirt,.9);
 cloth(A.on.chest,w,[[5.12,.27,.26,-.01],[4.95,.42,.36,.01],[4.6,.68,.475,.03],[4.1,.61,.425,.025],[3.75,.555,.385,0],[3.45,.61,.45,0]],-.7,.7,{seg:24});if(vest)cloth(A.on.chest,mat(vest,.85),[[4.62,.70,.50,.035],[4.1,.625,.445,.028],[3.75,.57,.40,0],[3.42,.635,.465,0]],-.68,.68,{seg:24});
 coat(A,m,{open,hem,flare,fold:.012,waist:-.01});sleeves(A,m,{top:.29,mid:.245,end:.225,fold:.008,cuff:cuff?mat(cuff,.9):null,low:3.12});
 for(const s of [-1,1])cloth(A.on.chest,l,[[5.02,.36,.33,-.01],[4.9,.60,.40,.0],[4.5,.775,.545,.045],[4.0,.675,.49,.03],[3.75,.62,.45,0]],s*.30,s*.60,{seg:8});
 if(tie){const t=mat(tie,.7);ell(A.on.chest,t,0,4.97,.40,.07,.065,.045);cloth(A.on.chest,t,[[4.95,.42,.40,.03],[4.5,.7,.555,.035],[3.75,.64,.50,.02]],-.12,.12,{seg:6})}
 if(buttons)for(let i=0;i<4;i++)ell(A.on.chest,mat(buttons,.35,.5),0,4.5-i*.25,vest?.555-.02*i:.52,.03,.03,.018)}
export function apron(A,c,{bib=true,hem=1.5,w=.72,strap=c,spots=null,grow=0}={}){const m=mat(c,.95);if(bib)cloth(A.on.chest,m,[[4.62,.60,.60,.02],[4.2,.72+grow*.5,.585+grow*.6,.03],[3.5,.74+grow,.56+grow,.02]],-w*.75,w*.75,{seg:24});cloth(A.on.hips,m,[[3.6,.74+grow,.57+grow,.02,.004],[2.6,.80+grow,.68+grow,.02,.012],[hem,.86+grow*1.4,.76+grow*1.4,.02,.02]],-w*1.15,w*1.15,{seg:44,flutes:8});cloth(A.on.hips,m,[[3.63,.71+grow,.54+grow,0],[3.5,.73+grow,.56+grow,0]],-PI,PI,{seg:40});if(bib)for(const s of [-1,1])line(A.on.chest,mat(strap,.95),[[s*.34,4.6,.57],[s*.36,4.92,.41],[s*.30,5.06,.10],[s*.22,5.03,-.2]],.035);if(spots)for(let i=0;i<9;i++){const a=(i%5-2)*.2;ell(A.on.hips,mat(spots,1),sin(a)*.83,3.3-i*.19,cos(a)*.72+.03,.07+.03*sin(i),.06,.012)}}
export function dress(A,c,{hem=.35,flare=.98,sleeve=c,fold=.035}={}){const m=mat(c,.92);coat(A,m,{hem,flare,fold,waist:-.03});sleeves(A,mat(sleeve,.92),{top:.28,mid:.245,end:.25})}
export function shawl(A,c,edge){cloth(A.on.chest,mat(c,.98),[[5.14,.36,.32,-.05,.01],[4.97,.74,.46,-.03,.012],[4.6,.99,.60,.0,.03],[4.12,1.06,.66,.0,.05]],.06,2*PI-.06,{seg:80,flutes:15});if(edge){cloth(A.on.chest,mat(edge,.98),[[4.17,1.065,.665,0,.05],[4.05,1.08,.67,0,.055]],.06,2*PI-.06,{seg:80,flutes:15});ell(A.on.chest,mat(edge,.98),0,4.62,.63,.10,.09,.06)}}
export function moustache(A,c,w=.2,droop=0,curl=0){const m=mat(c,.9);for(const s of [-1,1])line(A.on.head,m,[[0,5.535,.455],[s*w*.55,5.52,.44],[s*w,5.49-droop,.395],[s*(w+.06),5.50-droop*2+curl,.36],[s*(w+.03*(curl?1:0)),5.53-droop*2.2+curl*1.5,.36]],.036)}
export function beard(A,c,{L=.3,w=.32,square=false}={}){const m=mat(c,.95);for(let i=0;i<26;i++){const x=(i%9-4)/4*w,r=Math.floor(i/9),y=5.36-r*L*.42-(square?0:abs(x)*-.15);ell(A.on.head,m,x*(square?1:1-r*.22),y,.33-.45*x*x-.02*r+.04,.10,.14*L*3.2,.09)}for(const s of [-1,1])for(let i=0;i<4;i++)ell(A.on.head,m,s*(.385-.015*i),5.72-.10*i,.05+.055*i,.055,.085,.11)}
export function glasses(A,{c='#c9a24a',lens=null,r=.10}={}){const m=mat(c,.3,.5);for(const s of [-1,1]){const t=put(A.on.head,new T.TorusGeometry(r,.012,8,28),m,s*.155,5.71,.475);t.rotation.y=s*.12;if(lens){const l=put(A.on.head,new T.CircleGeometry(r,24),lit(lens,.8),s*.155,5.71,.472);l.rotation.y=s*.12;l.castShadow=false}line(A.on.head,m,[[s*.25,5.72,.46],[s*.36,5.72,.32],[s*.41,5.71,.02]],.010)}line(A.on.head,m,[[-.055,5.72,.485],[0,5.735,.50],[.055,5.72,.485]],.010)}
export function hat(A,k,c,band){let p0=null;const H0=A.on.head,H={add:o=>(p0||H0).add(o)},m=mat(c,.92),b=mat(band||c,.8);
 const low=k==='fedora'||k==='top'||k==='toque'?.085:0;if(low){const g=new T.Group();g.position.y=-low;p0=g;H0.add(g)}
 if(k==='fedora'){cloth(H,m,[[6.42,.02,.05,-.02],[6.44,.26,.36,-.02],[6.30,.40,.46,-.02],[6.04,.47,.50,-.02]],-PI,PI,{seg:36});cloth(H,b,[[6.15,.462,.505,-.02],[6.03,.485,.52,-.02]],-PI,PI,{seg:36});cloth(H,m,[[6.05,.47,.5,-.02],[6.03,.66,.70,0],[6.075,.80,.82,0]],-PI,PI,{seg:50,dip:-.05})}
 if(k==='top'){cloth(H,m,[[7.02,.01,.01,-.03],[7.0,.48,.50,-.03],[6.5,.42,.46,-.03],[6.05,.46,.49,-.03]],-PI,PI,{seg:36});cloth(H,b,[[6.22,.45,.49,-.03],[6.05,.47,.505,-.03]],-PI,PI,{seg:36});cloth(H,m,[[6.05,.45,.48,-.03],[6.04,.66,.68,-.02],[6.09,.74,.74,-.02]],-PI,PI,{seg:44})}
 if(k==='toque'){cloth(H,m,[[7.15,.01,.01,-.04],[7.12,.45,.45,-.04,.05],[6.9,.66,.66,-.04,.06],[6.6,.58,.58,-.04,.05],[6.38,.465,.48,-.03,.0]],-PI,PI,{seg:90,flutes:12});cloth(H,m,[[6.45,.47,.485,-.03],[6.02,.465,.485,-.03]],-PI,PI,{seg:36})}
 if(k==='helmet'){cloth(H,m,[[6.40,.01,.01,-.03],[6.37,.24,.25,-.03],[6.20,.45,.47,-.03],[5.95,.52,.53,-.03]],-PI,PI,{seg:36});cloth(H,b,[[5.99,.51,.52,-.03],[5.93,.56,.58,-.03]],-PI,PI,{seg:36})}
 if(k==='scarf'){cloth(H,m,[[6.36,.01,.01,-.05],[6.32,.26,.28,-.05,.006],[6.12,.44,.47,-.06,.01],[5.90,.475,.485,-.05,.008]],-PI,PI,{seg:50,flutes:9});ell(H,m,0,5.86,-.52,.13,.11,.09);for(const s of [-1,1])cloth(H,m,[[5.86,.05,.03,-.55,0,s*.05],[5.5,.12,.03,-.6,.01,s*.13]],-PI,PI,{seg:12})}}
export function hood(A,c,inner){const H=A.on.head,m=mat(c,.98);cloth(H,m,[[6.62,.02,.05,-.10],[6.56,.26,.34,-.10,.008],[6.25,.52,.56,-.06,.01],[5.75,.58,.58,-.02,.01],[5.25,.56,.50,-.02,.012],[4.95,.66,.46,-.03,.012]],.62,2*PI-.62,{seg:60});if(inner)cloth(H,mat(inner,1),[[6.52,.02,.05,-.10],[6.46,.24,.32,-.10],[6.22,.49,.53,-.06],[5.75,.55,.55,-.02],[5.2,.53,.47,-.02]],.60,2*PI-.60,{seg:50})}
export function plate(A,c,trim,{skirt=true}={}){const m=mat(c,.36,.45),t=mat(trim,.35,.5);
 cloth(A.on.chest,m,[[4.97,.50,.34,0],[4.80,.78,.46,.01],[4.5,.79,.56,.05],[4.1,.69,.52,.03],[3.72,.62,.46,0],[3.5,.66,.49,0]],-PI,PI,{seg:50});line(A.on.chest,t,[[0,4.9,.40],[0,4.5,.63],[0,4.0,.56],[0,3.52,.50]],.024);
 if(skirt)for(let j=0;j<3;j++)cloth(A.on.hips,j%2?mat(c,.5,.4):m,[[3.55-j*.24,.70+.05*j,.53+.05*j,0],[3.27-j*.24,.75+.05*j,.58+.05*j,0]],-PI,PI,{seg:40});
 for(const s of [-1,1]){const k=s<0?'-':'+',U=A.on['upper'+k];for(let j=0;j<3;j++){cloth(U,m,[[5.05-j*.18,.20,.24,0,0,s*(.66+.05*j)],[4.97-j*.18,.37,.37,0,0,s*(.76+.03*j)],[4.76-j*.18,.40-.03*j,.40-.03*j,-.01,0,s*(.80+.03*j)]],-PI,PI,{seg:26});cloth(U,t,[[4.79-j*.18,.405-.03*j,.405-.03*j,-.01,0,s*(.80+.03*j)],[4.75-j*.18,.405-.03*j,.405-.03*j,-.01,0,s*(.80+.03*j)]],-PI,PI,{seg:26})}
  cloth(A.on['forearm'+k],m,[[3.88,.23,.23,-.05,0,s*.96],[3.5,.23,.24,.01,0,s*1.0],[3.08,.18,.20,.11,0,s*1.035]],-PI,PI,{seg:24});cloth(A.on['shin'+k],m,[[1.78,.25,.27,.05,0,s*.35],[1.2,.24,.26,.01,0,s*.36],[.40,.20,.22,0,0,s*.36]],-PI,PI,{seg:24});ell(A.on['shin'+k],t,s*.35,1.66,.27,.13,.14,.08);cloth(A.on['thigh'+k],m,[[2.75,.30,.33,0,0,s*.35],[1.85,.27,.29,.04,0,s*.35]],-PI,PI,{seg:24})}}
export function blade(L,w,{c='#dfe8ee',curve=0,grip='#4a3024',guard='#c39b4e',g=.45}={}){return G(p=>{const m=mat(c,.2,.5,.16),sh=new T.Shape();sh.moveTo(-w/2,0);sh.quadraticCurveTo(-w/2+curve*.6,L*.6,curve,L);sh.quadraticCurveTo(w*.75+curve*.35,L*.6,w/2,0);const q=put(p,new T.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:1}),m,0,.22,-.017);rod(p,mat(grip,.9),[0,-g*.6,0],[0,.2,0],.055);if(guard){ell(p,mat(guard,.35,.5),0,.2,0,w*.95,.045,.10);ell(p,mat(guard,.35,.5),0,-g*.65,0,.075)}})}
export const pole=(L0,L1,c='#5a3d28',r=.05)=>G(p=>rod(p,mat(c,.8),[0,-L0,0],[0,L1,0],r));
export function arc(S,c,pos,r,a0,a1,{w=.5,rot=[0,0,0],o=.55}={}){const g=new T.RingGeometry(r-w,r,60,1,a0,a1-a0),q=new T.Mesh(g,new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false}));q.position.set(...pos);q.rotation.set(...rot);S.add(q);const e=new T.Mesh(new T.RingGeometry(r-.05,r,60,1,a0,a1-a0),lit('#ffffff',.9));e.position.set(...pos);e.rotation.set(...rot);S.add(e);return q}
export function flame(S,x,y,z,h,c1='#ff7a1e',c2='#ffd65c'){for(const [c,k] of [[c1,1],[c2,.6]]){const g=new T.LatheGeometry([[0,0],[.22,.10],[.30,.32],[.17,.62],[.05,.88],[0,1]].map(q=>new T.Vector2(q[0]*h*.62*k,q[1]*h*k)),12);const m=new T.Mesh(g,lit(c,c===c1?.75:.95));m.position.set(x,y,z+(k<1?.05*h:0));m.rotation.y=x;m.rotation.z=.12*sin(x*7);S.add(m)}halo(S,c1,x,y+h*.4,z,h*1.1,.35)}
export function sign(txt,w,h,draw,px=256){const k=document.createElement('canvas');k.width=px*w/h;k.height=px;const g=k.getContext('2d');draw(g,k.width,k.height,txt);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.9,transparent:true}))}
export function hairKnot(A,c,x=0,y=6.1,z=-.5,r=.2){ell(A.on.head,mat(c,.9),x,y,z,r,r*.9,r)}
export function braid(p,c,pts,r=.09,tip){const k=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),n=Math.round(k.getLength()/(r*1.05));for(let i=0;i<=n;i++){const v=k.getPointAt(i/n),t=1-.45*i/n;for(const s of [-1,1]){const e=ell(p,mat(c,.9),v.x+s*r*.45*t,v.y,v.z,r*.72*t,r*.95,r*.62*t);e.rotation.z=s*.55}}if(tip){const v=k.getPointAt(1);ell(p,mat(tip,.6,.3),v.x,v.y,v.z,r*.7,r*.45,r*.7)}}
