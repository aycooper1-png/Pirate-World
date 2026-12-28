const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];
   page.on('pageerror',error=>errors.push(error.message));
   page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',hp:5,hull:6,coins:30}));
   });
   await page.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000,waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.monsters);
   const result=await page.evaluate(()=>{
    Play.tale.leave();Play.tale.land=()=>{};Play.ui.close();Play.panel=Play.talking=false;
    const island=Play.isle('Petalwind'),s=Play.ship,sea=Play.sea;
    Play.put(island.x,island.y+island.h*1.25+2000);s.sync();s.course=-Math.PI/2;
    s.boardDeck(pirateDeckLayout.WHEEL);Play.helm.toggleAnchor();Play.helm.setSail(2);
    const boat=vista.stage.group.parent.children.find(o=>o.userData.helm);
    let t=20000;
    window.sailFrame=(angle,iterations=1)=>{
     yaw=angle;pitch=.20;eyes=false;zoom=.85;
     for(let i=0;i<iterations;i++)vista(t+=45,null,yaw,pitch,eyes);
     return Math.min(...boat.userData.sightCloth.filter(mesh=>mesh.visible).map(mesh=>mesh.material.opacity));
    };
    const clear=sailFrame(0,4),enemy=sea.add('cutter',s.x,s.y-105);
    let found;
    for(const offset of [0,6,-6,12,-12,19,-19]){
     enemy.x=s.x+offset;
     if(sailFrame(0,2)<.9){found=offset;break}
    }
    const hidden=sailFrame(0,9),wheel=boat.userData.helm.material.opacity,alphaAffectsDepth=boat.userData.sightCloth.some(m=>m.visible&&m.material.opacity<.45&&!m.material.depthWrite);
    const lookingAway=sailFrame(Math.PI,24);
    enemy.under=true;
    const submerged=sailFrame(0,24);
    sea.dismiss(enemy);
    const whale=sea.add('crowned',s.x+(found||0),s.y-105);
    const peaceful=sailFrame(0,12);
    sea.dismiss(whale);
    const final=sailFrame(0,22);
    return {clear,found,hidden,wheel,alphaAffectsDepth,lookingAway,submerged,peaceful,final};
   });
   assert.equal(result.clear,1);
   assert.notEqual(result.found,undefined,JSON.stringify(result));
   assert(result.hidden<.45&&result.alphaAffectsDepth,JSON.stringify(result));
   assert.equal(result.wheel,1);
   for(const field of ['lookingAway','submerged','peaceful','final'])assert.equal(result[field],1,JSON.stringify(result));
   assert.deepEqual(errors,[]);
   console.log(look,width,height,result);
   await page.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
