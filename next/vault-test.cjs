// Whatever the captain climbs, he goes over the top of it. Straight lines from the middle of seven towns; next/ on 8765.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});let bad=0;
for(const look of ['painted','real']){const p=await b.newPage({viewport:{width:844,height:390}});await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:20,hp:5,hull:6}))});
await p.goto('http://localhost:8765/?look='+look);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
const r=await p.evaluate(()=>{const P=Play;P.fade=m=>m();P.tale.land=()=>{};let T=3e4;const o={climbs:0,walls:0,through:[],highest:0,hung:0};
for(const n of ['Petalwind','Ravenport','Glass Harbor','Moondrop','Copperlight','Oasis Gate','Marigold Court']){const w=P.isle(n);P.ashore(w);const s=w.sites.find(s=>s.kind==='town')||w.sites[0];
 for(let k=0;k<16;k++){player.x=w.x+s.x+Math.sin(k)*8;player.y=w.y+s.z+Math.cos(k)*8;vista.landAt(player);let was=null;
  for(let i=0;i<330;i++){P.talking=P.panel=false;P.safe=9;P.foes=[];yaw=k*Math.PI/8;priorInput=null;dx=0;dy=-1;T+=33.4;step(1/30,T);P.tick(1/30,T);
   if(P.vault&&P.vault!==was){was=P.vault;o.climbs++;if(was.wall)o.walls++}
   if(P.vault){const h=jumpHeight(),t=vista.standing(player.x,player.y);o.highest=Math.max(o.highest,h);if(h<t-.7)o.through.push([n,k,+h.toFixed(1),+t.toFixed(1)])}else if(jumpHeight()>9)o.hung++}}}
// Boxed in between things nobody can climb: he stays. Stuck inside one: out on the near side, not across a second one.
{const w=P.isle('Moondrop');P.ashore(w);const s=w.sites.find(s=>s.kind==='town'),X=w.x+s.x,Z=w.y+s.z+40,real={blocked:vista.blocked,climb:vista.climb,free:vista.free};
 const go=()=>{player.x=X;player.y=Z;P.vault=null;let n=0;for(let i=0;i<200;i++){P.talking=P.panel=false;P.safe=9;P.foes=[];yaw=0;priorInput=null;dx=0;dy=-1;T+=33.4;step(1/30,T);P.tick(1/30,T);if(P.vault)n++}return [n,+Math.hypot(player.x-X,player.y-Z).toFixed(1)]};
 vista.blocked=(x,z)=>Math.hypot(x-X,z-Z)>1&&Math.hypot(x-X,z-Z)<14;vista.climb=()=>null;o.boxed=go();Object.assign(vista,real);
 const t=P.isle('Moondrop').sites.find(s=>s.kind==='town');player.x=w.x+t.x;player.y=w.y+t.z-69;vista.landAt(player);player.x=w.x+t.x;player.y=w.y+t.z-69;o.tower=[vista.climb(player.x,player.y,player.x+26,player.y)===null,!!vista.climb(player.x,player.y,player.x+26,player.y,true),vista.climb(player.x,player.y,player.x+75,player.y+26,true)===null]}
return o});const ok=!r.boxed[0]&&r.tower.every(Boolean)&&r.climbs>10&&r.walls>3&&!r.through.length&&!r.hung;if(!ok)bad++;r.n=r.through.length;r.through=r.through.slice(0,8);console.log((ok?'ok   ':'FAIL ')+look+': over the top, never through · '+JSON.stringify(r));await p.close()}
await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
