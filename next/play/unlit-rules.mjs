// V8 · The Unlit. A graph of lit lamps and dark passages. Serializable, no rendering or story hooks.
export const UNLIT=Object.freeze({walkSeconds:1.15,drinkSeconds:1.2,lampHP:3});
const ID=x=>typeof x==='string'&&x.length>0&&x.length<=80;
const nsec=dt=>Number.isFinite(dt)&&dt>0?Math.min(120,dt):0;
const clamp=x=>Math.max(0,Math.min(1,x));
const has=(a,x)=>a.includes(x);
function component(s,id){const seen=new Set([id]),q=[id];for(let i=0;i<q.length;i++)for(const v of s.edges[q[i]])if(!seen.has(v)){seen.add(v);q.push(v)}return q}
function neighbors(s){return s.edges[s.at]}
export const darkRoads=s=>s&&!s.result&&!has(s.lit,s.at)?neighbors(s).filter(x=>!has(s.lit,x)):[];
const caught=s=>darkRoads(s).length===0;
function reset(s){s.move=null;s.phaseTime=0;s.state=caught(s)?'caught':'walk'}
function lose(s,id){const p=s.pages[id];if(p&&!has(s.lost,p))s.lost.push(p)}
export function startUnlit({lamps,links,start,initialDark=[]}={}){
 if(!Array.isArray(lamps)||lamps.length<3||lamps.length>128||!Array.isArray(links)||!Array.isArray(initialDark))return null;
 const ids=lamps.map(l=>l?.id);
 if(!ids.every(ID)||new Set(ids).size!==ids.length||!has(ids,start)||ids.some(x=>['__proto__','prototype','constructor'].includes(x)))return null;
 const edges=Object.fromEntries(ids.map(x=>[x,[]])),pages=Object.fromEntries(lamps.map(l=>[l.id,ID(l.page)?l.page:null]));
 const occupants=Object.fromEntries(lamps.map(l=>[l.id,l.occupants??[]])),seen=new Set();
 for(const v of Object.values(occupants)){if(!Array.isArray(v)||!v.every(ID))return null;for(const i of v){if(seen.has(i))return null;seen.add(i)}}
 for(const i of ids)occupants[i]=[...occupants[i]];
 for(const pair of links){if(!Array.isArray(pair)||pair.length!==2||!pair.every(x=>has(ids,x))||pair[0]===pair[1])return null;const [a,b]=pair;if(!has(edges[a],b)){edges[a].push(b);edges[b].push(a)}}
 const dark=[...new Set([start,...initialDark])];if(!dark.every(x=>has(ids,x)))return null;
 const s={version:1,kind:'unlit',ids,edges,pages,occupants,lit:ids.filter(x=>!has(dark,x)),at:start,move:null,phaseTime:0, state:'walk',lost:[],restored:[],hp:UNLIT.lampHP,result:null};
 // Keep at least one relighting source in every component; no impossible all-dark puzzle.
 if(ids.some(id=>!component(s,id).some(x=>has(s.lit,x))))return null;
 dark.forEach(id=>lose(s,id));reset(s);return s
}
// Visibility is derived, never destructive. Actual entity data belongs to the world adapter.
export function unlitHidden(s){
 if(!s||s.result)return [];
 return s.ids.filter(x=>!has(s.lit,x)).flatMap(x=>s.occupants?.[x]||[])
}
export function walkUnlit(s,to){
 if(!s||s.result||s.move||!has(darkRoads(s),to))return false;
 s.move={from:s.at,to};s.phaseTime=0;s.state='walk';return true
}
export function drinkUnlit(s,to){
 if(!s||s.result||s.move||caught(s)||!has(neighbors(s),to)||!has(s.lit,to))return false;
 if(component(s,to).filter(x=>has(s.lit,x)).length<=1)return false;
 s.move={from:s.at,to};s.phaseTime=0;s.state='drink';return true
}
export function relightUnlit(s,id){
 if(!s||s.result||!has(s.ids,id)||has(s.lit,id)||!s.edges[id].some(x=>has(s.lit,x)))return false;
 const escape=id===s.at?darkRoads(s)[0]:null;
 s.lit.push(id);
 if(escape){s.at=escape;reset(s);return true;} // flame pushes him through a still-open dark road
 if(s.move&&(id===s.at||s.state==='walk'&&id===s.move.to)||caught(s))reset(s);
 else if(!s.move)reset(s);
 return true
}
export function tickUnlit(s,dt){
 if(!s||s.result||!s.move)return [];
 const dur=s.state==='drink'?UNLIT.drinkSeconds:UNLIT.walkSeconds;s.phaseTime=Math.min(dur,s.phaseTime+nsec(dt));
 if(s.phaseTime<dur-1e-8)return [];
 const {to}=s.move,events=[];
 if(s.state==='drink'&&!caught(s)&&has(s.lit,to)&&component(s,to).filter(x=>has(s.lit,x)).length>1){
  s.lit=s.lit.filter(x=>x!==to);lose(s,to);events.push({type:'drunk',id:to,page:s.pages[to],hidden:[...(s.occupants?.[to]||[])]})
 }else if(s.state==='walk'&&has(darkRoads(s),to)){s.at=to;events.push({type:'arrival',id:to})}
 reset(s);return events
}
export function strikeUnlit(s,damage){
 if(!s||s.result||!caught(s)||!Number.isFinite(damage)||damage<=0)return {hit:false};
 s.hp=Math.max(0,s.hp-damage);
 if(!s.hp){s.result='lampBroken';s.state='caught';s.move=null;s.phaseTime=0;s.lit=[...s.ids];s.restored=[...s.lost];s.lost=[];return {hit:true,broken:true,restore:[...s.restored]}}
 return {hit:true,broken:false}
}
export function unlitCue(s){
 const kind=s?.state||'caught',d=kind==='drink'?UNLIT.drinkSeconds:UNLIT.walkSeconds;
 return {kind,phase:s?.move?clamp(s.phaseTime/d):0,lamps:s?s.lit.length/s.ids.length:1,from:s?.at??null,to:s?.move?.to??null,vulnerable:!!s&&!s.result&&caught(s)}
}
