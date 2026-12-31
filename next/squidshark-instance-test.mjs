import assert from 'node:assert/strict';
import * as T from 'three';
import {squidSharkArt} from './play/squidshark-art.mjs';
const {sin,PI}=Math,rig=squidSharkArt(),root=rig.group.children[0],jaw=root.getObjectByName('lower teeth').parent,expected={upper:[],lower:[],gill:[],light:[]};
for(const s of [-1,1]){
 for(let i=0;i<5;i++)expected.gill.push({p:[s*(2.99-i*.09),.18,-1.55+i*.49],r:[-.24,0,s*.25]});
 for(let i=0;i<7;i++){const x=s*(.53+i*.22),z=5.25-i*.24;expected.upper.push({p:[x,-.89,z],s:[1,.67+.04*i,1],r:[PI,0,0]});expected.lower.push({p:[x,-.02,z-1.8],s:[.88,.59,.88]});}
}
for(let i=0;i<10;i++)for(const s of [-1,1]){const u=i/9;expected.light.push({p:[s*(1.7+sin(u*PI)*1.52),.82,-4.6+u*7.2],s:[.07,.10+.035*sin(i),.16]});}
assert.equal(jaw.parent,root);assert.notEqual(jaw,root);
const specs=[['upper teeth',root,expected.upper],['lower teeth',jaw,expected.lower],['gill ribs',root,expected.gill],['lateral freckles',root,expected.light]],m=new T.Matrix4(),want=new T.Object3D(),world=new T.Matrix4();let checks=0;
for(const mode of ['lure','aim','hold','belly'])for(let f=0;f<12;f++){
 rig.seaMonster({mode,wind:f/11},f/6);assert(Math.abs(jaw.rotation.x-(.08+.54*f/11)*(mode==='belly'?.45:1))<1e-10);rig.group.updateMatrixWorld(true);
 for(const [name,parent,poses] of specs){const batch=parent.getObjectByName(name);assert(batch?.isInstancedMesh&&batch.parent===parent&&batch.count===poses.length);assert(batch.boundingBox&&batch.boundingSphere);for(let i=0;i<poses.length;i++){const q=poses[i];want.position.fromArray(q.p);want.scale.fromArray(q.s||[1,1,1]);want.rotation.set(...(q.r||[0,0,0]));want.updateMatrix();batch.getMatrixAt(i,m);for(let k=0;k<16;k++){assert(Math.abs(m.elements[k]-want.matrix.elements[k])<1e-6);checks++;}world.multiplyMatrices(parent.matrixWorld,want.matrix);m.premultiply(batch.matrixWorld);for(let k=0;k<16;k++){assert(Math.abs(m.elements[k]-world.elements[k])<1e-5);checks++;}}}
}
assert.equal(expected.upper.length+expected.lower.length+expected.gill.length+expected.light.length,58);assert.equal(specs.length,4);console.log('PASS',checks,'local/world matrix terms; 58 rigid details in 4 batches, 54 fewer detail mesh submissions per pass; original geometry/material, separate moving jaw');
