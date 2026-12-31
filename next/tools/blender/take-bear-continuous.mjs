import {writeFileSync} from 'node:fs';
import {Vector3} from 'three';
import {makeCrownback,poseCrownback} from '../../play/crownback-mesh.js';
import {piecesOf} from '../../play/sculpted.mjs';
const root=poseCrownback(makeCrownback(true),'idle',0).group,s=piecesOf(root,.5),v=new Vector3();
const parts=s.pieces.map((o,i)=>{const q=o.geometry,P=[],C=[],ix=q.index,n=ix?ix.count:q.attributes.position.count,M=o.matrixWorld.clone().fromArray(s.rests[i]);for(let k=0;k<n;k++){const j=ix?ix.getX(k):k;v.fromBufferAttribute(q.attributes.position,j).applyMatrix4(M);P.push(+v.x.toFixed(4),+v.y.toFixed(4),+v.z.toFixed(4));C.push(q.attributes.color.getX(j),q.attributes.color.getY(j),q.attributes.color.getZ(j))}return {P,C,slot:Array(n).fill(0)}});
writeFileSync(process.argv[2],JSON.stringify({kind:'bigbear',made:'fur',raw:[],parts,c:['#808080','#808080','#808080']}));
