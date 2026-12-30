/* Inspection only: the same runtime rig, in a neutral above-water studio. */
const {buildSync}=require('esbuild'),{chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const code=buildSync({stdin:{contents:`
import * as T from 'three';
import {finnedDragonArt,dragonCoilArt} from './play/finned-dragon-art.mjs';
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(innerWidth,innerHeight);document.body.append(r.domElement);
const scene=new T.Scene();scene.background=new T.Color('#195267');scene.add(new T.HemisphereLight('#dcf7ff','#51667f',2.0));const l=new T.DirectionalLight('#ffe8cb',2.8);l.position.set(9,16,10);scene.add(l);
const a=finnedDragonArt(),h=dragonCoilArt();scene.add(a.group,h.group);
const camera=new T.PerspectiveCamera(34,innerWidth/innerHeight,.1,200);
window.pose=(mode)=>{a.group.visible=mode==='breath';h.group.visible=mode==='coil';a.seaMonster({mode,wind:.92},1.34);h.seaMonster({mode,wind:.92},1.34);scene.updateMatrixWorld(true);camera.position.set(mode==='breath'?48:22,mode==='breath'?26:15,mode==='breath'?51:17);camera.position.multiplyScalar(innerWidth<innerHeight?1.72:.62);camera.lookAt(0,mode==='breath'?5:2,mode==='breath'?-9:0);r.render(scene,camera);return r.info.render.triangles};
`,resolveDir:__dirname},bundle:true,write:false,format:'iife'}).outputFiles[0].text;
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [name,width,height,mode] of [['studio-dragon',844,390,'breath'],['studio-arc',390,844,'coil']]){
 const p=await b.newPage({viewport:{width,height}}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(/THREE.*(error|shader)/i.test(m.text()))errors.push(m.text())});
 await p.goto('http://127.0.0.1:'+(process.env.PORT||8770)+'/CREDITS.md');await p.setContent('<body style="margin:0;overflow:hidden"></body>');await p.addScriptTag({content:code});const n=await p.evaluate(m=>pose(m),mode);assert(n>1000);assert.deepEqual(errors,[]);if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});await p.screenshot({path:process.env.SHOTS+'/'+name+'.jpg',quality:90})}console.log('PASS studio',name,n,'triangles');await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
