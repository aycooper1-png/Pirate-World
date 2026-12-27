// Serve 022 on :8766, 023 on :8765. Same camera, hull position and storm age.
// One-pixel readback includes WebGL completion. These are host comparisons only.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const timings={};
  for(const port of [8766,8765]){
   const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',reached:{Petalwind:1}}))
   });
   await p.goto('http://localhost:'+port+'/?look='+look);
   const r=await p.evaluate(()=>{
    let now=12000;frame(now);Play.ui.close();Play.panel=Play.talking=false;
    const gl=$('vista').getContext('webgl2'),pixel=new Uint8Array(4);
    const home=Play.isle('Petalwind');
    player.x=home.x;player.y=home.y+home.h*1.25+1450;dir=-Math.PI/2;yaw=0;pitch=.29;
    frame(now+=33);Play.safe=60;Math.random=Play.seed(2323);Play.sea.events.storm();
    for(let i=0;i<580;i++){step(.033,now+=33);Play.tick(.033,now)}
    const ms=[];
    for(let i=0;i<18;i++){
     const start=performance.now();
     frame(now+=33);
     gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
     if(i>=4)ms.push(performance.now()-start)
    }
    if(!Play.sea.storm||!vista)throw Error('Storm ended during sample');
    ms.sort((a,b)=>a-b);return {median:(ms[6]+ms[7])/2,ms}
   });
   assert.deepEqual(errors,[]);await p.close();timings[port]=r;console.log(look,port,JSON.stringify(r))
  }
  console.log(look,'change %',100*(timings[8765].median/timings[8766].median-1))
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
