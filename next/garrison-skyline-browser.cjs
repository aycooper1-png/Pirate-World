const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const port=process.env.PORT||8765;

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
   page.on('pageerror',error=>errors.push(error.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    localStorage.setItem('pirate-next.play.marine.v1',JSON.stringify({v:1,name:'Rin',side:'marine',coins:50,hp:5,hull:6,arc:{ch:1,i:0,flags:{}}}));
   });
   await page.goto('http://localhost:'+port+'/?voyage=marine&look='+look,{timeout:90000});
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&Play.fort);
   const initial=await page.evaluate(()=>{
    const P=Play,b=P.isle('Lark Quay'),site=b.sites.find(o=>o.kind==='fort');
    const x=b.x+site.x,z=b.y+site.z;
    let clock=20000;
    P.ashore(b);P.tale.leave();P.tale.land=()=>{};P.talking=P.panel=false;
    P.put(x,z+186);P.ship.sync();vista.landAt(player);yaw=0;pitch=.15;eyes=false;$('tip').hidden=true;
    window.advance=n=>{for(let j=0;j<n;j++){clock+=33.4;step(1/30,clock);P.tick(1/30,clock)}frame(clock+=34)};
    window.garrisonPosition=()=>({u:player.x-x,v:player.y-z});
    const actors=time=>{const list=[];for(const part of P.parts)part.draw?.(list,time);return list.filter(o=>o.id.startsWith('garrison-street-'))};
    advance(4);
    const first=actors(P.time),frames=Array.from({length:25},(_,j)=>actors(P.time+j));
    const blocked=[];
    for(const u of [-3,0,3])for(const v of [103,118,144,172,186]){
     if(vista.solid(x+u,z+v,.9))blocked.push([u,v]);
    }
    const unsafe=frames.flatMap(list=>list.filter(o=>islandAt(o.x,o.z)!==b||vista.solid(o.x,o.z,1.1)).map(o=>[o.id,o.x-x,o.z-z,islandAt(o.x,o.z)?.name]));
    const changing=first.filter(o=>frames.some(list=>list.some(p=>p.id===o.id&&Math.hypot(p.x-o.x,p.z-o.z)>2))).length;
    return {blocked,unsafe,changing,marines:first.filter(o=>o.look.marine).length};
   });
   assert.deepEqual(initial,{blocked:[],unsafe:[],changing:3,marines:2});
   if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+look+'-thumb.png',timeout:90000});
   const box=await page.locator('#pad').boundingBox();
   const x=box.x+box.width/2,y=box.y+box.height/2;
   const client=await page.context().newCDPSession(page);
   const bind=(type,points)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:points});
   await bind('touchStart',[{x,y}]);
   const stepSize=(height>width?box.width:box.height)*.43;
   await bind('touchMove',[height>width?{x:x+stepSize,y}:{x,y:y-stepSize}]);
   const climbed=await page.evaluate(()=>{
    const start=garrisonPosition(),input=Math.hypot(dx,dy);
    let n=0;
    while(garrisonPosition().v>104&&n++<140)advanceNoPicture();
    function advanceNoPicture(){step(1/30,performance.now()+n*33.4);Play.tick(1/30,23000+n*33.4)}
    return {start,finish:garrisonPosition(),input,steps:n};
   });
   await bind('touchEnd',[]);
   assert(climbed.input>.75&&climbed.finish.v<=104&&Math.abs(climbed.finish.u)<2,JSON.stringify(climbed));
   assert.deepEqual(errors,[]);
   console.log(look,JSON.stringify({initial,climbed}));
   await page.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
