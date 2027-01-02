'use strict';
// The open water between islands. Mostly it's beautiful. Then something moves.
{
const P=Play,A=P.sea={storm:0,slack:0,clearing:0,flash:0};let E=[],balls=[],loot=[],marks=[],n=0,reload=0,sideReload={port:0,starboard:0},event=26,smokes=[],going=[],jets=[],last='',calmFor=0,storm=null,maw=null,patch=null,first=true,ashore=1;
const kinds={
 cutter:{ship:'company',hp:5,v:158,keep:105,shot:3.1,pay:14,name:'Company cutter'},raider:{ship:'raider',hp:5,v:172,keep:85,shot:3.4,pay:18,name:'Wreckers'},
 ghost:{ship:'ghost',hp:7,v:128,keep:75,shot:3.6,pay:22,name:'A ship with nobody aboard',scary:1},crown:{ship:'crown',hp:26,v:140,keep:115,shot:2.1,volley:3,pay:90,name:'Flagship'},
 fin:{beast:'fin',hp:2,v:185,ram:1,pay:6,name:'A fin',size:1.2},serpent:{beast:'serpent',hp:9,v:165,lunge:1,pay:26,name:'Sea serpent',size:1.1,scary:1},
 arms:{beast:'arms',hp:14,v:0,slam:1,pay:38,name:'Something with arms',size:1.7,scary:1},leviathan:{beast:'leviathan',hp:34,v:150,lunge:1,slam:1,pay:120,name:'Leviathan',size:1.4,scary:1}
};
A.kinds=kinds;A.list=()=>E;
A.dismiss=enemy=>{
 if(!enemy)return;
 const attached=e=>e===enemy||e?.owner===enemy;
 E=E.filter(e=>!attached(e));
 marks=marks.filter(mark=>!attached(mark.who));
};
// The HUD and volley agree on the same legal target. Submerged or peaceful
// creatures cannot light a gun; mines retain the shorter range. Keep reload
// separate so the in-range button does not alternate with Anchor.
const bearingSide=e=>{const p=P.me(),a=P.turn(P.ship.course,Math.atan2(e.z-p.z,e.x-p.x)),q=Math.round(a/(Math.PI/2));return q===1?'starboard':q===-1?'port':null};
const shotTarget=(sector=null)=>{let best=null,bd=300;for(const e of [...E,...loot.filter(l=>l.mine)]){if(e.under||e.k?.peaceful||e.hp!=null&&e.hp<=0)continue;const d=P.far(e.x,e.z);if(d<bd&&(!e.mine||d<200)&&(!sector||bearingSide(e)===sector)){bd=d;best=e}}return {best,bd}};
A.canFire=()=>P.helmTouch?.active()?!!(shotTarget('port').best||shotTarget('starboard').best):!!shotTarget().best;
// The own cutter has exactly three actual moving muzzle meshes on each broadside (voyager.js).
A.sideState=sector=>{const count=sector==='port'||sector==='starboard'?3:0;return {count,reload:sideReload[sector]||0,ready:!!count&&(!!shotTarget(sector).best||!!P.roam)&&!(sideReload[sector]>0)}};
 // Free roam has always let the player fire a cannon for fun. With the new
 // wheel that means a genuine broadside, even when the open sea is empty.
 function roamBroadside(sector){if(!P.roam||!['port','starboard'].includes(sector))return null;const m=P.me(),a=P.ship.course+(sector==='port'?-1:1)*Math.PI/2;return {x:m.x+Math.cos(a)*175,z:m.z+Math.sin(a)*175}}
A.aimSector=null;
function cannonSolution(sector){let {best,bd}=shotTarget(sector);if(!best){best=roamBroadside(sector);bd=175}if(!best)return null;const m=P.me(),t=bd/230,lead=best.vx!=null?t*.9:0,tx=best.x+(best.vx||0)*lead,tz=best.z+(best.vz||0)*lead,own=Math.PI/2-P.ship.course,scale=globalThis.pirateDeckLayout.CUTTER.scale,sd=sector==='port'?1:-1,fx=Math.sin(own),fz=Math.cos(own),sx=Math.cos(own)*sd,sz=-Math.sin(own)*sd,tip=(P.shipyard?.fit().cannons?4.98:4.58)*scale;return {tx,tz,sd,scale,at:i=>{const fore=(2.1-i*2.45)*scale;return {x:m.x+fx*fore+sx*tip,z:m.z+fz*fore+sz*tip}}}}
A.aim=sector=>{A.aimSector=sector&&P.helmTouch?.active()&&A.sideState(sector).ready?sector:null;dirty=true};
A.aimView=()=>{const q=A.aimSector&&P.helmTouch?.active()&&cannonSolution(A.aimSector);return q?{x:q.tx,z:q.tz,muzzle:q.at(0)}:null};

A.danger=()=>E.some(e=>P.far(e.x,e.z)<700)||P.monsters?.s>0||!!storm||!!maw||!!patch;
A.clear=()=>{A.aimSector=null;P.monsters?.reset();reload=0;sideReload={port:0,starboard:0};E=[];balls=[];smokes=[];going=[];jets=[];marks=[];loot=[];storm=maw=patch=null;A.clearing=A.flash=A.storm=A.slack=0;P.seaSpeed=1;event=30;P.ui.bar(null);if(!P.land())P.hush=0};
A.add=(kind,x,z,o={})=>{if(P.roam&&!P.wild.enabled)return null;o=Object.fromEntries(Object.entries(o).filter(e=>e[1]!==undefined));const k=kinds[kind]||kinds.cutter,hp=o.hp||k.hp*(o.boss?1.7:1)*(k.brain?(1+.5*(P.save.gear.cannon||0))/1.75:1);// better guns, tougher beasts: a fight stays a fight
 const e={id:'e'+(++n),k,kind,x,z,rot:Math.random()*6,hp,max:hp,t:1.4+Math.random(),side:Math.random()<.5?1:-1,wind:0,...o};E.push(e);return e};
const splash=(x,z,c='#dffaff',q=16)=>vista.stage.burst(x,1,z,q,c,9,15,.9);
// 086 · A gun goes off: a flash, a bank of smoke that stays and drifts with the wind. A sinking ship takes her time.
const gun=(x,z,a,y=5,wait=0,s=1,from)=>{smokes.push({id:'gs'+(++n),x,z,y,a,t:-wait,s,...from});if(smokes.length>14)smokes.shift()};
const guns=(ship,a,count,L,B)=>{const fx=Math.sin(ship.a),fz=Math.cos(ship.a),sd=Math.sign(Math.sin(P.turn(ship.a,a)))||1,sx=Math.cos(ship.a)*sd,sz=-Math.sin(ship.a)*sd;for(let i=0;i<count;i++){const u=count>1?.5-i/(count-1):0;/* from the bow aft, one after another */gun(ship.x+fx*u*L+sx*B,ship.z+fz*u*L+sz*B,Math.atan2(sx,sz)+.35*P.turn(Math.atan2(sx,sz),a),5,i*.11,ship.s||1,ship.own&&{own:1,side:sd,gun:i})}return {sd,sx,sz}};
// A shot that misses throws up a column of water, tall and thin, that falls back on itself.
const column=(x,z,h=1)=>{jets.push({id:'wc'+(++n),x,z,h,t:0});if(jets.length>8)jets.shift()};
// Black smoke and flames on a hull that has taken too much. k: 0..1 how badly.
const ablaze=(l,id,x,y,z,size,k,rot=0)=>{const p=[],w=P.helm?.windAt?.(x,z,P.time)||0,N=7+Math.round(9*k);for(let i=0;i<N;i++){const v=(P.time*.24+i/N)%1,a=i*2.4;p.push([x+(Math.cos(w)*v*v*17+Math.sin(a)*(.6+1.5*v))*size,y+(1+v*(12+13*k))*size,z+(Math.sin(w)*v*v*17+Math.cos(a)*(.6+1.5*v))*size,(.8+3.1*v*(.55+.6*k))*size,i*3.1,Math.max(0,Math.min(1,v*1.7-.75))])}l.push({id:id+'-smoke',kind:'smoke',dark:true,x:0,z:0,y:0,size:1,puffs:p});
 for(let i=0;i<(k>.55?2:1);i++){const d=(i?-1:.4)*4.2*size;l.push({id:id+'-fire'+i,kind:'ember-cast-ribbons',mode:'spark',count:9,x:x+Math.sin(rot)*d,z:z+Math.cos(rot)*d,y:y+.2*size,size:size*(1.0+.9*k),reach:1.25,heading:i,age:P.time%1,fade:.96})}};
const splinters=(x,z,y=5,q=20)=>{vista.stage.burst(x,y,z,q,'#7d5230',17,13,1.1);vista.stage.burst(x,y,z,Math.round(q*.6),'#c99b62',12,16,.9)};
A.guns=()=>smokes;A.going=()=>going;
A.fire=(sector=null)=>{
 if(!sector&&P.helmTouch?.active()){const left=A.sideState('port'),right=A.sideState('starboard');if(!left.ready&&!right.ready)return;sector=left.ready&&right.ready?(shotTarget('port').bd<shotTarget('starboard').bd?'port':'starboard'):left.ready?'port':'starboard';}
 if(sector&&(!P.helmTouch?.active()||!A.sideState(sector).ready)||!sector&&reload>0)return;
 let {best,bd}=shotTarget(sector);const m=P.me();
 if(!best&&sector){best=roamBroadside(sector);if(best)bd=175}
 if(!best&&P.roam&&!sector){
  const a=eyes?yaw-Math.PI/2:dir;
  best={x:m.x+Math.cos(a)*175,z:m.z+Math.sin(a)*175}
 }
 if(!best){P.ui.note('Nothing in range.',900);return}
 if(sector)sideReload[sector]=1.35-.14*P.save.gear.cannon;else reload=1.35-.14*P.save.gear.cannon;P.sound('cannon');P.shake=.5;const v=230,t=bd/v,lead=best.vx!=null?t*.9:0,tx=best.x+(best.vx||0)*lead,tz=best.z+(best.vz||0)*lead,d=Math.hypot(tx-m.x,tz-m.z)||1;
 const aim=Math.atan2(tx-m.x,tz-m.z),own=P.ship?.aboard?Math.PI/2-P.ship.course:aim+Math.PI/2;
 if(sector){
  // Same three cannon centres and barrel tips as the actual own cutter in voyager.js.
  const solution=cannonSolution(sector),{scale,sd}=solution;
  for(let i=0;i<3;i++){
   const {x:mx,z:mz}=solution.at(i),a=Math.atan2(solution.tx-mx,solution.tz-mz),range=Math.hypot(solution.tx-mx,solution.tz-mz);
   gun(mx,mz,a,3.06*scale,i*.11,1,{own:1,side:sd,gun:i});
   const real=i===0||i===1&&P.save.gear.cannon>2,w=a+(real?0:(i-1.5)*.07);
   balls.push({id:'b'+(++n),fake:real?0:1,x:mx,z:mz,vx:Math.sin(w)*v,vz:Math.cos(w)*v,t:-i*.11,l:range/v*(real?1:1+(i-1.5)*.12)});
  }
  P.ship.heel-=sd*.085;
 }else{
 for(let i=0;i<1+(P.save.gear.cannon>2?1:0);i++){const a=Math.atan2(tx-m.x,tz-m.z)+(i?.05:0);balls.push({id:'b'+(++n),x:m.x+Math.sin(a)*6,z:m.z+Math.cos(a)*6,vx:Math.sin(a)*v,vz:Math.cos(a)*v,t:0,l:d/v})}
 const side=guns({x:m.x,z:m.z,a:own,own:1},aim,3,22,8);
 if(P.ship?.aboard)P.ship.heel-=side.sd*.085;
 for(const i of [1,2]){const w=aim+(i-1.5)*.07;balls.push({id:'b'+(++n),fake:1,x:m.x+side.sx*8,z:m.z+side.sz*8,vx:Math.sin(w)*v,vz:Math.cos(w)*v,t:-i*.11,l:d/v*(1+(i-1.5)*.12)})}
 }
};
const lob=(x,z,r,wait,d=1,who,bolt)=>marks.push({id:'k'+(++n),x,z,r,t:0,w:wait,d,who,bolt});
// 156: a hull that has just been struck holds for a moment, so one reef or one pack is one mistake, not five.
let calmT=0;
A.hurt=(d,why)=>{if(P.safe>0||P.busy())return;P.safe=2.4;calmT=0;P.save.hull-=d*(P.has('della')?.8:1);P.shake=1.2;P.sound('crack');P.ui.flash('#c4182b');P.ui.stats();const m=P.me();splinters(m.x+(Math.random()-.5)*14,m.z+(Math.random()-.5)*14,6);vista.stage.burst(m.x,3,m.z,16,'#c98f55',9,10,.8);if(P.save.hull<=0){P.save.hull=0;P.fall(why)}};
const sunk=e=>{E.splice(E.indexOf(e),1);if(e.k.brain&&!e.owner){P.shake=2;P.sound('roar');splash(e.x,e.z,'#dffaff',70);E=E.filter(a=>a.owner!==e);P.ui.note(e.k.name+' goes down, and the water closes over it.',3600)}if(!e.k.pay){splash(e.x,e.z,'#ffb09a',30);P.sound('hit');return}splash(e.x,e.z,'#ffd9a0',24);splinters(e.x,e.z,6,30);if(e.k.ship)going.push({id:e.id+'-gone',ship:e.k.ship,x:e.x,z:e.z,rot:e.rot,size:(e.k.size||1)*(e.boss?1.35:1),side:Math.random()<.5?1:-1,nose:Math.random()<.5?1:-1,t:0});P.sound('crack');P.sound('splash');P.save.sunk++;P.deed?.('sink',e);const c=Math.round(e.k.pay*(e.boss?2:1)*(.8+Math.random()*.4));for(let i=0;i<3;i++)loot.push({id:'l'+(++n),kind:'crateSea',x:e.x+20*Math.sin(i*2.1),z:e.z+20*Math.cos(i*2.1),coins:Math.ceil(c/3),t:70});if(e.boss||e.k.ship)P.ui.note(e.boss?'She goes down.':'Down she goes. Pick up what floats.')};
// Knockseed may attach only to a real nearby hostile vessel, not an arbitrary sea coordinate.
A.nearHull=()=>E.filter(e=>e.k.ship&&!e.under&&e.hp>0&&P.far(e.x,e.z)<=45).sort((a,b)=>P.far(a.x,a.z)-P.far(b.x,b.z))[0]||null;
A.hullById=id=>E.find(e=>e.id===id&&e.k.ship&&!e.under&&e.hp>0)||null;
A.knockHull=id=>{const e=A.hullById(id);if(!e)return false;e.hp-=2*(1+.5*P.save.gear.cannon);e.hurt=1;P.shake=Math.max(P.shake,.7);vista.stage.burst(e.x,4,e.z,32,'#e2b178',16,9,.8);P.sound('crack');if(e.hp<=0)sunk(e);return true};
const ahead=(d,off=0)=>{const m=P.me(),a=walking?dir:yaw-Math.PI/2;return {x:m.x+Math.cos(a+off)*d,z:m.z+Math.sin(a+off)*d}};
A.ahead=ahead;
const open=A.open=(p,r=140)=>!islandAt(p.x,p.z)&&climateAt(p.x,p.z).offshore>r;
// ---- What may happen on a crossing
const events={
 wakes(){const p=ahead(420,.25);if(!open(p))return;P.ui.note('Two wakes ahead. One of them runs against the waves. Steer wide, or fire when it closes in.',5200);A.add('fin',p.x,p.z);const q=ahead(470,-.5);loot.push({id:'l'+(++n),kind:'crateSea',x:q.x,z:q.z,coins:12,t:90});return 1},
 fins(){const first=Object.keys(P.save.reached||{}).length<2,pack=first?1:2+(P.save.strands>20?1:0);for(let i=0;i<pack;i++){const p=ahead(380,(i-1)*.5),f=A.add('fin',p.x,p.z,pack>1?{bites:1}:{});}P.ui.note(first?'A fin! Fire when it comes close.':'Fins!',first?4200:undefined);return 1},
 cutter(){const p=ahead(460,.4);if(!open(p))return;A.add('cutter',p.x,p.z);if(P.save.strands>18)A.add('cutter',p.x+90,p.z+30);P.ui.note(P.pick(['A white hull: Shearwater Company. They want to weigh your rope.','“Heave to, please. This is only an inspection.”']),3600);return 1},
 raider(){const p=ahead(460,-.4);if(!open(p))return;A.add('raider',p.x,p.z);if(P.save.strands>12)A.add('raider',p.x-80,p.z+40);P.ui.note('Wreckers under a torn sail!');return 1},
 ghost(){const p=ahead(420,.2);if(!open(p))return;A.add('ghost',p.x,p.z);P.sound('whisper');P.ui.note('A ship with no one at the wheel. It has seen you all the same.',3800);return 1},
 serpent(){const p=ahead(480,.3);if(!open(p,400))return;A.add('serpent',p.x,p.z);P.sound('roar');P.ui.note('The water folds. Something is under it. Fire when the neck comes up!',4000);return 1},
 arms(){const p=ahead(430);if(!open(p,500))return;A.add('arms',p.x,p.z);P.sound('roar');P.ui.note('Arms, taller than your mast. Watch the shadows on the water.',4000);return 1},
 storm(){
  const m=P.me(),a=P.ship.course+(Math.random()-.5)*.6;
  A.clearing=A.flash=0;
  P.ship.speed=Math.min(75,P.ship.speed);
  storm={damage:0,start:P.time,x:m.x,z:m.z,nx:Math.cos(a),nz:Math.sin(a),l:32,
   fronts:[{d:400,h:16},{d:690,h:22},{d:1130,h:54}]};
  A.storm=.001;P.sound('thunder');P.ui.note('Storm! Face the crests or aim for the dark gaps.',3600);return 1
 },
 maw(){const p=ahead(330,.12);if(!open(p,300))return;maw={id:'maw'+(++n),x:p.x,z:p.z,t:0};P.sound('roar');P.ui.note('A maelstrom. Do not let it take you to the middle.',3600);return 1},
 slack(){if(P.save.flags.ending)return;const m=P.me();patch={t:0,x:m.x,z:m.z,r:P.has('pip')?270:430,at:6};P.hush=1;P.sound('whisper');P.ui.note('No waves. No wind. No sound. This is the Slack: get out of it.',4600);return 1},
 reef(){for(let i=0;i<9;i++){const p=ahead(300+i*70,Math.sin(i*2.4)*.35);if(open(p))loot.push({id:'r'+(++n),kind:/Boreal/.test(regionAt(p.x,p.z))?'berg':'spire',x:p.x,z:p.z,rock:1,t:70,size:1+Math.random()*.6})}P.ui.note(/Boreal/.test(regionAt(player.x,player.y))?'Ice!':'Rocks!');return 1},
 mines(){for(let i=0;i<7;i++){const p=ahead(280+i*55,Math.sin(i*1.9)*.4);if(open(p))loot.push({id:'m'+(++n),kind:'mine',x:p.x,z:p.z,mine:1,hp:1,t:80,tint:'#ff5a3a'})}P.ui.note('Company mines. Shoot them, or thread between.');return 1},
 // Kind ones
 crates(){for(let i=0;i<4;i++){const p=ahead(260+i*40,.3*Math.sin(i*2));if(open(p,60))loot.push({id:'l'+(++n),kind:i%2?'barrel':'crateSea',x:p.x,z:p.z,coins:4+Math.floor(Math.random()*6),t:80,tint:'#e8b04a'})}P.ui.note('Salvage on the water.');return 1},
 wreck(){const p=ahead(330,.3);if(!open(p,90))return;loot.push({id:'l'+(++n),kind:'wreck',x:p.x,z:p.z,wreck:1,t:140,size:1.6});P.ui.note('A wreck, still afloat.');return 1},
 bottle(){const p=ahead(250,.2);if(!open(p,60))return;loot.push({id:'l'+(++n),kind:'bottle',x:p.x,z:p.z,bottle:1,t:90,size:3});P.ui.note('Something green is winking in the waves.');return 1},
 whale(){const p=ahead(300,.45);if(!open(p,260))return;loot.push({id:'l'+(++n),kind:'whale',x:p.x,z:p.z,whale:1,t:40,a:dir+.3,size:1.8});P.ui.note('A whale, minding its own business.');return 1},
 trader(){const p=ahead(300,.35);if(!open(p,90))return;if(P.fleet)return P.fleet.launch('hearthbell',p.x,p.z);loot.push({id:'l'+(++n),kind:'ship',tint:'trader',x:p.x,z:p.z,trader:1,t:110,a:dir+2.4});P.ui.note('A trader raises a hand.');return 1},
 fishvisit(){const p=ahead(235,.28),off=climateAt(p.x,p.z).offshore;return off<2600&&open(p,90)&&P.fleet?.launch('needlefin',p.x,p.z)},
 salvagevisit(){const p=ahead(320,.4);return open(p,140)&&P.fleet?.launch('patchwake',p.x,p.z)},
 flagshipvisit(){const p=ahead(370,-.4);return open(p,200)&&P.fleet?.launch('crownhold',p.x,p.z)},
 marinevisit(){const p=ahead(330,-.35);return open(p,160)&&P.fleet?.launch('bluecant',p.x,p.z)},
 raft(){const p=ahead(270,.25);if(!open(p,60))return;loot.push({id:'l'+(++n),kind:'raft',x:p.x,z:p.z,raft:1,t:120,size:1.6,tint:'#f0e0b0'});P.ui.note('Somebody is waving a shirt.');return 1}
};
A.events=events;
const choose=()=>{
 const s=P.save.strands,reg=regionAt(player.x,player.y),belt=!!beltAt(player.y),b=[...worlds].filter(w=>w.culture).sort((u,v)=>Math.hypot(u.x-player.x,u.y-player.y)-Math.hypot(v.x-player.x,v.y-player.y))[0];
 // Tied islands calm the water about them; islands let go stir it, and quicken it.
 const wild={tie:.55,untie:1.7,loose:1.25,destroy:1.8}[P.strands.how(b?.name)]||1,bad=calmFor?.0:(.42+Math.min(.26,s*.005))*wild;calmFor=0;
 if(first&&!P.save.shown.wakes){P.save.shown.wakes=1;first=false;return 'wakes'}
 const kind=Math.random()>bad;
 let bag=kind?['crates','crates','bottle','whale','trader','raft','wreck',...(s>2?['marinevisit','salvagevisit']:[]),...(s>5?['flagshipvisit']:[])]:['fins','raider','reef','storm',...(s>2?['cutter','cutter','maw']:[]),...(s>5?['serpent','ghost','slack']:[]),...(s>12?['arms','mines','slack','serpent']:[])];
 if(kind&&!belt&&climateAt(player.x,player.y).offshore<2600)bag.push('fishvisit');
 if(belt)bag=kind?['bottle','whale','raft']:['slack','ghost','maw'];else if(/Boreal/.test(reg)&&!kind)bag.push('reef','reef','ghost');else if(/Dusk/.test(reg)&&!kind)bag.push('ghost','slack','arms');else if(/Marigold/.test(reg)&&!kind)bag.push('mines','cutter','cutter');else if(/Gilded/.test(reg)&&!kind)bag.push('raider','cutter','storm');
 if(!kind&&P.monsters&&!belt)bag=bag.filter(k=>k!=='serpent'&&k!=='arms').concat(P.monsters.bag(s));if(kind&&s>4&&!belt)bag.push('crowned');
 bag=bag.filter(k=>k!==last);return P.pick(bag)
};
const rumours=()=>{const m=P.me();return worlds.filter(w=>w.culture&&!P.save.reached[w.name]&&!P.save.leads[w.name]&&P.tales[w.name]).sort((a,b)=>P.far(a.x,a.y)-P.far(b.x,b.y)).slice(0,4)};
A.rumour=()=>{const w=P.pick(rumours());if(!w)return null;const t=P.tales[w.name],why=t.rumour||t.rule?.say||w.tradition;P.save.leads[w.name]=why;return [w,why]};
const bearing=w=>{const a=Math.atan2(w.x-player.x,-(w.y-player.y));return ['north','north-east','east','south-east','south','south-west','west','north-west'][Math.round(a/(Math.PI/4)+8)%8]};
A.bearing=bearing;
function take(l){
 l.t=0;P.sound('find');
 if(l.coins){if(P.has('maro'))l.coins=Math.ceil(l.coins*1.3);P.coins(l.coins);P.ui.note(l.coins+' coins’ worth.',900);return}
 const word=r=>r?r[0].name+', to the '+bearing(r[0])+'. '+r[1]:null;
 if(l.bottle){const r=word(A.rumour());P.ui.say({name:'A letter in a bottle'},[r?'“…if you find this, go to '+r+'”':P.pick(['“Tell Nan I found the good soup. The rest is weather.”','“I counted the waves for a year. One of them is missing.”']) ]);return}
 if(l.raft){P.coins(10+Math.floor(Math.random()*10));const r=word(A.rumour());P.ui.say({name:P.pick(['A net-mender','A lost cook','A Company clerk, retired this morning']),role:'on a raft'},[P.pick(['Four days on this thing. You have the best face I ever saw.','I rowed out to look at a light. It looked back.','My ship stopped being a ship. I would rather not go into it.']),r?'For your trouble, a place: '+r:'Take this. I have nothing to spend it on out here.']);return}
 if(l.wreck){if(Math.random()<.3&&P.save.strands>2){P.sound('whisper');P.ui.note('It was not empty.');A.add('ghost',l.x+60,l.z+60)}const c=20+Math.floor(Math.random()*25);P.coins(c);P.ui.say({name:'The wreck'},[P.pick(['The clock in the cabin stopped. So did everything else, at the same minute.','A table laid for six. The soup is still warm, which cannot be right.','Someone cut the anchor rope from the inside of the locker.','The log ends in the middle of a word. The word is “slack”.']),'You find '+c+' coins.']);return}
 if(l.trader){const r=word(A.rumour());P.ui.say({name:P.pick(['Old Harrow','Bettine','The Two Brothers','Captain Osk']),role:'trader'},[P.pick(['Mind the white hulls. They ask politely the first time.','Water’s gone quiet east of here. I don’t like quiet water.','Two islands I used to sell to are not where I left them.']),r?'Heard about '+r:'You’ve been everywhere I know. Tell me something for once.'],null,[{say:'Mend my hull · 8 coins',off:P.save.coins<8,then:()=>{P.coins(-8);P.save.hull=P.hullMax();P.ui.stats()}},{say:'Fair winds'}])}
}
// One surface for hull motion, contact and the sea mesh. The renderer
// requests height alone for its vertices. The hull also needs the gradient.
const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
function height(x,z,t,vertices,index){
 const s=storm;if(!s){
  if(vertices)vertices[index+1]=0;
  // The great ones drag a swell behind them, long before the storm itself.
  return (A.clearing*1.4+(A.swell||0)*5)*Math.sin(x*.015+z*.018+t*1.15)+(A.swell?A.swell*1.6*Math.sin(x*.041-z*.03+t*1.9):0)
 }
 const age=t-s.start,dx=x-s.x,dz=z-s.z;
 const side=dz*s.nx-dx*s.nz,along=dx*s.nx+dz*s.nz+age*48;
 let h=0,lip=0;
 for(const f of s.fronts){
  if(Math.abs(along-f.d)>410)continue;
  const phase=side*.013+f.d*.015;
  const gap=ease((Math.abs(side-(f.d===690?-165:175)-22*Math.sin(f.d))-24)/86);
  const u=(along-f.d+22*Math.sin(phase)+6*Math.sin(side*.037+age*.35))/110;
  const crest=(.04+.96*gap)*Math.exp(-u*u);
  lip=Math.max(lip,crest);
  h+=f.h*crest*(1+.07*Math.sin(phase*3+age*.43))
 }
 const fade=ease(age/1.2)*ease((s.l-age)/4);
 if(vertices)vertices[index+1]=lip*fade;
 return h*fade
}
A.waveHeight=height;
// A following breaker propels the hull even when the sails are reefed.
A.sternCarry=course=>{
 if(!storm?.followingUntil)return 0;
 const remaining=storm.followingUntil-P.time;
 const alignment=-Math.cos(course)*storm.nx-Math.sin(course)*storm.nz;
 return 36*ease(remaining/1.45)*ease((alignment-.38)/.62)
};
A.wave=(x,z,t)=>({h:height(x,z,t),sx:height(x+.5,z,t)-height(x-.5,z,t),sz:height(x,z+.5,t)-height(x,z-.5,t)});
function ride(m,dt){
 const s=storm,age=P.time-s.start;
 if(age>s.l){storm=null;A.flash=A.storm=0;A.clearing=1;P.ui.note('It blows itself out. The sea smells new.');return}
 A.storm=Math.max(.001,Math.min(1,age/3,(s.l-age)/4));
 const w=A.wave(m.x,m.z,P.time),ship=P.ship;
 A.flash=0;
 for(const f of s.fronts){
  const arrival=f.d/48-3.8;
  A.flash=Math.max(A.flash,1-ease(Math.abs(age-arrival)/.36))
 }
 if(s.swing){
  ship.course+=s.swing*dt;dir=ship.course;
  s.swing*=Math.exp(-dt*1.65)
 }
 const along=(m.x-s.x)*s.nx+(m.z-s.z)*s.nz+age*48;
 for(const f of s.fronts){
  const distance=f.d-along;
  if(!f.heard&&distance<405){f.heard=true;P.sound('breaker')}
  if(f.hit||distance>105||distance< -65||w.h<Math.min(11,f.h*.64))continue;
  f.hit=true;
  const approach=ship.speed>5?Math.cos(ship.course)*s.nx+Math.sin(ship.course)*s.nz:0;
  if(approach>.68){s.ride=f;P.sound('splash')}
  else if(approach<-.70){
   // Running with the crest carries the stern round unless the helm counters.
   s.surge=2.4;s.followingUntil=P.time+2.4;s.swing=1.45*Math.sign(Math.sin(ship.course)*s.nx-Math.cos(ship.course)*s.nz||1);
   P.sound('splash')
  }
  else{
   ship.heel+=Math.sign(Math.sin(ship.course)*s.nx-Math.cos(ship.course)*s.nz||1)*.43;
   P.shove(-s.nx*9,-s.nz*9);
   const limit=2+(P.save.strands>=10?1:0)+(P.save.strands>=40?1:0);
   const loss=Math.min(limit-s.damage,f.h>30?2:1);
   if(loss>0){s.damage+=loss;A.hurt(loss,'Caught broadside by a breaker.')}
  }
  vista.stage.burst(m.x,w.h+2,m.z,32,'#d6fbff',15,18,1.2)
 }
 if(s.ride&&along>s.ride.d){s.ride=null;s.surge=1.25}
 if(w.h>8&&(!s.spray||age>s.spray)){
  const offset=70*Math.sin(age*11);
  const x=m.x-offset*s.nz,z=m.z+offset*s.nx,h=height(x,z,P.time);
  if(h>11)vista.stage.burst(x,h,z,14,'#d7fbff',14,10,1);
  s.spray=age+.09
 }
 s.surge=Math.max(0,(s.surge||0)-dt);
 P.seaSpeed*=1-Math.min(1,(s.l-age)/4)*(s.surge?.79:.875)
}
P.parts.push({combat:true,tick(dt){
 A.clearing=P.land()?0:Math.max(0,A.clearing-dt/10);
 if(P.land()){
  ashore=1;
  smokes=[];going=[];jets=[];// only pictures: nothing of a fight waits at sea until you come back
  if(E.length||balls.length||loot.length||marks.length||storm||maw||patch||P.monsters?.s||A.swell||P.monsters?.view>1){
   E=E.filter(e=>e.quest||e.owner?.quest&&E.includes(e.owner));
   loot=[];marks=[];balls=[];storm=maw=patch=null;
   A.clearing=A.flash=A.storm=A.slack=0;P.monsters?.reset();
   if(!P.rule?.hush)P.hush=0
  }
  P.seaSpeed=1;return
 }
 const m=P.me(),off=climateAt(m.x,m.z).offshore;reload=Math.max(0,reload-dt);
 // 156: between dangers the crew patches her with what is aboard, up to two thirds. The rest is a shipyard's work.
 if(P.on&&!P.roam&&P.ship?.aboard&&P.save.hull>0&&P.save.hull<Math.floor(P.hullMax()*2/3)&&!A.danger()){calmT+=dt;if(calmT>14){calmT=0;P.save.hull=Math.min(Math.floor(P.hullMax()*2/3),P.save.hull+1);P.sound('tap');P.ui.stats();if(!P.save.shown.patch){P.save.shown.patch=1;P.ui.note('Your crew nails a plank over the hole. For more you need a shipyard.',3600)}}}else calmT=0;for(const k of Object.keys(sideReload))sideReload[k]=Math.max(0,sideReload[k]-dt);
 if(P.on)P.goal=P.goal?.sea?P.goal:P.story?.pointer?.()||null;
 P.sea.t=(P.sea.t||0)+dt;
 // The next thing that happens. Crossings are short: three in four of them have something in them.
 if(ashore){ashore=0;event=!P.save.shown.wakes?1.2:Math.random()<.75?1+Math.random()*4:Math.max(event,8)}
 // The no-guns regatta is a test of wind and steering, not random combat.
 if(P.on&&!P.tale.current?.step?.seaRace&&off>420&&!A.danger()&&(walking||P.ship?.speed>1)){event-=dt;if(event<=0){const k=choose();if(events[k]()){last=k;event=17+Math.random()*20;if(P.monsters?.list.some(q=>q[0]===k)||['slack','ghost'].includes(k))calmFor=1}else event=4}}
 P.seaSpeed=patch?.45:1;if(P.save.loosed.length+P.save.untied.length>P.save.tied.length+6)P.seaSpeed*=1.12;
 let boss=null;
 for(const e of E.slice()){
  const k=e.k,d=P.far(e.x,e.z),to=Math.atan2(m.x-e.x,m.z-e.z),ox=e.x,oz=e.z;e.t-=dt;e.hurt=Math.max(0,(e.hurt||0)-dt*4);if(k.scary&&d<300)P.calm=Math.min(P.calm,1);if(d<500)P.calm=Math.min(P.calm,2);
  if(d>900&&!e.quest){E.splice(E.indexOf(e),1);P.ui.note('You left it behind.');continue}if(d>420&&e.quest){e.vx=e.vz=0;continue}
  if(d<340)boss=e;
  const go=(a,v)=>{const x=e.x+Math.sin(a)*v*dt,z=e.z+Math.cos(a)*v*dt;if(!islandAt(x,z)){e.x=x;e.z=z}else e.side*=-1;e.rot+=P.turn(e.rot,a)*Math.min(1,dt*3.4)};
  if(k.brain){
   k.brain(e,{m,d,to,lob,go,face:t=>{e.rot+=P.turn(e.rot,to)*Math.min(1,t*2.6)},place:(x,z,r)=>{if(!islandAt(x,z)){e.x=x;e.z=z;if(r!=null)e.rot+=P.turn(e.rot,r)*Math.min(1,dt*5)}}},dt);
   if(e.gone){E.splice(E.indexOf(e),1);continue}
  }else if(k.ship){
   // Hold a distance, show the broadside, fire where you will be.
   const a=d>k.keep*1.35?to:to+e.side*(Math.PI/2+(d<k.keep?.45:-.1));go(a,k.v*(e.boss?1:.95));
   if(e.t<=0&&d<230){e.t=k.shot*(.85+Math.random()*.4);const vx=walking?Math.cos(dir)*170:0,vz=walking?Math.sin(dir)*170:0;for(let i=0;i<(k.volley||1);i++)lob(m.x+vx*(.55+i*.35)+(Math.random()-.5)*16,m.z+vz*(.55+i*.35)+(Math.random()-.5)*16,13,1.25+i*.22,1,e);guns({x:e.x,z:e.z,a:e.rot,s:k.size||1},to,2+(k.volley||1),20,6);P.sound('cannon')}
  }else if(k.ram&&e.fed>=(e.bites||2)){// 136: two bites and it has had enough. Alone a shark bites twice, in a pack each of them once.
   go(to+Math.PI+.35*e.side,k.v*1.35);if(d>430){E.splice(E.indexOf(e),1);continue}
  }else if(k.ram){go(to,e.dash>0?300:k.v);e.dash=(e.dash||0)-dt;if(d<130&&e.t<=0){e.t=3.4;e.dash=1.15;P.sound('warn')}if(d<11){if(!(P.safe>0)){e.fed=(e.fed||0)+1;if(e.fed>=(e.bites||2))e.k={...k,peaceful:1}}A.hurt(1,'It had teeth.');e.dash=0;go(to+Math.PI,1500);e.t=3}
  }else{
   if(k.lunge){
    if(e.up>0){e.up-=dt;e.under=false;e.wind=Math.min(1,e.up>.8?(1.6-e.up)*1.4:e.up)}
    else{e.under=e.t>.0;e.wind=0;if(d>70)go(to,k.v*1.5);else go(to+1.3*e.side,k.v);if(e.t<=0&&d<130){e.up=k.slam?2.4:1.9;e.t=e.up+2.6;P.sound('roar');splash(e.x,e.z);const vx=walking?Math.cos(dir)*120:0,vz=walking?Math.sin(dir)*120:0;lob(m.x+vx*.7,m.z+vz*.7,17,1.15,1.5,e);if(e.boss||k.slam)for(let i=0;i<2;i++)lob(m.x+(Math.random()-.5)*90,m.z+(Math.random()-.5)*90,15,1.5+i*.3,1,e)}}
   }else if(k.slam){e.wind=Math.max(0,e.wind-dt);if(d>330&&!e.quest){E.splice(E.indexOf(e),1);continue}if(e.t<=0&&d<260){e.t=1.7;e.wind=1;const vx=walking?Math.cos(dir)*150:0,vz=walking?Math.sin(dir)*150:0;lob(m.x+vx*.6,m.z+vz*.6,16,1.2,1,e);lob(m.x+(Math.random()-.5)*80,m.z+(Math.random()-.5)*80,14,1.5,1,e)}}
  }
  e.vx=(e.x-ox)/Math.max(dt,.001);e.vz=(e.z-oz)/Math.max(dt,.001);if(Math.abs(e.vx)>400)e.vx=e.vz=0
 }
 if(boss?.owner)boss=boss.owner;if(boss?.k.peaceful)boss=null;
 P.monsters?.tick(dt);
 P.ui.bar(boss?boss.boss||boss.k.name:null,boss?boss.hp/boss.max:0);
 for(const k of marks){k.t+=dt/k.w;if(k.t>=1&&!k.hit){k.hit=1;splash(k.x,k.z,k.bolt?'#ffffff':'#dffaff',22);P.sound(k.bolt?'thunder':'splash');if(!k.bolt&&k.who?.k.ship)column(k.x,k.z);if(P.far(k.x,k.z)<k.r)A.hurt(k.d,k.bolt?'Lightning took the mast.':'A direct hit.')}}
 marks=marks.filter(k=>k.t<1);
 for(const b of balls){if(b.t<0){b.t+=dt;continue}b.x+=b.vx*dt;b.z+=b.vz*dt;b.t+=dt;b.y=4+26*(b.l*.4)*Math.sin(Math.min(1,b.t/b.l)*Math.PI);
  for(const e of E.slice())if(!b.fake&&!b.done&&!e.under&&Math.hypot(b.x-e.x,b.z-e.z)<(e.k.rad||(e.boss||e.k.slam?22:15))){b.done=1;e.hp-=(1+.5*P.save.gear.cannon)*(e.open?2:1)*(e.k.armor?.(e)??1);if(e.open)P.sound('counter');e.hurt=1;P.sound('hit');P.shake=.4;vista.stage.burst(e.x,4,e.z,18,'#ffcf8a',10,9,.7);if(e.k.ship)splinters(b.x,b.z,5,16);if(e.hp<=0)sunk(e)}
  for(const l of loot)if(!b.fake&&l.mine&&!b.done&&Math.hypot(b.x-l.x,b.z-l.z)<13){b.done=1;l.t=0;splash(l.x,l.z,'#ffb05a',30);P.sound('crack')}
  if(b.t>b.l*1.25&&!b.done){b.done=1;splash(b.x,b.z,'#e8fbff',10);column(b.x,b.z,.8)}}
 balls=balls.filter(b=>!b.done);
 {const w=P.helm?.windAt?.(m.x,m.z,P.time)||0,wx=Math.cos(w)*5,wz=Math.sin(w)*5;for(const s of smokes){s.t+=dt;if(s.t>0){s.x+=wx*dt*Math.min(1,s.t);s.z+=wz*dt*Math.min(1,s.t)}}smokes=smokes.filter(s=>s.t<5.2);for(const j of jets)j.t+=dt;jets=jets.filter(j=>j.t<1.5);
  for(const g of going){const was=g.t;g.t+=dt;if((was*2.2|0)!==(g.t*2.2|0)&&g.t<8){const q=Math.sin(g.t*31)*10*g.size;splash(g.x+q,g.z+q*.6,'#e9fbff',9)}}going=going.filter(g=>g.t<8.6)}
 for(const l of loot){l.t-=dt;const d=P.far(l.x,l.z);if(l.a!=null){l.x+=Math.cos(l.a)*14*dt;l.z+=Math.sin(l.a)*14*dt}
  if(l.rock){if(d<9*l.size+3){// each rock opens her once; after that she only scrapes along it, on the side she is already passing
    if(!l.struck&&!(P.safe>0)){l.struck=1;A.hurt(1,'The rocks opened her.')}
    const a=Math.atan2(m.z-l.z,m.x-l.x),c=P.ship?.course??dir,k=Math.sin(a-c)>=0?1:-1,b=c+k*Math.PI/2;P.shove(Math.cos(a)*10+Math.cos(b)*18,Math.sin(a)*10+Math.sin(b)*18)}continue}
  if(l.mine){if(d<14){l.t=0;splash(l.x,l.z,'#ffb05a',30);A.hurt(2,'A mine.')}continue}
  if(l.whale){if(d<60&&!l.sung){l.sung=1;P.sound('note',0);P.heal(1);P.ui.note('It sings one low note as you pass. Your chest hums for a mile.')}continue}
  if(d<(l.wreck||l.trader?30:17)&&l.t>0)take(l)}
 loot=loot.filter(l=>l.t>0);
 if(storm)ride(m,dt);
 if(maw){maw.t+=dt;const dx=maw.x-m.x,dz=maw.z-m.z,d=Math.hypot(dx,dz)||1;if(d<210){const f=(1-d/210)*165;const x=m.x+(dx/d*f-dz/d*f*.6)*dt,z=m.z+(dz/d*f+dx/d*f*.6)*dt;if(!islandAt(x,z)){player.x=x;player.y=z}}if(d<13){A.hurt(2,'The maelstrom.');const a=Math.random()*7;player.x+=Math.sin(a)*150;player.y+=Math.cos(a)*150}if(maw&&(maw.t>40||d>620)){maw=null;P.ui.note('The water closes over the hole as if it had never been.')}}
 if(patch){patch.t+=dt;A.slack=Math.min(1,patch.t/2);patch.at-=dt;P.calm=Math.min(P.calm,2);if(patch.at<=0&&patch.t<60){patch.at=8;const p=ahead(130,(Math.random()-.5)*2);E.length<2&&A.add('ghost',p.x,p.z,{hp:4});P.sound('whisper')}if(Math.hypot(m.x-patch.x,m.z-patch.z)>patch.r||patch.t>45){patch=null;A.slack=0;P.hush=0;P.ui.note('A wave. You never thought you would be glad of a wave.')}}
 P.ui.tone(A.slack?'#aeb6bb':'',A.slack?.35:0)
},draw(l){
 if(P.land())return;
 if(A.aimSector&&P.helmTouch?.active()&&A.sideState(A.aimSector).ready){
  const q=cannonSolution(A.aimSector);if(q){const m=q.at(0),water=(x,z)=>2.4+(A.storm>.04?A.waveHeight(x,z,P.time):0),n=14;
   for(let i=0;i<n;i++){const f=i/n,g=(i+.57)/n,x=m.x+(q.tx-m.x)*f,z=m.z+(q.tz-m.z)*f,x2=m.x+(q.tx-m.x)*g,z2=m.z+(q.tz-m.z)*g;l.push({id:'helm-aim-'+i,kind:'line',x,z,y:water(x,z),x2,z2,y2:water(x2,z2),size:3.1,tint:'#ffedaa'})}
   l.push({id:'helm-aim-end',kind:'mark',x:q.tx,z:q.tz,y:water(q.tx,q.tz),size:6,tint:'#ffedaa',fill:.23})
  }
 }
 for(const e of E)if(e.k.draw&&P.far(e.x,e.z)<900)e.k.draw(e,l);
 for(const e of E)if(e.k.beast!=='squidarm'&&P.far(e.x,e.z)<900)l.push({id:e.id,kind:e.k.ship?'ship':e.k.beast,tint:e.k.ship||undefined,x:e.x,z:e.z,y:0,lift:e.k.beast==='fin'?.2:e.k.brain&&e.under?-36*(e.k.size||1):e.under?-3:(e.lift||0),rot:e.rot,size:(e.k.size||1)*(e.boss?1.35:1),wind:e.wind,hurt:e.hurt,move:1,mode:e.mode});
 for(const s of smokes)if(s.t>0){const u=s.t/5.2,p=[],q=1-Math.exp(-s.t*2.6),fx=Math.sin(s.a),fz=Math.cos(s.a);for(let i=0;i<10;i++){const f=(i+.5)/10,a=i*2.4+s.x%7,sp=(.4+2.6*q)*Math.sqrt(f);p.push([s.x+fx*(1+13*f*q)*s.s+Math.sin(a)*sp,s.y+Math.cos(a)*sp*.6+1.7*u*3*f,s.z+fz*(1+13*f*q)*s.s+Math.cos(a*1.7)*sp,(.5+(1.5+1.9*f)*q)*s.s*(1+.35*u),i*2.3+s.a*5,Math.max(0,Math.min(1,u*1.55-.5-.12*f))])}l.push({id:s.id,kind:'smoke',x:0,z:0,y:0,size:1,puffs:p});if(s.t<.1)l.push({id:s.id+'f',kind:'ember-cast-light',x:s.x+fx*3,y:s.y,z:s.z+fz*3,size:3.2*s.s,fade:1-s.t/.1})}
 for(const j of jets){const p=[],up=j.t/1.5,H=15*j.h*(1-(1-Math.min(1,j.t*2.6))**3)*(1-.35*up);for(let i=0;i<11;i++){const f=i/10;p.push([j.x+Math.sin(i*2.4)*(.5+.9*f*up*2)*j.h,.4+H*f-up*up*7*f,j.z+Math.cos(i*2.4)*(.5+.9*f*up*2)*j.h,(1.75-1.05*f+.7*up)*j.h,i*2.9+j.x%5,Math.max(0,Math.min(1,up*1.7-.6+.25*f))])}l.push({id:j.id,kind:'smoke',x:0,z:0,y:0,size:1,puffs:p})}
 // Stern first: she settles and leans, the bow comes up, hangs, and then she slides under all at once in white water.
 for(const g of going){const u=Math.min(1,g.t/8.4),z=g.size,slow=Math.min(1,u/.68),q=Math.max(0,(u-.68)/.32),e=slow*slow*(3-2*slow),tilt=-(.62*e+.42*q),fx=Math.sin(g.rot),fz=Math.cos(g.rot);
  l.push({id:g.id,kind:'ship',tint:g.ship,x:g.x-fx*9*z*q,z:g.z-fz*9*z*q,y:0,rot:g.rot,size:z,move:.3,tilt,roll:g.side*(.42*e+.12*q),lift:z*(-2.6*e-27*q*q)});
  if(q<.75)ablaze(l,g.id,g.x+fx*2*z,3.5*z*(1-q),g.z+fz*2*z,z*(1-.5*q),1-.6*e,g.rot);
  if(g.t<.95){const w=g.t/.95,p=[];for(let i=0;i<14;i++){const a=i*2.4,h=(i+.5)/14,R=(1.5+7*(1-(1-w)**2)*Math.sqrt(1-h*.6))*z;p.push([g.x+Math.sin(a)*R*.7,(3+h*13*w)*z,g.z+Math.cos(a)*R*.7,(1.6+3*w)*z*(1-.3*h),i*2.1,Math.max(0,w*1.5-.5)])}l.push({id:g.id+'-boom',kind:'smoke',dark:true,x:0,z:0,y:0,size:1,puffs:p},{id:g.id+'-blast',kind:'ember-cast-ribbons',mode:'spark',count:16,x:g.x,z:g.z,y:3*z,size:z*(1.6+3*w),reach:1.7,heading:0,age:g.t,fade:1-w*w});if(g.t<.14)l.push({id:g.id+'-flash',kind:'ember-cast-light',x:g.x,y:6*z,z:g.z,size:8*z,fade:1-g.t/.14})}
  if(q>0){const p=[];for(let i=0;i<16;i++){const a=i*2.4,h=i%4/4;p.push([g.x-fx*6*z+Math.sin(a)*(2.5+5*q)*z,.5+h*6*Math.sin(q*3.1)*z,g.z-fz*6*z+Math.cos(a)*(2.5+5*q)*z,(1.3+1.1*q)*z*Math.min(1,q*5),i*1.7,Math.max(0,q*1.7-.7)])}l.push({id:g.id+'-white',kind:'smoke',x:0,z:0,y:0,size:1,puffs:p})}}
 // Hulls that are nearly done burn where they are.
 for(const e of E)if(e.k.ship&&!e.under&&e.hp>0&&e.hp<=e.max*.55&&P.far(e.x,e.z)<520)ablaze(l,e.id+'-hurt',e.x,4*(e.k.size||1),e.z,(e.k.size||1)*(e.boss?1.2:.85),1-e.hp/e.max*1.6,e.rot);
 for(const b of balls)if(b.t>=0)l.push({id:b.id,kind:'ball',x:b.x,z:b.z,y:b.y,size:1.4});
 for(const k of marks){l.push({id:k.id,kind:'mark',x:k.x,z:k.z,y:1+Math.max(0,P.monsters?.top(k.x,k.z,k.r)||0),size:k.r,fill:k.t,tint:k.bolt?'#fff6a0':'#ff5a3a'});if(k.who&&k.who.k.ship)l.push({id:k.id+'b',kind:'ball',x:k.who.x+(k.x-k.who.x)*k.t,z:k.who.z+(k.z-k.who.z)*k.t,y:5+38*Math.sin(k.t*Math.PI),size:1.5})}
 for(const o of loot)l.push({id:o.id,kind:o.kind,tint:o.tint,x:o.x,z:o.z,y:0,lift:o.rock?-1:.4*Math.sin(P.time*1.6+o.x),rot:o.a!=null?Math.PI/2-o.a:o.x,size:o.size||1.3,move:1});
 if(maw)l.push({id:maw.id,kind:'maw',x:maw.x,z:maw.z,y:0,size:2.4});
 const s=P.tale?.seaStep;s?.draw?.(l)
}});
A.bot=()=>{for(const e of E.slice()){e.hp=0;sunk(e)}};// tale-test.cjs only
A.look=(w,t)=>{if(A.storm){w.light.intensity+=1.35*A.storm+3*A.flash;w.ambient.intensity+=.62*A.storm+1.1*A.flash;w.fog.density+=.00038*A.storm}if(A.slack){w.fog.density+=.006*A.slack;w.fog.color.set('#b9c1c6');w.light.intensity*=1-.5*A.slack}};
}
