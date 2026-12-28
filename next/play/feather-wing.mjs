// 084 · A bird's wing with a shoulder, an elbow and a wrist, made of single feathers. Folds against the body, spreads, glides, beats.
// featherWings({side:'half'|'whole',colours,painted,material}) → {pair:[left,right],pose(state,dt)}
// state: {air,climb,bank,dive,strike:0..1,which,roll,guard,run,time,change}
import {Group,Mesh,BufferGeometry,Float32BufferAttribute,Color} from 'three';
const {sin,cos,PI,max,min,abs,exp}=Math,sat=v=>max(0,min(1,v)),mix=(a,b,t)=>a+(b-a)*t;
function plumage(list,side){
 const P=[],N=[],K=[],I=[];
 for(const f of list){// a feather: a leaf with a rounded end, a little hollow, darker towards the quill and at the edge
  const {x,y,z,dir,len,wide,col,tip}=f,n=7,o=P.length/3,dx=sin(dir)*side,dz=-cos(dir),nx=cos(dir)*side,nz=sin(dir);
  for(let i=0;i<=n;i++){const u=i/n,w=wide*(u<.12?.35+u*5.4:1-.18*u)*(u>.78?Math.sqrt(max(0,1-((u-.78)/.22)**2)):1),sag=-.05*len*u*u+.02*sin(u*PI);
   for(const s of [-1,0,1]){const e=s?.5*w:0;P.push(x*side+dx*len*u+nx*e*s,y+sag+(s?-.035*w:.02),z+dz*len*u+nz*e*s);N.push(nx*s*.35,1,nz*s*.35);const c=col.clone().lerp(tip||col,sat(u*1.5-.55)).multiplyScalar(s?(s>0?.88:.98):.72);K.push(c.r,c.g,c.b)}}
  for(let i=0;i<n;i++)for(let j=0;j<2;j++){const a=o+i*3+j;side>0?I.push(a,a+1,a+3,a+1,a+4,a+3):I.push(a,a+3,a+1,a+1,a+3,a+4)}
 }
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(P,3));g.setAttribute('normal',new Float32BufferAttribute(N,3));g.setAttribute('color',new Float32BufferAttribute(K,3));g.setIndex(I);return g
}
export function featherWings({colours,material,span=1,hang=1.5,tight=0}){
 const C=Object.fromEntries(Object.entries(colours).map(([k,v])=>[k,new Color(v)])),pair=[-1,1].map(side=>{
  const arm=new Group(),fore=new Group(),hand=new Group(),A=1.45*span,B=2.05*span,H=1.0*span;arm.rotation.order=fore.rotation.order=hand.rotation.order='ZYX';fore.position.set(A*side,0,0);hand.position.set(B*side,0,0);arm.add(fore);fore.add(hand);
  const row=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1),i)),vary=i=>.93+.12*((i*37%10)/10);
  const inner=[...row(6,(u,i)=>({x:u*A,y:0,z:-.1,dir:.05,len:1.55*span,wide:.5*span,col:C.white.clone().multiplyScalar(vary(i)),tip:C.dark})),...row(5,(u,i)=>({x:u*A,y:.09,z:.12,dir:.05,len:.95*span,wide:.46*span,col:C.dark.clone().multiplyScalar(vary(i))})),...row(5,(u,i)=>({x:u*A,y:.15,z:.24,dir:.05,len:.55*span,wide:.42*span,col:C.mid.clone().multiplyScalar(vary(i))}))];
  const middle=[...row(9,(u,i)=>({x:.05+u*B,y:0,z:-.08,dir:.05+.18*u,len:(1.55+.2*u)*span,wide:.42*span,col:C.white.clone().multiplyScalar(vary(i)),tip:C.dark})),...row(8,(u,i)=>({x:.05+u*B,y:.09,z:.14,dir:.08+.12*u,len:.95*span,wide:.4*span,col:C.dark.clone().multiplyScalar(vary(i))})),...row(7,(u,i)=>({x:.05+u*B,y:.15,z:.26,dir:.1,len:.52*span,wide:.4*span,col:C.mid.clone().multiplyScalar(vary(i))}))];
  const outer=[...row(9,(u,i)=>({x:.02+u*H*.9,y:-.01*i,z:-.05+.16*u,dir:.28+1.12*u**1.15,len:(1.85+.75*sin(u*PI*.62))*span,wide:.36*span,col:C.dark.clone().multiplyScalar(vary(i)),tip:C.black})),...row(6,(u,i)=>({x:.02+u*H*.8,y:.1,z:.12+.12*u,dir:.3+.95*u,len:(1.0+.15*u)*span,wide:.34*span,col:C.dark.clone().multiplyScalar(vary(i)*1.12)}))];
  for(const [g,l] of [[arm,inner],[fore,middle],[hand,outer]]){const m=new Mesh(plumage(l,side),material);m.castShadow=true;m.frustumCulled=false;g.add(m);}
  // the bone under the skin: a tapering edge at the front
  const edge=(g,len,r1,r2)=>{const P=[],N=[],K=[],I=[];for(let i=0;i<=6;i++)for(let j=0;j<6;j++){const u=i/6,a=j/6*2*PI,r=mix(r1,r2,u);P.push(u*len*side,cos(a)*r*.7+.04,.22+sin(a)*r);N.push(0,cos(a),sin(a));K.push(C.mid.r,C.mid.g,C.mid.b)}for(let i=0;i<6;i++)for(let j=0;j<6;j++){const a=i*6+j,b=i*6+(j+1)%6;I.push(a,a+6,b,b,a+6,b+6)}const q=new BufferGeometry();q.setAttribute('position',new Float32BufferAttribute(P,3));q.setAttribute('normal',new Float32BufferAttribute(N,3));q.setAttribute('color',new Float32BufferAttribute(K,3));q.setIndex(I);const m=new Mesh(q,material);m.castShadow=true;m.frustumCulled=false;g.add(m)};
  edge(arm,A,.27*span,.22*span);edge(fore,B,.22*span,.17*span);edge(hand,H*.95,.17*span,.08*span);
  return {side,arm,fore,hand}});
 let fold=1,beat=0,power=0,last=null;
 const pose=s=>{
  const t=s.time||0,dt=last===null?0:max(0,min(.1,t-last));last=t;const go=(v,to,k)=>v+(to-v)*(1-exp(-dt*k));
  const strike=s.strike||0,want=s.roll?1.08:s.air?(s.dive?.5:0):s.guard?.42:strike?.12:s.jump?.25:1;fold=go(fold,want,strike?22:s.roll?16:7);
  // Beats only when it climbs or starts; else it hangs in the air with a slow bend.
  power=go(power,s.air?(s.climb?1:.16):0,4);beat+=dt*(s.air?(s.climb?8.6:3.7):0);
  for(const w of pair){const d=w.side,open=1-fold,down=sin(beat),up=max(0,cos(beat)),lag=sin(beat-.75),tip=sin(beat-1.45),run=s.run&&!s.air?.07*sin(t*13+(d>0?1.2:0)):0,breath=.03*sin(t*2.1);
   const hit=strike&&(s.which??1)*d>=0?sin(min(1,strike)*PI):0;
   w.arm.rotation.set(-.12*fold+(s.guard?.5:0),d*(fold*1.22-hit*1.5-(s.guard?.75:0)),d*(mix(.1+power*.62*down,-hang+run+breath,sat(fold))+hit*.5+(s.guard?-.35:0)));
   w.arm.children.find(q=>q.isMesh).scale.z=1-.72*sat(fold);if(tight){w.fore.children.find(q=>q.isMesh).scale.z=1-tight*sat(fold);w.hand.children.find(q=>q.isMesh).scale.x=1-.45*sat(fold)}
   w.fore.rotation.set(0,-d*(fold*2.42+open*(.12+.42*power*up)),d*open*(.05+power*.3*lag));
   w.hand.rotation.set(0,d*(fold*2.5+open*(.2+.85*power*up)),d*open*(-.12+power*.42*tip));
  }
 };
 pose({time:0});return {pair,pose}
}
