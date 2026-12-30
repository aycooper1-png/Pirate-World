import assert from 'node:assert/strict';
import {Quaternion,Vector3} from 'three';
import {bearClip} from './play/crownback-motion.mjs';
import {makeCrownback,poseCrownback,crownbackBounds,crownbackGait} from './play/crownback-mesh.js';
let n=0;function check(v,msg){assert(v,msg);n++}
const motions=['idle','walk','run','roar','swipe','strikeQuick','strikeHeavy','guard','land','jump','roll','hurt','change'];
let min=Infinity,height=0;const stats={};
for(const painted of [true,false]){
 const bearing=makeCrownback(painted),v=new Vector3();
 for(const motion of motions){let range=[Infinity,-Infinity],source=0;for(let i=0;i<=40;i++){const p=i/40,q=bearClip(motion,p);check(Object.values(q).flat().every(Number.isFinite),'finite source angles');source=Math.max(source,Math.abs(q.neck[0]));poseCrownback(bearing,motion,p);const b=crownbackBounds(bearing.group);check(b.vertices>4000&&[b.minY,b.maxY,b.minX,b.maxX,b.minZ,b.maxZ].every(Number.isFinite),'finite actual bear vertices');check(b.minY>-.24,'ground penetration '+motion+' '+p+' '+b.minY);min=Math.min(min,b.minY);height=Math.max(height,b.maxY);range[0]=Math.min(range[0],b.minY);range[1]=Math.max(range[1],b.maxY);
   for(const l of bearing.legs){check(l.paw.position.y>=-1e-7,'paw origin not under floor');check(l.upper.scale.y>0&&l.lower.scale.y>0,'noncollapsed limbs');if(l.planted)check(Math.abs(l.paw.position.y)<.001&&Math.abs(l.paw.rotation.x)<.001,'planted foot ground aligned')}}
  stats[motion]={source,range}}
 // Distance per cycle 12 and exact planted-foot sweep are untouched.
 for(const motion of ['walk','run'])for(let j=0;j<4;j++)for(let i=0;i<100;i++){const p=i/100,epsilon=.0001;poseCrownback(bearing,motion,p);const f=bearing.legs[j],z=f.paw.position.z,plant=f.planted;poseCrownback(bearing,motion,p+epsilon);if(plant&&f.planted)check(Math.abs((f.paw.position.z-z)/epsilon+crownbackGait.stride)<.0001,'stance foot cancels root advance')}
 // Gait transition starts at exactly previous visible pose and reaches the target.
 poseCrownback(bearing,'walk',.31,10);const prev=bearing.legs.map(l=>l.paw.position.clone());poseCrownback(bearing,'idle',0,10.01);for(let j=0;j<4;j++)check(bearing.legs[j].paw.position.distanceTo(prev[j])<1e-7,'no gait-stop snap');
 poseCrownback(bearing,'idle',.23,10.24);for(const l of bearing.legs)check(Math.abs(l.paw.position.y)<1e-6,'settles to planted paws');
}
check(stats.walk.source>.04&&stats.run.source>.04&&stats.roar.source>.2,'actual CC0 source motion');console.log(JSON.stringify({checks:n,min,height,source:stats}));
