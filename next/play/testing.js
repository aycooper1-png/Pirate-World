'use strict';
// 051 · The test island: a button for every power on the stage, a button for every enemy in the castle court.
// Only runs when the game was opened with the Test button (?test). A new power added to copperflash.js `kinds` gets its button by itself.
if(Play.test??new URLSearchParams(location.search).has('test')){
const P=Play,PI=Math.PI,T=P.testing={},isle=()=>P.isle('Test Island'),site=k=>{const b=isle(),s=b.sites.find(s=>s.kind===k);return {x:b.x+s.x,z:b.y+s.z}};
const what={copperflash:'lightning',emberwake:'fire',rimeward:'ice',driftgrain:'sand',duskpool:'darkness',crownback:'bear',cloudkeel:'albatross',eightwake:'octopus',lanternstag:'stag',highreach:'giant',rivetheart:'iron',knockseed:'bombs',bulwarkhand:'walls',lowstar:'gravity'};
const foes=[
 ['Animals',[['hound','Hound'],['boar','Boar'],['cat','Big cat'],['bull','Bull'],['stag','Stag'],['rat','Rat'],['lizard','Lizard'],['snake','Snake'],['crab','Crab'],['rimehorn','Rimehorn']]],
 ['Flying, water and small',[['crow','Crow'],['bat','Bat'],['moth','Moth'],['wasp','Wasp'],['ray','Sky ray'],['jelly','Jelly'],['eel','Eel'],['beetle','Beetle'],['spider','Spider'],['urchin','Urchin']]],
 ['Monsters',[['slime','Slime'],['golem','Golem'],['brass','Brass giant'],['ice','Ice giant'],['mossman','Moss man'],['worm','Worm'],['cap','Spore cap'],['shade','Shade'],['drowned','Drowned'],['bride','Hollow bride']]],
 ['People',[['cutter','Cutter'],['gunner','Gunner'],['wrecker','Wrecker'],['brute','Brute'],['duelist','Duelist'],['guard','Guard'],['monk','Monk'],['hunter','Hunter'],['puppet','Puppet'],['scarecrow','Scarecrow']]],
 ['The Stooped',[['stooplong','The long one'],['stoopheavy','The heavy one'],['stoopback','Walks backwards']]]
];
let pads=null,night=false,boss=false,back=null;
const pad=(id,x,z,label,sub,tint,fn,on,up=0)=>pads.push({id:'test-'+id,x,z,label,sub,tint,fn,up,on:on||(()=>false)});
// Signposts that take you there, so that nobody has to walk half an island to try one thing.
const go=(x,z,turn=0)=>()=>P.fade(()=>{player.x=x;player.y=z;vista.landAt(player);yaw=turn;dir=yaw-Math.PI/2;pitch=.24;P.haganFight?.stop();P.magnusFight?.stop();P.idrisFight?.stop();P.osricFight?.stop();P.staticFight?.stop();P.plumbFight?.stop();P.constantFight?.stop();P.fennTest?.stop();P.foes=[]});
T.take=id=>{P.giveStray(id);night=id==='duskpool';// darkness needs the dark
 P.sound(id?'find':'tap');P.keep();P.ui.note(id?P.strayKinds[id].name+' is yours until you press another button.'+(night?' It works in the dark, so it is night now.':''):'No power now.',3000)};
T.spawn=(kind,o={})=>{
 P.staticFight?.stop();P.plumbFight?.stop();P.constantFight?.stop();P.fennTest?.stop();
 if(P.foes.length>11){P.ui.note('Twelve is enough. Beat some, or press Clear.');return null}
 const c=site('castle'),n=P.foes.length,f=P.spawn(kind,c.x+((n%5)-2)*9,c.z-14-Math.floor(n/5)*9,{group:'test',...(boss?{boss:T.names[kind]||kind}:{}),...o});
 if(f)P.sound('warn');return f
};
T.names=Object.fromEntries(foes.flatMap(g=>g[1]));

function lay(){
 pads=[];const s=site('stage'),c=site('castle'),ids=Object.keys(P.strayKinds);
 // Powers in front, in rows of seven; the boards behind stand higher, so that every one can be read from the grass.
 const order=Object.keys(what).filter(k=>ids.includes(k)).concat(ids.filter(k=>!what[k])),rows=Math.ceil(order.length/7),front=s.z+20;
 order.forEach((id,i)=>{const k=P.strayKinds[id],row=Math.floor(i/7);pad('p-'+id,s.x+(i%7-3)*11,front-row*13,k.name,what[id]||k.word||'power',k.tint,()=>T.take(id),()=>P.save.stray?.id===id,row*4.6)});
 const z=front-rows*13,up=rows*4.6;
 pad('none',s.x-33,z,'No power','sword only','#cfc8ba',()=>T.take(null),()=>!P.save.stray?.id,up);
 [['listen','Spirit Sense'],['hold','Warrior’s Spirit'],['press','King’s Spirit']].forEach(([k,n],i)=>pad('s-'+k,s.x+(i-2)*11+0,z,n,'cycle tiers','#ffb45e',()=>{const d=(P.keel.depth(k)+1)%6;P.keel.testTier(k,d);P.sound('tap');P.ui.note(n+' · '+P.keel.names[d])},()=>P.keel.depth(k)>0,up));
 pad('heal',s.x+11,z,'Heal','hearts and balance','#ff8a8a',()=>{P.save.hp=P.hearts();P.cutlassBalance=100;P.ui.stats();P.sound('win')},null,up);
 pad('night',s.x+22,z,'Day or night','press to change','#9aa8ff',()=>{night=!night;P.sound('tap');P.ui.note(night?'Night.':'Day.')},()=>night,up);
 const b=isle(),dock={x:b.x+b.port.x+3,z:b.y+b.port.shore-52},f=site('fort'),q=ship();
 const places=[['stage','The stage','powers',go(s.x,s.z+44)],['castle','The castle','enemies',go(c.x,c.z+44)],['fort','The fortress','explore',go(f.x,f.z+92)],['ship','The great ship','explore',go(q.at.x,q.at.z,-Math.PI/2)],['hulk','The Patchwake','walk aboard',go(hulk().at.x,hulk().at.z,Math.PI*.78)]];
 places.forEach(([k,n,t,fn],i)=>pad('go-'+k,dock.x-1+(i===4?0:i%2?6:-6),dock.z-24-(i>>1)*9,n,'go there · '+t,'#8ff0e4',fn,null,(i>>1)*4.6));
 // The creatures of the sea stand along the beach: each sign takes you out on your ship, to it.
 (P.monsters?.list||[]).forEach(([k,n],i)=>pad('m-'+k,dock.x+(i%2?17:-19)+(i%2?1:-1)*(i>>2)*11,dock.z-20-(i>>1)%2*13,n,'sail out to it','#7fd8ff',()=>T.sea(k),null,(i>>1)%2*3.2));
 pad('sneak',f.x+16,f.z+88,'Break in','guards, doors, strongbox','#ffb45e',()=>{T.sneak=!T.sneak;P.watch?.close();P.sound('tap');P.ui.note(T.sneak?'You are a pirate here now. The gate is shut: over the wall, through the west yard, or straight on. The orders are in the box by the bell.':'The fortress is quiet.',5600)},()=>!!T.sneak);
 pad('back1',s.x+44,s.z+34,'The castle','try it on enemies','#8ff0e4',places[1][3]);pad('back2',c.x+22,c.z+44,'The stage','another power','#8ff0e4',places[0][3]);pad('back3',c.x-22,c.z+44,'The dock','go there','#8ff0e4',go(dock.x,dock.z));
 // Enemies: four rows of ten along the front of the hall; the middle stays free as a fighting ground.
 foes.forEach(([,list],j)=>list.forEach(([kind,name],i)=>{const side=j<2?-1:1,row=j%2,own=j===4;/* the Stooped have a row of their own across the back */pad('e-'+kind,own?c.x+[-29,-16,16][i]:c.x+side*(53-row*13),own?c.z-38:c.z-42+i*8.6,name,['animal','small','monster','person','at night'][j],['#8fc46a','#7fc8d8','#c08ae0','#ff9a6a','#b9c4c0'][j],()=>T.spawn(kind),null,(1-row)*3.2)}));
 if(P.brackenFight)pad('bracken',c.x-42,c.z-38,'Old Bracken','roots, fire, water','#8fc46a',()=>{if(P.brackenFight.on){P.brackenFight.stop();return}P.unlitFight?.stop();P.hollowFight?.stop();P.haganFight?.stop();P.magnusFight?.stop();P.idrisFight?.stop();P.osricFight?.stop();P.staticFight?.stop();P.plumbFight?.stop();P.constantFight?.stop();P.fennTest?.stop();P.foes=[];P.brackenFight.start(c.x,c.z)},()=>P.brackenFight.on,0);
 if(P.hollowFight)pad('hollow',c.x-29,c.z+38,'Mother Hollow','which one isn’t real?','#b9b3c4',()=>{if(P.hollowFight.on){P.hollowFight.stop();return}night=true;P.foes=[];P.brackenFight?.stop();P.unlitFight?.stop();P.haganFight?.stop();P.magnusFight?.stop();P.idrisFight?.stop();P.osricFight?.stop();P.staticFight?.stop();P.plumbFight?.stop();P.constantFight?.stop();P.fennTest?.stop();P.hollowFight.start(c.x,c.z)},()=>P.hollowFight.on,0);
 if(P.unlitFight)pad('unlit',c.x+29,c.z-38,'The Unlit','lamps against the dark','#ffcf87',()=>{if(P.unlitFight.on){P.unlitFight.stop();return}night=true;P.foes=[];P.brackenFight?.stop();P.hollowFight?.stop();P.haganFight?.stop();P.magnusFight?.stop();P.idrisFight?.stop();P.osricFight?.stop();P.staticFight?.stop();P.plumbFight?.stop();P.constantFight?.stop();P.fennTest?.stop();P.unlitFight.start(c.x,c.z)},()=>P.unlitFight.on,0);
 if(P.haganFight)pad('hagan',c.x+16,c.z+38,'Hagan Spitt','hot iron, water','#e99c62',()=>{P.idrisFight?.stop();P.osricFight?.stop();P.staticFight?.stop();P.plumbFight?.stop();P.constantFight?.stop();P.fennTest?.stop();if(P.haganFight.on){P.haganFight.stop();return}night=false;P.haganFight.start(c.x,c.z)},()=>P.haganFight.on,0);
 if(P.magnusFight)pad('magnus',c.x-18,c.z+38,'Sir Magnus','a fair duel','#cfe0ee',()=>{P.idrisFight?.stop();P.osricFight?.stop();P.staticFight?.stop();P.plumbFight?.stop();P.constantFight?.stop();P.fennTest?.stop();if(P.magnusFight.on){P.magnusFight.stop();return}night=false;P.magnusFight.start(c.x,c.z)},()=>P.magnusFight.on,0);
 if(P.idrisFight)pad('idris',c.x-8,c.z-38,'Idris · rope memory','three knots, avoid the ring','#ffd779',()=>{P.staticFight?.stop();P.plumbFight?.stop();P.constantFight?.stop();P.fennTest?.stop();if(P.idrisFight.on){P.idrisFight.stop();return}night=false;P.idrisFight.start(c.x,c.z)},()=>P.idrisFight.on,0);
 if(P.osricFight)pad('osric',c.x+8,c.z-38,'Osric · Winter King','borrow the spear','#9de6ff',()=>{P.staticFight?.stop();P.plumbFight?.stop();P.constantFight?.stop();P.fennTest?.stop();if(P.osricFight.on){P.osricFight.stop();return}night=false;P.osricFight.start(c.x,c.z)},()=>P.osricFight.on,0);
 if(P.staticFight)pad('static',c.x-40,c.z+54,'Static · conditions','Ordo, duel, movement','#9eb2c5',()=>{P.plumbFight?.stop();P.constantFight?.stop();P.fennTest?.stop();if(P.staticFight.on){P.staticFight.stop();return}night=false;P.staticFight.start(c.x,c.z)},()=>P.staticFight.on,0);
 if(P.plumbFight)pad('plumb',c.x+40,c.z+54,'Plumb · conditions','build with people','#b9a48b',()=>{if(P.plumbFight.on){P.plumbFight.stop();return}night=false;P.plumbFight.start(c.x,c.z)},()=>P.plumbFight.on,0);
 if(P.constantFight)pad('constant',c.x-24,c.z+54,'Constant · conditions','petals and good day','#d2c5a2',()=>{if(P.constantFight.on){P.constantFight.stop();return}night=false;P.constantFight.start(c.x,c.z)},()=>P.constantFight.on,0);
 if(P.fennTest)pad('fenn',c.x+24,c.z+54,'Fenn · conditions','anonymous paper rehearsal','#d7c2a2',()=>{if(P.fennTest.on){P.fennTest.stop();return}night=false;P.fennTest.start(c.x,c.z)},()=>P.fennTest.on,0);
 pad('clear',c.x-7,c.z+38,'Clear','all enemies gone','#f3ead4',()=>{P.foes=[];P.shots=[];P.unlitFight?.stop();P.brackenFight?.stop();P.hollowFight?.stop();P.haganFight?.stop();P.magnusFight?.stop();P.idrisFight?.stop();P.osricFight?.stop();P.staticFight?.stop();P.plumbFight?.stop();P.constantFight?.stop();P.fennTest?.stop();P.sound('tap')});
 pad('boss',c.x+7,c.z+38,'Captains','make the next ones great','#ffd257',()=>{boss=!boss;P.sound('tap');P.ui.note(boss?'The next enemies come as captains: bigger and tougher.':'Ordinary enemies again.')},()=>boss)
}
// Out to deep water, with a whole ship, and the creature of your choice on its way.
let sea=null;
T.sea=k=>{const b=isle();let q=null;for(let r=2200;r<9000&&!q;r+=500)for(let i=0;i<16&&!q;i++){const x=b.x+Math.sin(i*.39+PI)*r,z=b.y+Math.cos(i*.39)*r;if(climateAt(x,z).offshore>1100)q={x,z}}
 if(!q)return false;P.fade(()=>{P.sea.clear();player.x=q.x;player.y=q.z;yaw=0;dir=-PI/2;P.ship.sync();P.ship.course=dir;P.ship.speed=60;P.save.hull=P.hullMax();P.save.hp=P.hearts();sea={k,t:0};});return true};
const ship=()=>{const b=isle(),p=b.port;return {x:b.x+p.x-62,z:b.y+p.shore+58,at:{x:b.x+p.x-3,z:b.y+p.shore+56}}};
// The salvage hulk lies off the head of the dock: the whole walk from your own ship to her hold begins here.
const hulk=()=>{const b=isle(),p=b.port;return {x:b.x+p.x+19,z:b.y+p.shore+97,at:{x:b.x+p.x+2,z:b.y+p.shore+67}}};
// Losing costs nothing here: same power, back on the dock.
const fall=P.fall;let again=null;P.fall=why=>{again=P.save.stray?.id||null;P.foes=[];const r=fall(why);if(again)P.save.stray.id=null;return r};
P.parts.push({combat:true,tick(){
 const b=isle();if(!P.on||!b)return;if(!pads){lay();night=P.save.stray?.id==='duskpool'}// opened again with darkness in hand: still night
 P.hour=night?'night':'noon';P.save.coins=Math.max(P.save.coins,500);
 if(again&&!P.falling&&!P.fading){P.giveStray(again);again=null}
 // Back from the flagship you stand on the dock, not at your own wheel.
 if(back&&!P.cave&&!P.fading&&!P.fleet.active){player.x=back.x;player.y=back.z;back=null;P.ship.aboard=false;P.ship.island=null;P.goal=null;vista.landAt(player)}
 if(sea&&P.ship?.aboard&&!P.land()){sea.t+=.03;P.save.gear.cannon=Math.max(P.save.gear.cannon||0,3);
  if(sea.k&&sea.t>1.5){if(!P.sea.events[sea.k]())P.sea.add(sea.k,player.x+90,player.y-90);sea.k=null}
  if(!sea.k&&!P.busy()&&!P.near&&!P.sea.canFire())P.near={label:'Back to the test island',d:-1,fn:()=>P.fade(()=>{P.sea.clear();sea=null;const p=b.port;player.x=b.x+p.x+3;player.y=b.y+p.shore-60;P.ship.aboard=false;P.ship.deck=null;P.ship.moor=null;P.ship.speed=0;P.helm?.release();vista.landAt(player);yaw=0;dir=-PI/2;P.save.hull=P.hullMax()})};return}
 if(P.cave||P.ship?.aboard||P.land()!==b)return;
 P.goal=null;if(P.busy())return;
 let best=null,d=4.6;for(const p of pads){const q=P.far(p.x,p.z);if(q<d){d=q;best=p}}
 if(best){if(!P.near||P.near.d>-1)P.near={label:best.id.startsWith('test-e-')?'Send '+best.label:/^test-(go|back)/.test(best.id)?'Go to '+best.label.toLowerCase():best.id.startsWith('test-m-')?'Sail to: '+best.label:'Press: '+best.label,d:-1,fn:best.fn};return}
 const s=ship();if(P.far(s.at.x,s.at.z)<9)P.near={label:'Board the great ship',d:-2,fn:()=>{const from={x:player.x,y:player.y};P.fade(()=>{if(P.fleet.visit('crownhold',from))back={x:s.at.x,z:s.at.z}},['Up the long plank of the Crownhold.'])}}
 const h=hulk();if(P.far(h.at.x,h.at.z)<8)P.near={label:'Board the Patchwake',d:-2,fn:()=>{const from={x:player.x,y:player.y};P.fade(()=>{if(P.fleet.visit('patchwake',from))back={x:h.at.x,z:h.at.z}},['Alongside the Patchwake.'])}}
},draw(l){
 if(!pads||P.cave)return;const m=P.me();
 for(const p of pads){const q=P.far(p.x,p.z);if(q>190)continue;const on=!!p.on();l.push({id:p.id,kind:'testpad',label:p.label,sub:p.sub,x:p.x,z:p.z,tint:on?'#fff3a0':p.tint,on,up:p.up,size:1,rot:0})}
 const s=ship();if(P.far(s.x,s.z)<1100)l.push({id:'test-crownhold',kind:'ship',tint:'crownhold',x:s.x,z:s.z,y:0,rot:0,size:1.8,move:0})
 const h=hulk();if(P.far(h.x,h.z)<1100)l.push({id:'test-patchwake',kind:'ship',tint:'patchwake',x:h.x,z:h.z,y:0,rot:0,size:1.8,move:0})
}});
// The fortress as a place to break into: play/watch.js with one round of everything.
(P.watches=P.watches||[]).push({id:'test-fort',on:()=>T.sneak&&P.land()===isle(),at:()=>site('fort'),reach:210,
 inside:(u,v)=>Math.abs(u)<71&&v>-65&&v<66,
 posts:[{path:[[-48,48],[-48,17],[-34,17],[-34,48]]},{path:[[40,48],[40,14],[12,14],[12,48]]},{path:[[-20,-14],[18,-14]],speed:7},{path:[[-63,-26],[-63,40]],speed:7,stop:2.4},{path:[[30,-6]],rot:-.6,rank:2,kind:'duelist',name:'The duty officer',key:1,range:22}],
 doors:[{id:'gate',u:0,v:66,w:14,rank:0,label:'the gate',kind:'fortgate',lift:15.4,key:false}],
 gates:[[0,58],[-62,-55],[62,-15]],lamps:[[31,-19],[-17,-18]],box:{u:27,v:-16,label:'the strongbox',pins:4,got:'Sealed orders. Now out, the way you like.'},
 done(){P.coins(40);P.ui.note('Out, with the orders under your arm. Nobody will believe you.',4200)}});
T.start=()=>{
 const a=document.createElement('a');a.id='leaveTest';a.href='title.html';a.textContent='Main menu';a.style.cssText='position:fixed;left:50%;bottom:max(6px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9;padding:7px 14px;border-radius:9px;background:#0a2335d9;color:#ffe6af;border:1px solid #cfac70;font:600 13px Georgia;text-decoration:none';
 document.body.append(a);P.ui.title('Test your powers','Test Island');
 document.getElementById('trial')?.remove();P.ui.note('Walk up to a sign and press the gold button: it takes you there.',5200)
};
}
