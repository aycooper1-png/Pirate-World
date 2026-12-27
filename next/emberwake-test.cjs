const assert=require('node:assert/strict'),{emberwakeEngine}=require('./play/emberwake.js');
let p,ready,wet,rank,balance,wall,foes,waves,hits;
function fixture(opts={}){p={x:0,z:0};ready=true;wet=!!opts.wet;rank=opts.rank||1;balance=100;wall=opts.wall??Infinity;foes=[];waves=[];hits=[];return emberwakeEngine({ready:()=>ready,damp:()=>wet,rank:()=>rank,balance:()=>balance,bearing:()=>Math.PI/2,me:()=>({...p}),put:q=>p=q,pass:(a,b)=>b.x<=wall,open:q=>q.x<=wall,clear:(a,b)=>b.x<=wall,targets:()=>foes,spend:n=>balance-=n,start(){},finish(){},hit:(f,n)=>hits.push([f.id,n]),wave:(q,r,i)=>waves.push([r,i]),flame(){}})}
const advance=(E,sec)=>{for(let i=0;i<Math.ceil(sec/.016);i++)E.tick(.016)};
let E=fixture();foes=[{id:'path',x:14,z:0,size:1},{id:'far',x:65,z:0}];assert(E.cast());assert.equal(balance,80);assert(E.evade(true,false)&&!E.evade(true,true));advance(E,.86);assert(Math.abs(p.x-24)<.1&&!E.active&&E.patches.length>=5);assert(hits.some(h=>h[0]==='path')&&!hits.some(h=>h[0]==='far'));assert(hits.filter(h=>h[0]==='path').length<=2);advance(E,3);assert.equal(E.patches.length,0);
E=fixture({wall:10});foes=[{id:'blocked',x:15,z:0,size:1}];assert(E.cast());advance(E,.9);assert(p.x<=10&&p.x>9.4&&!hits.length);assert(E.patches.every(q=>q.x<=10));
E=fixture({wet:true});assert.equal(E.cost(),29);assert.equal(E.cost(true),67);assert(E.cast());advance(E,.9);assert(Math.abs(p.x-15.6)<.1);
E=fixture({rank:2});assert(E.cast());advance(E,.9);assert(Math.abs(p.x-32)<.1);
E=fixture({rank:3});foes=[{id:'a',x:7,z:0},{id:'b',x:19,z:0},{id:'c',x:29,z:0},{id:'out',x:60,z:0}];assert(E.cast(true));advance(E,1.32);assert.deepEqual(waves.map(a=>a[1]),[0,1,2]);assert.deepEqual(waves.map(a=>Math.round(a[0])),[12,23,34]);assert(hits.filter(h=>h[1]>=9).length===3&&!hits.some(h=>h[0]==='out'));assert(E.patches.length<=24);assert.equal(balance,54);assert(!E.cast());
E=fixture();assert(E.cast(false,true));assert(E.active.mode==='meeting');advance(E,.5);assert.equal(p.x,0);
E=fixture();assert(E.cast());ready=false;E.tick(.02);assert(!E.active&&!E.patches.length);
E=fixture();balance=19;assert(!E.cast());
console.log('PASS fire transformation window; swept dash and wall; nonstacking trail; dry/wet cost and range; rank 2; triple radial front; rank 3; Meeting; cancellation; insufficient balance');
