'use strict';
// C51 rules only; no public objective, summons, invented canonical traces or crew mutation.
(function(g){
 const ids=a=>Array.isArray(a)&&a.length>0&&a.every(x=>typeof x==='string'&&x.length>0)&&new Set(a).size===a.length;
 const complete=(required,actual)=>ids(required)&&Array.isArray(actual)&&required.every(x=>actual.includes(x));
 // Current strand choices are insufficient: even a later remade strand was once destroyed.
 // Unknown pre-migration history remains unknown until the owner approves a migration policy.
 function destructionStatus(save){
  if(!save||typeof save!=='object')return 'unknown';
  if(save.everDestroyedStrand===true||Array.isArray(save.destroyed)&&save.destroyed.length||
    Object.values(save.tales||{}).some(r=>r?.choice==='destroy'||r?.made))return 'destroyed';
  if(save.everDestroyedStrand===false&&save.strandHistoryComplete===true)return 'clean';
  return 'unknown';
 }
 function eligible(s,manifest){
  return !!s&&!s.appeared&&s.destruction==='clean'&&complete(manifest?.traces,s.traces)&&complete(manifest?.pages,s.pages);
 }
 function observe(s,manifest,{day,onOwnDeck=false,morning=false,safe=false}={}){
  if(!s||!Number.isInteger(day)||day<0)return false;
  if(!eligible(s,manifest)){s.readyDay=null;return false}
  if(!Number.isInteger(s.readyDay)){s.readyDay=day;return false}
  if(day<=s.readyDay||onOwnDeck!==true||morning!==true||safe!==true)return false;
  s.appeared=true;return true
 }
 g.pirateUnraveler=Object.freeze({complete,destructionStatus,eligible,observe});
})(globalThis);
