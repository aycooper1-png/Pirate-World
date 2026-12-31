import * as T from 'three';
import assert from 'node:assert/strict';
import {cameraHitSolver} from './play/camera-hit.mjs';
const solve=cameraHitSolver(),ref=new T.Raycaster(),o=new T.Vector3(),u=new T.Vector3();
const mat=new T.MeshBasicMaterial({side:T.DoubleSide}),meshes=[];
for(let i=0;i<18;i++){
 const g=new T.BoxGeometry(2+i%3,2+(i%6),1.7+i%4);
 const m=new T.Mesh(i%2?g.toNonIndexed():g,mat);m.position.set((i%6)*4-10,(i%3)*2,-Math.floor(i/6)*8);
 m.rotation.set(.093*i,.21*i,.053*i);m.scale.set(.7+i%4*.34,1.5,.9+i%3*.12);m.updateMatrixWorld(true);meshes.push(m);
}
let seed=811,n=0,hits=0,maxError=0;
const rng=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
for(let i=0;i<4000;i++){
 o.set(32*(rng()-.5),20*(rng()-.5),30*(rng()-.5)-5);
 u.set(rng()-.5,rng()-.5,rng()-.5).normalize();
 const length=1+32*rng();
 ref.set(o,u);ref.near=.08;ref.far=length+.02;
 const a=ref.intersectObjects(meshes,false)[0]?.distance??null,b=solve(meshes,o,u,length);
 assert.equal(a===null,b===null,JSON.stringify({i,a,b}));if(a!==null){hits++;maxError=Math.max(maxError,Math.abs(a-b));assert(Math.abs(a-b)<1e-5,JSON.stringify({i,a,b}))}n++
}
assert(hits>300);console.log('PASS',JSON.stringify({rays:n,hits,maxError,meshCount:meshes.length}));
