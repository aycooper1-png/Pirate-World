// The rides: each starts, stays on its island, steers, ends on free ground, and can be broken off. SHOTS=folder takes pictures. next/ served on 8765.
const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,n,i='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+i)};
const looks=(process.env.LOOKS||'painted,real').split(',');
for(const look of looks){const p=await b.newPage({viewport:process.env.TALL?{width:390,height:844}:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>say(false,'page error',e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:20,hp:5,hull:6}))});
 await p.goto('http://localhost:8765/?look='+look);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
 say(new URL(p.url()).searchParams.get('look')===look&&await p.evaluate(()=>{const g=canvas.getContext('webgl2');return !!vista&&!canvas.hidden&&!!g&&!g.isContextLost()}),look+': this look is really drawn');
 const rides=await p.evaluate(()=>Object.entries(Play.tales).flatMap(([n,t])=>t.steps.map((s,i)=>s.do==='ride'?[n,i]:0).filter(Boolean)));
 for(const [n,i] of rides){
  await p.evaluate(([n,i])=>{const P=Play;P.fade=m=>m();window.T0=window.T0||2e4;window.TK=k=>{for(let q=0;q<k;q++){T0+=33.4;P.panel=false;if(P.talking)P.ui.next(true);step(1/30,T0);P.tick(1/30,T0)}};
   window.SEE=()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;vista(T0,islandAt(player.x,player.y),yaw,pitch,false)};
   P.save.tales[n]={i,flags:{arrived:1}};const w=P.isle(n);P.ashore(w);TK(8);window.at0=T0},[n,i]);
  const r=await p.evaluate(n=>{const P=Play,w=P.isle(n),out={};for(let k=0;k<60&&!P.tale.current?.step?.ride;k++)TK(5);const st=P.tale.current.step;for(let k=0;k<30&&!P.ride;k++){player.x=st.goal.x;player.y=st.goal.z;TK(1);if(P.near)P.act()}
   out.on=!!P.ride;window.ST=st;return out},n);
  if(!r.on){say(false,look+' '+n,'did not start');continue}
  for(const [k,f] of [['a',85],['b',110]]){await p.evaluate(f=>TK(f),f);if(process.env.SHOTS){await p.evaluate(()=>{for(let i=0;i<4;i++){TK(1);SEE()}});await p.screenshot({path:process.env.SHOTS+'/029-'+look+'-'+n.replace(/ /g,'-')+'-'+(process.env.TALL?'tall-':'')+k+'.jpg',quality:88,timeout:90000})}}
  const e=await p.evaluate(n=>{const P=Play,w=P.isle(n),r=P.ride||{},t0=T0;const out={};let tr=0,off=0,jump=0,lx=player.x,ly=player.y,most=0,k=0,l=0,rr=0;
   // Steer hard to one side, then to the other: she must go there.
   const o0=r.off;dx=1;TK(18);const o1=r.off;dx=-1;TK(36);const o2=r.off;dx=0;lx=player.x;ly=player.y;l=o1-o0;rr=o2-o1;
   while(P.ride&&k++<3000){const t=r.things?.find(e=>e.good&&!e.done&&e.d>r.d);dx=t?Math.max(-1,Math.min(1,(t.off-r.off)/5)):0;dy=t?Math.max(-1,Math.min(1,-(t.up-r.up)/5)):0;TK(1);if(islandAt(player.x,player.y)!==w)off++;if(P.ride&&jumpHeight()<4&&vista.solid(player.x,player.y,.6))tr++;if(P.ride)jump=Math.max(jump,Math.hypot(player.x-lx,player.y-ly));else out.land=+Math.hypot(player.x-lx,player.y-ly).toFixed(1);lx=player.x;ly=player.y;most=Math.max(most,r.h)}
   dx=dy=0;return {trees:tr,...out,secs:Math.round(r.t),got:r.got,n:r.things.filter(e=>e.good).length,off,jump:+jump.toFixed(1),most:Math.round(most),l:Math.round(l),r:Math.round(rr),left:!!P.ride,blocked:vista.blocked(player.x,player.y),h:jumpHeight()}},n);
  // Break it off, begin again, close the page in the middle of it, and end it with the stick held hard over.
  const x=await p.evaluate(n=>{const P=Play,w=P.isle(n),out={},i=P.tales[n].steps.findIndex(s=>s.do==='ride'),again=()=>{P.tale.leave();P.save.tales[n]={i,flags:{arrived:1}};P.ashore(w);P.tale.land(w);TK(6);for(let k=0;k<60&&!P.tale.current?.step?.ride;k++)TK(5);const s=P.tale.current.step;for(let k=0;k<40&&!P.ride;k++){player.x=s.goal.x;player.y=s.goal.z;TK(1);if(P.near)P.act()}return !!P.ride};
   out.start=again();TK(80);const p0=pitch;P.tale.leave();out.clean=!P.ride&&jumpHeight()===0;TK(2);out.again=again();TK(90);P.keep();const kept=JSON.parse(localStorage.getItem('pirate-next.play.v1')).tales[n];out.kept=kept.i===i&&!kept.done;out.hard=[];
   for(const side of [-1,1]){if(!again()){out.hard.push('no start');continue}let k=0;while(P.ride&&k++<3000){dx=side;TK(1)}dx=0;out.hard.push(!P.ride&&islandAt(player.x,player.y)===w&&!vista.blocked(player.x,player.y)&&vista.free(player.x,player.y)?'ok':'bad')}return out},n);
  say(x.start&&x.clean&&x.again&&x.kept&&x.hard.every(h=>h==='ok'),look+' '+n+': broken off, begun again, kept, stick held',JSON.stringify(x));
  // Really close the page in the middle, and open it again.
  if(!process.env.QUICK){const at=await p.evaluate(n=>{const P=Play,w=P.isle(n),i=P.tales[n].steps.findIndex(s=>s.do==='ride');P.tale.leave();P.save.tales[n]={i,flags:{arrived:1}};P.ashore(w);P.tale.land(w);TK(6);for(let k=0;k<60&&!P.tale.current?.step?.ride;k++)TK(5);const s=P.tale.current.step;for(let k=0;k<40&&!P.ride;k++){player.x=s.goal.x;player.y=s.goal.z;TK(1);if(P.near)P.act()}const o={x:player.x,y:player.y};TK(140);P.keep();sessionStorage.setItem('kept',localStorage.getItem('pirate-next.play.v1'));return [o,Math.hypot(player.x-o.x,player.y-o.y)]},n);
   await p.addInitScript(()=>{const k=sessionStorage.getItem('kept');if(k)localStorage.setItem('pirate-next.play.v1',k)});await p.reload();await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
   const z=await p.evaluate(([n,o])=>{const P=Play,w=P.isle(n);P.fade=m=>m();window.T0=2e4;window.TK=k=>{for(let q=0;q<k;q++){T0+=33.4;P.panel=false;if(P.talking)P.ui.next(true);step(1/30,T0);P.tick(1/30,T0)}};window.SEE=()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;vista(T0,islandAt(player.x,player.y),yaw,pitch,false)};const far=Math.hypot(player.x-o.x,player.y-o.y);TK(10);for(let k=0;k<60&&!P.tale.current?.step?.ride;k++)TK(5);const s=P.tale.current?.step,out={far:Math.round(far),riding:!!P.ride,step:!!s?.ride,isle:islandAt(player.x,player.y)===w,free:!vista.blocked(player.x,player.y)};for(let k=0;k<40&&s?.ride&&!P.ride;k++){player.x=s.goal.x;player.y=s.goal.z;TK(1);if(P.near)P.act()}out.again=!!P.ride;P.tale.leave();sessionStorage.removeItem('kept');return out},[n,at[0]]);
   say(at[1]>120&&z.far<30&&!z.riding&&z.step&&z.isle&&z.free&&z.again,look+' '+n+': closed in the middle, opened again',Math.round(at[1])+' away '+JSON.stringify(z))}
  say(e.trees<4,look+' '+n+': past the trees',e.trees+' steps in a trunk');
  say(!e.left&&!e.off&&e.jump<9&&e.land<40&&!e.blocked&&e.h<.1&&Math.abs(e.l)>2&&Math.sign(e.l)!==Math.sign(e.r),look+' '+n,JSON.stringify(e))
 }
 await p.close()}
await b.close();console.log(bad?bad+' to do':'All rides carry you');process.exit(bad?1:0)
})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
