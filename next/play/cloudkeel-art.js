import * as T from 'three';
import {beat,ease,rollBeast} from './beast-performance.js';

// Long pale primaries with dark tips give the bird its open-ocean silhouette.
export function cloudBird(Batch,hybrid){
 const group=new T.Group(),cream='#eae8cb',dark='#243b50',teal='#4a8f8d',copper='#bb8458';
 const feet=[];
 if(!hybrid){
  const b=new Batch();
  b.part('round',cream,0,1.56,-.36,1.16,.89,2.05);
  b.part('round',dark,0,2.03,-.75,.89,.44,1.54);
  b.part('ball',cream,0,2.53,1.37,.68,.69,.72);
  b.part('round',teal,0,2.12,1.58,.59,.35,.49);
  b.part('cone',copper,0,2.42,2.13,.32,1.12,.35,Math.PI/2);
  for(const sign of [-1,1])b.part('ball','#1d2332',sign*.53,2.64,1.65,.1,.13,.13);
  for(let i=0;i<7;i++)b.bar(dark,[0,1.61,-1.56],[(i-3)*.25,1.39,-3.05+.06*Math.abs(i-3)],.13);
  group.add(b.finish());
  for(const side of [-1,1]){
   const leg=new T.Group(),b=new Batch();
   leg.position.set(side*.54,1.02,.18);
   b.bar(copper,[0,0,0],[0,-.64,.14],.12);
   b.tri([-.29,-.64,.04],[.30,-.64,.04],[.09,-.69,.82],copper);
   for(const x of [-.23,0,.24])b.bar(copper,[0,-.63,.12],[x,-.68,.72],.052);
   leg.add(b.finish());group.add(leg);feet.push(leg);
  }
 }
 const wings=[];
 for(const side of [-1,1]){
  const b=new Batch(),p=(x,y,z)=>[side*x,y,z];
  b.tri(p(0,0,1.45),p(3,.23,.84),p(3,-.09,-2.02),cream);
  b.tri(p(0,0,1.45),p(3,-.09,-2.02),p(0,-.19,-.89),cream);
  b.tri(p(3,.23,.84),p(7,.43,.12),p(8,.34,-.71),dark);
  b.tri(p(3,.23,.84),p(8,.34,-.71),p(3,-.09,-2.02),dark);
  for(let i=0;i<11;i++){
   const u=i/10,x=2.26+5.1*u,z=-1.98+u*.87;
   const a=p(x,.025+u*.2,z),tip=p(x+.53,.08+u*.2,z-1.1+u*.64);
   const shade=i<4?cream:i%3===0?teal:dark;
   b.tri(p(x-.22,a[1]-.055,z+.17),p(x+.31,a[1]+.06,z+.08),tip,shade);
   b.tri(p(x-.22,a[1]-.055,z+.17),tip,p(x+.39,tip[1]-.05,tip[2]+.25),shade);
  }
  const g=new T.Group();g.position.set(side*(hybrid?.42:.64),hybrid?3.95:1.97,hybrid?-.48:-.12);
  g.add(b.finish());group.add(g);wings.push([g,side]);
 }
 const flight=(t,o,pose,ground)=>{
  const kind=pose?.kind,phase=pose?.phase??0,air=!!o.airborne;
  const tuck=kind==='roll'?beat(phase,.22,.23):0;
  const landing=kind==='land'?beat(phase,.19,.58):0;
  const jump=kind==='jump'?Math.sin(phase*Math.PI):0;
  const hit=kind==='hurt'?beat(phase,.11,.55):0;
  const change=kind==='change'?1-ease(phase):0;
  const quick=kind==='strikeQuick'?beat(phase,.37,.37):0;
  const heavy=kind==='strikeHeavy'?beat(phase,.52,.34):0;
  const guard=kind==='guard'?1:0;
  const run=kind==='run',walking=run||kind==='walk',step=t*(run?13:7);
  for(const [g,s] of wings){
   const bank=air?.20+.65*Math.sin(t*7.9+.12*s):.29+Math.sin(t*3.1)*.05;
   g.rotation.set(-.25*landing+.42*guard,
    s*(air?.04:1.06)+s*(.44*tuck+.31*guard-.61*landing-.36*jump-.54*heavy-.32*change),
    s*(bank-.54*tuck-.42*guard+.71*landing+.35*jump+.47*heavy+.29*change)+(s>0?.66*quick:.19*quick)+.24*hit);
  }
  feet.forEach((leg,i)=>{
   const reach=walking?.78*Math.sin(step+i*Math.PI):0;
   leg.rotation.x=reach-1.17*(air?1:.0)-.77*tuck-.66*jump+.56*landing;
  });
  if(hybrid)return;
  if(kind==='roll'){rollBeast(group,pose,ground);return}
  group.rotateX((walking?Math.sin(step)*.09-.11:0)+.25*landing-.33*quick+.40*heavy-.18*jump+.17*hit);
  group.rotateZ(.24*hit+(walking?.072*Math.sin(step*.5):0));
  if(!air)group.position.y+=walking?.20*Math.abs(Math.sin(step)):.07*Math.sin(t*2.5);
 };
 return {group,cloudBird:flight}
}
