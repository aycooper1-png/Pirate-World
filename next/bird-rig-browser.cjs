// Actual game stage, both phone orientations; sample the original skinned mesh, not an animation-only viewer.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
 await p.goto('http://localhost:8765/?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:60000});
 await p.evaluate(()=>{let ct=2e4;window.F=n=>{for(let i=0;i<n;i++){ct+=33.4;window.__c=ct;performance.now=()=>window.__c;Play.save.hp=Play.hearts();frame(ct)}};Play.fade=m=>m();const b=Play.isle('Test Island'),s=b.sites.find(s=>s.kind==='castle');Play.ship.aboard=false;Play.ship.trip=null;player.x=b.x+s.x;player.y=b.y+s.z+130;vista.landAt(player);yaw=0;pitch=.22;F(3);Play.safe=1e6;window.LIST=[];Play.foes=[];Play.parts.push({combat:true,draw:l=>l.push(...LIST)})});
 for(const kind of ['crow','cliffcrow']){
 const result=await p.evaluate(async kind=>{let o={id:'q-bird',kind,x:player.x,z:player.y-8,y:Play.ground(player.x,player.y-8)+2,rot:Math.PI*.75,size:1.6,wind:0,move:0};LIST=[o];let g,parts=[];
 const find=()=>{g=null;parts=[];vista.stage.group.traverse(q=>{if(q.userData.sculptKind===kind)g=q});g?.traverse(q=>{if(q.isSkinnedMesh)parts.push(q)})};
 for(let i=0;i<60;i++){F(1);find();if(g?.userData.sculpted)break;await new Promise(r=>setTimeout(r,30))}
 if(parts.length!==3)throw Error('Expected three skinned parts, got '+parts.length);
 const S=parts[0].skeleton,B=Object.fromEntries(S.bones.map(q=>[q.name,q])),V=B.hips.position.constructor;
 const snap=()=>{g.updateMatrixWorld(true);S.update();const skin=parts.map(m=>{const a=m.geometry.attributes.position;let lo=1e9,hi=-1e9;for(let i=0;i<a.count;i++){const v=m.applyBoneTransform(i,new V().fromBufferAttribute(a,i));if(!v.toArray().every(Number.isFinite))throw Error('nonfinite vertex');lo=Math.min(lo,v.y);hi=Math.max(hi,v.y)}return [lo,hi]});return {q:Object.fromEntries(S.bones.map(q=>[q.name,q.quaternion.toArray()])),skin,finite:S.bones.every(q=>q.quaternion.toArray().every(Number.isFinite)&&Math.abs(q.quaternion.length()-1)<1e-3)}};
 const rows={};for(const name of ['flap','glide','idle','take-off','land']){rows[name]=[];for(const u of [0,.25,.5,.75,1]){o.pose=[name,u];F(1);rows[name].push(snap())}}
 delete o.pose;const natural=[];for(let i=0;i<30;i++){o.settled=i>=20;o.move=i<10?1:.0;o.wind=i>=10&&i<15?.8:0;o.swing=i>=15&&i<20?.9:0;F(1);if(i%2===0)natural.push(snap())}
 window.birdShot=(name,u)=>{o.pose=[name,u];o.settled=false;o.wind=0;o.swing=0;F(2)};
 return {kind,dressed:!!g.userData.sculpted,parts:parts.length,joints:S.bones.length,hierarchy:B.leftTip.parent===B.leftMid&&B.rightTip.parent===B.rightMid,rows,natural};
 },kind);
 assert(result.dressed,'Sculpted geometry missing: run against full checkout');assert.equal(result.joints,10);assert.equal(result.parts,3);assert(result.hierarchy);for(const samples of [...Object.values(result.rows),result.natural])assert(samples.every(s=>s.finite));
 const span=(a,b)=>Math.max(...a.map((q,i)=>Math.abs(q-b[i])));const varied={};for(const name of ['leftMid','leftTip','rightMid','rightTip']){const q=result.rows.flap.map(s=>s.q[name]);varied[name]=Math.max(...q.map(x=>span(x,q[0])));assert(varied[name]>.015,name+' did not articulate')}
 const deformed=result.rows.flap.some((s,i)=>i&&s.skin.some((v,j)=>span(v,result.rows.flap[0].skin[j])>.12));assert(deformed,'vertices did not deform');
 console.log(JSON.stringify({look,width,height,kind,dressed:result.dressed,joints:result.joints,poses:40,variation:varied,deformed}));
 if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});for(const u of process.env.ALL_SHOTS?[0,.25,.5,.75]:[0,.5]){const image=await p.evaluate(u=>{birdShot('flap',u);return document.getElementById('vista').toDataURL('image/png').split(',')[1]},u);fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+kind+'-'+u+'.png',Buffer.from(image,'base64'))}}
 await p.evaluate(()=>{LIST=[];F(3)});
 }
 assert.deepEqual(errors,[]);await p.close();
}console.log('All bird rig checks passed')}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
