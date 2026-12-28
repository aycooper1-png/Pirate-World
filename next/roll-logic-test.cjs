// Headless tests of actual roll state machine and actual core damage gates.
// Mock terrain, timing and inputs; not a rendered/mobile test.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const b={name:'Petalwind',biome:'grass'},player={x:0,y:0};let mode='clear',input=[1,0],strikes=0,evades=0,falls=0,body=[];
const cave={b,x:0,z:0,solid:(x,z)=>x>4&&x<4.8};
const P={on:true,busy:()=>false,land:()=>P.cave?b:footAt(player.x,player.y),footAt:(x,z)=>footAt(x,z),
 me:()=>P.cave?{x:P.cave.x,z:P.cave.z}:{x:player.x,z:player.y},put:(x,z)=>{if(P.cave){P.cave.x=x;P.cave.z=z}else{player.x=x;player.y=z}},
 wade:()=>false,ground:(x,z)=>mode==='cliff'&&x>5?12:0,rollInput:()=>input,evade:()=>evades++,strike:r=>{assert.equal(r,true);strikes++},
 walkHeight:(x,z)=>P.ground(x,z),moveFeet:(x,z)=>P.put(x,z),
 time:0,foes:[],bodies:()=>body.slice(),airy:new Set(['wasp']),ship:{},wait:0,swing:0,push:{x:0,z:0},sound(){},safe:0,save:{hp:5},has:()=>false,ui:{flash(){},stats(){}},fall:()=>falls++};
function footAt(x,z){return mode==='shore'&&x>5?null:b}
const ctx={Play:P,player,islandAt:footAt,dir:0,walking:false,groundSpeed:0,dirty:false,atlas:false,book:{open:false},jumpTime:0,jumpHeight:()=>0,
 vista:{blocked:(x,z)=>mode==='wall'&&x>=4&&x<=5,stage:{burst(){}}}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('play/roll.js','utf8'),ctx);
const code=fs.readFileSync('play/core.js','utf8');vm.runInContext('const P=Play;'+code.slice(code.indexOf('P.hurt='),code.indexOf('P.heal=')),ctx);
function reset(m='clear'){mode=m;body=[];P.foes=[];P.dodge=null;P.cave=null;P.rollRest=0;P.wait=P.swing=0;P.safe=0;P.save.hp=5;player.x=player.y=0;ctx.atlas=false;ctx.jumpTime=0;P.ship={};P.busy=()=>false}
function tick(n,dt=.01){for(let i=0;i<n;i++)P.rollAdvance(dt)}
for(let i=0;i<8;i++){reset();const a=i*Math.PI/4;input=[Math.cos(a),Math.sin(a)];assert(P.rollStart());tick(44);assert(!P.dodge);assert(Math.abs(player.x-16*input[0])<1e-6);assert(Math.abs(player.y-16*input[1])<1e-6);assert(Math.abs(Math.atan2(Math.sin(ctx.dir-a),Math.cos(ctx.dir-a)))<1e-6);assert(!P.rollStart());tick(28);assert(P.rollStart())}
for(const m of ['wall','shore','cliff']){reset(m);input=[1,0];assert(P.rollStart());tick(44);assert(player.x<=(m==='wall'?4:5));assert(player.x>3)}
reset();P.cave=cave;cave.x=cave.z=0;assert(P.rollStart());tick(44);assert(cave.x<=4&&cave.x>3);
reset();body=[[8,0,1]];assert(P.rollStart());tick(44);assert(player.x<=8-2.15&&player.x>5);
reset();P.foes=[{x:8,z:0,hp:2,size:1,kind:'hound'}];assert(P.rollStart());tick(44);assert(player.x<6);
reset();P.foes=[{x:8,z:0,hp:2,size:1,kind:'wasp'}];assert(P.rollStart());tick(44);assert(Math.abs(player.x-16)<1e-6);
for(const [t,hit] of [[.05,true],[.12,false],[.23,false],[.35,true],[.43,true]]){reset();assert(P.rollStart());tick(Math.round(t*100));assert.equal(P.hurt(1,'test',{air:1}),hit);assert.equal(P.save.hp,hit?4:5)}
reset();assert(P.rollStart());tick(12);assert(P.rollBuffer());assert(P.rollBuffer());tick(32);assert.equal(strikes,1);assert(!P.dodge);
reset();P.swing=.3;P.wait=.2;assert(!P.rollStart());P.swing=.75;assert(P.rollStart());P.rollCancel();assert(!P.dodge);assert(!P.rollStart());
for(const key of ['aboard','trip']){reset();P.ship[key]=true;assert(!P.rollStart())}
reset();ctx.jumpTime=.3;assert(!P.rollStart());reset();ctx.atlas=true;assert(!P.rollStart());
console.log('8 headings, cooldown, wall/shore/cliff/cave, people/foe/airy, 5 hit timings, one buffered cut, late stroke/cancel and ship/air/chart gates passed; evades',evades,'falls',falls)
