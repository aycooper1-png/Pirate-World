/* Inspection only: the same runtime rig, in a neutral above-water studio. */
const {buildSync}=require('esbuild'),{chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const code=buildSync({stdin:{contents:`
import * as T from 'three';
import {squidSharkArt} from './play/squidshark-art.mjs';
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(innerWidth,innerHeight);document.body.append(r.domElement);
const scene=new T.Scene();scene.background=new T.Color('#195267');scene.add(new T.HemisphereLight('#dcf7ff','#51667f',2.0));const l=new T.DirectionalLight('#ffe8cb',2.8);l.position.set(9,16,10);scene.add(l);
const a=squidSharkArt();scene.add(a.group);
const camera=new T.PerspectiveCamera(34,innerWidth/innerHeight,.1,200);
window.pose=(mode)=>{a.seaMonster({mode,wind:.62},1.34);a.group.updateMatrixWorld(true);camera.position.set(innerWidth<innerHeight?19:33,mode==='belly'?19:13,innerWidth<innerHeight?39:21);camera.position.multiplyScalar(innerWidth<innerHeight?1.9:.83);camera.lookAt(0,0,-5);r.render(scene,camera);return r.info.render.triangles};
`,resolveDir:__dirname},bundle:true,write:false,format:'iife'}).outputFiles[0].text;
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [name,width,height,mode] of [['studio-leap',844,390,'aim'],['studio-belly',390,844,'belly']]){
 const p=await b.newPage({viewport:{width,height}}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(/THREE.*(error|shader)/i.test(m.text()))errors.push(m.text())});
 await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/CREDITS.md');await p.setContent('<body style="margin:0;overflow:hidden"></body>');await p.addScriptTag({content:code});const n=await p.evaluate(m=>pose(m),mode);assert(n>1000);assert.deepEqual(errors,[]);if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});await p.screenshot({path:process.env.SHOTS+'/'+name+'.jpg',quality:90})}console.log('PASS studio',name,n,'triangles');await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
