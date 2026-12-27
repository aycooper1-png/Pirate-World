// node moves-test.mjs · needs no browser
import assert from 'node:assert';
import {Quaternion,Vector3} from 'three';
import {bones,moves} from './moves-data.js';
import {playMove,moveTime} from './moves.js';
const figure=(skip=[])=>{const B={};for(const b of bones)if(!skip.includes(b))B[b]={quaternion:new Quaternion(),position:new Vector3(),userData:{anchor:new Vector3(0,3.08,0)}};return {userData:{bones:B}}};
for(const n of Object.keys(moves))for(let i=0;i<=20;i++){const g=figure();assert(playMove(g,n,i/20));for(const b of bones){const q=g.userData.bones[b].quaternion;assert(Math.abs(q.length()-1)<1e-3&&q.toArray().every(Number.isFinite),n+' '+b)}assert(moveTime(n)>.2)}
const still=g=>bones.every(b=>!g.userData.bones[b]||g.userData.bones[b].quaternion.w===1);
let g=figure();assert(!playMove(g,'no such move',.5)&&still(g));assert(!playMove(g,'cut1',NaN)&&still(g));assert(!playMove(g,'cut1',.5,NaN)&&still(g));assert(!playMove(g,'cut1',.5,0)&&still(g));assert(!playMove({userData:{}},'cut1',.5));assert(!playMove(null,'cut1',.5));
g=figure(['hand-','head']);assert(playMove(g,'cut1',.5));
g=figure();assert(playMove(g,'cut1',.6,1,['upper-','forearm-']));assert(g.userData.bones['thigh+'].quaternion.w===1&&g.userData.bones.hips.position.y===0&&g.userData.bones['upper-'].quaternion.w<1);
g=figure();playMove(g,'cut1',9,5);assert(Math.abs(g.userData.bones['upper-'].quaternion.length()-1)<1e-3);
console.log(Object.keys(moves).length+' moves, all sound');
