// Staged placement using the actual world, real touch-size WebGL views.
// Natural timing checks live in wild-last-five-test.cjs.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{for(const look of ['painted','real'])for(const [width,height] of [[844,390],[390,844]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.removeItem('pirate-next.roam.sightings')});
  await p.goto('http://localhost:8765/?roam&look='+look);
  await p.evaluate(()=>{window.now=12000;frame(now)});
  for(const k of ['archcrab','dusthound','cliffcrow','sporecap','stormrays']){
   const r=await p.evaluate(k=>{
    Play.wild.dismiss();walking=false;now+=101000;
    const b=worlds.find(b=>k==='archcrab'?b.sites.some(s=>s.kind==='ruins'):k==='dusthound'?b.dry:k==='cliffcrow'?b.type==='ridge':k==='sporecap'?b.wet&&['forest','cloudwood','spore'].includes(b.biome):b.weather==='rain')||Play.isle('Petalwind');
    const sea=k==='stormrays',predator=['archcrab','dusthound','cliffcrow'].includes(k);
    let placed=false;
    for(let j=0;j<100;j++){
     const [x,z]=b.points[j],d=Math.hypot(x,z),scale=1+(sea?1000:-72)/d;
     player.x=b.x+x*scale;player.y=b.y+z*scale;yaw=sea?Math.atan2(x,-z):Math.atan2(-x,z);dir=yaw-Math.PI/2;pitch=sea?.1:.185;
     if(sea?Play.land():Play.land()!==b)continue;
     frame(now+=50);if(sea){Play.ship.sync();Play.ship.course=dir}if(!sea&&(vista.blocked(player.x,player.y)||b.sites.some(o=>Play.far(b.x+o.x,b.y+o.z)<48)))continue;
     if(Play.wild.meet(k)){placed=true;break}
    }
    if(!placed)return {placed:false,island:b.name};
    const list=()=>{const a=[];for(const part of Play.parts)if(part.combat)part.draw?.(a,now/1000);return a};
    for(let i=0;i<34;i++){
     const a=predator?Play.foes.find(f=>f.kind===k):list().find(o=>o.kind===(sea?'stormray':k));if(a&&!sea)yaw=Math.atan2(a.x-player.x,player.y-a.z)-.27;
     Play.tick(.05,now+=50)
    }
    frame(now+=50);$('tip').hidden=true;$('postcard').style.display='none';
    let seen=JSON.parse(localStorage.getItem('pirate-next.roam.sightings')||'[]').includes(k);
    return {placed,seen,actors:list().filter(o=>o.kind===(sea?'stormray':k)).length,foes:Play.foes.filter(f=>f.group==='wild').length}
   },k);
   assert(r.placed&&r.seen,JSON.stringify({k,r}));assert(r.foes<=1);assert(r.actors>0||r.foes===1);assert.deepEqual(errors,[]);
   if(process.env.SHOTS)await p.screenshot({path:'board/shots/024-last-'+look+'-'+width+'-'+k+'.jpg',quality:88});
   console.log(look,width,k,r)
  }
  await p.close()
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
