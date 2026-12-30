// Retargeting, weights, transition continuity and cleanup without a browser.
import assert from 'node:assert/strict';
import {Group,Mesh,BufferGeometry,BufferAttribute,MeshBasicMaterial,Vector3,Quaternion} from 'three';
import {birdMoves,readBirdPose,rigBird} from './play/bird-rig.mjs';
import {joints} from './bird-data.js';
let checks=0;const check=(yes,msg)=>{assert(yes,msg);checks++};
const shape={body:[.55,.55,1],wings:2.3,head:.42},g=new Group();
const mesh=(positions,x)=>{const geo=new BufferGeometry();geo.setAttribute('position',new BufferAttribute(new Float32Array(positions),3));const m=new Mesh(geo,new MeshBasicMaterial());m.position.x=x;g.add(m);return m};
const left=mesh([0,0,0,1,0,.2,2.4,.1,-.1],.33),right=mesh([0,0,0,-1,0,.2,-2.4,.1,-.1],-.33),body=mesh([0,0,-1.5,0,0,.2,0,.2,1.6],0);
const rig=rigBird(g,[left,right],body,shape),S=rig.pieces[0].skeleton;
check(rig.pieces.length===3&&S.bones.length===10,'ten bones');const by=Object.fromEntries(S.bones.map(b=>[b.name,b]));check(by.leftTip.parent===by.leftMid&&by.rightTip.parent===by.rightMid,'articulated wing chain');
for(const m of rig.pieces){const a=m.geometry.attributes;for(let i=0;i<a.position.count;i++){check(Math.abs(a.skinWeight.getX(i)+a.skinWeight.getY(i)-1)<1e-6,'normalized weights');check(a.skinIndex.getX(i)<10&&a.skinIndex.getY(i)<10,'valid indices')}}
const dressed=new BufferGeometry();dressed.setAttribute('position',new BufferAttribute(new Float32Array([0,0,0,2,0,.2]),3));rig.weigh(0,dressed);check(dressed.attributes.skinIndex.getX(0)===joints.indexOf('left'),'sculpted wing shoulder');check(dressed.attributes.skinIndex.getY(1)===joints.indexOf('leftTip'),'sculpted wing tip');
for(const clip of birdMoves)for(let k=0;k<=100;k++){const q=readBirdPose(clip,k/100);check(q.every(v=>v.toArray().every(Number.isFinite)&&Math.abs(v.length()-1)<1e-6),clip+' unit quaternions')}
const o={settled:false,move:1,wind:0};rig.update(0,o,0);for(let i=1;i<=25;i++)rig.update(i/60,o,0);const old=rig.bones.map(b=>b.quaternion.clone());o.settled=true;rig.update(26/60,o,0);check(rig.bones.every((b,i)=>b.quaternion.angleTo(old[i])<1e-5),'landing preserves outgoing pose at first frame');
for(let i=27;i<=85;i++)rig.update(i/60,o,0);const rest=rig.bones.map(b=>b.quaternion.clone());o.settled=false;rig.update(86/60,o,0);check(rig.bones.every((b,i)=>b.quaternion.angleTo(rest[i])<1e-5),'takeoff preserves outgoing pose at first frame');
function vertex(u){rig.update(2,o,0,['flap',u]);g.updateMatrixWorld(true);S.update();return rig.pieces[0].applyBoneTransform(2,new Vector3(2.4,.1,-.1))}
const d=vertex(0).distanceTo(vertex(.5));check(d>1,'wing vertices actually deform');rig.dispose();console.log(checks+' checks; wing-tip displacement '+d.toFixed(3));
