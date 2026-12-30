// Same world coordinates must get the same weights on overlapping body sections.
import assert from 'node:assert/strict';
import {Group,Mesh,BufferGeometry,BufferAttribute,MeshBasicMaterial,Vector3} from 'three';
import {joints,moves} from './snake-data.js';
import {rigSnake,readSnakePose} from './play/snake-rig.mjs';
let n=0;function check(x,m){assert(x,m);n++}
const g=new Group(),parts=[];for(let i=0;i<9;i++){const b=new BufferGeometry();b.setAttribute('position',new BufferAttribute(new Float32Array([0,0,.4,0,0,-.4,0,0,0,.1,-.1,.8]),3));const m=new Mesh(b,new MeshBasicMaterial());m.position.set(0,.6,-i*.8);g.add(m);parts.push(m)}
const r=rigSnake(g,parts);check(r.bones.length===11&&r.pieces.length===9,'nine body sections and jaw');
for(const [k] of Object.entries(moves))for(let i=0;i<=100;i++)check(readSnakePose(k,i/100).every(q=>q.toArray().every(Number.isFinite)&&Math.abs(q.length()-1)<1e-6),'finite normalized source pose');
const weights=(m,i)=>{let a=m.geometry.attributes;return [a.skinIndex.getX(i),a.skinIndex.getY(i),a.skinWeight.getX(i),a.skinWeight.getY(i)]};
for(let i=0;i<8;i++){const a=weights(r.pieces[i],1),b=weights(r.pieces[i+1],0);check(a.every((v,j)=>Math.abs(v-b[j])<1e-5),'section weights agree at seam '+i)}
const S=r.pieces[0].skeleton,v=new Vector3();
for(const k of Object.keys(moves))for(let i=0;i<=40;i++){r.update(i/30,{move:1},0,[k,i/40]);g.updateMatrixWorld(true);S.update();for(let j=0;j<8;j++){const a=r.pieces[j].applyBoneTransform(1,v.set(0,0,-.4)).clone().applyMatrix4(r.pieces[j].matrixWorld),b=r.pieces[j+1].applyBoneTransform(0,v.set(0,0,.4)).clone().applyMatrix4(r.pieces[j+1].matrixWorld);check(a.distanceTo(b)<1e-5,'no body seam separation '+j)}}
const B=Object.fromEntries(r.bones.map(b=>[b.name,b]));for(const clip of Object.keys(moves))for(let i=0;i<=100;i++){r.update(i/30,{},0,[clip,i/100]);g.updateMatrixWorld(true);for(let a=0;a<9;a++)for(let b=a+2;b<9;b++){const d=B['spine'+a].getWorldPosition(new Vector3()).distanceTo(B['spine'+b].getWorldPosition(new Vector3())),diam=Math.max(.12,.64-.055*a)+Math.max(.12,.64-.055*b);check(d>diam-.015,'nonadjacent body centers do not self-cross')}}
const q=readSnakePose('bite',0)[joints.indexOf('jaw')],q2=readSnakePose('bite',.5)[joints.indexOf('jaw')];check(q.angleTo(q2)>.05,'jaw opens');r.dispose();console.log(n+' snake rig checks passed');
