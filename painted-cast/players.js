import {fitCaptain} from './captain.js';
import {folk} from './folk.js';
import {cargo} from './cargo.js';
import {atelier,enamel} from './character-mesh.js';
import {costume} from './costume.js';
import {visage} from './likeness.js';
import {millinery} from './millinery.js';
import {bind} from './rig.js';
import {marineCoat,marineCap} from '../marine-regalia.js';
export function captain(){
 return fitCaptain(choices=>outfit({hero:true,seed:16,kind:'human',i:0,b:{},job:'captain',skin:'#f1a574',hair:'#492035',iris:'#1b9182',female:true,rich:true,look:3,quality:'ultra',...choices}))
}
export function outfit(o){
 const {hero,elder,youth,i,seed,kind,job,female}=o;
 const M=atelier();
 costume(M,o);
 cargo(M,o);
 const map=visage(M,o);
 millinery(M,o);
 if(o.marine){marineCoat(M,o);marineCap(M,o)}
 folk(M,o);
 const geometry=M.finish();
 const actor=bind(geometry,enamel(map),o);
 const g=actor.group;
 g.userData.trade=job;
 if(!hero){
  const size=o.guest?.91+.03*(i%4):youth?.735:elder?.925:female?.949+.019*(seed%3):1.012+.021*(seed%4);
  const broad=kind==='broad'?1.47:kind==='slender'?.83:kind==='dwarf'?1.29:female?.928:job==='gardener'?1.14:job==='watch'?1.17:1+.036*(seed%5);
  const stature=kind==='giant'?2.11:kind==='dwarf'?.72:1;
  g.scale.set(broad,1,Math.sqrt(broad)).multiplyScalar(size*stature);
  g.userData.bones.head.scale.set(1/broad**.84,1,1/broad**.45).multiplyScalar(youth?1.19:1)
 }
 return actor
}
