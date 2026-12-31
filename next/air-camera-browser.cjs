const assert = require('node:assert/strict');
const fs = require('node:fs');
const {chromium} = require('playwright');
const {build} = require('esbuild');

async function main(){
 const marker='cam.position.set(cx,naturalHeight+airCameraLift,cz);';
 const source=fs.readFileSync('scenery.js','utf8');
 assert(source.includes(marker));
 const instrumented=source.replace(marker,marker+'render.cameraSample={x:cx,z:cz,nominal:naturalHeight,height:cam.position.y};')
  .replace('render.grade=', 'render.roofSample=(x,z)=>cameraRoof(islandAt(x,z),x,z);render.grade=');
 const bundle=await build({stdin:{contents:instrumented,resolveDir:process.cwd()},bundle:true,format:'iife',write:false});
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader']});
 try {
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{requestAnimationFrame=()=>0;});
   await page.route('**/world.js*',r=>r.fulfill({body:bundle.outputFiles[0].text,contentType:'text/javascript'}));
   await page.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?test&look='+look,{waitUntil:'commit',timeout:90000});
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.testing&&vista&&vista.roofSample,{},{timeout:120000,polling:50});
   const passes=await page.evaluate(()=>{
    const P=Play,b=P.isle('Test Island'),c=b.sites.find(s=>s.kind==='castle');
    P.fade=f=>f();P.tale.leave();P.testing.take('cloudkeel');P.panel=P.fading=P.talking=false;
    P.ashore(b);P.put(b.x+c.x,b.y+c.z+16);vista.landAt(player);
    P.cloudkeel.form=2;P.air.fly({speed:50,climb:17,sink:2,top:70});
    P.air.h=4;P.air.v=0;P.air.vx=0;P.air.vz=0;
    const out=[],delta=53;
    for(const yaw of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
     let local=0;
     for(let z=-50;z<=45&&local<2;z+=7)for(let x=-60;x<=60&&local<2;x+=7){
      const rx=b.x+c.x+x,rz=b.y+c.z+z;
      const px=rx+Math.sin(yaw)*delta,pz=rz-Math.cos(yaw)*delta;
      if(islandAt(px,pz)!==b||vista.solid(px,pz,1))continue;
      const roof=vista.roofSample(rx,rz);
      if(roof<P.ground(px,pz)+7)continue;
      P.put(px,pz);
      // Fixed camera pose isolates the render from steering and flight physics.
      vista(20000+out.length*50,b,yaw,0,false);
      const camera=vista.cameraSample;
      if(roof>=camera.nominal+2&&
          Math.hypot(camera.x-rx,camera.z-rz)<.1){
       out.push({x:camera.x,z:camera.z,nominal:camera.nominal,height:camera.height,roof});
       local++;
      }
     }
    }
    P.air.stop();
    vista(22000,b,0,0,false);
    return {out,grounded:vista.cameraSample,air:P.air.on};
   });
   assert(new Set(passes.out.map(q=>q.x+':'+q.z)).size>=4,JSON.stringify(passes));
   for(const sample of passes.out)assert(sample.height>=sample.roof+1.7,JSON.stringify(sample));
   assert(!passes.air&&Math.abs(passes.grounded.nominal-passes.grounded.height)<.01);
   assert.deepEqual(errors,[]);
   console.log(look,JSON.stringify(passes));
   await page.close();
  }
 } finally {await b.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});

