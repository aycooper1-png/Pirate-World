import assert from 'node:assert/strict';
import {shoulderProfile as P,easeShoulder as E,shoulderPose as S} from './play/shoulder-camera.mjs';
const a=P(),b=P({fight:1}),p=P({aspect:.46});
// 179: behind him in a fight, a little farther back and higher than when he walks, never out to the side.
assert(b.distance>a.distance&&b.distance<a.distance+4);assert(b.elevation>a.elevation+.2);for(const q of [b,P({fight:1,tall:4,foeDistance:8})])assert(q.shoulder/q.distance<.26,'beside him, not behind him');assert(p.distance>a.distance);assert(b.eyeHeight<a.eyeHeight);assert(b.shoulder>a.shoulder);
assert(P({run:1}).distance>a.distance);assert(P({fight:1,tall:3}).targetHeight>b.targetHeight);assert(P({fight:1,near:1}).distance>b.distance);
assert(P({fight:1,tall:3,calm:true}).targetHeight===b.targetHeight);
assert(P({fight:1,tall:4,foeDistance:10}).distance>P({fight:1,tall:4,foeDistance:30}).distance);
let n=0;
for(const aspect of [.46,2.16])for(const pitch of [-.58,.185,.5,1.39])for(const zoom of [.5,1,2])for(const fight of [0,1])for(const side of [-1,1])for(const yaw of [-Math.PI,-.1,0,2.7]){
 const q=P({aspect,pitch,zoom,fight,side}),o=S(q,{x:167000,z:120000,y:6,yaw});
 assert(Object.values(o.eye).every(Number.isFinite));assert(Object.values(o.target).every(Number.isFinite));
 assert(q.distance>=5.9);assert(Math.sign(q.shoulder)===side);assert(q.fov>=60&&q.fov<=64);n++;
}
let v=a,last=a.distance;for(let i=0;i<30;i++){v=E(v,P({fight:1,tall:3,near:1}),1/60);assert(v.distance>=last&&v.distance-last<1);last=v.distance}
console.log(n,'profile/pose combinations; pacing, shoulder side, tall/crowd, calmer camera and easing pass');
// Mathematical projection only: locked-combat composition at actual camera
// geometries, default pitch/zoom; current game has landscape and rotated phones.
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),sub=(a,b)=>a.map((v,i)=>v-b[i]),unit=a=>a.map(v=>v/Math.hypot(...a)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
let projections=0;
for(const aspect of [2.16,.46])for(const dist of [4,6,8,12,16,24,30])for(const side of [-1,1]){
 const tall=dist>=24?3:1,q=P({aspect,fight:1,near:dist<=8?.8:0,foeDistance:dist,tall,side}),o=S(q,{x:0,y:0,z:0,yaw:-Math.min(.24,3.4/dist)}),e=Object.values(o.eye),f=unit(sub(Object.values(o.target),e)),r=unit(cross(f,[0,1,0])),u=cross(r,f),k=Math.tan(q.fov*Math.PI/360);
 const show=v=>{const d=sub(v,e),z=dot(d,f);return {x:.5+.5*dot(d,r)/z/k/aspect,y:.5-.5*dot(d,u)/z/k}};
 const hero=show([0,2.7,0]),foe=show([0,tall===3?9:2.7,-dist]);
 if(side<0)continue; // one shoulder only
 assert(hero.x>(aspect<1?.33:.4)&&hero.x<.5,'captain near the middle '+hero.x);assert(foe.x>.47&&foe.x<.68&&foe.x-hero.x>.03,'opponent just right of him '+[hero.x,foe.x]);assert(hero.y>.35&&hero.y<.85&&foe.y>.2&&foe.y<.7&&foe.y<hero.y,'opponent stands farther up the picture');projections++;
}
console.log(projections,'locked default-pitch composition projections pass; camera boom still needs real scenes');

// Four times adult-height, measured bounding points, not only centres.
let giants=0;
for(const aspect of [2.16,.46])for(const dist of [6,10,14,20,30])for(const side of [1]){
 const q=P({aspect,fight:1,near:.2,tall:4,foeDistance:dist,side}),o=S(q,{x:0,y:0,z:0,yaw:-Math.min(.24,3.4/dist)}),e=Object.values(o.eye),f=unit(sub(Object.values(o.target),e)),r=unit(cross(f,[0,1,0])),u=cross(r,f),k=Math.tan(q.fov*Math.PI/360);
 const centres=[[0,2.8,0],[0,11.2,-dist]].map(v=>{const d=sub(v,e),z=dot(d,f);return dot(d,r)/z/k/aspect});assert(centres[1]-centres[0]>.03);
 for(const v of [[0,0,0],[0,5.6,0],[0,0,-dist],[0,22.4,-dist]]){const d=sub(v,e),z=dot(d,f);assert(z>0);assert(Math.abs(dot(d,r)/z/k/aspect)<.98);assert(Math.abs(dot(d,u)/z/k)<.98)}
 giants++;
}
console.log(giants,'giant-melee envelope projections pass');
