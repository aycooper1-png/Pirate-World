const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const {build}=require('esbuild');

const fixture=`
import {giantSquidArt as previewSquid} from './play/giant-squid-art.js';
window.squidPreview=canvas=>{
 const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.1,500);
 scene.background=new T.Color(REAL?'#798d9c':'#91aab7');
 scene.add(new T.HemisphereLight('#f5f9ff','#3b3e56',2.0));
 const sun=new T.DirectionalLight('#fff0d4',2.5);sun.position.set(-12,31,25);scene.add(sun);
 const water=new T.Mesh(new T.PlaneGeometry(1200,1200),new T.MeshLambertMaterial({color:'#49727d'}));
 water.rotation.x=-Math.PI/2;scene.add(water);
 const model=previewSquid(ActorBatch),cutter=ship(Batch,{Group:T.Group},true);
 cutter.position.set(1,0,28);cutter.rotation.y=.18;cutter.scale.setScalar(1.5);
 scene.add(model.group,cutter);
 let now=0;
 const box=new T.Box3();
 return (phase,yaw)=>{
  const w=innerWidth,h=innerHeight,d=w<h?159:110;
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  camera.position.set(Math.sin(yaw)*d,66,Math.cos(yaw)*d);
  camera.lookAt(0,1,13);
  const mode=phase==='dive'?{under:true}:phase==='reach'?{wind:.62}:{wind:0};
  model.seaMonster(mode,now+=.69);
  const arms=model.group.children.slice(2),bounds=arms.map(mesh=>box.setFromBufferAttribute(mesh.geometry.attributes.position).clone());
  renderer.render(scene,camera);
  return {limbs:arms.length,suckers:model.group.children[1].count,tip:Math.max(...bounds.map(b=>b.max.z)),above:Math.max(...bounds.map(b=>b.max.y))};
 };
};
`;
const html='<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}canvas{display:block}</style><canvas id="art"></canvas><script src="seas.js"></script><script src="discoveries.js"></script><script src="world.js"></script><script>window.pose=window.squidPreview(document.getElementById("art"))</script>';

(async()=>{
 const {outputFiles}=await build({stdin:{contents:fs.readFileSync('scenery.js','utf8')+'\n'+fixture,resolveDir:process.cwd()},bundle:true,format:'iife',write:false});
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try {
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const base='http://127.0.0.1:'+(process.env.PORT||8765);
   await page.route('**/world.js*',r=>r.fulfill({contentType:'application/javascript',body:outputFiles[0].text}));
   await page.route('**/squid-fixture.html*',r=>r.fulfill({contentType:'text/html',body:html}));
   await page.goto(base+'/squid-fixture.html?look='+look);
   await page.waitForFunction(()=>typeof pose==='function');
   if(process.env.SHOTS)fs.mkdirSync(process.env.SHOTS,{recursive:true});
   const poses={};
   for(const [phase,angle] of [['swim',.95],['reach',.82],['dive',.95]]){
    poses[phase]=await page.evaluate(([phase,angle])=>pose(phase,angle),[phase,angle]);
    if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+look+'-'+phase+'.png'});
   }
   assert(poses.swim.limbs===10&&poses.swim.suckers===200,JSON.stringify(poses));
   assert(poses.reach.tip>poses.swim.tip+5&&poses.reach.above>poses.swim.above+5,JSON.stringify(poses));
   assert(poses.dive.above<-7,JSON.stringify(poses));
   await page.addInitScript(()=>{requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:31,hp:5,hull:6,chapter:99}));});
   await page.goto(base+'/?voyage=adventure&look='+look);
   await page.waitForFunction(()=>Play.on&&vista&&Play.sea);
   const actual=await page.evaluate(()=>{
    const P=Play,b=P.isle('Petalwind');
    const p={x:b.x,z:b.y+b.h*1.25+2200};
    const sea=!islandAt(p.x,p.z);
    P.panel=P.fading=P.talking=false;$('tip').hidden=true;P.tale.leave();P.sea.clear();
    P.put(p.x,p.z);P.ship.sync();yaw=0;zoom=.6;pitch=.21;
    const s=P.sea.add('arms',p.x+24,p.z-87,{t:.4,rot:.28});
    const draw=()=>vista.stage.group.getObjectByName('Giant squid');
    frame(20000);let g=draw();
    if(!g)return {sea,missing:true};
    const below=g.children[0].position.y;
    let tickTime=20000,gripped=0,opened=false,armCount=0,shots=0,y=-50;
    const advance=()=>{tickTime+=1000/30;P.safe=999;P.save.hull=P.hullMax();step(1/30,tickTime);P.tick(1/30,tickTime)};
    for(let i=0;i<180&&s.mode!=='grip';i++)advance();
    armCount=P.sea.list().filter(e=>e.owner===s&&e.hp>0).length;
    gripped=P.sea.drag>0||s.mode==='grip';
    // The old single instant 'wind' hit is gone. Cannons must clear grip targets before the body surfaces.
    for(let i=0;i<30*65&&s.mode!=='up';i++){if(i%6===0&&P.sea.canFire()){P.sea.fire();shots++}advance()}
    // The transition to 'up' initializes exposure on the next ordinary tick.
    advance();opened=s.mode==='up'&&s.open===1&&!s.under;frame(tickTime);g=draw();
    y=g?g.getWorldPosition(g.position.clone()).y:-50;
    const state={mode:s.mode,under:s.under,opened,armCount,gripped,shots,armsLeft:P.sea.list().filter(e=>e.owner===s&&e.hp>0).length};
    P.sea.clear();frame(tickTime+34);
    return {sea,below,y,state,removed:!draw()};
   });
   assert(actual.sea&&actual.state.armCount===4&&actual.state.gripped&&actual.state.opened&&actual.state.armsLeft===0&&actual.removed,JSON.stringify(actual));
   assert.deepEqual(errors,[]);
   console.log(look,JSON.stringify({poses,actual}));
   await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
