// 104 draft layout — surveyed existing Copperlight coast. No new settlement
// characters or quest. u is east, v is seaward, all distances in game metres.
// The standard Copperlight public harbour is unchanged; this is a separate,
// physically closed military basin. All drawing and future collision must use
// the same rects, not silently add a second outline.
const HQ=Object.freeze({island:11,x:-4170,shore:-3630,sign:-1,name:'Marine Headquarters'});
const walls=Object.freeze([
 // Continuous breakwaters run into dry ground at the head of the harbour.
 [-151,96,18,374,'breakwater'],[151,96,18,374,'breakwater'],
 [-96,278,110,18,'sea-wall'],[96,278,110,18,'sea-wall'],
 [0,278,82,18,'closed-gate'],
 // Dry compound. The land-side road entrance is kept 30 m wide.
 [-151,-177,12,174,'curtain'],[151,-177,12,174,'curtain'],
 [-83,-264,136,12,'curtain'],[83,-264,136,12,'curtain'],
 [-67,-147,52,52,'arsenal'],[67,-147,52,52,'stores'],
 [-86,-216,72,42,'command-wing'],[86,-216,72,42,'command-wing']
].map(Object.freeze));
const towers=Object.freeze([[-151,278,17,32],[151,278,17,32],[-49,278,14,29],[49,278,14,29],[-151,-264,16,33],[151,-264,16,33]].map(Object.freeze));
// The landmark stands on a command wing, not across the central road.
const keep=Object.freeze([-86,-216,38,36,92]); // u, v, width, depth, height
const piers=Object.freeze([[-81,43,22,216],[81,43,22,216]].map(Object.freeze));
const courts=Object.freeze([[0,-209,32,100],[0,-120,100,44]].map(Object.freeze));
function local(x,z,b){return [x-b.x-HQ.x,(z-b.y-HQ.shore)*HQ.sign]}
function navySolid(u,v,r=0,gateOpen=false){return walls.some(([x,z,w,d,kind])=>!(gateOpen&&kind==='closed-gate')&&Math.abs(u-x)<=w/2+r&&Math.abs(v-z)<=d/2+r)||towers.some(([x,z,rad])=>Math.hypot(u-x,v-z)<=rad+r)}
// Exit bias is deliberate: someone already inside, even after teleport or old
// save, can leave. An approaching stranger still meets the shut gate. A craft
// which has entered the opening can continue outward until the stern is clear.
function exitGateOpen(a,b,r=0){
 return b.v>=a.v&&a.v>=30&&a.v<=287+r&&Math.abs(a.u)<=41-r&&Math.abs(b.u)<=41-r
}
function hullSolid(u,v,r=0,gateOpen=false){
 return navySolid(u,v,r,gateOpen)||piers.some(([x,z,w,d])=>Math.abs(u-x)<=w/2+r&&Math.abs(v-z)<=d/2+r)
}
// Sweep at <=1m increments so a low frame-rate crossing can't skip a wall.
function hullPath(a,b,r=0,open=exitGateOpen(a,b,r)){
 const n=Math.max(1,Math.ceil(Math.hypot(b.u-a.u,b.v-a.v)));
 for(let i=0;i<=n;i++){const t=i/n;if(hullSolid(a.u+(b.u-a.u)*t,a.v+(b.v-a.v)*t,r,open))return false}
 return true
}
function basin(u,v){return Math.abs(u)<142&&v>30&&v<269}
// Minimal route used by the rough-block pass.  It stays in the open central
// road, skirts the command/store blocks, then reaches the east quay.  These
// are player-foot coordinates (not ship hull coordinates): piers are
// intentionally walkable even though they remain hull-blocking.
const roughWalkRoute=Object.freeze([
 {name:'inside-gate',u:0,v:180},
 {name:'lower-court',u:0,v:-120},
 {name:'hall-approach',u:0,v:-180},
 {name:'wall-overlook',u:135,v:-180},
 {name:'wall-side',u:135,v:140},
 {name:'east-quay',u:81,v:140}
].map(Object.freeze));
function roughWalkPathClear(route=roughWalkRoute,r=.8){
 for(let j=1;j<route.length;j++){
  const a=route[j-1],b=route[j],n=Math.max(1,Math.ceil(Math.hypot(b.u-a.u,b.v-a.v)));
  for(let i=0;i<=n;i++){const t=i/n;if(navySolid(a.u+(b.u-a.u)*t,a.v+(b.v-a.v)*t,r,false))return false}
 }
 return true
}
const layout={HQ,walls,towers,piers,courts,keep,navySolid,hullSolid,hullPath,exitGateOpen,basin,local,roughWalkRoute,roughWalkPathClear};
if(typeof module!=='undefined')module.exports=layout;
if(typeof window!=='undefined')window.pirateMarineHQ=layout;
