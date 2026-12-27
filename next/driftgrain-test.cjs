const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const make = vm.runInNewContext(fs.readFileSync('./play/driftgrain.js','utf8')+'\ndriftgrainEngine');
const foe = (id,x,z) => ({id,x,z});
const setup = (options={}) => {
 const s = {me:{x:0,z:0},balance:100,rank:3,ready:true,damp:false,bearing:0,
  wind:{x:0,z:0},foes:[],surface:()=> 'dry',visible:()=>true,refuse:false,...options};
 const trail=[],hits=[],tells=[],notices=[];
 const D = make({
  ready:()=>s.ready,me:()=>s.me,put:q=>{assert.equal(s.surface(q),'dry');s.me=q;trail.push(q)},
  surface:q=>s.surface(q),bearing:()=>s.bearing,wind:()=>s.wind,damp:()=>s.damp,rank:()=>s.rank,
  balance:()=>s.balance,spend:n=>{if(s.refuse)return false;s.balance-=n;return true},
  visible:(a,b)=>s.visible(a,b),targets:()=>s.foes,disturb:(f,m,q,side)=>hits.push([f.id,m,side]),
  tell:move=>tells.push(move),notice:message=>notices.push(message)
 });
 const run = (time,dt=1/60) => {for(let t=0;t<time-1e-8;t+=dt)D.tick(Math.min(dt,time-t))};
 return {D,s,hits,trail,tells,notices,run};
};

let t = setup({rank:1,foes:[foe('guard',0,-5),foe('off lane',3,-5),foe('screened',0,-8)],
 visible:(a,b)=>b.id!=='screened'});
assert(t.D.cast());assert.equal(t.D.pace(),0);t.run(.7);
assert.equal(t.s.me.z,-12);assert.equal(t.D.form,null);assert.equal(t.s.balance,82);
assert.deepEqual(t.hits,[['guard','slip',0]]);assert(!t.D.cast());assert.equal(t.D.pace(),1);
t.run(.4);assert(t.D.cast());

t = setup({rank:1,foes:[foe('left',-3,-10),foe('right',3,-10),foe('middle',0,-10)]});
assert(t.D.cast('divide'));t.run(.5);
assert(t.D.form.lanes[1].x-t.D.form.lanes[0].x>=6);
t.run(.7);assert.equal(t.s.me.z,-22);assert.equal(t.D.form,null);assert.equal(t.s.balance,64);
assert.deepEqual(t.hits,[['left','divide',-1],['right','divide',1]]);
assert(t.D.wake.length<=40 && t.D.wake.every(mark=>Math.abs(mark.x)<=3.05));
t.run(3);assert.equal(t.D.wake.length,0);

const rejects = [
 {surface:q=>q.z< -2.5 && q.z> -2.92?'blocked':'dry'},
 {surface:q=>q.z< -2.5?'wet':'dry'},
 {surface:q=>q.z< -2.5 && q.z> -8?'gap':'dry'},
 {damp:true}, {wind:{x:.7,z:0}}, {ready:false}, {balance:17}, {refuse:true}
];
for(const {mode,...options} of rejects){
 t=setup(options);const old=t.s.balance;
 assert(!t.D.cast(mode),JSON.stringify(options));
 assert.equal(t.s.balance,old);assert.equal(t.D.cooldown,0);assert.equal(t.D.wake.length,0);assert.equal(t.notices.length,1);
}

t=setup({surface:q=>q.z< -6 && q.z> -6.42?'blocked':'dry'});assert(t.D.cast());t.run(.65);
assert.equal(t.s.me.z,-6);assert.equal(t.s.balance,82);
t=setup({surface:q=>q.z< -7?'wet':'dry'});assert(t.D.cast());t.run(.65);assert.equal(t.s.me.z,-7);
t=setup({surface:q=>q.z<= -10?'gap':'dry'});assert(t.D.cast());t.run(.65);assert.equal(t.s.me.z,-9.75);
t=setup({mode:'divide',surface:q=>q.x>2 && q.z< -9 && q.z> -9.4?'blocked':'dry'});
assert(t.D.cast('divide'));t.run(1.2);assert.equal(t.s.me.z,-9);assert.equal(t.s.balance,64);
t=setup({rank:2});assert(t.D.cast('divide'));t.run(1.2);assert.equal(t.s.me.z,-25);

const dryGap = q=>q.z< -3 && q.z> -5?'gap':'dry';
t=setup({surface:dryGap});assert(t.D.cast());t.run(.2);
assert(t.D.form.at.z< -3 && t.s.me.z>= -3);t.run(.5);assert.equal(t.s.me.z,-12);
assert(t.trail.every(q=>dryGap(q)==='dry'));
t=setup({surface:dryGap});assert(t.D.cast());t.run(.2);
t.s.wind={x:.8,z:0};t.D.tick(.016);
assert.equal(t.D.form,null);assert(t.s.me.z>= -3);assert.match(t.notices.at(-1),/crosswind/);
t=setup();assert(t.D.cast());t.run(.11);
t.s.surface=q=>q.z< -3.2 && q.z> -3.6?'blocked':'dry';t.run(.4);
assert.equal(t.D.form,null);assert(t.s.me.z>= -3.2);

t=setup({wind:{x:.45,z:0}});assert(t.D.cast());t.run(.65);
assert(Math.abs(t.s.me.z+9.36)<.0001);assert.equal(t.s.balance,77);
t=setup({wind:{x:0,z:1}});assert(t.D.cast());t.run(.65);
assert.equal(t.s.me.z,-12);assert.equal(t.s.balance,82);
t=setup({bearing:Math.PI/2});assert(t.D.cast());t.run(.65);
assert.equal(t.s.me.x,12);assert(Math.abs(t.s.me.z)<1e-6);

const guard = foe('guard',1,-2),timed={timed:true};
t=setup({rank:3});assert(t.D.meet(guard,timed));assert.equal(t.D.pace(),.42);
assert(!t.D.meet(guard,timed));assert(!t.D.cast());assert.equal(t.s.balance,78);
t.run(.7);assert.equal(t.D.pace(),1);assert.deepEqual(t.hits,[['guard','meeting',0]]);
t=setup({rank:3});assert(t.D.meet(guard,timed));t.run(.53);assert.equal(t.D.pace(),.42);
t.D.tick(.01,true);assert.equal(t.D.pace(),1);
for(const options of [{rank:1},{rank:2},{damp:true},{wind:{x:.9,z:0}},{visible:()=>false}]){
 t=setup(options);assert(!t.D.meet(guard,timed));assert.equal(t.s.balance,100);
}
t=setup();assert(!t.D.meet(guard,{timed:true,heavy:true}));assert(!t.D.meet(guard,{timed:false}));
assert(!t.D.meet(foe('far',0,-9),timed));assert.equal(t.s.balance,100);

const marks=[foe('print',2,-8),foe('too far',1,-25),foe('behind the wall',2,-12)];
t=setup({visible:(a,b)=>b.id!=='behind the wall'});assert(t.D.read(marks));
assert.equal(t.D.survey.marks.length,1);assert.equal(t.D.survey.marks[0].id,'print');
assert.equal(t.s.balance,80);assert(!t.D.cast());t.run(4.6);assert(t.D.survey);t.run(.3);assert(!t.D.survey);
t=setup();assert(t.D.read(marks));t.s.me={x:0,z:-11};t.D.tick(.02);assert(!t.D.survey);
t=setup();assert(t.D.read(marks));t.D.tick(.02,true);assert(!t.D.survey);
t=setup({rank:2});assert(!t.D.read(marks));assert.equal(t.s.balance,100);
t=setup();assert(!t.D.read([marks[1]]));assert.equal(t.s.balance,100);
for(const [options,reason] of [[{damp:true},/Wet sand/],[{wind:{x:.8,z:0}},/crosswind/],[{balance:10},/Balance/]]){
 t=setup(options);assert(!t.D.cast());assert.match(t.notices[0],reason);
}

t=setup();assert(t.D.cast());t.run(.2);assert(t.D.wake.length);t.s.ready=false;t.D.tick(.02);
assert.equal(t.D.form,null);assert.equal(t.D.wake.length,0);assert.equal(t.D.cooldown,0);
t=setup();assert(t.D.cast('divide'));t.D.tick(NaN);assert.equal(t.D.form.distance,0);
t.D.reset();assert.equal(t.D.cooldown,0);assert.equal(t.D.pace(),1);
console.log('PASS Driftgrain: dry swept slip and split, center refuge, wind and wet counters, safe gap and return, Balance, timed Meeting, tide-high survey and reset');

const land={name:'Sunspill',weather:'clear'};
let me={x:0,z:0},owned=true,floor=()=>0,water=()=>false,wall=()=>false;
const captain={land:()=>land,me:()=>me,put:(x,z)=>{me={x,z}},ground:(x,z)=>floor(z),wade:(x,z)=>water(z),
 save:{stray:{rank:1},flags:{}},cutlassBalance:100,time:12,helm:{windAt:()=>-Math.PI/2},push:{x:0,z:0},
 foes:[],airy:new Set(),sound:()=>{},ui:{note:line=>feedback.push(line)},move:(f,x,z)=>{f.x+=x;f.z+=z}};
const feedback=[];
const mount=vm.runInNewContext(['driftgrain','driftgrain-voyage'].map(file=>fs.readFileSync('./play/'+file+'.js','utf8')).join('\n')+'\ndriftgrainVoyage',{
 islandAt:(x,z)=>water(z)?null:land,vista:{strayFit:(x,z)=>!wall(x,z)}
});
const bridge=mount(captain,{owned:()=>owned,eligible:()=>true,bearing:()=>0,visible:()=>true});
assert.equal(bridge.surface({x:0,z:-3}),'dry');
floor=z=>z< -3.5&&z> -4.5?-1.5:0;
assert.equal(bridge.surface({x:0,z:-4}),'gap');
floor=z=>z< -3.5&&z> -4.5?-3:0;
assert.equal(bridge.surface({x:0,z:-4}),'blocked');
floor=()=>0;water=z=>z< -7;assert.equal(bridge.surface({x:0,z:-8}),'wet');
assert(bridge.engine.cast());for(let i=0;i<30;i++)bridge.engine.tick(1/30);
assert.equal(me.z,-7);assert.equal(captain.cutlassBalance,82);assert.equal(captain.cutlassBalanceUntil,13);
bridge.engine.reset();me={x:0,z:0};water=()=>false;
captain.foes=[{x:3.05,z:-8,hp:10,wind:1},{x:0,z:-9,hp:10,wind:1}];
assert(bridge.engine.cast('divide'));for(let i=0;i<33;i++)bridge.engine.tick(1/30);
assert.equal(captain.foes[0].wind,0);assert.equal(captain.foes[0].x,5.15);assert.equal(captain.foes[1].wind,1);
bridge.engine.reset();land.weather='rain';assert(!bridge.engine.cast());assert.match(feedback.at(-1),/Wet sand/);
land.weather='clear';owned=false;assert(!bridge.engine.cast());assert.equal(captain.cutlassBalance,46);
console.log('PASS Driftgrain voyage boundary: dry support, low and deep sills, water, shared Balance, live foe deflection contract and ownership gate');
