const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const port=process.env.PORT||8765;

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const layouts=process.env.LARGE? [['painted',1440,900],['real',1440,900]]:[['painted',844,390],['real',390,844]];
  for(const [look,width,height] of layouts){
   const page=await browser.newPage({viewport:{width,height},isMobile:!process.env.LARGE,hasTouch:!process.env.LARGE}),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{window.requestAnimationFrame=()=>0});
   await page.goto('http://localhost:'+port+'/?test&look='+look,{timeout:90000});
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&Play.watch);
   const pose=await page.evaluate(()=>{
    const P=Play,b=P.isle('Test Island'),fort=b.sites.find(s=>s.kind==='fort');
    const x=b.x+fort.x,z=b.y+fort.z,look={seed:367,marine:true,marineRank:1,coat:'#e5e9e1',hair:'#36252e',body:'human'};
    let clock=20000;
    const actors=[
     {id:'art-signal',kind:'person',look,x:x-4.8,z:z+28,rot:.25,watchPose:'watch-whistle'},
     {id:'art-down',kind:'person',look:{...look,seed:374},x:x+8.8,z:z+32,rot:.58,watchPose:'watch-down'},
     {id:'art-box',kind:'watch-strongbox',x:x+.2,z:z+31,rot:.52,size:1.28},
     {id:'art-lantern',kind:'watch-lantern',x:x-8.7,z:z+27,rot:.28}
    ];
    P.parts.push({draw(list){list.push(...actors)}});
    P.ashore(b);P.put(x,z+48);vista.landAt(player);yaw=0;pitch=.26;eyes=false;
    $('tip').hidden=true;
    window.renderArt=(night=false)=>{
     P.tick(1/30,clock+=33.4);P.hour=night?'night':'noon';
     $('note').classList.remove('on');
     vista(night?180000+clock%1000:clock,b,yaw,pitch,true);
    };
    renderArt();renderArt();
    const live=vista.stage.group.children.filter(o=>o.userData.watchArt);
    const found=Object.fromEntries(live.map(o=>[o.userData.watchArt,o]));
    const down=found['watch-down'],whistle=found['watch-whistle'];
    let brass=false,reach=null;
    whistle?.traverse(o=>{
     if(!o.isMesh||o.material.metalness!==.62||!o.visible)return;
     brass=true;
     const hand=o.parent.children.find(v=>v.name==='upper-')?.children.find(v=>v.name==='forearm-')?.children.find(v=>v.name==='hand-');
     if(hand)reach=+o.getWorldPosition(o.position.clone()).distanceTo(hand.getWorldPosition(hand.position.clone())).toFixed(3);
    });
    const clipped=down?.rotation.z<1.40;
    const results={kinds:Object.keys(found).sort(),downRoll:down?.rotation.z,brass,clipped,reach};
    window.clearArt=()=>{actors[0].watchPose=null;renderArt();let visible=false;whistle?.traverse(o=>{if(o.isMesh&&o.material.metalness===.62&&o.visible)visible=true});return !visible};
    return results;
   });
   assert.deepEqual(pose.kinds,['watch-down','watch-lantern','watch-strongbox','watch-whistle']);
   assert(pose.brass&&!pose.clipped&&pose.downRoll>1.4&&pose.reach!=null&&pose.reach<.5,JSON.stringify(pose));
   if(process.env.SHOTS){
    await page.addStyleTag({content:'#note,#banner,#leaveTest{visibility:hidden!important}'});
    await page.screenshot({path:process.env.SHOTS+'/'+look+'-day.png',timeout:90000});
    await page.evaluate(()=>{renderArt(true);renderArt(true)});
    await page.screenshot({path:process.env.SHOTS+'/'+look+'-night.png',timeout:90000});
   }
   assert(await page.evaluate(()=>clearArt()));
   assert.deepEqual(errors,[]);
   console.log(look,JSON.stringify(pose));
   await page.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
