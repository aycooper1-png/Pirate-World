const assert=require('node:assert/strict');
(async()=>{
 const {knockseed,KNOCKSEED:c}=await import('../play/knockseed.js');
 let balance=100,user={x:0,z:0},foe={id:'f',x:12,z:0},hits=[],recoil=[],bursts=[],valid=true,hull={x:9,z:1,id:'h'},attached=[];
 const K=knockseed({user:()=>({...user}),balance:()=>balance,spend:n=>balance-=n,reach:(a,b)=>valid,surface:p=>valid&&(!p.id||p.id===hull?.id),resolve:p=>p.id?{...p,x:hull?.x??p.x,z:hull?.z??p.z}:p,targets:()=>[foe],blast:p=>{bursts.push(p.order);if(p.id)attached.push([p.x,p.z])},strike:(o,p)=>hits.push([o.id,p.order]),recoil:(u,p)=>recoil.push(p.order),armed(){}});
 const tick=s=>{for(let i=0;i<Math.ceil(s/.01);i++)K.tick(.01)};
 assert.equal(K.tap({x:14,z:0}),'reach');assert.equal(balance,100);assert.equal(K.tap({x:11,z:0}),'armed');assert.equal(balance,81);tick(1.1);assert.equal(bursts.length,0);tick(.07);assert.deepEqual(bursts,[1]);assert.deepEqual(hits,[['f',1]]);assert.equal(recoil.length,1);tick(.4);
 balance=100;bursts=[];hits=[];recoil=[];assert.equal(K.hold({x:10,z:0}),'armed');assert.equal(balance,45);assert.equal(K.pending().length,5);tick(2.4);assert.deepEqual(bursts,[1,2,3,4,5]);assert.equal(hits.length,1);assert.equal(recoil.length,1);tick(.5);
 valid=false;assert.equal(K.tap({x:5,z:0}),'reach');valid=true;balance=100;assert.equal(K.tap({x:10,z:0}),'armed');valid=false;tick(1.4);assert.deepEqual(bursts,[1,2,3,4,5]);valid=true;tick(.4);assert.equal(K.tap({x:.2,z:0,self:true,ax:1,az:0}),'armed');tick(1.2);assert.equal(recoil.length,2);tick(.4);
 balance=100;assert.equal(K.tap({x:10,z:0,id:'h'}),'armed');hull.x=44;hull.z=23;tick(1.2);assert.deepEqual(attached,[[44,23]]);tick(.4);
 assert.equal(K.tap({x:9,z:0,id:'h'}),'armed');hull=null;tick(1.5);assert.equal(attached.length,1);tick(.4);balance=100;assert.equal(K.tap({x:5,z:0}),'armed');K.cancel();tick(2);assert.equal(K.pending().length,0);
 console.log('PASS fuse, missed surface, ordered Fivefold, one contact/actor, own recoil once, moving hull attachment, vanished hull and cancel');
})().catch(e=>{console.error(e);process.exitCode=1});
