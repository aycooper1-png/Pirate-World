'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..');
let checks=0;
function test(name,fn){fn();checks++;console.log('PASS',name)}
function game(saved,roam=false,crown=false){
 const storage=new Map();if(saved)storage.set('pirate-next.play.v1',JSON.stringify(saved));if(roam)storage.set('pirate-next.mode','roam');
 const b={name:'Petalwind',culture:'test',x:0,y:0},g={name:'Green Cathedral',culture:'test',x:1000,y:0};
 const player={x:0,y:0},notes=[],buttons=[],listeners={},chunks=[];
 const scope={console,URLSearchParams,worlds:[b,g],player,visit:false,vista:{solid:()=>false,height:()=>4,landAt(){},stage:{burst(){}},blocked:()=>false},islandAt:(x,z)=>Math.hypot(x,z)<190?b:Math.hypot(x-1000,z)<190?g:null,landing:o=>o.y,
  yaw:0,pitch:0,dir:0,walking:false,atlas:false,book:{open:false},jumpHeight:()=>0,clamp:(v,a,c)=>Math.max(a,Math.min(c,v)),location:{search:'',pathname:'/'},performance:{now:()=>0},CustomEvent:class{},Event:class{},dispatchEvent(){},addEventListener:(e,f)=>{listeners[e]=f},
  localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},seen:new Set(),
  document:{body:{classList:{add(){}},append:b=>buttons.push(b)},addEventListener(){},createElement:()=>({classList:{toggle(){}},setAttribute(){},setPointerCapture(){},textContent:''})},
  $:()=>({classList:{add(){}}}),setTimeout(){},stop(){}};
 const ctx=vm.createContext(scope);
 vm.runInContext(fs.readFileSync(path.join(root,'play/core.js'),'utf8'),ctx);
 const P=vm.runInContext('Play',ctx);
 Object.assign(P,{cutlassBalance:100,ui:{start(){},captain(){},note:t=>notes.push(t),flash(){},stats(){},tick(){}},tale:{mend(){},resume(){},restart(){}},wild:{start(){},washUp(){P.washed=true}},sound(){},log:(where,text)=>P.save.log.unshift({where,text}),bodies:()=>[],wound:(f,d)=>{f.hp-=d},move:(f,x,z,slide)=>{assert.equal(slide,false);f.x+=x;f.z+=z},strike:()=>{P.struck=true},rollStart:()=>true,cutlassGuardDown:()=>true,cutlassAdvance:()=>{},fade:f=>{chunks.push(f)},cutlassCancel(){}});
 if(crown)vm.runInContext(fs.readFileSync(path.join(root,'play/crownback.js'),'utf8'),ctx);
 vm.runInContext(fs.readFileSync(path.join(root,'play/copperflash.js'),'utf8'),ctx);
 P.begin();
 const part=P.parts.at(-1);
 const draw=()=>{const l=[];part.draw(l,1);return l};
 const acquire=(id='copper')=>{const q=draw().find(o=>o.id==='stray-'+id);assert(q);player.x=q.x;player.y=q.z;part.tick(.016);assert.equal(P.near.label,id==='copper'?'Take Copperflash':'Take Crownback');P.act()};
 const save=()=>JSON.parse(storage.get('pirate-next.play.v1'));
 return {P,scope,notes,buttons,listeners,part,acquire,draw,save,storage,chunks,player};
}
test('first Stray appears at Petalwind and requires physical interaction',()=>{const a=game();assert(!a.P.copperflash.available);assert.equal(a.draw().filter(o=>o.id==='stray-copper').length,1);a.part.tick(.016);assert(!a.P.save.stray.id);a.acquire();assert.equal(a.P.save.stray.id,'copperflash');assert(a.P.copperflash.available);assert(!a.draw().some(o=>o.id==='stray-copper'));assert.equal(a.save().stray.id,'copperflash')});
test('normal save, inventory and old learned knots persist',()=>{const a=game();a.P.save.name='Captain';a.P.save.coins=73;a.P.save.crew=['oru'];a.P.save.items={shell:2};a.P.save.knots=['gull'];a.P.save.worn=['gull'];a.P.keep();const b=game(a.save());assert(b.P.worn('gull'));b.acquire();assert(!b.P.worn('gull'));const c=game(b.save());assert(c.P.copperflash.available);assert.equal(c.P.save.name,'Captain');assert.equal(c.P.save.coins,73);assert.equal(c.P.save.items.shell,2);assert.equal(c.P.save.crew[0],'oru');assert.equal(c.P.save.worn[0],'gull')});
test('a normal reload cannot grant a Stray or change roam storage',()=>{const a=game();const before=a.save();const b=game(before,true);assert(!b.P.copperflash.available);assert(!b.P.save.stray);assert.equal(b.P.roam,true);assert.deepEqual(b.save(),before)});
test('tap consumes shared Balance, finishes, blocks concurrent roll and guard during cast',()=>{const a=game();a.acquire();a.buttons[0].onclick({detail:0});assert(a.P.copperflash.active);assert.equal(a.P.cutlassBalance,82);assert.equal(a.P.rollStart(),false);assert.equal(a.P.cutlassGuardDown(),false);assert.equal(a.P.canJump(),false);for(let i=0;i<12;i++)a.part.tick(.1);assert(!a.P.copperflash.active);assert(a.P.rollStart())});
test('busy, ship, cave, air and low balance refuse a cast',()=>{const a=game();a.acquire();for(const x of [{ship:{aboard:true}},{ship:{trip:true}},{cave:{b:{}}},{talking:true},{ride:{}}]){Object.assign(a.P,x);a.buttons[0].onclick({detail:0});assert(!a.P.copperflash.active);for(const k of Object.keys(x))a.P[k]=null}a.P.cutlassBalance=10;a.buttons[0].onclick({detail:0});assert(!a.P.copperflash.active);assert.equal(a.P.cutlassBalance,10)});
test('death settles and writes loss, clue and ordinary penalties once before fade',()=>{const a=game();a.acquire();a.P.save.coins=100;a.P.fall('test');assert.equal(a.save().stray.id,null);assert.equal(a.save().stray.site,'Green Cathedral');assert.equal(a.save().falls,1);assert.equal(a.save().coins,85);assert.equal(a.chunks.length,1);assert(!a.P.copperflash.active);a.P.fall('again');assert.equal(a.save().falls,1);assert.equal(a.chunks.length,1);const b=game(a.save());assert(!b.P.copperflash.available);b.player.x=1000;b.player.y=0;b.acquire();assert.equal(b.save().stray.id,'copperflash')});
test('ordinary hit evades only during transformation, grounded counter cancels it',()=>{const a=game();a.acquire();a.buttons[0].onclick({detail:0});const hp=a.P.save.hp;
 assert.equal(a.P.hurt(1,'ordinary',{from:{x:0,z:0}}),false);assert.equal(a.P.save.hp,hp);
 // Core's normal roll/guard/jump/air logic remains the damage authority.
 a.P.hurt(1,'counter',{from:{x:0,z:0,copperCounter:true}});assert(!a.P.copperflash.active);assert.equal(a.P.save.hp,hp-1)});
test('rank two actually adds a second short hop; Meeting requires a press at rank three',()=>{const a=game();a.acquire();a.P.save.stray.rank=2;a.P.save.stray.uses=8;
 a.buttons[0].onclick({detail:0});assert.equal(a.P.copperflash.route.length,2);for(let i=0;i<12;i++)a.part.tick(.1);
 a.P.save.stray.rank=3;a.P.save.stray.uses=24;a.P.cutlassBalance=100;a.P.safe=0;
 a.listeners.keydown({key:'k',repeat:false,preventDefault(){}});const hp=a.P.save.hp;
 assert.equal(a.P.hurt(1,'ordinary',{from:{x:0,z:0}}),false);assert.equal(a.P.save.hp,hp);assert(a.P.copperflash.active);assert.equal(a.P.cutlassBalance,82);
 a.listeners.keyup({key:'k'});assert.equal(a.P.cutlassBalance,82)});
test('hold circuit costs 48 and every traversed landing remains on the island',()=>{const a=game();a.acquire();let clock=0;a.scope.performance.now=()=>clock;
 a.listeners.keydown({key:'k',repeat:false,preventDefault(){}});clock=500;a.listeners.keyup({key:'k'});
 assert(a.P.copperflash.active);assert.equal(a.P.cutlassBalance,52);assert.equal(a.P.copperflash.route.length,3);
 for(let i=0;i<12;i++){a.part.tick(.1);assert(a.scope.islandAt(a.player.x,a.player.y))}
 assert(!a.P.copperflash.active)});
test('a circuit breaks nearby loose cargo and throws an ordinary foe without moving the boss',()=>{
 const a=game();a.acquire();const {P,player,listeners}=a;
 const barrel=a.draw().find(o=>o.kind==='barrel');assert(barrel);player.x=barrel.x;player.y=barrel.z+3;
 const foe={x:player.x+5,z:player.y,hp:20,size:1,k:{man:true}},boss={x:player.x-5,z:player.y,hp:40,boss:'test',size:1};
 P.foes=[foe,boss];let t=0;a.scope.performance.now=()=>t;
 listeners.keydown({key:'k',repeat:false,preventDefault(){}});t=480;listeners.keyup({key:'k'});
 assert(!a.draw().some(o=>o.id===barrel.id));assert.equal(P.copperflash.blackout,.09);
 assert(foe.x>player.x+11&&foe.recoil.fall&&foe.hp===14);assert.equal(boss.x,player.x-5);assert.equal(P.cutlassBalance,52);
 a.part.tick(.1);assert.equal(P.copperflash.blackout,0);P.copperflash.cancel();assert.equal(P.copperflash.flashAt,null)
});
console.log(checks+' lifecycle checks passed');
// Regression checks on the exact swept routing engine.
const copper=vm.runInNewContext(fs.readFileSync(path.join(root,'play/copperflash.js'),'utf8')+'\ncopperEngine',{});
const scene={me:{x:0,z:0},wall:false,closed:false,hit:0,put:0,fizzle:0};
const C=copper({ready:()=>true,me:()=>scene.me,aim:()=>()=>0,pass:(a,b)=>!(scene.closed||scene.wall&&b.x>4&&b.x<6),landing:()=>true,targets:()=>[],hit:()=>scene.hit++,put:d=>{scene.me=d;scene.put++},pulse(){},name(){},bearing:()=>0,fizzle:()=>scene.fizzle++,evade(){}});
test('swept path rejects a clear endpoint behind a thin wall',()=>{scene.wall=true;assert.equal(C.clear({x:0,z:0},{x:10,z:0}),false)});
test('impossible circuit does not spend Balance',()=>{scene.closed=true;assert.equal(C.fire(true),false);assert.equal(C.energy,100);assert.equal(scene.fizzle,1)});
test('route becoming blocked mid-cast leaves the captain at the last safe point',()=>{scene.closed=false;scene.wall=false;C.marks=[{x:10,z:0}];assert(C.fire(false));scene.wall=true;C.tick(.2);assert.equal(scene.put,0);assert.equal(C.active,false);assert.equal(scene.me.x,0)});
console.log(checks+' checks including swept paths passed');


function crownGame(saved){const a=game(saved,false,true);a.player.x=1000;a.player.y=0;return a}
test('Crownback discovery in Green Cathedral; no simultaneous Copperflash or knots',()=>{
 const a=crownGame();a.P.save.knots=['gull'];a.P.save.worn=['gull'];a.acquire('crown');
 assert.equal(a.save().stray.id,'crownback');assert(!a.P.copperflash.available);assert(!a.P.worn('gull'));
 assert(!a.draw().some(o=>o.id==='stray-crown'));a.player.x=0;assert(!a.draw().some(o=>o.id==='stray-copper'))
});
test('cycle human hybrid whole then human, spending shared Balance only for growth',()=>{
 const a=crownGame();a.acquire('crown');const B=a.P.crownback;
 for(const form of [1,2,0]){a.buttons[0].onclick({detail:0});assert.equal(B.form,form)}
 assert.equal(a.P.cutlassBalance,75);assert(a.P.canJump());assert(a.P.rollStart())
});
test('larger forms require real radial clearance and cannot cross land boundary',()=>{
 const a=crownGame();a.acquire('crown');const B=a.P.crownback;
 a.scope.vista.strayFit=(x,z,r)=>r<5;
 a.buttons[0].onclick({detail:0});assert.equal(B.form,1);const energy=a.P.cutlassBalance;
 a.buttons[0].onclick({detail:0});assert.equal(B.form,1);assert.equal(a.P.cutlassBalance,energy);
 a.scope.vista.strayFit=()=>true;a.buttons[0].onclick({detail:0});assert.equal(B.form,2);
 assert(!a.P.strayFootClear(1185,0));assert(a.P.strayFootClear(1100,0));
 a.scope.vista.strayFit=()=>false;a.part.tick(.1);assert.equal(B.form,0)
});
test('roar has one contact, physical range, wall occlusion, nonboss knockback',()=>{
 const a=crownGame();a.acquire('crown');let clock=0;a.scope.performance.now=()=>clock;
 const m=a.P.me();let count=0;a.P.move=(f,x,z)=>{f.x+=x;f.z+=z;count++};
 a.P.foes=[{id:'near',x:m.x+10,z:m.z,hp:20,size:1,k:{man:true},look:{armed:true},wind:.8},{id:'wall',x:m.x-12,z:m.z,hp:20,size:1},{id:'far',x:m.x+60,z:m.z,hp:20,size:1}];
 a.scope.vista.solid=(x,z,r)=>x<m.x-4&&x>m.x-7;
 a.scope.vista.strayFit=()=>true;
 a.listeners.keydown({key:'k',repeat:false,preventDefault(){}});clock=500;a.listeners.keyup({key:'k'});
 assert.equal(a.P.crownback.form,2);assert.equal(a.P.crownback.action,'roar');assert.equal(a.P.cutlassBalance,56);
 assert.equal(a.P.strike(),false);assert.equal(a.P.rollStart(),false);
 for(let i=0;i<7;i++)a.part.tick(.1);assert.equal(a.P.foes[0].hp,20);
 for(let i=0;i<10;i++)a.part.tick(.1);
 assert.equal(a.P.foes[0].hp,10);assert.equal(a.P.foes[1].hp,20);assert.equal(a.P.foes[2].hp,20);assert.equal(count,1);
 assert(a.P.crownback.impact);assert.equal(a.P.crownback.action,null)
});
test('switching to sea, cave or a talk resets the form but not the power',()=>{
 const a=crownGame();a.acquire('crown');a.buttons[0].onclick({detail:0});assert(a.P.crownback.form);
 a.P.ship={trip:true};a.part.tick(.1);assert.equal(a.P.crownback.form,0);assert.equal(a.save().stray.id,'crownback')
});
test('reload starts safely human; death records correct power and recovery site',()=>{
 let a=crownGame();a.acquire('crown');a.buttons[0].onclick({detail:0});assert.equal(a.P.crownback.form,1);
 a=crownGame(a.save());assert.equal(a.P.crownback.form,0);assert.equal(a.save().stray.id,'crownback');
 a.P.fall('test');assert.equal(a.save().stray.id,null);assert.equal(a.save().stray.lostId,'crownback');assert.equal(a.save().stray.site,'Petalwind');
 a=game(a.save(),false,true);a.player.x=0;a.player.y=0;a.acquire('crown');assert.equal(a.save().stray.id,'crownback')
});
console.log(checks+' shared Stray checks passed');
