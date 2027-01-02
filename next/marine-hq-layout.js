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
 [-116,-107,36,18,'stores'],[116,-107,36,18,'stores'],
 [-100,-204,56,46,'command-wing'],[100,-204,56,46,'command-wing']
].map(Object.freeze));
const towers=Object.freeze([[-151,278,17,20],[151,278,17,20],[-49,278,14,32],[49,278,14,32],[-151,-264,16,28],[151,-264,16,28]].map(Object.freeze));
// 171 · The signal tower rides on the crossing of the great hall: nothing of it stands in the way below.
const keep=Object.freeze([0,-200,24,24,176]); // u, v, width, depth, height
const piers=Object.freeze([[-81,43,22,216],[81,43,22,216]].map(Object.freeze));
const courts=Object.freeze([[0,-209,32,100],[0,-112,100,30]].map(Object.freeze));
// 171 · What you can walk on, as absolute heights. One height for every place: no floor lies over another one.
// Yard 7, upper terrace 23, wall walk 33, sea wall 20, gatehouse 32. You get from one to the next on stairs, never by a button.
const Y=Object.freeze({yard:7,terrace:23,wall:33,sea:20,gate:32});
const hall=Object.freeze({u:0,v:-200,w:92,d:52,door:8,wall:3,eaves:45});
// along: 'v' or 'u' (then |u|); from -> to is the way up.
const stairs=Object.freeze([
 {name:'grand',a0:0,a1:24,from:-96,to:-128,y0:Y.yard,y1:Y.terrace,n:14,kind:'stair'},
 {name:'road',a0:0,a1:15,from:-258,to:-234,y0:Y.yard,y1:Y.terrace,n:14,kind:'stair'},
 {name:'wall',a0:136,a1:145,from:-218,to:-184,y0:Y.terrace,y1:Y.wall,n:9,kind:'stair'},
 {name:'harbour',a0:142,a1:160,from:-44,to:-90,y0:Y.sea,y1:Y.wall,n:11,kind:'wall'}
].map(Object.freeze));
const gateRise=Object.freeze({v0:269,v1:287,from:88,to:66,y0:Y.sea,y1:Y.gate,n:10});
const climb=(t,s)=>s.y0+(s.y1-s.y0)*Math.min(s.n-1,Math.max(0,Math.floor(t*s.n)))/s.n;
function deck(u,v){
 const a=Math.abs(u);if(a>168||v<-281||v>296)return null;
 const wall=y=>({y,kind:'wall'}),floor=(y,kind='terrace')=>({y,kind});
 if(Math.hypot(a-151,v-278)<=15.5)return wall(Y.sea);
 if(Math.hypot(a-49,v-278)<=12.5)return wall(Y.gate);
 if(Math.hypot(a-151,v+264)<=14.5)return wall(Y.wall);
 if(Math.abs(v-278)<=9&&a<=151)return wall(a<=gateRise.to?Y.gate:a<gateRise.from?climb((gateRise.from-a)/(gateRise.from-gateRise.to),gateRise):Y.sea);
 for(const s of stairs)if(a>=s.a0&&a<=s.a1&&(v-s.from)*(v-s.to)<=0)return {y:climb((v-s.from)/(s.to-s.from),s),kind:s.kind};
 if(Math.abs(a-151)<=9&&v>-44&&v<=283)return wall(Y.sea);
 if(Math.abs(a-151)<=6&&v>=-264&&v<=-90)return wall(Y.wall);
 if(Math.abs(v+264)<=6&&a>=15&&a<=151)return wall(Y.wall);
 if(a>=136&&a<=145&&v>-184&&v<=-172)return floor(Y.wall,'stair');
 if(a<=145&&v>=-258&&v<=-128)return floor(Y.terrace);
 return null
}
// Things that stand on the decks: [u, v, width, depth] or [u, v, radius].
// 197 · The two wings are houses you walk into: a front door to the terrace, a side door to the hall, two rooms each.
// West: the mess with its hearth, and the bunks. East: the chart room, and the armoury. a = |u|.
const wing=Object.freeze({u:100,v:-204,w:56,d:46,wall:2.6,door:4,high:20,split:110});
const furniture=Object.freeze([
 // [side, kind, a, v, size along u, size along v]
 [-1,'hearth',91,-223,11,3.6],[-1,'table',82,-213,3.4,10],[-1,'table',100,-213,3.4,10],
 [-1,'bench',79.2,-213,1.2,9],[-1,'bench',84.8,-213,1.2,9],[-1,'bench',97.2,-213,1.2,9],[-1,'bench',102.8,-213,1.2,9],
 [-1,'counter',83,-186.6,13,2.6],[-1,'barrel',76.6,-191.4,2.4,2.4],[-1,'barrel',76.4,-194.4,2.4,2.4],
 [-1,'bunk',122.2,-220.5,6,4],[-1,'bunk',122.2,-213,6,4],[-1,'bunk',122.2,-195,6,4],[-1,'bunk',122.2,-187.4,6,4],[-1,'chest',113.4,-222,3,2],[-1,'chest',113.4,-186,3,2],
 [1,'chart',90,-212,15,8],[1,'shelf',86,-223.6,18,2],[1,'shelf',103,-223.6,9,2],[1,'desk',83,-188,8,3.4],[1,'stool',83,-191.6,1.4,1.4],[1,'globe',105,-214,2.6,2.6],
 [1,'rack',124.2,-216,2,15],[1,'rack',124.2,-192,2,15],[1,'armour',113.6,-221.6,2.2,2.2],[1,'armour',113.6,-217,2.2,2.2],[1,'chest',114,-186,3.2,2.2],[1,'barrel',113.2,-190,2.4,2.4]
].map(Object.freeze));
const onDeck=[];
for(const k of [-1,1]){const {u,v,w,d,wall:t,door:g,split}=wing,hw=w/2,hd=d/2;
 onDeck.push([k*u,v-hd+t/2,w,t],[k*(u+hw-t/2),v,t,d]);
 for(const s of [-1,1])onDeck.push([k*u+s*(g+(hw-g)/2),v+hd-t/2,hw-g,t],[k*(u-hw+t/2),v+s*(g+(hd-g)/2),t,hd-g],[k*split,v+s*(g+(hd-g)/2),t,hd-g])
}
for(const [k,,a,v,w,d] of furniture)onDeck.push([k*a,v,w,d]);
for(const k of [-1,1]){
 onDeck.push([k*(hall.w/2-hall.wall/2),hall.v,hall.wall,hall.d]);
 for(const e of [-1,1])onDeck.push([k*(hall.door+(hall.w/2-hall.door)/2),hall.v+e*(hall.d/2-hall.wall/2),hall.w/2-hall.door,hall.wall]);
 for(const v of [-189,-211])for(const u of [13,26,37])onDeck.push([k*u,v,u===13?2.3:1.4]);
 onDeck.push([k*26,-200,9,4.5],[k*34,-150,3]);
 for(const u of [40,62,84,106,128])onDeck.push([k*u,-131.5,2.6]);
 for(const u of [100,117,133])onDeck.push([k*u,283,2.5]);
 for(const v of [60,120,180,232])onDeck.push([k*156,v,2.5]);
 onDeck.push([k*157.5,284.5,5.6]);for(const x of [-7.5,7.5])for(const z of [-7.5,7.5])onDeck.push([k*49+x,278+z,1.1])
}
function deckSolid(u,v,r=0){return onDeck.some(([x,z,w,d])=>d===undefined?Math.hypot(u-x,v-z)<w+r:Math.abs(u-x)<w/2+r&&Math.abs(v-z)<d/2+r)}
// Is this place a wall for somebody who stands at (fu, fv)? Wall tops are floor for those up there, stone for everybody else.
function stone(u,v,r,fu,fv){
 if(deckSolid(u,v,r)&&deck(u,v))return true;
 const here=deck(fu,fv),up=here?.kind==='wall'||here?.kind==='stair'&&here.y>Y.terrace;
 for(const [x,z] of r?[[0,0],[r,0],[-r,0],[0,r],[0,-r]]:[[0,0]]){
  const q=deck(u+x,v+z);if(!q){if(walls.some(([a,c,w,d,k])=>['stores','closed-gate'].includes(k)&&Math.abs(u+x-a)<=w/2&&Math.abs(v+z-c)<=d/2)&&!up)return true;continue}
  if(q.kind==='wall'&&!up)return true;
  if(q.kind==='terrace'&&!here)return true
 }
 return false
}
// Under which roof is this place, and which lamp lights it? null under the open sky.
const lampChart=Object.freeze({u:90,v:-204,h:10,far:62,power:230}),lampStore=Object.freeze({u:118,v:-204,h:10,far:46,power:115}),lampNave=Object.freeze({u:0,v:-200,h:15,far:80,power:270});
function indoor(u,v){const a=Math.abs(u),k=u<0?-1:1;
 if(Math.abs(a-wing.u)<wing.w/2-1&&Math.abs(v-wing.v)<wing.d/2-1){const q=a<wing.split?lampChart:lampStore;return {...q,u:k*q.u}}
 return a<hall.w/2-1&&Math.abs(v-hall.v)<hall.d/2-1?lampNave:null}
const STEP=2.25;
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
// The walk a captain can take without a button: quay, yard, grand stairs, round the hall's nave, wall stairs, wall walk, sea wall, over the gate.
const walkRoute=Object.freeze([
 {name:'quay',u:81,v:120},{name:'quay head',u:81,v:-70},{name:'yard',u:0,v:-86},{name:'foot of the grand stairs',u:0,v:-94},
 {name:'terrace',u:0,v:-140},{name:'hall door',u:0,v:-172},{name:'nave',u:0,v:-200},{name:'road door',u:0,v:-230},
 {name:'nave again',u:0,v:-200},{name:'terrace again',u:0,v:-160},
 {name:'east front door',u:100,v:-172},{name:'chart room',u:100,v:-200},{name:'armoury',u:117,v:-204},{name:'chart room again',u:100,v:-204},{name:'side door',u:64,v:-204},{name:'between hall and wing',u:60,v:-172},{name:'east terrace',u:132,v:-160},{name:'past the wing',u:132,v:-222},
 {name:'foot of the wall stairs',u:140,v:-222},{name:'wall stairs, top',u:140,v:-178},{name:'wall walk',u:151,v:-178},
 {name:'harbour stairs',u:150,v:-92},{name:'sea wall',u:148,v:-30},{name:'sea bastion',u:148,v:276},{name:'over the gate',u:0,v:275},{name:'west bastion',u:-148,v:276}
].map(Object.freeze));
const levelAt=(u,v)=>{const q=deck(u,v);if(q)return q.y;if(piers.some(([x,z,w,d])=>Math.abs(u-x)<=w/2&&Math.abs(v-z)<=d/2))return 2.45;const t=Math.max(0,Math.min(1,(-v-40)/60));return 2.45+4.55*t*t*(3-2*t)};
function walkClear(route=walkRoute,r=.8){
 for(let j=1;j<route.length;j++){const a=route[j-1],b=route[j],n=Math.max(1,Math.ceil(Math.hypot(b.u-a.u,b.v-a.v)/.4));let y=levelAt(a.u,a.v);
  for(let i=0;i<=n;i++){const t=i/n,u=a.u+(b.u-a.u)*t,v=a.v+(b.v-a.v)*t,h=levelAt(u,v);if(Math.abs(h-y)>STEP||deckSolid(u,v,r)&&deck(u,v))return {from:a.name,to:b.name,u,v,y,h};y=h}}
 return true
}
const layout={HQ,walls,towers,piers,courts,keep,navySolid,hullSolid,hullPath,exitGateOpen,basin,local,Y,hall,stairs,gateRise,climb,deck,wing,furniture,indoor,onDeck,deckSolid,stone,STEP,walkRoute,levelAt,walkClear};
if(typeof module!=='undefined')module.exports=layout;
if(typeof window!=='undefined')window.pirateMarineHQ=layout;
