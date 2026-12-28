const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.pirate.v1',JSON.stringify({v:1,name:'Rin',side:'pirate',arc:{ch:1,i:2,flags:{},saved:{officer:1}}}))});
 await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=pirate&look='+look);
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.tale&&vista,{},{timeout:60000});
 const info=await p.evaluate(()=>{
  const P=Play,B=P.isle('Lark Quay');P.fade=m=>m();P.tale.leave();P.save.arc={ch:1,i:2,flags:{},saved:{officer:1}};P.ashore(B);P.tale.land(B);
  P.panel=false;P.talking=false;P.safe=999;document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;
  let ct=20000;window.F=n=>{for(let i=0;i<n;i++){step(1/30,ct+=33.4);P.tick(1/30,ct)}vista(ct,B,yaw,pitch,true)};
  const h=P.tale.side.people.hale;P.settle(h,B);P.put(h.x+7,h.z+2);vista.landAt(player);yaw=Math.atan2(h.x-player.x,player.y-h.z);pitch=.92;eyes=true;zoom=1.45;F(3);
  window.measure=()=>{const g=vista.stage.group.children.find(o=>o.userData.restPose==='hale');if(!g)return null;g.updateMatrixWorld(true);const points={};g.traverse(o=>{if(o.isBone)points[o.name]=o.getWorldPosition(o.position.clone()).toArray().map((v,i)=>+(v-g.position.toArray()[i]).toFixed(2))});
  let min=Infinity,max=-Infinity;g.traverse(o=>{if(!o.isSkinnedMesh)return;o.skeleton.update();let v=o.position.clone();for(let i=0;i<o.geometry.attributes.position.count;i+=7){o.getVertexPosition(i,v);o.localToWorld(v);let y=v.y-g.position.y;min=Math.min(min,y);max=Math.max(max,y)}});return {points,min,max}};
  return {step:P.tale.current?.def?.who,near:P.near?.label,pose:measure(),location:[h.x,h.z],height:P.ground(h.x,h.z)};
 });console.log(look,JSON.stringify(info));assert.equal(info.step,'hale');assert(info.pose&&info.near?.includes('Corin'));assert(info.pose.min>-.15&&info.pose.min<.2&&info.pose.max<4.0);assert(info.pose.points['hand-'][1]<.45&&info.pose.points['foot-'][1]<.6&&info.pose.points['foot+'][1]<.6);
 if(process.env.SHOTS){await p.addStyleTag({content:'#note,#banner,#postcard{visibility:hidden!important}'});await p.screenshot({path:process.env.SHOTS+'/074-hale-'+look+'.jpg',quality:88})}
 await p.locator('#act').tap();await p.waitForFunction(()=>!!Play.talking);const talking=await p.evaluate(()=>{F(2);return {pose:measure(),speaker:Play.speaker}});assert(talking.pose&&talking.speaker==='Corin Hale');
 await p.evaluate(()=>{const P=Play,B=P.isle('Lark Quay');P.talking=false;P.tale.leave();P.save.arc={ch:1,i:2,flags:{},saved:{}};P.ashore(B);P.tale.land(B);F(2)});assert.equal(await p.evaluate(()=>measure()),null);
 assert.deepEqual(errors,[]);await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
