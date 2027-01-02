// 192 — staged HUD distance boundaries, both mobile orientations; no changes to tale rules.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const url=process.env.PW_URL||'http://127.0.0.1:8765/';
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [w,h,look] of [[844,390,'painted'],[390,844,'real']]){
  const p=await b.newPage({viewport:{width:w,height:h},hasTouch:true,isMobile:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(({look})=>{
   localStorage.setItem('pirate-next.look',look);localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:20,hp:5}));
   if(window.WebGL2RenderingContext)for(const C of [WebGL2RenderingContext,WebGLRenderingContext])for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])if(C.prototype[k])C.prototype[k]=()=>{};
  },{look});
  await p.goto(url,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:90000});
  const result=await p.evaluate(()=>{
   const P=Play,U=P.ui;for(let i=0;i<20&&P.talking;i++)U.next(true);
   const m=P.me(),oldGoal=P.goal,oldNear=P.near,oldTime=P.time;
   if(!P.land())throw Error('fixture is not on land');
   const rows=[];
   for(const d of [0,4,5,6,9,10,11,12,13,14,220]){
    P.goal={text:'Put your own posters up',count:'2 of 5',x:m.x+d,z:m.z};P.near=null;P.time+=.1;U.tick();
    const aim=document.querySelector('#aim');rows.push({d,small:aim.querySelector('small').textContent,arrow:aim.querySelector('svg').style.opacity,hidden:document.querySelector('#act').hidden});
   }
   P.goal={text:'Find a hidden thing',count:'close'};P.time+=.1;U.tick();const vague={text:document.querySelector('#aim small').textContent,arrow:document.querySelector('#aim svg').style.opacity};
   const sea=[0,13,14,1100,2200,6600].map(d=>U.goalDistance(d,false));
   const cave=[4,5,6,10,13].map(d=>U.goalDistance(d,true));
   P.goal=oldGoal;P.near=oldNear;P.time=oldTime;
   return {rows,sea,cave,vague};
  });
  const expected=['here','here','2 steps','3 steps','4 steps','5 steps','5 steps','5 steps','6 steps','6 steps','100 steps'];
  assert.deepEqual(result.rows.map(r=>r.small),expected.map(s=>'2 of 5 · '+s));assert(result.rows.every(r=>r.hidden&&r.arrow==='1'));
  assert.deepEqual(result.sea,['here','here','0.0 leagues','0.5 leagues','1.0 leagues','3.0 leagues']);
  assert.deepEqual(result.cave,['here','2 steps','3 steps','5 steps','6 steps']);
  assert.deepEqual(result.vague,{text:'close',arrow:'0.25'});assert.deepEqual(errors,[]);
  console.log(look,w,h,JSON.stringify(result),'PASS');await p.close();
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
