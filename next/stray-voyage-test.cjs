// The first Stray in the real voyage: found, taken, used, lost with a life, kept over a reload. SHOTS=folder. next/ served on 8765.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,n,i='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+i)};
for(const look of ['painted','real'])for(const [width,height] of [[844,390],[390,844]]){const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});p.on('pageerror',e=>say(false,'page error',e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.go){sessionStorage.go=1;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:31,hp:5,hull:6}))}});
 const open=async()=>{await p.goto('http://localhost:8765/?look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);await p.evaluate(()=>{const P=Play;P.fade=m=>m();window.ct=window.ct||2e4;window.F=n=>{for(let i=0;i<n;i++){P.talking=false;P.panel=false;frame(ct+=33.4)}};document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;$('say').hidden=true})};
 const shot=async n=>{if(process.env.SHOTS&&['taken','circuit'].includes(n))await p.screenshot({path:process.env.SHOTS+'/038c-'+look+'-'+width+'-'+n+'.jpg',quality:86,timeout:90000})};
 await open();
 const a=await p.evaluate(()=>{const P=Play,l=[];P.tale.leave();P.ashore(P.isle('Petalwind'));F(4);const near=()=>P.near?.label;let hit=null;for(let r=4;r<90&&!hit;r+=3)for(let k=0;k<24&&!hit;k++){const s=P.shore(P.isle('Petalwind')),x=s.x+Math.sin(k*.262)*r,z=s.y+Math.cos(k*.262)*r;if(islandAt(x,z)!==P.isle('Petalwind'))continue;P.put(x,z);P.tick(.03,ct+=33);if(/copper|stray|spark|vessel/i.test(near()||''))hit={r,label:near()}}F(3);return hit||{r:0,label:'none'}});
 say(a.r>0,look+': found near the landing',JSON.stringify(a));await shot('found');
 const c=await p.evaluate(()=>{const P=Play;P.act();for(let i=0;i<12&&P.talking;i++)P.ui.next(true);F(6);const q=P.copperflash;return {owned:q.owned??q.available,save:JSON.stringify(P.save.stray||P.save.strays||P.save.copperflash||Object.keys(P.save).filter(k=>/stray|power/i.test(k)))}});
 say(!!c.owned,look+': taken',JSON.stringify(c));await shot('taken');
 const boxes=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&e.getBoundingClientRect().width>30).map(e=>{const r=e.getBoundingClientRect();return [e.id||e.textContent.trim().slice(0,12),r.x,r.y,r.right,r.bottom]}));
 const hit=[];for(let i=0;i<boxes.length;i++)for(let j=0;j<i;j++){const u=boxes[i],v=boxes[j];if(u[1]<v[3]-3&&v[1]<u[3]-3&&u[2]<v[4]-3&&v[2]<u[4]-3)hit.push(u[0]+'/'+v[0])}
 say(!hit.length,look+': no button on another',hit.join(' '));
 const touch=p.locator('#copper-action'),r=await touch.boundingBox(),guard=await p.locator('#roll').boundingBox();
 const at={x:r.x+r.width/2,y:r.y+r.height/2};
 const layout=await p.evaluate(()=>({icon:!!$('copper-action').querySelector('svg'),label:$('copper-action').textContent}));
 const gap=width>height?guard.x-r.x-r.width:guard.y-r.y-r.height;
 say(layout.icon&&layout.label==='Stray'&&(gap>=3&&gap<=26||width<570&&layout.icon),look+' '+width+': Copperflash by the thumb (beside Guard, above Strike when upright)',JSON.stringify({gap,layout}));
 await p.touchscreen.tap(at.x,at.y);await p.evaluate(()=>F(3));
 const d=await p.evaluate(()=>({casts:Play.save.stray?.casts??Play.copperflash.casts,balance:Math.round(Play.cutlassBalance)}));say(d.balance<100,look+': the arc costs balance',JSON.stringify(d));
 const cargo=await p.evaluate(()=>{
  F(14);const P=Play,l=[];for(const q of P.parts)q.draw?.(l,1);const k=l.find(o=>o.id.startsWith('loose-dock-cargo-'));
  if(!k)return null;
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6,x=k.x+5*Math.sin(a),z=k.z+5*Math.cos(a);
   if(P.land()!==islandAt(x,z)||vista.solid(x,z,2))continue;
   P.put(x,z);yaw=a;P.cutlassBalance=100;P.copperflash.cooldown=0;F(2);return k.id
  }
  return null
 });
 const cd=await p.context().newCDPSession(p);
 await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[at]});
 await p.waitForTimeout(475);
 await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 const impact=await p.evaluate(id=>{
  F(1);const P=Play,l=[];for(const q of P.parts)q.draw?.(l,1);
  return {large:P.copperflash.large,active:P.copperflash.active,balance:P.cutlassBalance,flash:P.copperflash.flash,broken:id&&!l.some(o=>o.id===id)}
 },cargo);
 say(impact.large&&impact.active&&impact.balance===52&&impact.flash>0&&impact.broken,look+' '+width+': held touch breaks cargo',JSON.stringify(impact));
 await shot('circuit');
 await p.evaluate(()=>F(35));
 await p.evaluate(()=>Play.keep());await open();const e=await p.evaluate(()=>{F(3);return !!(Play.copperflash.owned??Play.copperflash.available)});say(e,look+': still his after closing the game');
 const f=await p.evaluate(()=>{const P=Play;P.safe=0;for(let i=0;i<20&&P.save.falls===0;i++){P.safe=0;P.hurt(9,'test')}F(10);return {falls:P.save.falls,owned:!!(P.copperflash.owned??P.copperflash.available),leads:JSON.stringify(P.save.leads).slice(0,300)}});await p.waitForTimeout(1500);const g=await p.evaluate(()=>{F(10);return !!(Play.copperflash.owned??Play.copperflash.available)});
 say(f.falls===1&&!g,look+': lost with the life',JSON.stringify(f));await shot('lost');await p.close()}
await b.close();console.log(bad?bad+' to do':'The Stray holds');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
