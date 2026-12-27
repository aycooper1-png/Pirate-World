// Boarding with the real wheel: ramming doesn't count, sailing along does; into her hold and out again. SHOTS=folder. next/ served on 8765.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,n,i='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+i)};
for(const look of (process.env.LOOKS||'painted,real').split(',')){const p=await b.newPage({viewport:look==='painted'?{width:844,height:390}:{width:390,height:844},hasTouch:true,isMobile:true});p.on('pageerror',e=>say(false,'page error',e.message));
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.marine.v1',JSON.stringify({v:1,name:'Wren',side:'marine',chapter:99,rank:1,arc:{ch:3,i:5,flags:{}}}))});
await p.goto('http://localhost:8765/?voyage=marine&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on,{},{timeout:60000});
await p.evaluate(()=>{const P=Play;P.fade=m=>m();$('tip').hidden=true;window.ct=2e4;for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;
 window.F=(n,see)=>{for(let i=0;i<n;i++){ct+=33.4;P.safe=9;if(P.talking){P.ui.next(true);continue}if(see)frame(ct);else{step(1/30,ct);P.tick(1/30,ct)}}};
 window.SET=()=>{const w=P.isle('Lark Quay');P.tale.leave();P.save.arc={ch:3,i:P.arcs.marine[3].steps.findIndex(s=>s.do==='board'),flags:{}};P.ashore(w);P.tale.land(w);F(3);const s=P.tale.current.step;P.sea.clear();const x=s.goal.x,z=s.goal.z,a=Math.atan2(x-w.x,z-w.y);player.x=x+Math.sin(a+.5)*300;player.y=z+Math.cos(a+.5)*300;Object.assign(P.ship,{x:player.x,y:player.y,aboard:true,gangway:null,speed:0});P.helm.sail=1;return s};
 window.GO=(s,side,n,see)=>{let k=0;while(k++<n&&P.tale.current?.step===s&&!P.cave){const h=s.prey()||s.goal,hx=h.x,hz=h.z;if(!h.px){h.px=hx;h.pz=hz}const vx=(hx-h.px)*30,vz=(hz-h.pz)*30;h.px=hx;h.pz=hz;const l=Math.hypot(vx,vz)||1,d=P.far(hx,hz),lead=side?Math.min(2.2,d/170):0,tx=hx+vx*lead+(side?-vz/l*34+vx/l*(d<110?70:0):0),tz=hz+vz*lead+(side?vx/l*34+vz/l*(d<110?70:0):0),a=Math.atan2(tx-player.x,-(tz-player.y))-yaw,pw=side&&d<75?.72:1;priorInput=null;dx=Math.sin(a)*pw;dy=-Math.cos(a)*pw;F(1,see);dx=dy=0}return k}});

const initial=await p.evaluate(()=>{const s=SET();const k=GO(s,1,3600);F(2,1);return {secs:k/30,boarded:!!Play.cave?.plan?.boarding,step:Play.tale.current?.def?.do,rooms:Play.cave?.rooms?.length,water:!!vista.stage.below?.water}});
assert(initial.boarded&&initial.step==='fight'&&initial.rooms===6&&initial.water,JSON.stringify(initial));
await p.evaluate(()=>{const P=Play;window.shoreMove=(x,z,n=220,r=.7)=>{for(let k=0;k<n;k++){const q=P.me(),u=x-q.x,v=z-q.z,d=Math.hypot(u,v);if(d<r)break;yaw=Math.atan2(u,-v);priorInput=null;dx=0;dy=-Math.min(.9,d*.65);F(1)}dy=0;F(1,1);return P.me()};
 window.closeFoe=()=>{const f=P.foes.find(a=>a.group==='step');if(!f)return null;for(let i=0;i<70;i++){const m=P.me(),u=f.x-m.x,v=f.z-m.z,d=Math.hypot(u,v);if(d<4.4||!P.foes.includes(f))break;yaw=Math.atan2(u,-v);priorInput=null;dy=-.7;dx=0;F(1)}dy=0;const m=P.me();dir=Math.atan2(f.z-m.z,f.x-m.x);yaw=Math.atan2(f.x-m.x,-(f.z-m.z));F(1,1);return {d:P.far(f.x,f.z),hp:f.hp,kind:f.kind}}});
const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/enemy-deck-'+look+'-'+n+'.jpg',quality:86,timeout:90000})};
const hit=async()=>{const r=await p.locator('#hit').boundingBox();assert(r);await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.evaluate(()=>F(24,0))};
const walkingTo=async(x,z,r=1)=>{const m=await p.evaluate(([x,z,r])=>shoreMove(x,z,240,r),[x,z,r]);assert(Math.hypot(m.x-x,m.z-z)<r+1,JSON.stringify({x,z,m}));};
await shot('arrive');
const tap=async id=>{const r=await p.locator(id).boundingBox();assert(r,id+' visible');await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
await p.keyboard.down('r');await p.evaluate(()=>F(8,1));assert(await p.evaluate(()=>!!Play.cutlassGuard()));await p.keyboard.up('r');await p.evaluate(()=>F(3,1));
await p.evaluate(()=>{dir=Math.PI/2;yaw=Math.PI;priorInput=null;dx=0;dy=-1});await tap('#roll');assert(await p.evaluate(()=>!!Play.dodge));const beforeRoll=await p.evaluate(()=>Play.me());await p.evaluate(()=>{dy=0;F(16,1)});const afterRoll=await p.evaluate(()=>Play.me());assert(Math.hypot(afterRoll.x-beforeRoll.x,afterRoll.z-beforeRoll.z)>2);assert(!(await p.evaluate(()=>Play.cave.solid(Play.me().x,Play.me().z))));
await p.evaluate(()=>F(12,1));await tap('#jump');await p.evaluate(()=>F(5,1));assert(await p.evaluate(()=>jumpHeight()>.3));await p.evaluate(()=>F(45,1));
await walkingTo(20,19,2);
const fight=async(n)=>{let total=0,attacks=0;for(let i=0;i<65;i++){
 const q=await p.evaluate(()=>closeFoe());if(!q)break;const before=await p.evaluate(()=>Play.foes.filter(f=>f.group==='step').reduce((a,f)=>a+f.hp,0));if(q.d>8)continue;
 await hit();const after=await p.evaluate(()=>Play.foes.filter(f=>f.group==='step').reduce((a,f)=>a+f.hp,0));if(after<before){total+=before-after;attacks++;if(attacks===1){await p.evaluate(()=>F(1,1));await shot(n+'-hit')}}
 }
 const left=await p.evaluate(()=>Play.foes.filter(f=>f.group==='step').length);
 assert(total>0&&left===0,JSON.stringify({n,total,attacks,left}));return {total,attacks}
};
const guards=await fight('guards');await p.evaluate(()=>F(4,1));assert.equal(await p.evaluate(()=>Play.tale.current?.def?.do),'find');
// Navigate to both sides around the mast, collecting the actual documents by proximity.
await walkingTo(10.5,40,2);await p.evaluate(()=>F(3,1));await shot('first-book');
await walkingTo(29.5,40,2);await p.evaluate(()=>F(3,1));assert.equal(await p.evaluate(()=>Play.tale.current?.def?.do),'fight');await shot('second-book');
await walkingTo(20,47,2);const boss=await fight('captain');await p.evaluate(()=>F(10,1));const done=await p.evaluate(()=>({cave:!!Play.cave,ship:Play.ship.aboard,step:Play.tale.current?.def?.do,arc:Play.save.arc.i}));
assert(!done.cave&&done.ship&&done.arc>=5,JSON.stringify(done));
say(true,look+': guard, roll, jump, live touch strikes, two books, boss, return to ship',JSON.stringify({guards,boss,done}));await p.close()}
await b.close();process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
