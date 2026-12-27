// Sails from island to island by itself, fires when it can, dodges the rings, and counts what the sea does to it.
const {chromium}=require('playwright');
(async()=>{
const n=+(process.argv[2]||40),strands=+(process.argv[3]||0);
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage();const errors=new Set();p.on('pageerror',e=>errors.add(e.message+(e.stack||'').split('\n')[1]));
await p.goto('http://localhost:8765/?look=painted');await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
const r=await p.evaluate(({n,strands})=>{
 document.querySelector('#tailor')?.close();Play.bot=true;Play.panel=false;Play.save=Object.assign(Play.fresh(),{name:'Bot',chapter:99,strands});Play.save.shown.wakes=1;Play.fade=m=>m();Play.ui.say=(w,l,t,o)=>{t?.();};Play.tale.land=()=>{Play.save.hull=Play.hullMax()};
 const ev={},E=Play.sea.events;for(const k in E){const f=E[k];E[k]=()=>{const y=f();if(y)ev[k]=(ev[k]||0)+1;return y}}
 let hits=0,falls=0,sec=0;const h=Play.sea.hurt;Play.sea.hurt=(...a)=>{const x=Play.save.hull;h(...a);if(Play.save.hull<x||Play.save.falls>falls)hits++;falls=Play.save.falls};
 const isles=worlds.filter(b=>b.culture);let now=1e4,at=isles[0],trips=[];
 for(let i=0;i<n;i++){
  const to=isles.filter(b=>b!==at&&!b.v).sort((a,b)=>Math.hypot(a.x-at.x,a.y-at.y)-Math.hypot(b.x-at.x,b.y-at.y))[2+i%5];
  player.x=at.x;player.y=landing(at);Play.tick(.05,now+=50);player.x=at.x;player.y=landing(at);const s=seaPosition(at.x,at.y+at.h*1.3);player.x=at.x;player.y=at.y+at.h*1.15;if(islandAt(player.x,player.y))player.y+=2000;let t=0,side=0;
  for(;t<6000;t++){now+=50;if(islandAt(player.x,player.y)===to)break;
   // With a real ship you arrive when the anchor may go down off that island.
   if(Play.ship?.aboard&&/anchor/i.test(Play.near?.label||'')){let there=0;for(let k=0;k<12;k++)for(const r of [14,28,43,60])if(islandAt(player.x+Math.cos(k*.52)*r,player.y+Math.sin(k*.52)*r)===to)there=1;if(there)break}
   let a=Math.atan2(to.y-player.y,to.x-player.x);const L=[];for(const q of Play.parts)if(t%2===0)q.draw?.(L,now/1000);window.L0=t%2===0?L:window.L0;const mk=window.L0.find(o=>o.kind==='mark'&&Math.hypot(o.x-player.x-Math.cos(a)*60,o.z-player.y-Math.sin(a)*60)<o.size+26);if(mk)a+=1.3;
   const rock=window.L0.find(o=>/spire|berg|mine/.test(o.kind)&&Math.hypot(o.x-player.x-Math.cos(a)*40,o.z-player.y-Math.sin(a)*40)<30);if(rock)a+=.8;
   if(islandAt(player.x+Math.cos(a)*300,player.y+Math.sin(a)*300)&&islandAt(player.x+Math.cos(a)*300,player.y+Math.sin(a)*300)!==to)side=1.2;else side*=.98;a+=side;
   if(!sailFast&&!Play.sea.danger()&&climateAt(player.x,player.y).offshore>150&&!islandAt(player.x,player.y))sail(true);
   yaw=a+Math.PI/2;priorInput=null;dx=0;dy=-1;last=now;step(.05,now);Play.tick(.05,now);if(Play.sea.canFire())Play.sea.fire();Play.talking=false}
  trips.push(Math.round(t*.05)+(t>=6000?' '+at.name+'>'+to.name+' '+Math.round(Math.hypot(to.x-player.x,to.y-player.y))+' of '+Math.round(Math.hypot(to.x-at.x,to.y-at.y))+' on '+islandAt(player.x,player.y)?.name:''));at=to}
 dx=dy=0;return {trips,ev,hits,falls:Play.save.falls,coins:Play.save.coins,sunk:Play.save.sunk}
},{n,strands});
console.log(JSON.stringify(r));for(const e of errors)console.log('ERROR',e);await b.close();process.exit(errors.size?1:0)
})();
