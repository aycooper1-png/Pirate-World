const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {buildSync} = require('esbuild');
const {chromium} = require('playwright');

// Serve next/ separately. Bundle just the sketch and add it to the actual
// trial scene in a local browser. No trial runtime or input binding is changed.
const script = buildSync({
 stdin:{
  contents:"export {frostBranches,makeRimeFront} from './play/rimeward-front.mjs';export {makeRimeCapture} from './play/rimeward-capture.mjs'",
  resolveDir:__dirname
 },
 format:'iife', globalName:'RimewardFront', bundle:true, write:false
}).outputFiles[0].text;

(async()=>{
 const browser = await chromium.launch({
  executablePath:process.env.CHROME,
  args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 });
 try{
  if(process.env.SHOTS)fs.mkdirSync(process.env.SHOTS,{recursive:true});
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page = await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors = [];
   page.on('pageerror',error=>errors.push(error.message));
   page.on('console',message=>{
    if(/THREE.*(shader|error)/i.test(message.text()))errors.push(message.text());
   });
   await page.addInitScript(()=>{window.requestAnimationFrame=()=>0});
   await page.goto(`http://127.0.0.1:${process.env.PORT||8797}/?test&look=${look}`,{timeout:90000});
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista);
   await page.addScriptTag({content:script});
   const result = await page.evaluate(look=>{
    const P = Play, island = P.isle('Test Island'), castle = island.sites.find(site=>site.kind==='castle');
    P.testing.take('rimeward');
    P.tale.leave();
    P.foes=[];P.shots=[];P.talking=P.panel=false;
    P.put(island.x+castle.x,island.y+castle.z+122);
    vista.landAt(player); yaw=.17; pitch=.39; zoom=1.05;
    const start = P.me();
    const x = start.x, z = start.z-1.25;
    const floor = P.walkHeight(x,z);
    const enemy = P.spawn('duelist',x-3.4,z-7.1,{hp:50,state:'rest',t:30,born:1,rot:.5});
    const options = {seed:16,real:look==='real'};
    const {frostBranches,makeRimeFront} = RimewardFront;
    const localHeight = (dx,dz)=>P.walkHeight(x+dx,z+dz)-floor;
    window.rimeFront = makeRimeFront(options,localHeight);
    rimeFront.group.position.set(x,floor,z);
    vista.stage.group.add(rimeFront.group);
    let clock=11000;
    window.renderRimeSketch=age=>{
     rimeFront.update(age);
     for(let i=0;i<3;i++){clock+=33.4;step(1/30,clock);P.tick(1/30,clock);}
     $('note').style.visibility='hidden';$('wash').style.opacity=0;
     frame(clock+=34);
    };
    const land = frostBranches(options).flat(),water = frostBranches({...options,water:true}).flat();
    const far = collection=>Math.max(...collection.map(t=>Math.hypot(t.x,t.z)));
    const peak = collection=>Math.max(...collection.map(t=>t.height));
    renderRimeSketch(0);
    const actor = vista.stage.group.children.find(group=>
     Math.hypot(group.position.x-enemy.x,group.position.z-enemy.z)<.05&&group.children.some(child=>child.userData.bones));
    if(!actor)throw new Error('Could not identify the live duelist rig.');
    const body = actor.children.find(child=>child.userData.bones);
    const capture = RimewardFront.makeRimeCapture(body);
    window.rimeOpponent = (stage,breakout)=>{
     yaw=.36; pitch=.26; zoom=1.8;
     enemy.rot=.95;
     capture.show(stage,breakout);
     body.userData.bones['upper+'].rotation.x = -1.1;
     body.userData.bones['forearm+'].rotation.x = -.7;
     frame(clock+=34);
     return capture.counts();
    };
    return {needles:land.length,geometry:rimeFront.group.children[0].geometry.attributes.position.count,
     rangeRatio:far(water)/far(land),crestRatio:peak(water)/peak(land),
     finite:[...land,...water].every(t=>Object.values(t).every(Number.isFinite)),
     forkPauses:land.some((tooth,i)=>i%12>0&&tooth.arrival-land[i-1].arrival>.10)};
   },look);
   assert(result.finite&&result.forkPauses);
   assert(result.needles===180&&result.geometry<9000);
   assert(result.rangeRatio>1.8&&result.crestRatio>3.1);
   for(const [i,age] of [.16,.32,.55,.91,1.12,4.55].entries()){
    await page.evaluate(age=>renderRimeSketch(age),age);
    if(process.env.SHOTS)await page.screenshot({path:path.join(process.env.SHOTS,`${look}-${i}.png`),timeout:90000});
   }
   await page.evaluate(()=>renderRimeSketch(1.10));
   for(const [stage,breakout] of [[1,0],[2,0],[3,0],[2,1]]){
    const state = await page.evaluate(args=>rimeOpponent(...args),[stage,breakout]);
    assert(state.frost>0 && (stage===1 ? state.shell===0 : stage===2 ? state.shell===1 : state.shell>=8));
    assert(breakout ? state.cracks>0 : state.cracks===0);
    if(process.env.SHOTS)await page.screenshot({path:path.join(process.env.SHOTS,`${look}-opponent-${stage}-${breakout}.png`),timeout:90000});
   }
   assert.deepEqual(errors,[]);
   console.log('PASS',look,result);
   await page.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
