'use strict';
// C04 rules-only model. Nothing here creates a living Tamsin, canonical item, or crew entry.
(function(g){
 const create=()=>({fragments:[],weapon:null,proof:null,offered:false,adviser:false});
 function fragment(s,id,list){
  if(!s||!Array.isArray(list)||list.length!==5||new Set(list).size!==5||!list.includes(id)||s.fragments.includes(id))return false;
  s.fragments.push(id);return true;
 }
 // The author supplies the one actual personal weapon ID, not arbitrary inventory loot.
 function find(s,item,personalId,{verified=false}={}){
  if(!s||s.weapon||s.adviser||typeof personalId!=='string'||!personalId||item!==personalId||verified!==true)return false;
  s.weapon=item;s.proof=personalId;return true;
 }
 function offer(s,{hasItem=false,atRest=false}={}){
  if(!s?.weapon||s.adviser||s.weapon!==s.proof||hasItem!==true||atRest!==true)return false;
  s.offered=true;return true;
 }
 function resolve(s,choice,{hasItem=false,atRest=false,consume}={}){
  if(!s?.offered||s.adviser)return null;
  s.offered=false;
  if(choice!=='give freely'||!s.weapon||s.weapon!==s.proof||hasItem!==true||atRest!==true)return null;
  const item=s.weapon;
  // Caller supplies a single ownership-checked inventory removal transaction.
  // If removal fails, no advisory state is committed.
  if(typeof consume!=='function'||consume(item)!==true)return null;
  s.weapon=null;s.adviser=true;
  return {removeItem:item,adviser:'Tamsin Orrell',form:'voice and notes',crewSlot:false};
 }
 function lose(s,item){if(!s||s.weapon!==item)return false;s.weapon=null;s.proof=null;s.offered=false;return true}
 g.pirateTamsin=Object.freeze({create,fragment,find,offer,resolve,lose});
})(globalThis);
