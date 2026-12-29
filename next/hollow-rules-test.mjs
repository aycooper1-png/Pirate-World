import assert from 'node:assert/strict';
import * as H from './play/hollow-rules.mjs';
let n=0;const yes=(v)=>{assert.ok(v);n++},eq=(a,b)=>{assert.deepEqual(a,b);n++};
eq(H.startImpostor(['one','one']),null);
for(let i=0;i<32;i++){
 const s=H.startImpostor(['a','b','c','b'],i/32),real=s.ids.find(x=>x!==s.falseID);
 eq(s.ids.length,3);eq(H.inspectCrew(s,s.falseID,'answer'),null);eq(H.inspectCrew(s,s.falseID,'reflection',{available:false}),null);
 eq(H.inspectCrew(s,real,'footprint').suspicious,false);eq(H.inspectCrew(s,s.falseID,'answer',{answerKnown:true}).suspicious,true);
 eq(H.inspectCrew(s,s.falseID,'footprint').suspicious,true);eq(H.inspectCrew(s,s.falseID,'reflection').suspicious,true);
 H.inspectCrew(s,s.falseID,'reflection');eq(s.evidence[s.falseID].length,3);
 eq(H.accuseCrew(s,real),{accepted:true,correct:false,trustLost:1});eq(H.accuseCrew(s,s.falseID).accepted,false);
 H.tickImpostor(s,11.99);eq(H.accuseCrew(s,s.falseID).accepted,false);H.tickImpostor(s,.02);
 const re=JSON.parse(JSON.stringify(s));eq(H.accuseCrew(re,s.falseID).correct,true);eq(H.accuseCrew(re,real).accepted,false);eq(re.trustLost,1);
}
let s=H.startImpostor(['a','b']);H.tickImpostor(s,Infinity);eq(s.time,0);H.tickImpostor(s,90);eq(s.result,'vanished');eq(H.inspectCrew(s,'a','footprint'),null);
const o={lastEnemy:'wolf',captainPower:'daylace',foeIDs:['wolf'],powerIDs:['daylace']};
eq(H.chooseHollowCopy(o),{type:'enemy',id:'wolf'});eq(H.chooseHollowCopy({...o,preferCaptain:true}),{type:'stray',id:'daylace'});eq(H.chooseHollowCopy({lastEnemy:'bad'}),{type:'body',id:'reach'});
for(const hz of [20,30,60,120]){
 const f=H.startHollowFight(o);eq(H.hollowCue(f).kind,'swap');yes(H.strikeHollow(f,100).hit);eq(f.hp,1);let events=[],maxCopy=0,swapFrames=0;
 for(let j=0;j<hz*26&&!f.result;j++){events.push(...H.tickHollowFight(f,1/hz,o));if(H.hollowCue(f).vulnerable){swapFrames++;H.strikeHollow(f,2)}else eq(H.strikeHollow(f,2).hit,false);yes(f.copyLeft>=0&&f.copyLeft<=8);maxCopy=Math.max(maxCopy,f.copyLeft)}
 eq(f.result,'survived');yes(Math.abs(f.time-25)<1e-6);eq(f.hp,1);yes(events.some(e=>e.type==='attack'&&e.copy.id==='wolf'));yes(events.some(e=>e.type==='attack'&&e.copy.id==='daylace'));yes(swapFrames>hz);yes(maxCopy>7.9);eq(f.copy,null);
}
let f=H.startHollowFight({...o,first:false});H.tickHollowFight(f,.89,o);yes(H.hollowCue(f).vulnerable);H.tickHollowFight(f,.01,o);eq(H.hollowCue(f).vulnerable,false);eq(H.strikeHollow(f,999).hit,false);H.tickHollowFight(f,20,o);yes(!f.result);while(f.state!=='swap')H.tickHollowFight(f,.01,o);eq(H.strikeHollow(f,1000).result,'beaten');eq(H.tickHollowFight(f,10,o),[]);
f=H.startHollowFight(o);yes(H.leaveHollowFight(f));eq(f.result,'fled');eq(H.leaveHollowFight(f),false);
const p=H.startHollowFight(o);H.tickHollowFight(p,4,o);const re=JSON.parse(JSON.stringify(p));eq(H.tickHollowFight(p,9,o),H.tickHollowFight(re,9,o));eq(p,re);
console.log(n+' deterministic rules assertions: evidence, cost, timeout, save/reload, face vulnerability, copy, first-flight and later victory');
