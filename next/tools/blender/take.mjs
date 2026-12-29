// 094 · Takes a creature out of our own forms for Blender: points, colours, bones and, for each point, the way its strand runs.
// node bundle: npx esbuild tools/blender/take.mjs --bundle --platform=node --outfile=/tmp/take.cjs ; node /tmp/take.cjs bracken /tmp/bracken.json
import {writeFileSync} from 'node:fs';
import {kinds} from '../../play/half-beast.mjs';
import {wholeBeast} from '../../play/whole-beast.mjs';
import '../../play/bracken-art.mjs';
const [,,kind,out]=process.argv,s=wholeBeast(kind,true,{}),g=s.mesh.geometry,a=g.attributes,P=a.position.array,n=P.length/3,way=[],F=kinds[kind].forms;
for(let i=0;i<n;i++){let best=1e9,w=[0,1,0];const x=P[i*3],y=P[i*3+1],z=P[i*3+2];for(const f of F){const d=f.d(x,y,z);if(d<best){best=d;if(f.a){const v=f.b.map((q,j)=>q-f.a[j]),l=Math.hypot(...v)||1;w=v.map(q=>q/l)}else w=[0,1,0]}}way.push(...w.map(v=>+v.toFixed(3)))}
const r=(v,k)=>Array.from(v,q=>+q.toFixed(k));
writeFileSync(out,JSON.stringify({names:Object.keys(kinds[kind].joints),P:r(P,4),N:r(a.normal.array,3),C:r(a.color.array,4),B:Array.from(a.skinIndex.array),W:r(a.skinWeight.array,3),I:Array.from(g.index.array),way}));
console.log(kind,n,'points',g.index.count/3,'triangles');
