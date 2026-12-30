const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const [width,height] of [[844,390],[390,844]].filter(([w])=>!process.env.WIDTH||w===Number(process.env.WIDTH))){
  const cases=[];
  for(const wear of [0,1]){
   const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[],missing=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')(/404|Failed to load resource/.test(m.text())?missing:errors).push(m.text())});
   await p.addInitScript(()=>{requestAnimationFrame=()=>0;Element.prototype.setPointerCapture=()=>0;let seed=4789;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296});
   await p.goto('http://127.0.0.1:'+(process.env.PORT||8776)+'/?test&look=real&wear='+wear,{waitUntil:'commit',timeout:90000});
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:50});
   await p.waitForTimeout(1800);
   const site=await p.evaluate(()=>{
    const P=Play,S=P.ship;P.panel=P.talking=P.fading=false;P.fade=m=>m();$('tip').hidden=true;P.tale.leave();P.sea.clear();P.calm=9;
    const b=worlds.find(b=>b.culture==='guild'&&!b.alien&&b.weather==='clear'&&b.sites.some(s=>s.kind==='town'))||worlds.find(b=>b.culture==='guild'&&!b.alien&&b.sites.some(s=>s.kind==='town'));
    if(!b)throw Error('No guild brick town');const s=b.sites.find(s=>s.kind==='town');
    window.wearTown=b;window.wearSite=s;
    player.x=b.x+s.x-24;player.y=b.y+s.z+1;
    S.aboard=false;S.deck=S.moor=S.trip=null;S.island=b;S.gangway={x:player.x-12,y:player.y+20};S.speed=0;player.fortressDeck=false;
    yaw=0;pitch=-.02;zoom=.88;hold=50;heading=yaw;dir=-Math.PI/2;priorInput=null;P.time=100;window.ct=20000;
    vista.landAt(player);for(let i=0;i<4;i++)frame(ct+=33.4);$('wash').style.opacity=0;$('note').classList.remove('on');
    return {name:b.name,culture:b.culture,site:s.name,x:player.x,z:player.y,free:vista.free(player.x,player.y),frontBlocked:vista.blocked(player.x,player.y-24)};
   });
   await p.waitForTimeout(1200);
   const pic=await p.evaluate(()=>{frame(ct+=33.4);const c=document.createElement('canvas');c.width=160;c.height=90;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage($('vista'),0,0,160,90);const d=ctx.getImageData(0,0,160,90).data;return {colors:new Set(Array.from({length:d.length/4},(_,i)=>d[i*4]+','+d[i*4+1]+','+d[i*4+2])).size,bytes:Array.from(d)}})
   assert(site.free&&site.frontBlocked&&pic.colors>200,JSON.stringify({site,colors:pic.colors}));assert.deepEqual(errors,[]);
   if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});const c=await p.context().newCDPSession(p),r=await c.send('Page.captureScreenshot',{format:'png',fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+width+'-'+wear+'.png',Buffer.from(r.data,'base64'));await c.detach()}
   console.log('PASS',width,height,wear,JSON.stringify({site,colors:pic.colors,missing:missing.length}));
   cases.push({site,pic});await p.close();
  }
  assert.deepEqual(cases[0].site,cases[1].site);
  const a=cases[0].pic.bytes,b=cases[1].pic.bytes;let changed=0,total=0;
  for(let i=0;i<a.length;i+=4){const d=(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]))/3;total+=d;if(d>2)changed++}
  console.log('MATCHED',width,JSON.stringify({samplePixels:a.length/4,changed,meanRGBDifference:total/(a.length/4)}));assert(changed>15);
 }
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
