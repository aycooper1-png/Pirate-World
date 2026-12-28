// Renderer fixture. Uses real forms and meshes, then sets timing inputs directly.
// It does not establish that a physical button triggers these inputs.
const assert=require('node:assert/strict');
const {mkdirSync,writeFileSync}=require('node:fs');
const {join}=require('node:path');
const {chromium}=require('playwright');

const actions=['idle','walk','run','jump','land','roll','guard','strikeQuick','strikeHeavy','hurt','change'];
const shapes=[
 ['bear-hybrid','crownback',1],['bear','crownback',2],
 ['albatross-hybrid','cloudkeel',1],['albatross','cloudkeel',2],
 ['stag','lanternstag',1],['octopus','eightwake',1],['giant','highreach',1],
];

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME,
  args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 if(process.env.SHOTS)mkdirSync(process.env.SHOTS,{recursive:true});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
   const errors=[];page.on('pageerror',error=>errors.push(error.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Motion check',coins:10}));
   });
   await page.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?test&look='+look);
   await page.waitForFunction(()=>Play.on&&Play.testing&&vista,{},{polling:100});
   await page.evaluate(()=>{
    const P=Play,b=P.isle('Test Island'),court=b.sites.find(s=>s.kind==='castle');
    P.fade=middle=>middle();P.tale.leave();P.tale.land=()=>{};
    P.foes=[];P.fading=P.talking=P.panel=false;P.ship.aboard=false;
    P.put(b.x+court.x,b.y+court.z-9);vista.landAt(player);
    yaw=.78;dir=-.22;pitch=.36;zoom=1.4;$('tip').hidden=true;P.ui.note=()=>{};
    $('note').classList.remove('on');
    $('wash').style.opacity=0;
    const hooks={cut:P.cutlassPose,guard:P.cutlassGuard};
    const draw=clock=>vista(clock,P.land(),yaw,pitch,false);
    window.setBeast=(id,n)=>{
     P.testing.take(id);P.cutlassBalance=100;
     if(id==='crownback')P.crownback.form=n;
     if(id==='cloudkeel')P.cloudkeel.form=n;
     if(id==='lanternstag')P.lanternstag.form=true;
     if(id==='highreach')P.highreach.giant=true;
    };
    window.setPerformance=(kind,phase)=>{
     walking=['walk','run'].includes(kind);groundSpeed=kind==='run'?55:walking?18:0;
     gait=phase*2*Math.PI;P.crownback.gait=phase;P.attackAngle=Math.PI/2-dir;P.dodge=null;P.cutlassFlinch=null;P.motion=null;
     P.cutlassPose=hooks.cut;P.cutlassGuard=hooks.guard;jumpTime=0;
     if(kind==='jump'){jumpTime=airFor*(1-phase);P.motionMark('jump')}
     if(kind==='land')P.motion={kind:'land',at:P.time-phase*.32};
     if(kind==='roll')P.dodge={a:dir,t:phase*.44};
     if(kind==='hurt')P.cutlassFlinch={at:P.time-phase*.30,side:1};
     if(kind==='guard')P.cutlassGuard=()=>true;
     if(kind.startsWith('strike'))P.cutlassPose=()=>({phase,elapsed:.62*phase,index:kind==='strikeHeavy'?4:0,
       weapon:'cutlass',impact:.48});
     draw(65000+phase*1000);
     return vista.motionSample().hips.every(Number.isFinite);
    };
    window.changeBeast=(id,n)=>{
     P.testing.take(null);setPerformance('idle',.10);
     setBeast(id,n);setPerformance('idle',.16);P.time+=.12;
     return setPerformance('idle',.47);
    };
   });
   const cdp=process.env.SHOTS?await page.context().newCDPSession(page):null;
   for(const [shape,id,n] of shapes.filter(([id])=>!process.env.SHAPES||process.env.SHAPES.split(',').includes(id))){
    await page.evaluate(([id,n])=>{setBeast(id,n);setPerformance('idle',.12);Play.time+=.5},[id,n]);
    for(const motion of actions){
     const phase=look==='painted'?.33:.59;
     const valid=await page.evaluate(([motion,phase,id,n])=>motion==='change'?changeBeast(id,n):setPerformance(motion,phase),[motion,phase,id,n]);
     assert(valid,shape+' '+motion);
     if(cdp){
      const shot=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:81,fromSurface:true});
      writeFileSync(join(process.env.SHOTS,shape+'-'+motion+'-'+look+'.jpg'),Buffer.from(shot.data,'base64'));
     }
    }
    console.log(look,shape,actions.length,'rendered poses');
   }
   assert.deepEqual(errors,[]);
   await cdp?.detach();await page.close();
  }
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1});
