// Sample the captain's actual skinned rig with a minimal mesh. Follow the
// forefoot through contact, adding the distance travelled by the player.
const T=require('three'),assert=require('node:assert/strict');
for(const look of ['painted','real']){
 const {bind}=require('./'+look+'-cast/rig.js');
 const geo=new T.BoxGeometry();
 geo.userData.bones=Array(geo.attributes.position.count).fill('hips');
 const {group}=bind(geo,new T.MeshBasicMaterial(),{hero:true,kind:'human'});
 const {bones,tick}=group.userData;
 for(const speed of [43,80,137.6,148]){
  const rate=Math.min(speed/19.3,2.72);
  for(const side of ['-','+']){
   const planted=[];
   for(let n=0;n<500;n++){
    const phase=n/2000+(side==='+'?.5:0),theta=phase*2*Math.PI;
    const t=phase/rate;
    tick(t,true,theta,speed);
    group.position.set(0,.19*Math.abs(Math.sin(theta)),speed*t);
    group.updateMatrixWorld();
    const sole=bones['foot'+side].localToWorld(new T.Vector3(0,look==='real'?-.291:-.292,.452));
    if(Math.abs(sole.y)<.008)planted.push(sole.z)
   }
   const slip=Math.max(...planted)-Math.min(...planted);
   console.log(look,side,speed,planted.length,'samples, slide',slip.toFixed(3));
   if(!process.env.BASELINE){
    assert(planted.length>20,'ground contact too short');
    assert(slip<.16,'sliding through contact')
   }
  }
 }
}

// Start a server at 8765. SHOTS=1 stages the same instant in the display
// loop on the old ship build and the edited one, without moving the camera.
if(process.env.SHOTS)(async()=>{
 const {chromium}=require('playwright');
 const old=require('node:child_process').execFileSync('git',['show','6e9612f:next/world.js'],{maxBuffer:4e6});
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   if(process.env.LOOK&&process.env.LOOK!==look)continue;
   for(const version of ['before','after']){
    const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
    await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
    if(version==='before')await p.route('**/world.js*',r=>r.fulfill({body:old,contentType:'text/javascript'}));
    await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?roam&look='+look);
    await p.evaluate(()=>{
     Play.ashore(Play.isle('Petalwind'));frame(15000);
     $('tip').hidden=true;$('postcard').style.display='none';
     pitch=.13;dir=0;yaw=0;walking=true;groundSpeed=137.6;
     gait=.023*Math.PI*2;
     vista(15320,Play.land(),yaw,pitch,false);
     if(!vista)throw Error('No 3D')
    });
    await p.screenshot({path:'board/shots/019-'+look+'-'+version+'-run.jpg',quality:89,timeout:90000});
    console.log(look,version);await p.close()
   }
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
