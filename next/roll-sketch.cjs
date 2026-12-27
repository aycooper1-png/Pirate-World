// Art proposal only: serves a disposable bundle to Playwright, never the trial.
// In next/: npm run build; python3 -m http.server 8765
// CHROME=/path/to/chromium node roll-sketch.cjs
// COMPILE_ONLY=1 node roll-sketch.cjs verifies the injected scene compiles.
const {build}=require('esbuild'),{readFileSync,mkdirSync}=require('node:fs'),{chromium}=require('playwright'),assert=require('node:assert/strict');
const study=`
  // 036 pose preview. Center of rotation is the moving hip, not the boots.
  if(window.rollStudy&&land&&!sailing){
   const a=window.rollStudy, b=hero.group.userData.bones, p=a.p, g=hero.group;
   const tuck=Math.sin(p*Math.PI)**.8, angle=2*Math.PI*p, pivot=b.hips.position.y;
   const h=pivot+(1.38-pivot)*tuck, turn=.24*Math.sin(p*Math.PI);
   b.hips.rotation.set(0,0,0);b.chest.rotation.set(.32*tuck,0,.12*tuck);
   b.head.rotation.set(.30*tuck,0,0);
   for(const side of ['-','+']){
    const s=side==='-'?-1:1;
    b['thigh'+side].rotation.set(-1.64*tuck,0,s*.09*tuck);
    b['shin'+side].rotation.set(2.24*tuck,0,0);
    b['foot'+side].rotation.set(-.48*tuck,0,0);
    b['upper'+side].rotation.set(-1.05*tuck,0,s*.28*tuck);
    b['forearm'+side].rotation.set(-1.48*tuck,0,0);
    b['hand'+side].rotation.set(.3*tuck,0,0);
   }
   b.scarf.rotation.x=.9*tuck;b.tip.rotation.x=.65*tuck;
   if(b.cape){b.cape.rotation.x=.84*tuck;b.hem.rotation.x=.52*tuck;}
   g.rotation.set(0,a.yaw,0);g.rotateZ(turn);g.rotateX(angle);
   const v=new T.Vector3(0,pivot,0).applyQuaternion(g.quaternion);
   g.position.set(x-v.x,y+h-v.y,z-v.z);
   window.rollStudySeen=true;
  }
`;
(async()=>{
 const out=await build({entryPoints:['scenery.js'],write:false,bundle:true,minify:true,format:'iife',plugins:[{name:'roll-sketch-only',setup(b){b.onLoad({filter:/\/scenery\.js$/},a=>{
  const src=readFileSync(a.path,'utf8'),at='  focus.value.set(x,y+3,z);illustrate();';assert(src.includes(at));return {contents:src.replace(at,study+at),loader:'js'};
 })}}]});
 if(process.env.COMPILE_ONLY){console.log('Roll sketch bundle compiled (no rendering)');return}
 mkdirSync('board/shots',{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>{requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin'}))});
  await p.route('**/world.js*',r=>r.fulfill({body:out.outputFiles[0].text,contentType:'text/javascript'}));
  await p.goto('http://localhost:8765/?look='+look);
  await p.evaluate(()=>{
   frame(18000);Play.ui.close();Play.talking=Play.panel=false;Play.foes=[];
   Play.ashore(Play.isle('Petalwind'));$('tip').hidden=true;$('postcard').style.display='none';eyes=false;walking=false;yaw=0;pitch=.15;zoom=1;dir=0;
   window.rollStart={x:player.x,y:player.y};
  });
  const phases=[0,.12,.25,.40,.55,.70,.86,1];
  for(let i=0;i<phases.length;i++){
   await p.evaluate(v=>{
    player.x=rollStart.x+16*v;player.y=rollStart.y;window.rollStudy={p:v,yaw:Math.PI/2};window.rollStudySeen=false;
    frame(18000+Math.round(v*440));if(!window.rollStudySeen||!vista)throw Error('Roll pose did not draw');
   },phases[i]);
   await p.screenshot({path:'board/shots/036-'+look+'-'+String(i+1).padStart(2,'0')+'.jpg',quality:88,timeout:60000});
  }
  assert.deepEqual(errors,[]);await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
