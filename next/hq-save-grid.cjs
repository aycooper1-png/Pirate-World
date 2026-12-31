// Real authored coast and collision code, no renderer needed. Browser reload
// and deck preservation are exercised separately in hq-old-save-browser.cjs.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),L=require('./marine-hq-layout.js');
const make=(path,hq)=>{const c=vm.createContext({console,URLSearchParams,Path2D:class{lineTo(){}closePath(){}},pirateMarineHQ:hq?L:undefined,Play:{},player:{x:0,y:0},assert});vm.runInContext(fs.readFileSync(path,'utf8'),c);return c};
const old=make(process.env.OLD_SEAS||'../../combined-local/next/seas.js',false),next=make('seas.js',true);
vm.runInContext(fs.readFileSync('play/ship.js','utf8'),next);
const list=vm.runInContext(`(()=>{const b=worlds[11],out=[];for(let u=-210;u<=210;u+=5)for(let v=-120;v<=360;v+=5){const x=b.x-4170+u,y=b.y-3630-v;if(!islandAt(x,y))out.push({x,y,u,v})}return out})()`,old);
next.list=list;
const result=vm.runInContext(`(()=>{const P=Play,L=pirateMarineHQ,b=worlds[L.HQ.island];let moved=0,clear=0,pier=0,gate=0,max=0;const fails=[];for(const p of list){
 const wet=!P.footAt(p.x,p.y),blocked=L.hullSolid(p.u,p.v,20),newPier=!wet&&hqQuay(b,p.x-b.x,p.y-b.y);
 Object.assign(player,p);P.save={pos:{x:p.x,y:p.y},coins:73};const did=P.ship.recoverHQSave();const q=L.local(player.x,player.y,b),d=Math.hypot(player.x-p.x,player.y-p.y);
 if(did){moved++;max=Math.max(d,max);if(newPier)pier++;if(Math.abs(p.u)<=21&&p.v>=249&&p.v<=307){gate++;if(q[1]<=307)fails.push({p,q,why:'gate inward'})}}
 else clear++;
 if((blocked||newPier)!==did||P.footAt(player.x,player.y)||L.hullSolid(...q,20)||P.save.coins!==73||P.save.hqLayout!==1||(!did&&d!==0))fails.push({p,q,did,blocked,newPier,why:'migration mismatch'});
 }return{oldWater:list.length,moved,clear,pier,gate,max,fails:fails.slice(0,30)}})()`,next);
console.log(result);assert.equal(result.fails.length,0);
