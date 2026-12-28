// Plays the tales by itself, without drawing: every step must be possible to finish.
// node tale-test.cjs [first] [last]  (ids) · --story plays the main story too
const {chromium}=require('playwright');
(async()=>{
const args=process.argv.slice(2).filter(a=>!a.startsWith('-')).map(Number),story=process.argv.includes('--story'),marine=process.argv.includes('--marine'),pirate=marine||process.argv.includes('--pirate'),pick=+process.env.PICK||0;// --pirate plays that voyage's chapters; PICK=1 takes every second answer
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(/No such|Unknown actor|person/.test(m.text()))errors.push(m.text())});
await p.goto('http://localhost:8765/?look=painted'+(pirate?'&voyage='+(marine?'marine':'pirate'):''));await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista);
const out=await p.evaluate(async({first,last,story,pirate,pick,marine})=>{
 Play.bot=true;Play.ui.close();Play.panel=false;Play.save=Object.assign(Play.fresh(),{name:'Bot',coins:9999});$('log').oncancel=null;
 const realFade=Play.fade;Play.fade=m=>{m()};Play.setT=0;Play.hurt=()=>false;Play.sea.hurt=()=>{};
 const res=[];let now=1000;
 const drive=(done,max)=>{
  let i=0,stage='',since=0,hist=[];
  for(;i<max;i++){
   now+=50;last0=now;
   if(Play.talking){const c=[...document.querySelectorAll('#choices button')].filter(x=>!x.disabled);if(c.length){performanceShift();c[Math.min(pick,c.length-1)].click()}else Play.ui.next(true);continue}
   if(Play.panel){Play.ui.close();Play.panel=false}
   walking=true;jumpTime=0;
   const T=Play.tale.current,s=T?.step,d=T?.def?.do||(s?'strand':'-');
   if(done())break;
   const key=(T?.rec.i??'')+d+(T?.stack.length||0)+(T?.stack[0]?.i??'');if(key!==stage){stage=key;since=i;hist.push(d)}
   if(i-since>4200)return {ok:false,why:'stuck at '+d+' '+JSON.stringify(Play.goal||{}).slice(0,160)+' near='+(Play.near?.label||'')+' foes='+Play.foes.length,hist};
   let g=s?.bot?.()||(Play.goal?.x!=null?Play.goal:null);
   if(d==='still'||d==='watch'){if(g&&Play.far(g.x,g.z)<9){walking=false}if(d==='watch'&&g){const p=s.beam;Play.put(p.x,p.z);walking=false;yaw=Math.atan2(Play.goal.x-p.x,-(Play.goal.z-p.z));g=null}}
   if(d==='follow'&&g){const q=T.person(T.def.who);const r=T.def.secret?22:9;for(let a=0;a<6.3;a+=.7){const x=q.x+r*Math.cos(a),z=q.z+r*Math.sin(a);if(Play.cave||islandAt(x,z)===T.b){Play.put(x,z);break}}g=null}
   if(d==='board'&&s.prey?.()&&!Play.cave){// beside her, the way she goes
    const h=s.prey(),o=Play.boardWas||h,vx=h.x-o.x,vz=h.z-o.z,l=Math.hypot(vx,vz);Play.boardWas={x:h.x,z:h.z};if(l>.01){Play.put(h.x-vz/l*34,h.z+vx/l*34);Object.assign(Play.ship,{x:player.x,y:player.y,aboard:true,speed:120,course:Math.atan2(vz,vx)})}g=null}
   if(d==='lead'&&g&&T.def.do===d){const w=Play.goal,m=Play.me();if(w?.x!=null){yaw=Math.atan2(w.x-m.x,-(w.z-m.z));dir=yaw-Math.PI/2}const l=Math.hypot(w.x-m.x,w.z-m.z);if(!s.behind()&&l>3)Play.put(m.x+(w.x-m.x)/l*3,m.z+(w.z-m.z)/l*3);g=null}
   if(d==='chase'&&g){Play.put(g.x+1,g.z);g=null}
   if(d==='lure'&&s.beam&&g){const z=s.beam;const a=Play.goal;let q=null;const list=[];s.draw(list);q=list.find(o=>o.id.startsWith('lure')&&Math.hypot(o.x-z.x,o.z-z.z)>(T.def.r||13));if(q){const l=Math.hypot(z.x-q.x,z.z-q.z)||1,k=T.def.herd?-11:10;Play.put(q.x+(z.x-q.x)/l*k,q.z+(z.z-q.z)/l*k)}g=null}
   if(g){const m=Play.me(),dd=Math.hypot(g.x-m.x,g.z-m.z);if(dd>4){const k=dd>150?1-60/dd:Math.min(1,14/dd);Play.put(m.x+(g.x-m.x)*k,m.z+(g.z-m.z)*k)}}
   if(Play.foes.length&&i%5===0)for(const f of Play.foes.slice()){f.state=f.state==='under'?'rest':f.state;f.safe=0;Play.wound(f,2,true)}
   if(i%6===0&&!Play.land()){const e=1;Play.sea.fire()}
   if(!Play.land()&&T?.def.do==='sink'){Play.sea.bot?.()}
   Play.tick(.05,now);
   const aim=s?.bot?.();if(Play.near&&!Play.busy()&&!/Harbour|^Talk to|Climb aboard|Drop anchor/.test(Play.near.label)&&(!aim||Play.far(aim.x,aim.z)<5))Play.act();else if(Play.near&&/^Talk/.test(Play.near.label)&&d==='talk')Play.act()
   if(i%400===0){const l=[];for(const q of Play.parts)q.draw?.(l,now/1000);const bad=l.find(o=>o.x!=null&&!(isFinite(o.x)&&isFinite(o.z)));if(bad)return {ok:false,why:'bad place '+JSON.stringify(bad).slice(0,120),hist}}
  }
  return {ok:done(),why:i>=max?'too long at '+hist.pop():'',hist,sec:Math.round(i*.05)}
 };
 let last0=0;const t0=performance.now.bind(performance);let shift0=0;performance.now=()=>t0()+shift0;const performanceShift=()=>{shift0+=600};
 if(pirate){Object.assign(Play.save,{side:marine?'marine':'pirate',chapter:99,bounty:30,arc:{ch:marine?0:1,i:0,flags:{},saved:pick===1?{officer:1}:pick===2?{chest:1}:{people:1,officer:1}}});const L=Play.arcs[marine?'marine':'pirate'];while(L[Play.save.arc.ch]){
  const n=Play.save.arc.ch,b=Play.isle(L[n].at);Play.save.tales[b.name]={i:99,done:1,flags:{},choice:'tie'};player.x=b.x+1e5;player.y=b.y+b.h*3;Play.tick(.05,now+=50);player.x-=1e5;player.y=landing(b);if(islandAt(player.x,player.y)!==b)player.y=b.y;Play.goal=null;Play.tick(.05,now+=50);
  const r=drive(()=>Play.save.arc.ch>n&&!Play.talking,40000);res.push([(marine?'marine ':'pirate ')+n,L[n].at,r.ok,r.sec||0,r.why+' · '+Play.save.bounty+' coins, honour '+Play.save.honour+' standing '+Play.save.standing+' '+(Play.save.epithet||'')+', '+(Play.save.colours||''),(r.hist||[]).join(' ')]);await new Promise(r=>setTimeout(r,0));if(!r.ok)break}return res}
 const isles=worlds.filter(b=>b.culture&&Play.tales[b.name]&&b.id>=first&&b.id<=last);
 for(const b of isles){
  player.x=b.x;player.y=landing(b);if(vista)vista.landAt(player);Play.tale.leave();Play.foes=[];
  // Land afresh
  Play.save.tales[b.name]=undefined;
  const sea=worlds[7];player.x=b.x;player.y=b.y+b.h*1.9;Play.save.chapter=99;
  let k=0;while(Play.land()&&k++<50)player.y+=200;now+=50;player.x+=1e5;Play.tick(.05,now);player.x-=1e5;player.x=b.x;player.y=landing(b);if(islandAt(player.x,player.y)!==b){player.x=b.x;player.y=b.y}
  Play.goal=null;Play.tick(.05,now+=50);
  const r=drive(()=>Play.done(b.name)&&!Play.talking,40000);res.push([b.id,b.name,r.ok,r.sec||0,r.why,(r.hist||[]).join(' ')]);
  if(!r.ok){Play.ui.next(true);while(Play.talking){const c=[...document.querySelectorAll('#choices button')].filter(x=>!x.disabled);performanceShift();c.length?c[0].click():Play.ui.next(true)}Play.leaveCave()}
  await new Promise(r=>setTimeout(r,0))
 }
 if(story&&Play.story.between){Play.save.flags={};for(const c of Play.story.between){const b=Play.isle(c.at);Play.save.chapter=c.from;Play.save.strands=c.need;Play.save.tales[b.name]={i:99,done:1,flags:{},choice:'tie'};const hint=Play.story.summary().includes(c.hint);player.x=b.x;player.y=b.y+b.h*3;player.x+=1e5;Play.tick(.05,now+=50);player.x-=1e5;player.y=landing(b);if(islandAt(player.x,player.y)!==b)player.y=b.y;Play.goal=null;Play.tick(.05,now+=50);const r=drive(()=>Play.save.between?.[c.id]?.done&&!Play.talking,40000);res.push(['between',c.at,r.ok&&hint,r.sec||0,r.why,(r.hist||[]).join(' ')]);await new Promise(r=>setTimeout(r,0))}}
 if(story&&Play.story.crewTales){Play.save.chapter=99;Play.save.strands=40;Play.save.crew=Object.keys(Play.crew);Play.save.flags={ending:'tie'};for(const c of Play.story.crewTales){const b=Play.isle(c.at);Play.save.tales[b.name]={i:99,done:1,flags:{},choice:'tie'};const word=Play.story.crewTalk(c.crew).length===1;player.x=b.x;player.y=b.y+b.h*3;player.x+=1e5;Play.tick(.05,now+=50);player.x-=1e5;player.y=landing(b);if(islandAt(player.x,player.y)!==b)player.y=b.y;Play.goal=null;Play.tick(.05,now+=50);const r=drive(()=>Play.save.crewDone?.[c.crew]?.done&&!Play.talking,40000);res.push(['crew '+c.crew,c.at,r.ok&&word,r.sec||0,r.why,(r.hist||[]).join(' ')]);await new Promise(r=>setTimeout(r,0))}Play.save.flags={}}
 if(story){Play.save.chapter=0;Play.save.strands=200;for(const c of Play.story.chapters){
  const b=Play.isle(c.at);Play.save.tales[b.name]={i:99,done:1,flags:{},choice:'tie'};Play.save.tied=['a','b','c','d','e'];Play.save.loosed=['a','b','c','d','e'];
  player.x=b.x;player.y=b.y+b.h*3;player.x+=1e5;Play.tick(.05,now+=50);player.x-=1e5;player.y=landing(b);if(islandAt(player.x,player.y)!==b)player.y=b.y;const n=Play.save.chapter;Play.goal=null;Play.tick(.05,now+=50);
  const r=drive(()=>Play.save.chapter>n&&!Play.talking,40000);res.push(['ch'+n,c.at,r.ok,r.sec||0,r.why,(r.hist||[]).join(' ')]);await new Promise(r=>setTimeout(r,0));if(!r.ok)break}res.push(['end',Play.save.flags.ending||'none',!!Play.save.flags.ending,0,'',''])}
 return res
},{first:args[0]??0,last:args[1]??999,story,pirate,pick,marine});
let bad=0;for(const r of out){if(!r[2])bad++;console.log((r[2]?'ok   ':'FAIL ')+r[0]+' '+r[1]+' '+r[3]+'s '+r[4]+(r[2]&&!process.env.V?'':' | '+r[5]))}
for(const e of new Set(errors)){console.log('ERROR',e);bad++}
console.log(bad?bad+' problems':'All '+out.length+' play through');await b.close();process.exit(bad?1:0)
})();
