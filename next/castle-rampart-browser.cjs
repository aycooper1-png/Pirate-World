const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const port=process.env.PORT||8770;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try {
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
  await p.goto('http://127.0.0.1:'+port+'/?test&look='+look);
  await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{}, {polling:100});
  const r=await p.evaluate(()=>{
   const b=Play.isle('Test Island'),a=b.sites.find(s=>s.kind==='castle'),X=b.x+a.x,Z=b.y+a.z;
   Play.fade=f=>f(); Play.safe=1e9;
   const go=(u,v)=>{Play.put(X+u,Z+v);vista.landAt(player)};
   const walk=(u,v)=>{
    const tx=X+u,tz=Z+v;
    for(let i=0;i<850;i++){
     const dx=tx-player.x,dz=tz-player.y,d=Math.hypot(dx,dz);
     if(d<.20)break;
     const q=Math.min(.38,d)/d;Play.shove(dx*q,dz*q)
    }
    return {u:+(player.x-X).toFixed(1),v:+(player.y-Z).toFixed(1),gap:+Math.hypot(tx-player.x,tz-player.y).toFixed(2),height:+Play.ground(player.x,player.y).toFixed(2)}
   };
   go(-65,92);const low=Play.ground(player.x,player.y);
   const west=walk(-65,48),northWest=walk(-65,-119),northEast=walk(65,-119),east=walk(65,48);
   const sideStop=vista.blocked(X+56,Z+48);
   const ground=walk(65,92);go(65,45);const courtDrop=walk(23,45);
   go(0,84);const gate=walk(0,40),hall=walk(0,-92);
   return {low,west,northWest,northEast,east,sideStop,ground,courtDrop,gate,hall}
  });
  console.log(look,JSON.stringify(r));
  assert(r.west.gap<1&&r.northWest.gap<1&&r.northEast.gap<1&&r.east.gap<1&&r.ground.gap<1);
  assert(r.east.height-r.low>20&&r.sideStop&&r.courtDrop.gap<1&&r.gate.gap<1&&r.hall.gap<1);
  await p.evaluate(()=>{
   const b=Play.isle('Test Island'),a=b.sites.find(s=>s.kind==='castle');
   Play.put(b.x+a.x-65,b.y+a.z-29);vista.landAt(player);
   for(let i=0;i<4;i++)frame(60000+i*33);
  });
  await p.locator('#jump').tap();
  assert(await p.evaluate(()=>Play.airMotion()?.remaining>0),'Jump works on the raised floor');
  if(process.env.SHOTS){
   await p.evaluate(look=>{
    const P=Play,b=P.isle('Test Island'),a=b.sites.find(s=>s.kind==='castle');
    P.put(b.x+a.x+(look==='painted'?0:-65),b.y+a.z+(look==='painted'?157:-29));
    vista.landAt(player);yaw=0;dir=yaw-Math.PI/2;pitch=look==='painted'?.22:.46;
    for(let i=0;i<5;i++)frame(70000+i*34); $('note').style.display='none';$('postcard').style.display='none';$('tip').hidden=true;
   },look);
   await p.screenshot({path:process.env.SHOTS+'/051-castle-'+look+'.jpg',quality:86});
  }
  await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
