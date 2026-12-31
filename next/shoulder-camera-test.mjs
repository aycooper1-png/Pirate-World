import assert from 'node:assert/strict';
import {shoulderProfile as P,easeShoulder as E,shoulderPose as S} from './play/shoulder-camera.mjs';
const a=P(),b=P({fight:1}),p=P({aspect:.46});
assert(b.distance<a.distance);assert(p.distance>a.distance);assert(b.eyeHeight<a.eyeHeight);assert(b.shoulder>a.shoulder);
assert(P({run:1}).distance>a.distance);assert(P({fight:1,tall:3}).targetHeight>b.targetHeight);assert(P({fight:1,near:1}).distance>b.distance);
assert(P({fight:1,tall:3,calm:true}).targetHeight===b.targetHeight);
let n=0;
for(const aspect of [.46,2.16])for(const pitch of [-.58,.185,.5,1.39])for(const zoom of [.5,1,2])for(const fight of [0,1])for(const side of [-1,1])for(const yaw of [-Math.PI,-.1,0,2.7]){
 const q=P({aspect,pitch,zoom,fight,side}),o=S(q,{x:167000,z:120000,y:6,yaw});
 assert(Object.values(o.eye).every(Number.isFinite));assert(Object.values(o.target).every(Number.isFinite));
 assert(q.distance>=5.9);assert(Math.sign(q.shoulder)===side);assert(q.fov>=60&&q.fov<=64);n++;
}
let v=a,last=a.distance;for(let i=0;i<30;i++){v=E(v,P({fight:1,tall:3,near:1}),1/60);assert(v.distance>=last&&v.distance-last<1);last=v.distance}
console.log(n,'profile/pose combinations; pacing, shoulder side, tall/crowd, calmer camera and easing pass');
