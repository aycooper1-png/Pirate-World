// Serve next/ on PORT, set CHROME; SHOTS optionally captures the three cues.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {mkdirSync}=require('node:fs');
const {join}=require('node:path');
const baseline=process.env.BASELINE==='1';
const screenshots=process.env.SHOTS;
if(screenshots)mkdirSync(screenshots,{recursive:true});

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,
  args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('console',m=>{if(m.type()==='error'&&/THREE|GLSL|shader/i.test(m.text()))errors.push(m.text())});
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',hp:5,hull:6,keel:{listen:22,hold:22,press:22}}));
   });
   await page.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);
   await page.evaluate(()=>{
    const P=Play,b=P.isle('Petalwind'),start=P.shore(b);
    P.fade=move=>move();P.tale.leave();P.tale.land=()=>{};P.ashore(b);
    document.querySelectorAll('dialog[open]').forEach(dialog=>dialog.close());
    P.panel=P.talking=P.fading=false;document.body.classList.remove('talking','panel');$('tip').hidden=true;
    if(P.wild)P.wild.enabled=false;
    P.hour=12;yaw=0;dir=-Math.PI/2;pitch=.3;zoom=1;eyes=false;
    let spot;
    for(let i=0;i<270&&!spot;i++){
     const a=i*2.399,r=58+i*.79,x=start.x+Math.sin(a)*r,z=start.y+Math.cos(a)*r;
     if(islandAt(x,z)!==b)continue;
     P.put(x,z);vista.landAt(player);const m=P.me();
     if(vista.free(m.x,m.z)&&vista.free(m.x+3,m.z-8)&&islandAt(m.x,m.z-8)===b
      &&Math.abs(P.ground(m.x,m.z)-P.ground(m.x+3,m.z-8))<2.5)spot=m;
    }
    if(!spot)throw Error('No open combat fixture');
    window.keelTime=2e4;
    window.advanceKeel=n=>{
     for(let i=0;i<n;i++){keelTime+=1000/30;step(1/30,keelTime);P.tick(1/30,keelTime);}
    };
    window.drawKeel=()=>{const l=[];for(const part of P.parts)part.draw?.(l,keelTime/1000);return l.filter(row=>row.id.startsWith('keel-'))};
    window.renderKeel=()=>{keelTime+=1000/30;frame(keelTime);$('note').classList.remove('on')};
    window.clearKeel=()=>{P.cutlassGuardUp(true);P.foes=[];P.put(spot.x,spot.z);P.safe=15;P.cutlassBalance=100;advanceKeel(32)};
    window.foeKeel=(metres=8,config={})=>P.spawn('duelist',spot.x+3,spot.z-metres,{hp:20,born:1,state:'rest',rot:Math.PI,t:20,...config});
    clearKeel();
   });
   const shot=async effect=>{if(screenshots){await page.evaluate(()=>renderKeel());await page.screenshot({path:join(screenshots,look+'-'+width+'-'+effect+'.jpg'),quality:78,timeout:90000});}};
   assert.deepEqual(await page.evaluate(()=>drawKeel()),[]);
   const listening=await page.evaluate(()=>{
    const f=foeKeel(8,{state:'wind',wind:.47,w:4});
    advanceKeel(1);const first=drawKeel().find(o=>o.id==='keel-ear');
    f.wind=.88;advanceKeel(1);const last=drawKeel().find(o=>o.id==='keel-ear');
    return {first,last,slow:Play.keel.slow()};
   });
   assert(listening.first&&listening.last&&listening.slow<1);
   if(!baseline)assert(listening.first.kind==='keel-listen'&&listening.last.phase>listening.first.phase&&listening.last.span>=2.65);
   await shot('listening');
   const holding=await page.evaluate(()=>{
    const P=Play;clearKeel();const f=foeKeel(8);P.cutlassGuardDown();advanceKeel(9);
    P.cutlassBalance=4;P.safe=0;P.hurt(1,'fixture',{from:f});advanceKeel(6);
    return {fx:drawKeel().find(o=>o.id==='keel-quake'),hp:P.save.hp,balance:P.cutlassBalance};
   });
   assert(holding.fx&&holding.hp===5&&holding.balance>=6);
   if(!baseline)assert(holding.fx.kind==='keel-crack'&&holding.fx.floor==='land');
   await shot('holding');
   const pressing=await page.evaluate(()=>{
    const P=Play;clearKeel();const f=foeKeel(12,{hp:3,max:10});P.cutlassGuardDown();advanceKeel(17);
    const breath=drawKeel().find(o=>o.id==='keel-still');
    advanceKeel(17);const wave=drawKeel().find(o=>o.id==='keel-press');
    return {breath,wave,afraid:f.fear,hp:f.hp,balance:P.cutlassBalance};
   });
   assert(pressing.breath&&pressing.wave&&pressing.hp<=0&&pressing.balance<80);
   if(!baseline)assert(pressing.breath.kind==='keel-inhale'&&pressing.wave.kind==='keel-front');
   await shot('pressing');
   assert(await page.evaluate(()=>{clearKeel();advanceKeel(30);return drawKeel().length===0}));
   assert.deepEqual(errors,[]);
   console.log(look,width,height,'Listening, Holding, Pressing and cleanup passed');
   await page.close();
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
