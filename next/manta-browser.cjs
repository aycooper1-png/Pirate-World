const assert = require('node:assert/strict');
const fs = require('node:fs');
const {chromium} = require('playwright');
const {build} = require('esbuild');

const fixture=`
import {mantaArt as buildManta} from './play/manta-art.js';
window.mantaPreview=canvas=>{
 const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.1,90);
 scene.background=new T.Color('#9cb4bf');
 scene.add(new T.HemisphereLight('#eff8ff','#bcae9c',2));
 const sun=new T.DirectionalLight('#fff5dd',2);
 sun.position.set(-5,7,6);scene.add(sun);
 const creature=buildManta();scene.add(creature);
 return (t,side)=>{
  const w=innerWidth,h=innerHeight,d=w<h?33:18;
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  camera.position.set(-d*.56,d*(side==='below'?-.49:side==='top'?.72:.23),d*.75);
  camera.lookAt(0,0,-1);
  creature.userData.mantaTick(t);
  renderer.render(scene,camera);
  const p=creature.children[1].geometry.attributes.position;
  return p.getY(p.count-1);
 };
};
`;
const html='<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}canvas{display:block}</style><canvas id="art"></canvas><script src="seas.js"></script><script src="discoveries.js"></script><script src="world.js"></script><script>window.pose=window.mantaPreview(document.getElementById("art"))</script>';

async function main(){
 const source=fs.readFileSync('scenery.js','utf8');
 const marker='render.legend=legend;render.sightings=legends.sites;';
 assert(source.includes(marker));
 const app=source.replace(marker, marker+`
  render.mantaFixture=()=>({
   school:scene.getObjectByName('Sky manta school'),
   actors:theater.group.children.filter(o=>o.name==='Sky manta')
  });
 `);
 const output=await build({stdin:{contents:app+'\n'+fixture,resolveDir:process.cwd()},bundle:true,format:'iife',write:false});
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader']});
 try {
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/world.js*',r=>r.fulfill({contentType:'text/javascript',body:output.outputFiles[0].text}));
   await p.route('**/manta-fixture.html*',r=>r.fulfill({contentType:'text/html',body:html}));
   const base='http://127.0.0.1:'+(process.env.PORT||8765);
   await p.goto(base+'/manta-fixture.html?look='+look);
   await p.waitForFunction(()=>typeof pose==='function');
   if(process.env.SHOTS)fs.mkdirSync(process.env.SHOTS,{recursive:true});
   const steps=[];
   for(const [t,view] of [[.25,'top'],[1.25,'below'],[2.15,'side']]){
    steps.push(await p.evaluate(([time,label])=>pose(time,label),[t,view]));
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+look+'-'+view+'.png'});
   }
   assert(Math.max(...steps)-Math.min(...steps)>.5);
   await p.addInitScript(()=>{requestAnimationFrame=()=>0;});
   await p.goto(base+'/?test&look='+look,{waitUntil:'domcontentloaded'});
   await p.waitForFunction(()=>Play.on&&Play.testing&&vista&&vista.mantaFixture);
   const live=await p.evaluate(()=>{
    const P=Play,b=P.isle('Test Island'),c=b.sites.find(o=>o.kind==='castle');
    P.fade=f=>f();P.tale.leave();P.tale.land=()=>{};P.put(b.x+c.x,b.y+c.z+11);
    P.panel=P.fading=P.talking=false;
    const f=P.spawn('ray',player.x,player.y-13,{hp:80,state:'rest',t:30,born:1});
    frame(20500);
    const data=vista.mantaFixture();
    const school=data.school.children.map(q=>({size:q.scale.x,x:q.position.x,y:q.position.y,z:q.position.z}));
    const fixtureActor=data.actors[0],before=fixtureActor?.children[1].geometry.attributes.position.getY(59);
    frame(21700);
    const after=fixtureActor?.children[1].geometry.attributes.position.getY(59);
    return {school,animal:fixtureActor?.name,enemy:f.kind,animated:Math.abs(after-before)};
   });
   assert.equal(live.school.length,5);
   assert(new Set(live.school.map(q=>q.size)).size>=4);
   assert(live.school[0].size>2*live.school[3].size);
   assert.equal(live.enemy,'ray');assert.equal(live.animal,'Sky manta');assert(live.animated>.01,JSON.stringify(live));
   assert.deepEqual(errors,[]);
   console.log(look,JSON.stringify({steps,...live}));
   await p.close();
  }
 } finally {await b.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
