// V9 · Old Bracken. Pure serializable harbour encounter; no scene or story hooks.
import {brackenBrain,decideBracken} from "./bracken-brain.mjs";
export const BRACKEN=Object.freeze({maxHP:32,maxFire:1,initialRoots:3,maxRoots:64,waterPerUnit:.25,healPerUnit:4,firePerUnit:.25,walkSeconds:1.35,rootSeconds:1.2,slamSeconds:.95});
const amount=x=>Number.isFinite(x)&&x>0?Math.min(x,100):0;
const sat=x=>Math.max(0,Math.min(1,x));
export function startBracken(harborID,seed=1){
 if(typeof harborID!=='string'||!harborID.trim()||harborID.length>80)return null;
 return {version:1,kind:'bracken',harborID,hp:BRACKEN.maxHP,fire:1,roots:[1,2,3],nextRoot:4,state:'walk',phaseTime:0,intent:'follow',brain:brackenBrain(seed),result:null,harborLocked:true,planted:false,history:null}
}
function settle(s,ending){
 s.result=ending;s.harborLocked=false;s.roots=[];s.state='walk';s.phaseTime=0;s.history={harborID:s.harborID,ending,planted:s.planted};
 return {...s.history}
}
export function cutBrackenRoot(s,id){
 if(!s||s.result||!s.roots.includes(id))return {cut:false};
 // Bounded scene work: don't consume a root when there isn't room for both successors.
 if(s.roots.length>=BRACKEN.maxRoots)return {cut:false,tangled:true};
 const children=[s.nextRoot++,s.nextRoot++];s.roots=s.roots.filter(x=>x!==id).concat(children);
 return {cut:true,removed:id,grow:children}
}
export function fireBracken(s,units){
 if(!s||s.result||!amount(units))return {applied:false};
 const u=amount(units),old=s.hp;s.hp=Math.min(BRACKEN.maxHP,s.hp+u*BRACKEN.healPerUnit);s.fire=sat(s.fire+u*BRACKEN.firePerUnit);
 return {applied:true,healed:s.hp-old,fire:s.fire}
}
export function waterBracken(s,units){
 if(!s||s.result||!amount(units))return {applied:false};
 const old=s.fire;s.fire=sat(s.fire-amount(units)*BRACKEN.waterPerUnit);
 if(s.fire===0){s.state='walk';s.phaseTime=0}
 return {applied:true,quiet:old>0&&s.fire===0,fire:s.fire}
}
export function strikeBracken(s,damage){
 if(!s||s.result||!amount(damage))return {hit:false};
 s.hp=Math.max(0,s.hp-amount(damage));return {hit:true,history:s.hp===0?settle(s,'beaten'):null}
}
export function plantBracken(s,{validPlot=false,seedAvailable=false}={}){
 if(!s||s.result||s.fire>0||!validPlot||!seedAvailable)return {planted:false};
 s.planted=true;return {planted:true,consumeSeed:1,history:settle(s,'restored')}
}
export function tickBracken(s,dt,context){
 const out=[];if(!s||s.result||!s.fire)return out;let left=Number.isFinite(dt)&&dt>0?Math.min(120,dt):0;
 s.brain??=brackenBrain(1);
 while(left>1e-8){
  const dur=s.state==='walk'?BRACKEN.walkSeconds:s.state==='root'?BRACKEN.rootSeconds:BRACKEN.slamSeconds;
  const step=Math.min(left,dur-s.phaseTime);s.phaseTime+=step;left-=step;s.brain.clock+=step;
  if(s.phaseTime<dur-1e-8)break;s.phaseTime=0;
  const prev=s.state;
  if(prev==='root')out.push({type:'root',ids:[...s.roots],nonlethal:true});
  else if(prev==='slam')out.push({type:'slam',strength:.5+s.fire*.5,nonlethal:true});
  s.intent=decideBracken(s.brain,{distance:context?.distance??10,justAttacked:prev!=='walk'});
  s.state=s.intent==='root'||s.intent==='slam'?s.intent:'walk';
 }
 return out
}
export function brackenCue(s){
 const kind=!s||s.result||s.fire===0?'idle':s.state,dur=kind==='root'?BRACKEN.rootSeconds:kind==='slam'?BRACKEN.slamSeconds:BRACKEN.walkSeconds;
 return {kind,phase:s?sat(s.phaseTime/dur):0,fire:s?.fire??0,quiet:!!s&&s.fire===0,locked:!!s&&s.harborLocked}
}
