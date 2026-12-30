// 104 draft layout — surveyed existing Copperlight coast. No new settlement
// characters or quest. u is east, v is seaward, all distances in game metres.
// The standard Copperlight public harbour is unchanged; this is a separate,
// physically closed military basin. All drawing and future collision must use
// the same rects, not silently add a second outline.
const HQ=Object.freeze({island:11,x:-4170,shore:-3630,sign:-1,name:'Marine Headquarters'});
const walls=Object.freeze([
 // Continuous breakwaters run into dry ground at the head of the harbour.
 [-151,96,18,374,'breakwater'],[151,96,18,374,'breakwater'],
 [-94,278,132,18,'sea-wall'],[94,278,132,18,'sea-wall'],
 [0,278,56,18,'closed-gate'],
 // Dry compound. The land-side road entrance is kept 30 m wide.
 [-151,-177,12,174,'curtain'],[151,-177,12,174,'curtain'],
 [-83,-264,136,12,'curtain'],[83,-264,136,12,'curtain'],
 [-67,-147,52,52,'arsenal'],[67,-147,52,52,'stores'],
 [-86,-216,72,42,'command-wing'],[86,-216,72,42,'command-wing']
].map(Object.freeze));
const towers=Object.freeze([[-151,278,17,32],[151,278,17,32],[-36,278,14,29],[36,278,14,29],[-151,-264,16,33],[151,-264,16,33]].map(Object.freeze));
const piers=Object.freeze([[-81,43,22,216],[81,43,22,216]].map(Object.freeze));
const courts=Object.freeze([[0,-209,32,100],[0,-120,100,44]].map(Object.freeze));
function local(x,z,b){return [x-b.x-HQ.x,(z-b.y-HQ.shore)*HQ.sign]}
function navySolid(u,v,r=0){return walls.some(([x,z,w,d])=>Math.abs(u-x)<=w/2+r&&Math.abs(v-z)<=d/2+r)||towers.some(([x,z,rad])=>Math.hypot(u-x,v-z)<=rad+r)}
function basin(u,v){return Math.abs(u)<142&&v>30&&v<269}
if(typeof module!=='undefined')module.exports={HQ,walls,towers,piers,courts,navySolid,basin,local};
