const assert=require('node:assert/strict');
const {lanternstagEngine}=require('./play/lanternstag.js');

let position={x:0,z:0},balance=100,room=true,dry=true,wall=-Infinity,sideWall=false,rank=1;
let hits=0,catches=0;
const foe={x:0,z:-4},behind={x:0,z:5};
const stag=lanternstagEngine({
 ready:()=>dry,me:()=>position,put:q=>{position=q},bearing:()=>0,rank:()=>rank,dry:()=>dry,
 spend:n=>{if(n>balance)return false;balance-=n;return true},
 fit:()=>room,pass:(_,q,r)=>q.z-r>wall&&(!sideWall||q.x===0),visible:()=>true,
 targets:()=>[foe,behind],hit:f=>{assert.equal(f,foe);hits++},
 counter:()=>catches++,signal:()=>{}
});
const advance=seconds=>{for(let t=0;t<seconds;t+=.02)stag.tick(.02)};

assert(stag.tap());
assert.equal(stag.form,false);
assert.equal(balance,91);
assert.equal(stag.catch(behind,false),false,'the tines only cover the front');
assert(stag.catch(foe,false));
assert.equal(catches,1);
assert(!stag.catch(foe,false),'the light can catch only once');
assert.equal(balance,91);
advance(1.1);
sideWall=true;
assert(!stag.catch(foe,true),'a blocked sidestep does not spend Balance');
assert.equal(balance,91);
sideWall=false;
assert(stag.catch(foe,true));
assert.equal(balance,76);
advance(1.1);
position={x:0,z:0};
room=false;
assert(!stag.hold(),'blocked growth stays human');
assert.equal(balance,76);
room=true;
assert.equal(stag.hold(),'grow');
assert.equal(balance,48);
advance(.3);
assert.equal(position.z,0,'the visible wind-up gives the player time to read the lane');
wall=-13;
advance(1.3);
assert(position.z<=-6&&position.z>-6.86,'a new obstacle stops the whole swept volume');
assert(stag.form);
assert(!stag.clear(0,-8),'walking shares the run clearance');
advance(.6);
assert.equal(stag.hold(),'shrink');
assert.equal(balance,48);
assert.equal(stag.form,false);
assert.equal(stag.pace(),1);
wall=-Infinity;rank=2;balance=100;position={x:0,z:0};
assert.equal(stag.hold(),'grow');
advance(1.4);
assert(position.z<-25,'rank two extends the lane');
foe.x=position.x;foe.z=position.z-4;behind.x=position.x;behind.z=position.z+5;
advance(.6);
assert(stag.strike());
advance(.63);
assert.equal(hits,1,'one hit on the front target during the antler strike');
dry=false;advance(.03);
assert(!stag.form,'wet footing resets the form');
stag.reset();assert.equal(stag.spark,0);
console.log('PASS Lanternstag two forms, one-use tap, timed catch, Balance, withheld growth, swept run, antler strike, reset');
