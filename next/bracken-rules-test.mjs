import assert from 'node:assert/strict';
import * as B from './play/bracken-rules.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++},yes=x=>{assert.ok(x);n++};
eq(B.startBracken(''),null);
for(const hz of [20,30,60,120]){
 const s=B.startBracken('harbor-'+hz);yes(s.harborLocked);eq(B.plantBracken(s,{validPlot:true,seedAvailable:true}).planted,false);
 let events=[];for(let i=0;i<hz*9;i++){events.push(...B.tickBracken(s,1/hz));yes(B.brackenCue(s).phase>=0&&B.brackenCue(s).phase<=1)}
 yes(events.some(e=>e.type==='slam'&&e.nonlethal));yes(events.some(e=>e.type==='root'&&e.nonlethal));
 const r=B.cutBrackenRoot(s,1);eq(r.grow,[4,5]);eq(s.roots.length,4);eq(B.cutBrackenRoot(s,1).cut,false);
 eq(B.strikeBracken(s,8).hit,true);eq(s.hp,24);eq(B.fireBracken(s,1).healed,4);eq(s.hp,28);
 eq(B.waterBracken(s,2).fire,.5);eq(B.waterBracken(s,2).quiet,true);eq(B.brackenCue(s).fire,0);eq(B.brackenCue(s).kind,'idle');eq(B.tickBracken(s,20),[]);
 eq(B.plantBracken(s,{validPlot:true,seedAvailable:false}).planted,false);eq(B.plantBracken(s,{validPlot:false,seedAvailable:true}).planted,false);
 const reload=JSON.parse(JSON.stringify(s));eq(B.fireBracken(reload,1).fire,.25);eq(B.plantBracken(reload,{validPlot:true,seedAvailable:true}).planted,false);
 B.waterBracken(reload,1);eq(B.plantBracken(reload,{validPlot:true,seedAvailable:true}),{planted:true,consumeSeed:1,history:{harborID:'harbor-'+hz,ending:'restored',planted:true}});
 eq(reload.harborLocked,false);eq(reload.roots,[]);eq(B.plantBracken(reload,{validPlot:true,seedAvailable:true}).planted,false);eq(B.fireBracken(reload,1).applied,false);
 eq(B.strikeBracken(s,100).history,{harborID:'harbor-'+hz,ending:'beaten',planted:false});eq(s.harborLocked,false);eq(B.strikeBracken(s,1).hit,false);
}
let s=B.startBracken('x');for(let i=3;i<B.BRACKEN.maxRoots;i++){const old=s.roots.length;const a=B.cutBrackenRoot(s,s.roots[0]);yes(a.cut);eq(a.grow.length,2);eq(s.roots.length,old+1);eq(new Set(s.roots).size,s.roots.length)}
eq(B.cutBrackenRoot(s,s.roots[0]),{cut:false,tangled:true});eq(B.waterBracken(s,NaN).applied,false);eq(B.fireBracken(s,Infinity).applied,false);
eq(B.tickBracken(s,Infinity),[]);eq(s.fire,1);
console.log(n+' Bracken assertions: two successors, capped roots, healing, dousing, nonlethal attacks, distinct persistent endings, reload');
