// 088 · V10 placement gate only, no spawning hooks or art. Authoritative site safety supplied by adapter.
export const STOOP=Object.freeze({firstHour:3600,maxActive:2,checkSeconds:25,afterEncounter:120,childRadius:45,litTownRadius:60,lampRadius:18,minDistance:19,maxDistance:58,darkness:.75,chance:.25});
const kinds=['stooplong','stoopheavy','stoopback'];
const id=x=>typeof x==='string'&&x.length>0&&x.length<=80;
const room=(d,r)=>(Number.isFinite(d)||d===Infinity)&&d>=r;
const rand=r=>Number.isFinite(r)?Math.max(0,Math.min(1-Number.EPSILON,r)):1-Number.EPSILON;
const eligiblePlayer=c=>!!c&&Number.isFinite(c.voyageSeconds)&&c.voyageSeconds>=STOOP.firstHour&&c.dark===true&&c.onLand===true&&c.inLitTown===false&&c.safe===false&&room(c.childDistance,STOOP.childRadius)&&room(c.litTownDistance,STOOP.litTownRadius)&&room(c.lampDistance,STOOP.lampRadius);
export function stoopedSiteOK(p){
 return !!p&&id(p.id)&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Number.isFinite(p.distance)&&p.distance>=STOOP.minDistance&&p.distance<=STOOP.maxDistance&&p.land===true&&p.clear===true&&p.inLitTown===false&&Number.isFinite(p.darkness)&&p.darkness>=STOOP.darkness&&room(p.childDistance,STOOP.childRadius)&&room(p.litTownDistance,STOOP.litTownRadius)&&room(p.lampDistance,STOOP.lampRadius)
}
export function startStooped(){return {version:1,kind:'stoopedPlacement',wait:STOOP.checkSeconds,active:[],serial:0}}
export function tickStooped(s,dt,c,sites=[],rolls=[]){
 if(!s)return [];
 const events=[],t=Number.isFinite(dt)&&dt>0?Math.min(dt,60):0;
 // Missing safety data means no new encounter and active hazards leave.
 if(!eligiblePlayer(c)){
  if(s.active.length)events.push({type:'leave',ids:s.active.map(a=>a.id)});
  s.active=[];s.wait=Math.max(s.wait,STOOP.checkSeconds);return events
 }
 // Adapter supplies current safety for each live monster, not just its initial spawn spot.
 if(s.active.length){
  const live=Array.isArray(c.active)?c.active:[];
  const safe=a=>{const p=live.find(p=>p.id===a.id);return p&&p.present===true&&p.dark===true&&p.inLitTown===false&&room(p.childDistance,STOOP.childRadius)&&room(p.litTownDistance,STOOP.litTownRadius)&&room(p.lampDistance,STOOP.lampRadius)};
  const gone=s.active.filter(a=>!safe(a)).map(a=>a.id);
  if(gone.length)events.push({type:'leave',ids:gone});
  s.active=s.active.filter(safe);
  // No reinforcements while one is present; at most one encounter per cooldown.
  s.wait=STOOP.afterEncounter;if(s.active.length||gone.length)return events;
 }
 s.wait=Math.max(0,s.wait-t);if(s.wait>0)return events;s.wait=STOOP.checkSeconds;
 if(rand(rolls[0])>=STOOP.chance||!Array.isArray(sites))return events;
 const unique=new Map();for(const p of sites)if(stoopedSiteOK(p)&&!unique.has(p.id))unique.set(p.id,p);
 const choices=[...unique.values()].sort((a,b)=>a.id.localeCompare(b.id));
 if(!choices.length)return events;
 const count=rand(rolls[1])<.25?2:1;
 for(let i=0;i<count&&choices.length;i++){
  const p=choices.splice(Math.floor(rand(rolls[2+i])*choices.length),1)[0];
  const actor={id:'stooped-'+(++s.serial),kind:kinds[Math.floor(rand(rolls[4+i])*kinds.length)],x:p.x,z:p.z,site:p.id};
  s.active.push(actor);events.push({type:'spawn',actor:{...actor}});
  // Keep the pair visually separated, not on the same footprint.
  for(let j=choices.length;j--;)if(Math.hypot(choices[j].x-p.x,choices[j].z-p.z)<8)choices.splice(j,1)
 }
 s.wait=STOOP.afterEncounter;return events
}
export function finishStooped(s,id){if(!s)return false;const n=s.active.length;s.active=s.active.filter(a=>a.id!==id);if(s.active.length<n){s.wait=STOOP.afterEncounter;return true}return false}
