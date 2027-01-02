// 198 · Walks into every palace in the real game: court, open door, throne, side door, garden, and back. No button.
const {chromium}=require('playwright'),A=require('node:assert/strict'),fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const look of ['painted','real'].filter(l=>!process.env.LOOK||l===process.env.LOOK)){
const p=await b.newPage({viewport:look==='painted'?{width:844,height:390}:{width:390,height:844},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:50,hp:5,hull:3,chapter:99}))});
await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?voyage=adventure&look='+look,{waitUntil:'commit',timeout:90000});
await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.ship.hqPass,{},{polling:50,timeout:120000});
await p.evaluate(()=>{const P=Play;document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};P.safe=1e9;for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;let t=20000;window.F=n=>{for(let i=0;i<n;i++)frame(t+=33.34)};
 window.seat=name=>{const w=worlds.find(w=>w.name===name),s=w.sites.find(s=>s.kind==='capital');window.at=(u,v)=>({x:w.x+s.x+u,y:w.y+s.z+v});const q=at(0,-62);P.sea.clear();P.put(q.x,q.y);P.ship.sync();F(3);return !!s};
 window.walk=(u,v)=>{const q=at(u,v);for(let i=0;i<1500;i++){const dx=q.x-player.x,dz=q.y-player.y,d=Math.hypot(dx,dz);if(d<.3)break;const k=Math.min(.5,d)/d;Play.shove(dx*k,dz*k)}F(1);return +Math.hypot(q.x-player.x,q.y-player.y).toFixed(2)};
 window.turn=(u,v,up,z)=>{const q=at(u,v);yaw=Math.atan2(q.x-player.x,player.y-q.y);dir=yaw-Math.PI/2;pitch=up;zoom=z;F(6)}});
const route=[['court',0,-70],['porch',0,-79],['door',0,-84],['carpet',0,-96],['before the throne',0,-112],['west aisle',-17.5,-112],['side door',-21,-124],['garden',-21,-134],['side door again',-21,-122],['behind the columns',-17.5,-106],['carpet again',0,-100],['court again',0,-72]];
for(const name of ['Petalwind','Copperlight','Glass Harbor','Marigold Court','Gale Abbey']){A(await p.evaluate(n=>seat(n),name));const log=[];
 for(const [place,u,v] of route){const gap=await p.evaluate(([u,v])=>walk(u,v),[u,v]);log.push([place,gap]);if(process.env.SHOTS&&['porch','carpet','before the throne','garden','behind the columns'].includes(place)){await p.evaluate(a=>turn(...a),place==='garden'?[0,-104,.05,1.2]:place==='before the throne'?[0,-80,.06,1.2]:place==='behind the columns'?[20,-120,.08,1.2]:[0,-122,.06,1.2]);fs.writeFileSync(`${process.env.SHOTS}/${look}-${name.replace(/ /g,'')}-${place.replace(/ /g,'-')}.png`,await p.screenshot({timeout:90000}))}
  A(gap<.9,look+' '+name+' stuck before '+place+' '+JSON.stringify(log))}
 const wall=await p.evaluate(()=>{walk(0,-96);walk(40,-96);const a=at(0,0);return +(player.x-a.x).toFixed(1)});A(wall<29,name+' wall stops you '+wall);
 console.log('PASS',look,name,'in, throne, side door, garden, out; wall at',wall)}
A.deepEqual(errors,[]);await p.close()}
}finally{await b.close()}})().catch(e=>{console.error(String(e.stack||e).slice(0,1500));process.exit(1)});
