// Test real sculpted snake, real stage, both phone views. No replacement models.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 if(process.env.LOOK&&process.env.LOOK!==look)continue;
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
 await p.goto('http://localhost:8765/?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:60000});
 const out=await p.evaluate(async()=>{let ct=2e4;function F(n){for(let i=0;i<n;i++){ct+=33.4;window.__c=ct;performance.now=()=>window.__c;Play.save.hp=Play.hearts();frame(ct)}}Play.fade=m=>m();const w=Play.isle('Test Island'),s=w.sites.find(s=>s.kind==='castle');Play.ship.aboard=false;Play.ship.trip=null;player.x=w.x+s.x;player.y=w.y+s.z+130;vista.landAt(player);yaw=0;pitch=.22;F(3);Play.safe=1e6;Play.foes=[];
 const o={id:'q-snake',kind:'snake',x:player.x,z:player.y-9,y:Play.ground(player.x,player.y-9),rot:0,size:1,move:1,wind:0};let list=[o];Play.parts.push({combat:true,draw:l=>l.push(...list)});
 let g,parts=[];const find=()=>{g=null;parts=[];vista.stage.group.traverse(q=>{if(q.userData.sculptKind==='snake')g=q});g?.traverse(q=>{if(q.isSkinnedMesh)parts.push(q)})};
 for(let i=0;i<60;i++){F(1);find();if(g?.userData.sculpted)break;await new Promise(r=>setTimeout(r,30))}
 if(!g?.userData.sculpted||parts.length!==9)throw Error('Expected 9 dressed meshes; '+parts.length+' / '+g?.userData.sculpted);
 const S=parts[0].skeleton,B=Object.fromEntries(S.bones.map(q=>[q.name,q])),V=B.head.position.constructor,vec=new V();
 const snap=()=>{g.updateMatrixWorld(true);S.update();let low=Infinity,high=-Infinity;for(const m of parts){const a=m.geometry.attributes.position;for(let i=0;i<a.count;i+=Math.max(1,Math.floor(a.count/300))){m.applyBoneTransform(i,vec.fromBufferAttribute(a,i)).applyMatrix4(m.matrixWorld);if(!vec.toArray().every(Number.isFinite))throw Error('nonfinite snake mesh');low=Math.min(low,vec.y-g.position.y);high=Math.max(high,vec.y-g.position.y)}}return {q:Object.fromEntries(S.bones.map(q=>[q.name,q.quaternion.toArray()])),low,high,finite:S.bones.every(q=>q.quaternion.toArray().every(Number.isFinite)&&Math.abs(q.quaternion.length()-1)<1e-3)}};
 const rows={};for(const k of ['idle','sidewinding','bite']){rows[k]=[];for(const u of [0,.25,.5,.75,1]){o.pose=[k,u];F(1);rows[k].push(snap())}}
 delete o.pose;const live=[];for(let i=0;i<30;i++){o.move=i<10?1:0;o.wind=i>=10&&i<20?(i-9)/10:0;F(1);if(i%3===0)live.push(snap())}return {parts:parts.length,joints:S.bones.length,rows,live};
 });
 assert.equal(out.joints,11);assert.equal(out.parts,9);const all=[...Object.values(out.rows).flat(),...out.live];assert(all.every(a=>a.finite));const floor=Math.min(...all.map(a=>a.low));assert(floor>-.06,'belly below ground: '+floor);const arc=(a,b)=>2*Math.acos(Math.min(1,Math.abs(a.reduce((n,v,i)=>n+v*b[i],0))));const body=Array.from({length:8},(_,i)=>{const q=out.rows.sidewinding.map(a=>a.q['spine'+(i+1)]);return Math.max(...q.map(v=>arc(v,q[0])))});assert(body.filter(x=>x>.05).length>=6,'chain should actually articulate');const q=out.rows.bite.map(a=>a.q.jaw),jaw=Math.max(...q.map(v=>arc(v,q[0])));assert(jaw>.05,'jaw actually opens');console.log(JSON.stringify({look,width,height,poses:all.length,parts:out.parts,joints:out.joints,body,jaw,low:Math.min(...all.map(a=>a.low)),high:Math.max(...all.map(a=>a.high))}));assert.deepEqual(errors,[]);await p.close()
 }finally{await b.close()}
}console.log('Snake stage motion checks passed')})().catch(e=>{console.error(e);process.exit(1)});
