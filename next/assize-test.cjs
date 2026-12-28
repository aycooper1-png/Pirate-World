// The Assize remembers where the log went, and what you did with the coat. next/ served on 8765. SHOTS=folder.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,n,i='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+i)};
for(const look of (process.env.LOOKS||'painted,real').split(',')){const p=await b.newPage({viewport:look==='real'?{width:390,height:844}:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>say(false,'page error',e.message));
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.go){sessionStorage.go=1;localStorage.setItem('pirate-next.play.marine.v1',JSON.stringify({v:1,name:'Wren',side:'marine',chapter:99,rank:3,arc:{ch:5,i:0,flags:{},saved:{}}}))}});
const up=async()=>{await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on,{},{timeout:60000});await p.evaluate(()=>{const P=Play;P.fade=m=>m();$('tip').hidden=true;window.ct=2e4;window.F=(n,see)=>{for(let i=0;i<n;i++){ct+=33.4;P.safe=9;if(see)frame(ct);else{step(1/30,ct);P.tick(1/30,ct)}}};
 window.AT=(saved,i)=>{const w=P.isle('Moondrop');P.tale.leave();P.foes.length=0;P.save.tales.Moondrop={i:0,done:1,choice:'tie',flags:{}};P.save.arc={ch:5,i,flags:{...saved},saved:{...saved}};P.ashore(w);P.tale.land(w);F(3);return P.tale.current?.def||{}}})};
await p.goto('http://localhost:8765/?voyage=marine&look='+look,{timeout:90000});await up();
for(const [k,text] of [['posted','wall'],['drawer','drawer'],['filed','front door']]){
 const r=await p.evaluate(k=>{const P=Play,L=P.arcs.marine[5].steps;const heard=[];for(let i=1;i<4;i++){const d=AT({[k]:1},i);if(d.do==='talk')heard.push(d.lines[0])}return {heard:[...new Set(heard)],next:AT({[k]:1},4).do}},k);
 say(r.heard.length===1&&r.heard[0].length>10&&r.next==='fight',look+': the log was '+k,JSON.stringify(r).slice(0,220))}
const c=await p.evaluate(()=>{const P=Play,i=P.arcs.marine[5].steps.findIndex(s=>s.ask?.some(a=>a.flag==='break'));const d=AT({drawer:1},i),before=vista.uniformRank?.();d.ask.find(a=>a.flag==='break').run();P.keep();F(2);return {before,after:vista.uniformRank?.(),poster:P.poster(x=>x)}});
say(c.before===4&&c.after===-1&&/HARBOUR WATCH/.test(c.poster)&&!/Captain Wren/.test(c.poster),look+': the coat comes off at once',c.before+' '+c.after);
await p.reload({timeout:90000});await up();say(await p.evaluate(()=>vista.uniformRank?.()===-1&&Play.save.assize==='break'),look+': and stays off');
if(process.env.SHOTS){await p.evaluate(()=>{const w=Play.isle('Moondrop');AT({},0);F(4,1)});await p.screenshot({path:process.env.SHOTS+'/034-break-'+look+'.jpg',quality:87,timeout:90000})}
await p.close()}
await b.close();console.log(bad?bad+' to do':'The Assize remembers');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
