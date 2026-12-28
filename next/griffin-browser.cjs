const assert = require('node:assert/strict');
const fs = require('node:fs');
const {chromium} = require('playwright');
const {build} = require('esbuild');

const fixture = `
import {griffinArt as previewGriffin} from './play/griffin-art.js';
window.griffinPreview = canvas => {
 const renderer = new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 const scene = new T.Scene(), camera = new T.PerspectiveCamera(37,1,.1,200);
 scene.background = new T.Color('#8fabb9');
 scene.add(new T.HemisphereLight('#f3f4ff','#6f5951',1.9));
 const sun = new T.DirectionalLight('#fff1ca',2.2);
 sun.position.set(-6,8,8);
 scene.add(sun);
 const model = previewGriffin(ActorBatch);
 scene.add(model);
 const bounds = new T.Box3();
 return (phase,attack,yaw) => {
  const w=innerWidth, h=innerHeight;
  renderer.setSize(w,h,false);
  model.userData.tick(phase,attack);
  model.updateMatrixWorld(true);
  const size=bounds.setFromObject(model).getSize(new T.Vector3());
  camera.aspect=w/h;
  camera.updateProjectionMatrix();
  const distance=w<h?75:33;
  camera.position.set(Math.sin(yaw)*distance,8,Math.cos(yaw)*distance);
  camera.lookAt(0,.4,0);
  renderer.render(scene,camera);
  return {w,h,span:size.x,depth:size.z,height:size.y};
 };
};
`;
const html = '<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}canvas{display:block}</style><canvas id="art"></canvas><script src="seas.js"></script><script src="discoveries.js"></script><script src="world.js"></script><script>window.pose=window.griffinPreview(document.getElementById("art"))</script>';

async function main(){
 const source = fs.readFileSync('scenery.js','utf8');
 const hook = 'render.legend=legend;render.sightings=legends.sites;';
 assert(source.includes(hook));
 const bundled = await build({
  stdin:{contents:source.replace(hook, hook+'render.griffinFixture=()=>legends.beasts().find(g=>g.name==="Griffin"&&g.visible);')+'\n'+fixture,resolveDir:process.cwd()},
  bundle:true, format:'iife', write:false
 });
 const browser = await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader']});
 try {
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];
   page.on('pageerror', error=>errors.push(error.message));
   await page.route('**/world.js*',route=>route.fulfill({contentType:'text/javascript',body:bundled.outputFiles[0].text}));
   await page.route('**/griffin-fixture.html*', route=>route.fulfill({contentType:'text/html',body:html}));
   const base='http://127.0.0.1:'+(process.env.PORT||8765);
   await page.goto(base+'/griffin-fixture.html?look='+look);
   await page.waitForFunction(()=>typeof pose==='function');
   if(process.env.SHOTS)fs.mkdirSync(process.env.SHOTS,{recursive:true});
   const poses=[];
   for(const [label,phase,attack,yaw] of [['glide',.04,0,-.62],['talons',.08,.5,.43],['profile',.07,.08,1.32]]){
    const result=await page.evaluate(([t,a,y])=>pose(t,a,y),[phase,attack,yaw]);
    assert.equal(result.w,width);assert.equal(result.h,height);
    assert(result.span>9&&result.depth>9&&result.height>3,JSON.stringify(result));
    poses.push(result);
    if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+look+'-'+label+'.png'});
   }
   assert(poses[1].height>poses[0].height*1.35,'Talons pose must clearly pull the wings up');
   await page.addInitScript(()=>{requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:31,hp:5,hull:6}));});
   await page.goto(base+'/?voyage=adventure&look='+look,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>Play.on&&vista&&vista.griffinFixture);
   const wild=await page.evaluate(()=>{
    const P=Play,b=P.isle('Wind Harp'),s=b.sites.find(q=>q.kind==='town');
    P.fade=f=>f();P.tale.leave();P.tale.land=()=>{};P.ashore(b);P.put(b.x+s.x,b.y+s.z);
    P.talking=P.fading=P.panel=false;
    frame(20000);
    const g=vista.griffinFixture();
    return g?{name:g.name,island:P.land()?.name,y:g.position.y,parts:g.children[0].children.length}:null;
   });
   assert(wild&&wild.island==='Wind Harp'&&wild.parts>=8&&Number.isFinite(wild.y),JSON.stringify(wild));
   assert.deepEqual(errors,[]);
   console.log(look,width,height,JSON.stringify({poses,wild}));
   await page.close();
  }
 } finally {await browser.close()}
}
main().catch(error=>{console.error(error);process.exitCode=1});
