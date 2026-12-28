const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const {build}=require('esbuild');

const fixture=`
import {coilingSerpentArt as previewSerpent} from './play/coiling-serpent-art.js';
window.serpentPreview=canvas=>{
 const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.1,500);
 scene.background=new T.Color(REAL?'#7995a4':'#92afba');
 scene.add(new T.HemisphereLight('#eef9fa','#214448',2.0));
 const sun=new T.DirectionalLight('#fff4d0',2.6);sun.position.set(-14,29,36);scene.add(sun);
 const plane=new T.Mesh(new T.PlaneGeometry(1200,1200),new T.MeshLambertMaterial({color:'#356e77'}));
 plane.rotation.x=-Math.PI/2;scene.add(plane);
 const model=previewSerpent(ActorBatch),cutter=ship(Batch,{Group:T.Group},true);
 cutter.position.set(-19,0,9);cutter.rotation.y=-.27;cutter.scale.setScalar(1.55);
 scene.add(model.group,cutter);
 const bounds=new T.Box3();
 let now=0;
 return (phase,yaw)=>{
  const w=innerWidth,h=innerHeight,d=w<h?143:91;
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  camera.position.set(Math.sin(yaw)*d,w<h?51:49,Math.cos(yaw)*d);
  camera.lookAt(-7,3,-14);
  const mode=phase==='dive'?{lift:-3}:phase==='strike'?{wind:.93}:{wind:.06};
  for(let i=0;i<72;i++)model.seaMonster(mode,now+=1/60);
  model.group.updateMatrixWorld(true);
  const head=model.group.children[1],vertices=model.group.children[0].geometry.attributes.position;
  bounds.setFromBufferAttribute(vertices);
  renderer.render(scene,camera);
  return {headY:head.position.y,headZ:head.position.z,top:bounds.max.y,tail:bounds.min.z,vertices:vertices.count};
 };
};
`;
const html='<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}canvas{display:block}</style><canvas id="art"></canvas><script src="seas.js"></script><script src="discoveries.js"></script><script src="world.js"></script><script>window.pose=window.serpentPreview(document.getElementById("art"))</script>';

(async()=>{
 const {outputFiles}=await build({stdin:{contents:fs.readFileSync('scenery.js','utf8')+'\n'+fixture,resolveDir:process.cwd()},bundle:true,format:'iife',write:false});
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try {
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const base='http://127.0.0.1:'+(process.env.PORT||8765);
   await page.route('**/world.js*',r=>r.fulfill({contentType:'application/javascript',body:outputFiles[0].text}));
   await page.route('**/serpent-fixture.html*',r=>r.fulfill({contentType:'text/html',body:html}));
   await page.goto(base+'/serpent-fixture.html?look='+look);
   await page.waitForFunction(()=>typeof pose==='function');
   if(process.env.SHOTS)fs.mkdirSync(process.env.SHOTS,{recursive:true});
   const poses={};
   for(const [phase,angle] of [['rise',.90],['strike',.65],['dive',.90]]){
    poses[phase]=await page.evaluate(([phase,angle])=>pose(phase,angle),[phase,angle]);
    if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+look+'-'+phase+'.png'});
   }
   assert(poses.rise.headY>9&&poses.rise.tail<-45&&poses.rise.vertices===540,JSON.stringify(poses));
   assert(poses.strike.headZ-poses.rise.headZ>8&&poses.rise.headY-poses.strike.headY>6,JSON.stringify(poses));
   assert(poses.dive.headY<-10&&poses.dive.top<-3,JSON.stringify(poses));
   await page.addInitScript(()=>{requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:31,hp:5,hull:6,chapter:99}));});
   await page.goto(base+'/?voyage=adventure&look='+look);
   await page.waitForFunction(()=>Play.on&&vista&&Play.sea);
   const actual=await page.evaluate(()=>{
    const P=Play,b=P.isle('Petalwind');
    const p={x:b.x,z:b.y+b.h*1.25+2200};
    const sea=!islandAt(p.x,p.z);
    P.panel=P.fading=P.talking=false;$('tip').hidden=true;P.tale.leave();P.sea.clear();
    P.put(p.x,p.z);P.ship.sync();yaw=0;zoom=.6;pitch=.21;
    const s=P.sea.add('serpent',p.x+30,p.z-81,{t:.5,rot:.22,under:true});
    const draw=()=>vista.stage.group.getObjectByName('Coiling sea serpent');
    frame(20000);let g=draw();
    if(!g)return {sea,missing:true};
    const below=g.children[1].position.y;
    s.t=0;
    let y=-50,wind=0,raised=0;
    for(let i=1;i<=55;i++){
     const time=2e4+i*33.33;
     P.tick(1/30,time);frame(time);
     g=draw();
     y=Math.max(y,g?.children[1].position.y??-50);
     wind=Math.max(wind,s.wind);
     if(s.up>0)raised++;
    }
    const state={t:s.t,up:s.up,d:P.far(s.x,s.z),busy:P.busy(),land:P.land()?.name||null};
    P.sea.clear();frame(24000);
    return {sea,below,y,wind,raised,state,removed:!draw()};
   });
   assert(actual.sea&&actual.below<-10&&actual.y>2&&actual.wind>0&&actual.removed,JSON.stringify(actual));
   assert.deepEqual(errors,[]);
   console.log(look,JSON.stringify({poses,actual}));
   await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
