import * as T from 'three';

// Long pale primaries with dark tips give the bird its open-ocean silhouette.
export function cloudBird(Batch,hybrid){
 const group=new T.Group(),cream='#eae8cb',dark='#243b50',teal='#4a8f8d',copper='#bb8458';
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
   b.bar(i<4?cream:i%3===0?copper:dark,a,tip,.115);
  }
  const g=new T.Group();g.position.set(side*(hybrid?.42:.64),hybrid?3.95:1.97,hybrid?-.48:-.12);
  g.add(b.finish());group.add(g);wings.push([g,side]);
 }
 const flight=(t,o)=>{
  for(const [g,s] of wings){
   const beat=o.airborne?.30+.49*Math.sin(t*9.1):.36+Math.sin(t*3.1)*.07;
   g.rotation.set(0,s*(o.airborne?.07:.59),s*beat);
  }
 };
 return {group,cloudBird:flight}
}
