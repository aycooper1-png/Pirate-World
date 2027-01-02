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

// The chart officer doubles as the clerk: six people, their calm furnishings
// and the clear floor positions at which the ordinary watch can summon them.
const residents=Object.freeze([
 {id:'cook',role:'Mess cook',u:-91.5,v:-185,post:[-91.5,-185],rank:0,face:Math.PI,line:'Stew is ready when the bell rings.'},
 {id:'off-duty-west',role:'Off-duty Marine',u:-79.2,v:-214.5,post:[-76,-214.5],rank:0,face:-Math.PI/2,pose:'hq-seated',line:'My watch starts after supper.'},
 {id:'off-duty-east',role:'Off-duty Marine',u:-84.8,v:-211.5,post:[-88,-211.5],rank:0,face:Math.PI/2,pose:'hq-seated',line:'The wind has been odd all week.'},
 {id:'sleeper',role:'Sleeping Marine',u:-122.2,v:-187.4,post:[-117.5,-187.4],rank:0,face:0,pose:'hq-sleep',line:'Mmm… five more minutes.'},
 {id:'chart-officer',role:'Chart officer and clerk',u:99.5,v:-216.8,post:[99.5,-216.8],rank:2,face:-Math.PI/2,line:'The chart records only what we know.'},
 {id:'armourer',role:'Armourer',u:119.5,v:-216.8,post:[119.5,-216.8],rank:1,face:Math.PI/2,line:'Nothing leaves the rack without payment.'}
].map(r=>Object.freeze({...r,post:Object.freeze(r.post)})));
const stations=Object.freeze([
 Object.freeze({id:'rack',u:120.5,v:-210,label:'Inspect the armoury rack',rank:0}),
 Object.freeze({id:'chart',u:90,v:-206,label:'Consult the chart table'})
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
  posts, residents, stations, entryPoints, alarm,
  wantedCaptain, entryDecision, alarmFor
});

if(typeof module!=='undefined') module.exports=rules;
if(typeof window!=='undefined') window.marineHQGuards=rules;
