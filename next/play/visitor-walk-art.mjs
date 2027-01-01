// What every visited ship in one piece shares: pieces that step aside for the camera, and your own ship lying alongside.
import {drawVisitorDeck} from './visitor-deck.js';
const timber='#6b4f3b',dark='#3f2e25',trim='#a5875c',rope='#c9ac78';
export const quad=(b,p,q,r,s,col)=>{b.tri(p,q,r,col);b.tri(r,s,p,col)};
export const pick=(l,i)=>l[Math.abs(Math.floor(Math.sin(i*12.9898)*43758.5))%l.length];
export function walkKit(Batch,T,glow=62){
 const group=new T.Group(),fades=[],lamps=[],masts=[],walls=[];
 const own=m=>{m.material=m.material.clone();return m};
 const set=(m,a)=>{m.opacity=a>.995?1:a;m.transparent=a<=.995;m.depthWrite=a>.995};
 return {group,lamps,
  finish(b,meta){const m=b.finish();group.add(m);if(meta)fades.push({...meta,mesh:own(m)});return m},
  // Masts stand between the camera and the captain now and then: then they thin out.
  mast(m,x,z,r=2.6){group.add(m);masts.push({mesh:own(m),x,z,r})},
  // The same for a mast that stands in the scene already.
  thin(g,x,z,r=2.6){g.traverse(m=>{if(m.isMesh)masts.push({mesh:own(m),x,z,r})})},
  // A wall that fades when hides(me,eye) says so.
  wall(b,hides){const m=own(b.finish());group.add(m);walls.push({mesh:m,hides});return m},
  double(m){own(m).material.side=2;return m},
  lamp(x,y,z,far=26){const l=new T.PointLight(0xffe2bd,0,far,1.5);l.position.set(x,y,z);group.add(l);lamps.push(l)},
  // k: how far the captain is below deck. Only pieces between him and the camera fade.
  view(me,eye,k,eyes,dt){for(const l of lamps)l.intensity=k>.01?k*glow:0;
   for(const p of masts){const ux=eye.x-me.x,uz=eye.z-me.z,n=Math.max(.01,ux*ux+uz*uz),q=Math.max(0,Math.min(1,((p.x-me.x)*ux+(p.z-me.z)*uz)/n)),near=Math.hypot(me.x+ux*q-p.x,me.z+uz*q-p.z)<p.r&&q>.04,m=p.mesh.material;
    set(m,m.opacity+((near&&!eyes?(p.r>3?.04:.22):1)-m.opacity)*(1-Math.exp(-dt*9)))}
   for(const p of walls){const m=p.mesh.material;set(m,m.opacity+((!eyes&&p.hides(me,eye)?.16:1)-m.opacity)*(1-Math.exp(-dt*9)))}
   const lo=Math.min(me.z,eye.z)-.9,hi=Math.max(me.z,eye.z)+.9;
   for(const p of fades){const m=p.mesh.material,goal=k>.05&&!eyes&&p.z>=lo&&p.z<=hi&&Math.abs(p.z-me.z)>.3?1-.8*k:1;set(m,m.opacity+(goal-m.opacity)*(1-Math.exp(-dt*13)))}},
  dispose(){for(const p of [...fades,...masts,...walls])p.mesh.material.dispose()}}
}
// Your own ship lies alongside; the bridge starts at her open rail.
export function ownShip(kit,Batch,shade,QUAY,BRIDGE){const {finish,mast}=kit,o=BRIDGE.z-13;
 {const own=new Batch(),half=7.6,c=QUAY.maxX-half,stern=o-9,bow=o+35,width=z=>z<stern||z>bow?-1:half*(z>o+20?Math.sqrt(Math.max(0,1-((z-o-20)/15)**2)):z<o-3?.84+.16*(z-stern)/6:1);
  drawVisitorDeck(own,{center:c,stern,bow,width},{hullTint:'#8a4a2e',bandTint:'#d9a75a',deckTint:'#b98450',railTint:'#c08a4e',waterDepth:7.6,boardingGate:{side:1,z:BRIDGE.z,half:BRIDGE.half}},shade);
  const rig=new Batch();{const own=rig;own.bar('#7a4a2f',[c,0,o+3],[c,31,o+3],.85);own.bar('#c9a877',[c,.2,o+3],[c,1.4,o+3],1.3);own.bar('#7a4a2f',[c-7,17,o+3],[c+7,17,o+3],.34);
  for(let i=0;i<9;i++){const a=c-6.4+i*1.6;own.part('round',i%2?'#efe2c4':'#e4d3ae',a,16.2,o+3.1,.95,.62,.62)}
  for(const s of [-1,1])for(const z of [o-.5,o+3,o+6.5])own.bar(rope,[c+s*width(z)*.9,2.3,z],[c,15.5,o+3],.09)}{const r=rig.finish();r.position.y=QUAY.y;mast(r,c,o+3)}
  // The part of her deck you stand on is roped off from the sleeping rest.
  const posts=[[QUAY.maxX-.6,QUAY.z-QUAY.half],[QUAY.minX,QUAY.z-QUAY.half],[QUAY.minX,QUAY.z+QUAY.half],[QUAY.maxX-.6,QUAY.z+QUAY.half]];
  for(const [x,z] of posts){own.part('cylinder',dark,x,1.05,z,.32,2.1,.32);own.part('ball',trim,x,2.2,z,.4,.4,.4)}
  for(let i=0;i<4;i++){if(i===3)continue;const a=posts[i],b=posts[i+1];for(const y of [1.0,1.9])own.bar(rope,[a[0],y,a[1]],[b[0],y-.12,b[1]],.1)}
  const m=finish(own);m.position.y=QUAY.y}
}
