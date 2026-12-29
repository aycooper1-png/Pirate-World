// 097 · Which creatures with a build of their own have a body from Blender, how large they were there, and how they stood.
import {makeCrownback,poseCrownback} from './crownback-mesh.js';
import {giantSquidArt} from './giant-squid-art.js';
import {coilingSerpentArt} from './coiling-serpent-art.js';
import {legendArt} from '../bestiary.js';
import {piecesOf,dressPieces,letBack,undress} from './sculpted.mjs';
export {piecesOf};
const legend=(kind,variant,size,made)=>({size,made,make:B=>legendArt(B,kind,variant)});
export const MODELS={
 bigbear:{size:.5,made:'fur',make:()=>poseCrownback(makeCrownback(true),'idle',0).group},
 squid:{size:.55,made:'hide',make:B=>giantSquidArt(B).group},
 seahead:{size:1,made:'hide',make:B=>coilingSerpentArt(B).group},
 'l-dragon':{...legend('dragon',0,1,'hide'),raw:[2,5]},'l-griffin':legend('griffin',0,1,'feather'),'l-unicorn':legend('unicorn',0,1,'bare'),'l-whale':legend('whale',0,.3,'hide'),'l-shark':legend('shark',0,.7,'hide'),'l-serpent':legend('serpent',0,.45,'hide'),
 'l-kraken':legend('kraken',0,.3,'hide'),'l-isleback':legend('isleback',0,.25,'stone'),'l-mermaid22':legend('mermaid',22,.55,'bare'),'l-mermaid68':legend('mermaid',68,.55,'bare')
};
// root stands as in make() when this is called. Gives back what lets the body go again.
export function dressModel(root,name,painted){const s=piecesOf(root,MODELS[name].size);dressPieces(s,name,painted,[]).then(ok=>{root.userData.sculpted=ok;root.userData.sculptKind=name});return ()=>{s.gone=true;letBack(s)}}
// For animals that come and go in the wide world: the body is lent while one is seen, and until the next one comes or a while has passed.
let shown=null;
export function dressWhileSeen(root,name,painted,wait=20000){
 if(!MODELS[name])return null;const first=piecesOf(root,MODELS[name].size);let s=null,left=0;const off=()=>{if(s){undress(s);s=null;root.userData.sculpted=false}};
 return seen=>{
  if(seen){left=0;if(shown!==off){shown?.();shown=off}if(!s){const now=s={...first,keep:true};dressPieces(now,name,painted,[]).then(ok=>{if(s===now)root.userData.sculpted=ok})}}
  else if(s){left||=performance.now();if(performance.now()-left>wait)off()}
 }
}
