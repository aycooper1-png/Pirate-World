import assert from 'node:assert/strict';
import * as S from './play/stooped-placement.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++},yes=x=>{assert.ok(x);n++};
const c={voyageSeconds:3600,dark:true,onLand:true,inLitTown:false,safe:false,childDistance:Infinity,litTownDistance:100,lampDistance:40};
const p={id:'a',x:30,z:0,distance:30,land:true,clear:true,inLitTown:false,darkness:.9,childDistance:80,litTownDistance:80,lampDistance:40};
const sites=[p,{...p,id:'b',x:43,distance:43},{...p,id:'c',x:32,distance:32},{...p,id:'bad',childDistance:10}];
for(const bad of [{voyageSeconds:3599.999},{dark:false},{safe:true},{onLand:false},{inLitTown:true},{childDistance:44.9},{litTownDistance:59},{lampDistance:17},{childDistance:undefined}]){
 const s=S.startStooped();eq(S.tickStooped(s,60,{...c,...bad},sites,[0,0,0,0,0,0]),[]);eq(s.active.length,0)
}
for(const bad of [{darkness:.74},{land:false},{clear:false},{inLitTown:true},{childDistance:44},{litTownDistance:59},{lampDistance:17},{distance:18},{distance:59},{x:NaN},{childDistance:undefined}])eq(S.stoopedSiteOK({...p,...bad}),false);
for(const hz of [20,30,60,120]){const s=S.startStooped();let ev=[];
 for(let i=0;i<hz*25+1;i++)ev.push(...S.tickStooped(s,1/hz,{...c,active:s.active.map(a=>({id:a.id,present:true,dark:true,inLitTown:false,childDistance:100,litTownDistance:100,lampDistance:100}))},sites,[0,0,0,0,0,.8]));
 eq(ev.filter(e=>e.type==='spawn').length,2);eq(s.active[0].kind,'stooplong');eq(s.active[1].kind,'stoopback');
 yes(Math.hypot(s.active[0].x-s.active[1].x,s.active[0].z-s.active[1].z)>=8);
 const live=s.active.map(a=>({id:a.id,present:true,dark:true,inLitTown:false,childDistance:100,litTownDistance:100,lampDistance:100}));
 eq(S.tickStooped(s,60,{...c,active:live},sites,[0,0,0]),[]);eq(s.active.length,2);
 const re=JSON.parse(JSON.stringify(s));
 eq(S.tickStooped(re,1,{...c,active:[{...live[0],childDistance:1},live[1]]},sites,[0,0,0])[0].type,'leave');eq(re.active.length,1);
 yes(S.finishStooped(re,re.active[0].id));eq(S.tickStooped(re,60,c,sites,[0,0,0]),[]);eq(S.tickStooped(re,59,c,sites,[0,0,0]),[]);eq(re.active.length,0);
 eq(S.tickStooped(re,1,c,sites,[0,1,0,0,0]).filter(x=>x.type==='spawn').length,1);
 eq(S.tickStooped(s,0,{...c,dark:false},sites)[0].ids.length,2);eq(s.active.length,0)
}
let s=S.startStooped();eq(S.tickStooped(s,26,c,sites,[1]),[]);eq(S.tickStooped(s,26,c,[{...p,clear:false}],[0,0]),[]);
console.log(n+' Stooped placement assertions: first hour, light, children, towns, 1–2, cooldown, reload and safety changes');
