import {fitCaptain} from '../painted-cast/captain.js';
import {folk} from './folk.js';
import {cargo} from './cargo.js';
import {atelier,enamel} from './character-mesh.js';
import {costume} from './costume.js';
import {visage} from './likeness.js';
import {millinery} from './millinery.js';
import {bind} from './rig.js';
import {marineCoat,marineCap} from '../marine-regalia.js';
// The same creator and the same saved captain as in Painted, in natural colours.
// Whoever has not made one yet still meets the first captain.
const natural={skin:['#cc8862','#e6b594','#a9683f','#7d4a2e','#4f2f22'],hair:['#4a2733','#1d1a22','#8a3d20','#c99a52','#b9bcc0']};
export function captain(){
 return fitCaptain(c=>outfit({hero:true,seed:16,kind:'human',i:0,b:{},job:'captain',skin:'#cc8862',hair:'#663522',iris:'#417b77',female:false,rich:true,look:3,quality:'ultra',...c}),natural)
}
export function outfit(o){
 const {hero,elder,youth,i,seed,kind,job,female}=o;
 const M=atelier();
 costume(M,o);
 cargo(M,o);
 const map=visage(M,o);
 millinery(M,o);
 if(o.marine){marineCoat(M,o,true);marineCap(M,o)}
 folk(M,o);
 const geometry=M.finish();
 if(!hero&&job==='gardener'){
  const tags=geometry.userData.bones,p=geometry.attributes.position;
  for(let j=0;j<tags.length;j++){
   if(tags[j]==='head')p.setY(j,p.getY(j)-.104)
  }
 }
 const actor=bind(geometry,enamel(map),o);
 const g=actor.group;
 g.userData.trade=job;
 if(hero){
  // Slightly different shoulder builds, keeping fitted headgear on its own joint.
  g.scale.set(female?.875:.956,1,female?.961:.99);
  const h=g.userData.bones.head;
  h.scale.set((female?.942:.96)/g.scale.x,female?.975:.969,.993);
  h.position.y-=female?.052:.028
 }
 if(!hero){
  const size=o.guest?.91+.03*(i%4):youth?.735:elder?.925:female?.949+.019*(seed%3):1.012+.021*(seed%4);
  const broad=kind==='broad'?1.47:kind==='slender'?.83:kind==='dwarf'?1.29:female?.91:job==='gardener'?1.008:job==='watch'?1.17:1+.036*(seed%5);
  const stature=kind==='giant'?2.11:kind==='dwarf'?.72:1;
  g.scale.set(broad,1,Math.sqrt(broad)).multiplyScalar(size*stature);
  g.userData.bones.head.scale.set(1/broad**.84,1,1/broad**.45).multiplyScalar(youth?1.19:elder||kind!=='human'?1:female?.982:.961)
 }
 return actor
}
