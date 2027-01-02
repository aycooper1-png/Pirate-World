const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');
const { build } = require('esbuild');

const fixture = `
import {fleetModel as fleetPreview} from './play/fleet-model.js';

// 030i's approved rib lines and rig, now rendered in the same coordinate system as the fleet.
function needlefinPreview(){
 const B=new Batch(),G=new T.Group();
 const ribs=[[-8,1.7,1.65],[-5,2.7,1.38],[-1.75,3.1,1.16],[2.4,2.88,1.19],[5.6,2.07,1.44],[8.2,.1,2.18]];
 const colors=['#79523b','#ad7445','#6a9685'];
 const hull=(rib,side,level)=>{
  const [z,w,y]=rib;
  return [side*w*(.53+.47*level),-1.1+level*(y+1.1),z];
 };
 const quad=(a,b,c,d,color)=>{B.tri(a,b,c,color);B.tri(c,d,a,color)};
 for(let i=1;i<ribs.length;i++){
  const a=ribs[i-1],b=ribs[i];
  quad(hull(a,-1,1),hull(a,1,1),hull(b,1,1),hull(b,-1,1),'#c49a65');
  for(const side of [-1,1])for(let j=0;j<3;j++){
   quad(hull(a,side,j/3),hull(b,side,j/3),hull(b,side,(j+1)/3),hull(a,side,(j+1)/3),colors[j]);
  }
 }
 B.part('box','#80614a',-.34,2.01,-4.02,2.16,1.25,3.55);
 B.part('box','#386e67',-.35,2.67,-4.05,2.51,.20,3.86);
 B.part('box','#a6c0af',-.4,2.23,-5.82,1.12,.40,.09);
 B.bar('#524438',[0,1.4,-3.5],[0,8,-3.5],.111);
 quad([0,7.72,-3.5],[.06,3.37,-3.5],[.88,3,1.4],[.20,5.32,.3],'#cdb782');
 B.tri([0,7.72,-3.5],[.20,5.32,.3],[.04,5.78,-3.5],'#b4b6a8');
 B.bar('#5b5947',[0,7.85,-3.5],[0,1.96,7.3],.03);
 for(const side of [-1,1])for(let i=0;i<4;i++){
  const z=-5+i*1.7,x=side*(2.6-i*.15);
  B.bar('#946748',[x,1.49,z],[x,2.16,z],.065);
  if(i<3)B.bar('#d2ae74',[x,2.16,z],[x-side*.15,2.16,z+1.7],.057);
 }
 G.add(B.finish());return G;
}

window.renderScaleLineup=(canvas,labels)=>{
 const lengthUnit=.4,heroMeters=1.8;
 const specs=[
  {name:'Needlefin',meters:8,span:16.2,model:needlefinPreview()},
  {name:'Cutter',meters:20,span:17.6,model:ship(Batch,{Group:T.Group},true)},
  {name:'Blue Cant',meters:22,span:22,model:fleetPreview(Batch,T,'bluecant')},
  {name:'Hearthbell',meters:27,span:21,model:fleetPreview(Batch,T,'hearthbell')},
  {name:'Patchwake',meters:30,span:24,model:fleetPreview(Batch,T,'patchwake')},
  {name:'Crownhold',meters:55,span:32,vertical:.8,model:fleetPreview(Batch,T,'crownhold')}
 ];
 const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 const scene=new T.Scene();
 scene.background=new T.Color(REAL?'#adbfcd':'#a7c6ca');
 scene.add(new T.HemisphereLight('#ecf6ff','#8d6851',2.32));
 const sun=new T.DirectionalLight('#fff1d3',2.2);sun.position.set(-80,160,130);scene.add(sun);
 const w=innerWidth,h=innerHeight,narrow=w<h;
 const rows=narrow?[[0,1],[2,3],[4],[5]]:[[0,1,2,3,4,5]];
 const people=[], boxes=[], computed=[];
 for(const spec of specs){
  const scale=spec.meters/(spec.span*lengthUnit),m=spec.model;
  m.rotation.y=Math.PI/2;
  m.scale.set(scale,scale*(spec.vertical??1),scale);
  m.updateMatrixWorld(true);
  spec.bounds=new T.Box3().setFromObject(m);
  spec.scale=scale;
 }
 let vertical=0,sceneWidth=0;
 for(const row of rows){
  let x=0;
  if(narrow)vertical+=Math.max(...row.map(i=>specs[i].bounds.max.y));
  for(const i of row){
   const spec=specs[i],m=spec.model,box=spec.bounds,span=box.max.x-box.min.x;
   m.position.set(x-box.min.x,-vertical,0);
   scene.add(m);
   const a=character(ActorBatch,{Group:T.Group}).group;
   a.rotation.y=Math.PI*.07;
   a.updateMatrixWorld(true);
   const body=new T.Box3().setFromObject(a),raw=body.max.y-body.min.y;
   const personScale=heroMeters/(lengthUnit*raw);
   a.scale.setScalar(personScale);
   a.position.set(x+span*.12,-vertical+.37-body.min.y*personScale,21);
   scene.add(a);
   people.push(a);
   boxes.push({min:x,max:x+span,row:vertical,top:box.max.y,label:spec.name+' · '+spec.meters+' m'});
   computed.push({name:spec.name,meters:spec.scale*spec.span*lengthUnit,hero:personScale*raw*lengthUnit,length:span,height:box.max.y});
   x+=span+11;
  }
  sceneWidth=Math.max(sceneWidth,x-11);
  const pier=new T.Mesh(new T.BoxGeometry(x-3,1.4,10),new T.MeshLambertMaterial({color:'#726b5d'}));
  pier.position.set((x-11)/2,-vertical-.42,23);scene.add(pier);
  const water=new T.Mesh(new T.PlaneGeometry(x-3,44),new T.MeshLambertMaterial({color:'#577d8a'}));
  water.rotation.x=-Math.PI/2;water.position.set((x-11)/2,-vertical,0);scene.add(water);
  if(narrow)vertical+=26;
 }
 const centerY=narrow?-vertical*.5:computed.at(-1).height*.47;
 const width=Math.max(sceneWidth+22,(narrow?vertical+29:computed.at(-1).height+40)*w/h);
 const camera=new T.OrthographicCamera(-width/2,width/2,width*h/w/2,-width*h/w/2,.1,1400);
 const cx=sceneWidth/2;
 camera.position.set(cx,centerY+28,480);
 camera.lookAt(cx,centerY,0); camera.updateMatrixWorld(true);
 renderer.setSize(w,h,false);renderer.render(scene,camera);

 const style=labels.getContext('2d');labels.width=w;labels.height=h;
 const project=(x,y,z)=>{
  const v=new T.Vector3(x,y,z).project(camera);
  return [(1+v.x)*w/2,(1-v.y)*h/2];
 };
 style.fillStyle='#173044';style.font='600 '+(w>=1200?17:12)+'px system-ui';style.textAlign='center';
 for(const box of boxes){
  const [x,y]=project((box.min+box.max)/2,-box.row-7,25);
  style.fillText(box.label,x,y);
 }
 style.font='500 '+(w>=1200?15:11)+'px system-ui';style.textAlign='left';
 style.fillText('Hull length · all ships and captains at the same scale',14,21);
 return {computed,rows:rows.length,tops:boxes.map(b=>project((b.min+b.max)/2,-b.row+b.top,0)[1]),heads:people.map(a=>{
  a.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(a);
  const low=project(a.position.x,b.min.y,a.position.z),high=project(a.position.x,b.max.y,a.position.z);
  return [low[0],low[1],Math.abs(low[1]-high[1])];
 })};
};`;

const html = '<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}canvas{position:absolute;inset:0;display:block}</style><canvas id="art"></canvas><canvas id="labels"></canvas><script src="seas.js"></script><script src="discoveries.js"></script><script src="world.js"></script>';

(async () => {
 const {outputFiles} = await build({
  stdin:{contents:fs.readFileSync('scenery.js','utf8')+'\n'+fixture,resolveDir:process.cwd()},
  bundle:true,format:'iife',write:false
 });
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try {
  const frames=[['line-wide',1600,560,'painted'],['landscape',844,390,'painted'],['portrait',390,844,'real']];
  for(const [name,width,height,look] of frames){
   const page=await browser.newPage({viewport:{width,height},hasTouch:width<1000,isMobile:width<1000});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.route('**/world.js',r=>r.fulfill({contentType:'application/javascript',body:outputFiles[0].text}));
   await page.route('**/ship-scale-fixture.html*',r=>r.fulfill({contentType:'text/html',body:html}));
   await page.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/ship-scale-fixture.html?look='+look);
   await page.waitForFunction(()=>typeof renderScaleLineup==='function');
   const a=await page.evaluate(()=>renderScaleLineup(document.querySelector('#art'),document.querySelector('#labels')));
   assert.equal(a.rows,width<height?4:1);
   assert.deepEqual(a.computed.map(m=>Math.round(m.meters)),[8,20,22,27,30,55]);
   assert(a.computed.every(m=>Math.abs(m.hero-1.8)<1e-8&&Number.isFinite(m.length)&&m.length>0));
   assert(a.tops.every(y=>y>=26&&y<height),JSON.stringify(a.tops));
   assert(a.heads.every(([x,y,heightPx])=>x>0&&x<width&&y>heightPx&&y<height&&heightPx>=4),JSON.stringify(a.heads));
   if(process.env.SHOTS){
    fs.mkdirSync(process.env.SHOTS,{recursive:true});
    await page.screenshot({path:process.env.SHOTS+'/030-scale-'+name+'.png'});
   }
   assert.deepEqual(errors,[]);
   console.log(name,JSON.stringify(a));
   await page.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
