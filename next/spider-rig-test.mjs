import assert from 'node:assert/strict';
import {Group,Mesh,BufferGeometry,BufferAttribute,MeshBasicMaterial,Vector3} from 'three';
import {joints,moves} from './spider-data.js';
import {rigSpider,readSpiderPose} from './play/spider-rig.mjs';
let n=0;function check(x,m){assert(x,m);n++}
const g=new Group(),parts=[],mat=new MeshBasicMaterial(),o={h:1.7,body:[1.1,.9,1.3]},[w,h,l]=o.body,y=o.h;
function piece(pts,position){const b=new BufferGeometry();b.setAttribute('position',new BufferAttribute(new Float32Array(pts.flat()),3));const m=new Mesh(b,mat);m.position.set(...position);g.add(m);return m}
for(const s of [-1,1])for(let j=0;j<4;j++){const f=(j-1.5)*-.42,K=[s*w*.85,1.25,f],F=[s*w*1.9,-y,f*1.9],M=[(K[0]+F[0])/2+s*.12,(K[1]+F[1])/2+.2,(K[2]+F[2])/2];parts.push(piece([[0,0,0],K,M,F],[s*w*.8,y,l*.72*(1-2*j/3)]))}
const body=piece([[0,y+.5,-l],[0,y,l],[0,y,0],[0,y+.1,-l*2]],[0,0,0]),r=rigSpider(g,parts,body,o),S=r.pieces[0].skeleton,V=new Vector3();
check(S.bones.length===28&&r.pieces.length===9,'28 joints on 9 pieces');
for(const [k] of Object.entries(moves))for(let i=0;i<=100;i++)check(readSpiderPose(k,i/100).every(q=>q.toArray().every(Number.isFinite)&&Math.abs(q.length()-1)<1e-6),'finite normalized source pose');
for(const m of r.pieces){const a=m.geometry.attributes;for(let i=0;i<a.position.count;i++)check(Math.abs(a.skinWeight.getX(i)+a.skinWeight.getY(i)-1)<1e-6,'normalized skin weights')}
const feet=()=>{g.updateMatrixWorld(true);S.update();return r.pieces.slice(0,8).map(m=>m.applyBoneTransform(3,V.fromBufferAttribute(m.geometry.attributes.position,3)).applyMatrix4(m.matrixWorld).clone())};
const records={};for(const k of Object.keys(moves)){records[k]=[];for(let i=0;i<=100;i++){r.update(i/30,{},0,[k,i/100]);const q=feet();records[k].push(q);check(q.every(f=>f.toArray().every(Number.isFinite)),'finite foot');check(Math.min(...q.map(f=>f.y))>=-.001,'feet out of floor');check(Math.min(...q.map(f=>f.y))<.08,'contact');check(q.every((f,j)=>f.x*(j<4?-1:1)>.5),'legs stay on proper side');for(let j=0;j<8;j++)for(let v=j+1;v<8;v++)check(q[j].distanceTo(q[v])>.10,'separate foot tips')}}
for(let j=0;j<8;j++){const q=records.walk.map(x=>x[j]);check(Math.max(...q.map(v=>v.distanceTo(q[0])))>.15,'each foot has a moving stride')}
for(let i=0;i<60;i++){r.update(4+i/30,{move:i<20?1:0,wind:i>=20&&i<40?(i-19)/20:0,swing:i>=40?1-(i-40)/20:0});check(feet().every(f=>f.toArray().every(Number.isFinite)),'natural state transitions remain finite')}
r.dispose();console.log(n+' spider rig checks passed')
