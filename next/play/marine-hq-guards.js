'use strict';

// 152 · Marine-HQ guard rules and data only.
// This module is deliberately independent of Play: the next runtime can adopt
// these rules without inventing a second collision, save, or character system.
// Coordinates are the local (u,v) coordinates used by marine-hq-layout.js.

const freezePath = path => Object.freeze(path.map(p => Object.freeze({u:p[0],v:p[1]})));
const freezePost = p => Object.freeze({...p,round:freezePath(p.round)});

const posts = Object.freeze([
  freezePost({id:'wall-west',area:'wall walk',role:'wall sentry',round:[[-148,276],[-148,190],[-148,90],[-148,190]]}),
  freezePost({id:'wall-east',area:'wall walk',role:'wall sentry',round:[[148,276],[148,190],[148,90],[148,190]]}),
  freezePost({id:'terrace',area:'terrace',role:'terrace watch',round:[[-120,-160],[-60,-160],[0,-160],[60,-160],[120,-160],[60,-160],[0,-160],[-60,-160]]}),
  freezePost({id:'hall',area:'hall',role:'hall watch',round:[[0,-230],[0,-205],[0,-175],[0,-205]]})
]);

const entryPoints = Object.freeze([
  Object.freeze({id:'land-gate',name:'land gate',u:0,v:-290,stopWanted:true}),
  Object.freeze({id:'quay-head',name:'quay head',u:81,v:-70,stopWanted:true})
]);

const alarm = Object.freeze({
  state:'raised',
  message:'The headquarters watch closes the gate and calls the wall, terrace and hall.',
  close:['land-gate','quay-head'],
  summon:posts.map(p=>p.id),
  release:'When the wanted captain leaves the approach and no guard has a live sight, lower the alarm.'
});

function wantedCaptain(captain={}) {
  return captain.wanted===true || captain.blackHeart===true ||
    Number(captain.bounty||0)>=1000 || Number(captain.destroyedStrands||0)>=3;
}

function entryDecision(captain={}, point='land-gate') {
  const p=entryPoints.find(x=>x.id===point);
  if(!p) throw new RangeError(`unknown Marine-HQ entry: ${point}`);
  if(captain.side==='marine') return Object.freeze({action:'admit',point:p.id,reason:'marine'});
  if(!captain.side) return Object.freeze({action:'admit',point:p.id,reason:'unknown'});
  if(p.stopWanted && wantedCaptain(captain)) return Object.freeze({action:'stop',point:p.id,alarm:true});
  return Object.freeze({action:'admit',point:p.id,reason:'guest'});
}

function alarmFor(decision) {
  return decision?.action==='stop' && decision.alarm ? alarm : null;
}

const rules = Object.freeze({
  title:'Marine Headquarters watch',
  posts, entryPoints, alarm,
  wantedCaptain, entryDecision, alarmFor
});

if(typeof module!=='undefined') module.exports=rules;
if(typeof window!=='undefined') window.marineHQGuards=rules;
