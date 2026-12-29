// 094 · Takes a creature out of our own forms for Blender: points, bones, the way each strand runs, what it is made of, and which part of the captain's clothes it is.
import {writeFileSync} from 'node:fs';
import {kinds,form} from '../../play/half-beast.mjs';
import '../../play/whole-beast.mjs';import '../../play/bracken-art.mjs';import '../../play/hollow-art.mjs';import '../../play/unlit-art.mjs';import '../../play/stooped-art.mjs';
import {Color} from 'three';
export const CLOTH={coat:'#2f5f9e',trim:'#d8a63c',breeches:'#4a4766',scarf:'#c43128'},MADE={bear:'fur',stag:'fur',wholestag:'fur',albatross:'feather',wholealbatross:'feather',octopus:'hide',bracken:'bark',hollow:'cloth',unlit:'cloth',stooplong:'hide',stoopheavy:'hide',stoopback:'hide'};
const [,,kind,out]=process.argv;
// Without the rows of flakes that the code cuts into a bird: Blender makes real feathers.
if(kinds[kind].feather){kinds[kind].feather=0;kinds[kind].smooth=1}
const S=['bare','fur','feather','hide','bark','cloth'],wears=/^(bear|stag|albatross|octopus|wholestag|wholealbatross)$/.test(kind),base=wears?CLOTH:{},f=form(kind,base),n=f.P.length/3,F=f.spec.forms,main=S.indexOf(MADE[kind]),way=[],made=[],slot=Array(n).fill(0),K=[...f.K];
if(wears)Object.keys(CLOTH).forEach((k,j)=>{const g=form(kind,{...CLOTH,[k]:'#12ff34'}),c=new Color(CLOTH[k]),b=[c.r,c.g,c.b];if(g.P.length!==f.P.length)throw Error('points');for(let i=0;i<n;i++){let d=0;for(let q=0;q<3;q++)d=Math.max(d,Math.abs(g.K[i*3+q]-f.K[i*3+q]));if(d>.02){slot[i]=j+1;const v=(K[i*3]/b[0]+K[i*3+1]/b[1]+K[i*3+2]/b[2])/3*.78;K[i*3]=K[i*3+1]=K[i*3+2]=Math.min(1,v)}}});
for(let i=0;i<n;i++){let best=1e9,w=[0,1,0],col='';const p=f.P.slice(i*3,i*3+3);for(const q of F){const d=q.d(...p);if(d<best){best=d;col=q.col;if(q.a){const v=q.b.map((a,j)=>a-q.a[j]),l=Math.hypot(...v)||1;w=v.map(a=>a/l)}else w=[0,1,0]}}
 way.push(...w.map(v=>+v.toFixed(3)));made.push(slot[i]?5:i>=f.soft?(kind==='bracken'?4:0):/^(cloth|trim|edge|gown|apron|veil|shawl|robe|skirt|boot)$/.test(col)?5:/hole/.test(col)?0:/^(hair|mane)$/.test(col)?1:/^(nose|ear|web)$/.test(col)?3:main)}
const names=[...new Set(f.B)],I=[];for(let t=0;t<f.I.length;t+=3){if(t>=f.eyes[0]&&t<f.eyes[1])continue;const q=f.I.slice(t,t+3);if(q.some(i=>Math.max(f.K[i*3],f.K[i*3+1],f.K[i*3+2])>1.8))continue;I.push(...q)}
const r=(v,k)=>Array.from(v,q=>+q.toFixed(k));
writeFileSync(out,JSON.stringify({kind,names,P:r(f.P,4),C:r(K,4),B:f.B.map(b=>names.indexOf(b)),W:r(f.W,3),I,way,made,slot,worn:slot.some(v=>v)}));
console.log(kind,n,'points',I.length/3,'triangles',names.length,'bones',Object.entries(made.reduce((a,m)=>(a[S[m]]=(a[S[m]]||0)+1,a),{})).join(' '));
