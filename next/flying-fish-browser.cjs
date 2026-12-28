const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const {build}=require('esbuild');

const fixture=`
import {flyingFishArt as previewFish} from './play/flying-fish-art.js';
window.fishPreview=canvas=>{
 const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(36,1,.1,60);
 scene.background=new T.Color('#8faeb9');
 scene.add(new T.HemisphereLight('#eff8ff','#bedce4',2.1));
 const sun=new T.DirectionalLight('#fff1d9',2.7);sun.position.set(3,7,6);scene.add(sun);
 const fish=previewFish(ActorBatch);scene.add(fish);
 const bounds=new T.Box3();
 return (time,spread,angle)=>{
  const w=innerWidth,h=innerHeight,d=w<h?13.3:9.6;
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  camera.position.set(Math.sin(angle)*d,d*.48,Math.cos(angle)*d);camera.lookAt(0,0,-.1);
  fish.userData.fishTick(time,spread);fish.updateMatrixWorld(true);
  const size=bounds.setFromObject(fish).getSize(new T.Vector3());renderer.render(scene,camera);
  return [size.x,size.y,size.z];
 };
};
`;
const html='<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}canvas{display:block}</style><canvas id="art"></canvas><script src="seas.js"></script><script src="discoveries.js"></script><script src="world.js"></script><script>window.pose=window.fishPreview(document.getElementById("art"))</script>';
async function main(){
 const hook='render.legend=legend;render.sightings=legends.sites;';
 const world=fs.readFileSync('scenery.js','utf8');
 assert(world.includes(hook));
 const code=world.replace(hook,hook+"render.fishFixture=()=>scene.getObjectByName('Flying fish school');");
 const {outputFiles}=await build({stdin:{contents:code+'\n'+fixture,resolveDir:process.cwd()},bundle:true,format:'iife',write:false});
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader']});
 try {
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   const base='http://127.0.0.1:'+(process.env.PORT||8765);
   await p.route('**/world.js*',r=>r.fulfill({contentType:'text/javascript',body:outputFiles[0].text}));
   await p.route('**/fish-fixture.html*',r=>r.fulfill({contentType:'text/html',body:html}));
   await p.goto(base+'/fish-fixture.html?look='+look);
   await p.waitForFunction(()=>typeof pose==='function');
   if(process.env.SHOTS)fs.mkdirSync(process.env.SHOTS,{recursive:true});
   const poses=[];
   for(const [name,t,spread,angle] of [['glide',.15,1,.72],['dive',.35,.1,1.24]]){
    poses.push(await p.evaluate(([t,s,a])=>pose(t,s,a),[t,spread,angle]));
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+look+'-'+name+'.png'});
   }
   assert(poses[0][0]>4&&poses[1][0]<poses[0][0]*.7,JSON.stringify(poses));
   await p.addInitScript(()=>{requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:31,hp:5,hull:6}));});
   await p.goto(base+'/?voyage=adventure&look='+look,{waitUntil:'domcontentloaded'});
   await p.waitForFunction(()=>Play.on&&vista&&vista.fishFixture);
   const samples=await p.evaluate(()=>{
    const P=Play,home=P.isle('Petalwind');
    P.fade=f=>f();P.tale.leave();P.tale.land=()=>{};P.panel=P.fading=P.talking=false;
    let spot;
    for(let r=home.h;r<home.h+3000&&!spot;r+=75)for(let i=0;i<12&&!spot;i++){
     const a=i*Math.PI/6,x=home.x+Math.sin(a)*r,z=home.y+Math.cos(a)*r;
     if(!islandAt(x,z)&&climateAt(x,z).offshore>500)spot={x,z};
    }
    if(!spot)throw new Error('no offshore specimen site');
    P.put(spot.x,spot.z);
    const school=vista.fishFixture(),fish=school.children[0];
    const draw=t=>{vista(t,null,0,.20,false);return {x:fish.position.x,y:fish.position.y,z:fish.position.z,n:school.visible?school.children.filter(q=>q.visible).length:0}};
    const takeoff=draw(30000),glide=draw(31150),dive=draw(32330),rest=draw(35400);
    P.ashore(home);vista(35500,home,0,.20,false);
    return {takeoff,glide,dive,rest,shore:school.visible,scale:school.children.map(q=>q.scale.x)};
   });
   assert(samples.takeoff.n===1&&samples.glide.n===6&&samples.dive.n>=1&&samples.rest.n===0,JSON.stringify(samples));
   assert(samples.glide.y>samples.takeoff.y+2&&samples.glide.y>samples.dive.y+2);
   assert(Math.hypot(samples.dive.x-samples.takeoff.x,samples.dive.z-samples.takeoff.z)>35);
   assert(!samples.shore);
   assert.deepEqual(errors,[]);
   console.log(look,JSON.stringify({poses,samples}));
   await p.close();
  }
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
