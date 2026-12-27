// Every ending can be seen and heard in the towns, and nothing of it before. next/ served on 8765. SHOTS=folder.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,n,i='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+i)};
for(const look of (process.env.LOOKS||'painted,real').split(',')){const p=await b.newPage({viewport:look==='real'?{width:390,height:844}:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>say(false,'page error',e.message));
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',chapter:99,strands:80}))});
await p.goto('http://localhost:8765/?look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on,{},{timeout:60000});
await p.evaluate(()=>{const P=Play;P.fade=m=>m();$('tip').hidden=true;window.ct=2e4;window.F=(n,see)=>{for(let i=0;i<n;i++){ct+=33.4;P.safe=9;P.foes=[];if(see)frame(ct);else{step(1/30,ct);P.tick(1/30,ct)}}};
 window.LIST=()=>{const l=[];for(const q of P.parts)q.draw?.(l,ct/1000);return l.filter(o=>/^after/.test(o.id))};
 window.GO=n=>{const w=P.isle(n);P.tale.leave();P.save.tales[n]={i:0,done:1,choice:'tie',flags:{}};P.ashore(w);P.tale.land(w);const t=P.at('town',w);P.put(t.x,t.z);vista.landAt(player);F(4);for(let i=0;i<30&&P.talking;i++)P.ui.next(true);return LIST()}});
const none=await p.evaluate(()=>{Play.save.flags.ending=null;return GO('Petalwind').length});say(none===0,look+': nothing before an ending');
const all=await p.evaluate(()=>{const P=Play,out=[];const S=[['adventure','flags.ending',['tie','cut','splice']],['marine','assize',['defend','change','break']],['pirate','hoard',['back','kept','shut']]];
 for(const [side,key,vals] of S)for(const v of vals){P.save.side=side;P.save.arc={ch:99,i:0,flags:{},saved:{}};if(key==='assize'||key==='hoard')P.save[key]=v;else P.save.flags.ending=v;const names=new Set();let wet=0,heard=0,n=0,shut=0;
  for(const isle of ['Petalwind','Bellwater','Lark Quay','Glass Harbor','Winter Post','Rainsong','Black Kettle','Moonmarket']){const l=GO(isle);n++;for(const o of l){if(islandAt(o.x,o.z)?.name!==isle)wet++;if(vista.solid?.(o.x,o.z,.8))shut++}
   const q=l[0];if(!q)continue;P.put(q.x+3,q.z+3);F(3);const near=P.near?.label||'';if(/^Talk to/.test(near)){P.act();if(P.talking){heard++;names.add(document.querySelector('#say h3').textContent)}for(let i=0;i<30&&P.talking;i++)P.ui.next(true)}}
  out.push({k:side+'-'+v,n,heard,wet,shut,who:names.size})}return out});
for(const r of all)say(r.heard>=r.n-1&&!r.wet&&!r.shut&&(r.who>1||r.k==='x'),look+': '+r.k,JSON.stringify(r));
const two=await p.evaluate(()=>{const P=Play,w=P.isle('Petalwind'),out={};P.save.side='pirate';P.save.hoard='shut';GO('Petalwind');const T=w.sites.filter(s=>s.kind==='town');out.towns=T.length;
 const t=P.at('town2',w);P.put(t.x,t.z);vista.landAt(player);F(4);const l=LIST();out.second=l.length;const q=l[0];if(q){out.apart=Math.round(P.far(q.x,q.z));P.put(q.x+3,q.z+3);F(3);out.label=P.near?.label}
 // A first visit after the ending: the island's own trouble has only begun.
 const v=P.isle('Black Kettle');P.tale.leave();delete P.save.tales['Black Kettle'];delete P.save.reached['Black Kettle'];P.ashore(v);P.tale.land(v);const u=P.at('town',v);P.put(u.x,u.z);vista.landAt(player);F(4);for(let i=0;i<30&&P.talking;i++)P.ui.next(true);const m=LIST()[0];out.first=!!m;if(m){P.put(m.x+3,m.z+3);F(3);out.open=!!P.tale.current?.step;out.said=P.near?.label;P.act();out.talk=P.talking&&document.querySelector('#say h3').textContent;for(let i=0;i<30&&P.talking;i++)P.ui.next(true);F(2);out.still=!!P.tale.current?.step}return out});
say(two.second>1&&two.apart<120&&/^Talk to/.test(two.label||''),look+': the second town has its own',JSON.stringify(two));say(two.first&&two.open&&/^Talk to/.test(two.said||'')&&two.talk&&two.still,look+': on a first visit, beside the island\'s own trouble');
if(process.env.SHOTS)for(const [side,key,v] of [['adventure','ending','cut'],['marine','assize','break'],['pirate','hoard','back']]){await p.evaluate(([side,key,v])=>{const P=Play;P.save.side=side;if(key==='ending')P.save.flags.ending=v;else P.save[key]=v;const l=GO('Petalwind'),q=l[0];P.put(q.x+7,q.z+7);dir=Math.atan2(q.z-player.y,q.x-player.x);yaw=Math.atan2(q.x-player.x,-(q.z-player.y));pitch=.18;F(6,1)},[side,key,v]);await p.screenshot({path:process.env.SHOTS+'/034h-'+v+'-'+look+'.jpg',quality:87,timeout:90000})}
await p.close()}
await b.close();console.log(bad?bad+' to do':'You can see it from the street');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
