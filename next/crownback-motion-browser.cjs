// Actual trial-state Crownback form at a broad clearing; assert the original sculpture
// is attached to the live scene, walk/stop, and gameplay-driven swipe/roar.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const look=process.env.LOOK||'painted',width=look==='painted'?844:390,height=look==='painted'?390:844;
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
 await p.goto('http://localhost:8765/?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:60000});
 const out=await p.evaluate(async()=>{const P=Play;let t=20000;function F(n){for(let i=0;i<n;i++){t+=33.4;window.__c=t;performance.now=()=>window.__c;P.save.hp=P.hearts();frame(t)}}P.fade=m=>m();P.testing.take('crownback');P.foes=[];P.shots=[];P.ship.aboard=false;P.ship.trip=null;P.safe=1e6;
 const w=P.isle('Test Island'),s=w.sites.find(s=>s.kind==='castle'),ox=w.x+s.x,oz=w.y+s.z;P.put(ox,oz+30);vista.landAt(player);let loc=null;
 for(let dz=-100;dz<=100&&!loc;dz+=10)for(let dx=-100;dx<=100&&!loc;dx+=10){const x=ox+dx,z=oz+dz;let ok=true;for(let a=0;a<8&&ok;a++)for(let d=0;d<=24;d+=3){const X=x+Math.sin(a*Math.PI/4)*d,Z=z+Math.cos(a*Math.PI/4)*d;if(islandAt(X,Z)!==w||vista.solid(X,Z,2)||P.wade?.(X,Z)){ok=false;break}}if(ok)loc={x,z}}
 if(!loc)throw Error('No clearing');P.put(loc.x,loc.z);yaw=0;pitch=.25;F(2);P.cutlassBalance=100;
 const B=P.crownback;if(!B.transform(2,true))throw Error('Whole bear form refused');F(1);
 let g=null;const find=()=>{g=null;vista.stage.group.parent.traverse(q=>{if(q.userData.sculptKind==='bigbear')g=q})};
 for(let i=0;i<50;i++){find();if(g?.userData.sculpted)break;await new Promise(r=>setTimeout(r,50));if(i%5===0)F(1)}
 if(!g?.userData.sculpted)throw Error('Original bear sculpture not attached');
 const V=g.position.constructor,vec=new V(),snapshot=()=>{g.updateMatrixWorld(true);let n=0,low=Infinity,high=-Infinity;const positions=[];g.traverse(m=>{if(!m.isMesh)return;positions.push(m.position.toArray());const a=m.geometry.attributes.position;for(let i=0;i<a.count;i+=Math.max(1,Math.floor(a.count/160))){vec.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld);if(!vec.toArray().every(Number.isFinite))throw Error('nonfinite bear vertex');low=Math.min(low,vec.y-g.position.y);high=Math.max(high,vec.y-g.position.y);n++}});return {n,low,high,positions}};
 const ready=snapshot();let start=B.gait;held.add('w');F(8);held.clear();const walk=snapshot(),gait=B.gait;F(3);const stop=snapshot();
 P.cutlassBalance=100;if(!B.attack(false))throw Error('Swipe refused');F(5);const swipe=snapshot();for(let i=0;i<17&&B.action;i++)F(1);for(let i=0;i<8;i++)F(1);
 P.cutlassBalance=100;if(!B.attack(true))throw Error('Roar refused');F(12);const roar=snapshot();return {form:B.form,start,gait,ready,walk,stop,swipe,roar,action:B.action}
 });
 assert.equal(out.form,2);assert(out.gait>out.start,'walk advances exact gameplay gait');assert.equal(out.action,'roar');for(const q of [out.ready,out.walk,out.stop,out.swipe,out.roar])assert(q.n>500&&q.low>-.5&&q.high>10,'actual sculpture bounds '+JSON.stringify({n:q.n,low:q.low,high:q.high}));assert.notDeepEqual(out.walk.positions,out.ready.positions);assert.notDeepEqual(out.swipe.positions,out.stop.positions);assert.notDeepEqual(out.roar.positions,out.swipe.positions);assert.deepEqual(errors,[]);console.log(JSON.stringify({look,width,height,gait:out.gait,poses:[out.ready,out.walk,out.stop,out.swipe,out.roar].map(q=>({n:q.n,low:q.low,high:q.high}))}));await p.close()
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
