// 109 · Every tree stops you where its trunk stands, wherever that is: 400 thin and thick trunks at odd places, asked with the captain's own width.
import {InstancedMesh,CylinderGeometry,MeshBasicMaterial,Matrix4,Group} from 'three';
import {solidWorld} from './solids.js';
let bad=0;
for(const thick of [.3,.5,.8,1.4,2.4]){const g=new CylinderGeometry(thick,thick,9,8);g.translate(0,4.5,0);const N=400,m=new InstancedMesh(g,new MeshBasicMaterial(),N),spots=[];
 for(let i=0;i<N;i++){const x=(i%20)*13+((i*7919)%1000)/300,z=Math.floor(i/20)*13+((i*104729)%1000)/300;spots.push([x,z]);m.setMatrixAt(i,new Matrix4().makeTranslation(x,0,z))}
 const root=new Group();root.add(m);const b={},w=solidWorld(new Map([[b,{near:[root],groves:[],blocks:[]}]]),()=>0);w.work(b);
 const through=spots.filter(([x,z])=>!w.hit(b,x,z,1)).length,far=spots.filter(([x,z])=>w.hit(b,x+Math.max(.6,thick)+3.2,z,1)).length;
 const ok=!through&&!far;if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+'trunk '+thick+': '+through+' of '+N+' can be walked through, '+far+' stop you from afar')}
process.exit(bad?1:0);
