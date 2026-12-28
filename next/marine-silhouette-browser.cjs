const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const {build}=require('esbuild');
const fixture=`
import {marineSilhouette as fort} from './play/marine-silhouettes.js';
window.fortPreview=canvas=>{
 const r=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 return kind=>{
  const s=new T.Scene(),cam=new T.PerspectiveCamera(37,1,.1,4000);
  s.background=new T.Color(REAL?'#9db6c4':'#92b1bd');
  s.add(new T.HemisphereLight('#edf3fb','#8a775a',1.8));
  const sun=new T.DirectionalLight('#fff2d1',2.4);sun.position.set(-40,85,74);s.add(sun);
  const land=fort(Batch,kind);s.add(land);
  const plane=new T.Mesh(new T.PlaneGeometry(4000,4000),new T.MeshLambertMaterial({color:'#527f89'}));
  plane.rotation.x=-Math.PI/2;plane.position.y=-.17;s.add(plane);
  const person=character(ActorBatch,{Group:T.Group}).group;
  const z=kind==='garrison'?33:kind==='fortress'?70:90;
  const personBounds=new T.Box3().setFromObject(person);
  const factor=4.5/(personBounds.max.y-personBounds.min.y);
  person.scale.setScalar(factor);person.position.set(1,.5*land.userData.fortScale-personBounds.min.y*factor,z*land.userData.fortScale);s.add(person);
  const bounds=new T.Box3().setFromObject(land),size=bounds.getSize(new T.Vector3());
  const w=innerWidth,h=innerHeight,aspect=w/h,d=Math.max(size.x/aspect,size.y*.83,size.z*.78)*1.86;
  cam.aspect=aspect;cam.updateProjectionMatrix();
  cam.position.set(d*.39,d*.54,d*.86+size.z*.12);cam.lookAt(0,size.y*.30,(kind==='hq'?9:4)*land.userData.fortScale);
  r.setSize(w,h,false);r.render(s,cam);
  const captain=new T.Box3().setFromObject(person).getSize(new T.Vector3());
  return {kind,w,h,width:size.x,height:size.y,length:size.z,captain:captain.y,faces:land.children[0].geometry.attributes.position.count/3};
 };
};
`;
const html='<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}canvas{display:block}</style><canvas id="art"></canvas><script src="seas.js"></script><script src="discoveries.js"></script><script src="world.js"></script><script>window.draw=window.fortPreview(document.getElementById("art"))</script>';
(async()=>{
 const {outputFiles}=await build({stdin:{contents:fs.readFileSync('scenery.js','utf8')+'\n'+fixture,resolveDir:process.cwd()},bundle:true,format:'iife',write:false});
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,w,h] of [['painted',844,390],['real',390,844]]){
   const p=await b.newPage({viewport:{width:w,height:h},hasTouch:true,isMobile:true}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/world.js*',q=>q.fulfill({contentType:'application/javascript',body:outputFiles[0].text}));
   await p.route('**/fort-silhouette.html*',q=>q.fulfill({contentType:'text/html',body:html}));
   await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/fort-silhouette.html?look='+look);
   await p.waitForFunction(()=>typeof draw==='function');
   const shapes=[];
   for(const kind of ['garrison','fortress','hq']){
    const a=await p.evaluate(kind=>draw(kind),kind);
    assert(a.w===w&&a.h===h&&Math.abs(a.captain-4.5)<.001&&a.faces>650,JSON.stringify(a));
    shapes.push(a);
    if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});await p.screenshot({path:process.env.SHOTS+'/'+look+'-'+kind+'.png'});}
   }
   assert(shapes.every((x,i)=>!i||x.width>shapes[i-1].width&&x.height>shapes[i-1].height));
   assert.deepEqual(errors,[]);
   console.log(look,JSON.stringify(shapes));
   await p.close();
  }
 }finally{await b.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
