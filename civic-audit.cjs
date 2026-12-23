// Run with Node 24 from a checkout containing Three.js.
// Compare with an earlier checkout by passing its directory. Only run trusted source.
// Read actual procedural placement code in a private scope, recording each
// building call before the renderer merges its geometry into a single mesh.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const base=process.argv[2]==="--sample"?path.resolve(process.argv[3]):__dirname;
const src=name=>fs.readFileSync(path.join(base,name+'.js'),'utf8');
const mod=name=>require(path.join(base,name+'.js'));
const {worlds,coastDistance,roadDistance,planRoads,rand}=new Function('Path2D',src('seas')+';return {worlds,coastDistance,roadDistance,planRoads,rand}')(class{lineTo(){}closePath(){}});
Object.assign(global,{coastDistance,roadDistance});
const terrain=src('scenery');
function section(a,b){
 const i=terrain.indexOf(a),j=terrain.indexOf(b,i);
 assert(i>=0&&j>i,'Renderer changed, review civic sampler');
 return terrain.slice(i,j)
}
const elevation=new Function('realm','coastDistance',
 'const {sin,cos,sqrt,hypot,atan2,pow,abs,max,min,PI}=Math;'+
 section('const smooth=t=>','// Neighboring sections')+';return elevation')(mod('realms').realm,coastDistance);
class Batch{
 constructor(){this.blocks=[];this.lots=[]}
 part(){}bar(){}tri(){}
}
function building(B,b,x,y,z,yaw,k,detail,civic=false,role='house'){
 assert.ok([x,y,z,yaw,k].every(Number.isFinite));
 B.lots.push({x,z,y,yaw,k,civic,role})
}
const scope={...mod('heritage'),...mod('waterfront'),Batch,rand,elevation,building,coastDistance,roadDistance,
 dial(){},alienMonument(){},wonder:()=>true,monument(){},wonderSite(){},plaza(){}};
for(const [file,names] of [['settlements','settlement,wardBuildings'],['districts','buildDistrict']]){
 const body=src(file).replace(/^import .*$/gm,'').replace(/export function /g,'function ');
 Object.assign(scope,new Function(...Object.keys(scope),body+'; return {'+names+'}')( ...Object.values(scope)))
}
const district=new Function(...Object.keys(scope),section('function district(b,s,i,detail)','const m=B.finish(scenery);m.userData.blocks')+'return B} return district')(...Object.values(scope));
const islands=worlds.filter(b=>b.type!=='ridge');
function examine(b){
 planRoads(b);
 const at=(x,z)=>elevation(b,x,z),lots=[],count={},flags=[];
 let gates=true;
 for(const [i,s] of b.districts.entries()){
  const B=district(b,s,i,true);
  count[s.kind]=(count[s.kind]||0)+B.lots.length;
  lots.push(...B.lots.map(l=>({...l,site:s.kind})));
  if(s.kind==='capital')gates=!B.blocks.some(([x,z,r])=>Math.abs(x-s.x)<r&&z>s.z-60);
 }
 let slopes=0,wet=0,clashes=0,blocked=0,steep=0,length=0;
 for(const [i,{x,z,y,yaw,k}] of lots.entries()){
  const co=Math.cos(yaw),si=Math.sin(yaw);
  let delta=0,dry=true;
  for(const u of [-7,7])for(const v of [-7,7]){
   const a=x+k*(u*co+v*si),c=z+k*(v*co-u*si);
   delta=Math.max(delta,Math.abs(y-at(a,c)));
   dry&&=coastDistance(b,a,c)>0
  }
  if(delta>2.7*k)slopes++;
  if(!dry)wet++;
  if(roadDistance(b,x,z)<7*k+5.5)blocked++;
  for(let j=0;j<i;j++){
   const p=lots[j];
   if(Math.hypot(x-p.x,z-p.z)<7*(k+p.k))clashes++
  }
 }
 for(const line of b.roads)for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[u,v]=line[i],L=Math.hypot(u-x,v-z);
  if(L<1e-6)continue;
  const n=Math.ceil(L/24);
  let h=at(x,z);
  for(let j=1;j<=n;j++){
   const q=at(x+(u-x)*j/n,z+(v-z)*j/n);
   if(Math.abs(q-h)>L/n*.5)steep+=L/n;
   h=q
  }
  length+=L
 }
 const towns=b.sites.filter(s=>s.kind==='town').length;
 const seat=count.capital?'Capital':count.manor?'Manor':!lots.length?'Wild':count.center>=40?'City':'Town';
 const n=lots.length;
 if(!gates)flags.push('gate');
 if(b.disconnected)flags.push('gap');
 if(wet)flags.push('wet '+wet);
 if(slopes)flags.push('tilt '+slopes);
 if(clashes)flags.push('overlap '+clashes);
 if(blocked)flags.push('edge '+blocked);
 if(n>=100&&!b.port)flags.push('landing');
 if(n>=100&&!count.farm)flags.push('supply');
 if(steep>length*.15)flags.push('grade');
 return {name:b.name,seat,extent:Math.sqrt(b.w*b.h),style:b.culture,towns,n,port:count.port||0,center:count.center||0,
  capital:count.capital||0,farm:count.farm||0,ward:count.ward||0,lanes:b.wards.length,
  halls:lots.filter(p=>p.civic).length,steep,length,slopes,wet,clashes,blocked,flags}
}
const data=islands.map(examine);
if(process.argv[2]==='--sample'){
 console.log(JSON.stringify(data));
 process.exitCode=0
}else{
 const previous=process.argv[2]&&JSON.parse(require('node:child_process').execFileSync(
  process.execPath,[__filename,'--sample',process.argv[2]],{encoding:'utf8'}));
 const prior=new Map((previous||[]).map(r=>[r.name,r]));
 const sum=(list,k)=>list.reduce((n,b)=>n+b[k],0);
 const change=(r,k)=>prior.has(r.name)?prior.get(r.name)[k]+' → '+r[k]:r[k];
 const flag=(list,k)=>list.filter(r=>r.flags.includes(k));
 const median=list=>list.map(x=>x.n).sort((a,b)=>a-b)[Math.floor(list.length/2)];
 const grade=r=>r.length?(100*r.steep/r.length).toFixed(1)+'%':'—';
 const changes=(before,current)=>previous?before+' → '+current:current;
 const lines=[
 '# Civic review of Pirate World','',
 '## Findings','',
 '| Measure | '+(previous?'Before → after':'Current')+' |','|---|---:|'
 ];
 for(const [label,measure] of [
  ['Island building calls',list=>sum(list,'n')],
  ['Market towns',list=>sum(list,'towns')],
  ['Ports',list=>list.filter(x=>x.port).length],
  ['Residential lanes',list=>sum(list,'lanes')],
  ['Steep foundations',list=>sum(list,'slopes')],
  ['Wet foundation samples',list=>sum(list,'wet')],
  ['Overlapping cores',list=>sum(list,'clashes')],
  ['Road intrusions',list=>sum(list,'blocked')],
  ['Large settlements without a port',list=>flag(list,'landing').length],
  ['Large settlements without a farm or lumber site',list=>flag(list,'supply').length],
  ['Islands flagged for steep roads',list=>flag(list,'grade').length]
 ])lines.push('| '+label+' | '+changes(previous&&measure(previous),measure(data))+' |');
 const large=data.filter(r=>r.extent>=4000),small=data.filter(r=>r.extent<2000&&r.n);
 lines.push('','Median building counts are '+median(small)+' on smaller inhabited islands and '+median(large)+' on larger islands. The split uses the geometric mean of the two island radii, under 2,000 or at least 4,000 world units. These counts measure visual scale. They cannot establish whether a fictional population could support the buildings.',
 '','## Capitals and estates','',
 'The five walled seats use a common plan with a palace, two cross streets, four residential blocks and a south gate. This gives the gate a clear purpose but makes different kingdoms resemble each other. A manor is a separate estate, not evidence of another kingdom. Political borders, food production and population are not simulated.','',
 '| Seat | Walled buildings | Other market towns | Port buildings | Farm or yard | Gate axis |',
 '|---|---:|---:|---:|---|---|');
 for(const r of data.filter(r=>r.capital))lines.push('| '+[r.name,r.capital,r.towns,change(r,'port'),r.farm?'Yes':'No',r.flags.includes('gate')?'Blocked':'Clear'].join(' | ')+' |');
 if(previous)for(const k of ['grade','supply']){
  const added=flag(data,k).filter(r=>prior.has(r.name)&&!prior.get(r.name).flags.includes(k));
  if(added.length)lines.push('','New **'+k+'** review flags on '+added.map(x=>x.name).join(', ')+'.')
 }
 lines.push('','## Island register','',
 'Buildings count detailed construction calls for homes, halls, estates, sheds and palaces. Stalls, towers, decorations and landmarks are excluded. Towns count market districts outside the center, port and fortifications. Lanes are residential branches. City means at least 40 buildings around a central landmark in the absence of a named seat. Wild indicates a landmark stop without civic buildings. Style is the renderer’s architecture key.',
 '','The test samples the four corners of a rotated 14 by 14 foundation scaled to each building. Tilt counts any corner more than 2.7 scaled units above or below its center. Wet means a corner reaches water. The overlap and road tests use an inscribed circle and a road half-width of 5.5. They can miss roof, outer wall and doorway conflicts. Gate checks use the central axis and registered collision shapes. Gap indicates a route-planning failure.',
 '','Steep is the share of mapped road length exceeding 50% grade, sampled at intervals of up to 24 units. Shared segments can be counted twice. Grade flags shares over 15% for switchback review. Supply and landing flag 100 or more structures with no dedicated farm or timber yard, or no port, respectively. Inspect trade access on these islands. These are design heuristics, not playability verdicts.',
 '','| Island | Type | Style | Towns | Buildings | Center | Port | Lanes | Tilt | Steep | Review |',
 '|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|');
 for(const r of data)lines.push('| '+[r.name,r.seat,r.style,r.towns,change(r,'n'),r.center,r.port,r.lanes,change(r,'slopes'),grade(r),r.flags.join(', ')||(r.n?'Clear':'Wild')].join(' | ')+' |');
 lines.push('','## Reproduction','',
 'Run `node civic-audit.cjs` under Node 24 with Three.js installed. For this comparison, place a checkout of commit `214ac91857ea94fbd3bac5822890d228114dbe2b` in a sibling directory named `before` and run `node civic-audit.cjs ../before > CIVIC.md`. Both checkouts need the dependency. The script executes the placement code from each checkout. Use trusted source only.');
 console.log(lines.join('\n'));
 if(data.some(r=>r.slopes||r.wet||r.clashes||r.blocked||r.flags.includes('gap')||r.flags.includes('gate')))process.exitCode=1
}
