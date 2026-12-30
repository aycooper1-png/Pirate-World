// 099 · Mother Hollow on Test Island: the signs that give her away, both fights, and every power reaching a boss with an engine of its own. SHOTS=folder.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});let bad=0;const say=(ok,n,i)=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+JSON.stringify(i))};
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});p.on('pageerror',e=>say(false,'page error',e.message+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(/shader|VALIDATE|Unknown actor/i.test(m.text()))say(false,'console',m.text().slice(0,200))});
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;Element.prototype.setPointerCapture=()=>0});await p.goto('http://localhost:8765/?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&globalThis.pirateHollow,{},{timeout:60000});
const shot=async n=>{if(process.env.SHOTS){await p.evaluate(()=>{$('wash').style.opacity=0;F(2,1)});await p.waitForTimeout(300);await p.evaluate(()=>F(1,1));await p.screenshot({path:process.env.SHOTS+'/h-'+look+'-'+n+'.jpg',type:'jpeg',quality:86,timeout:90000})}};
const r=await p.evaluate(()=>{const P=Play,H=P.hollowFight,o={};let ct=2e4;P.fade=m=>m();$('tip').hidden=true;window.F=(n,see)=>{for(let i=0;i<n;i++){ct+=33.4;window.__c=ct;performance.now=()=>window.__c;if(see)frame(ct);else{step(1/30,ct);P.tick(1/30,ct)}}};
const b=P.isle('Test Island'),s=b.sites.find(s=>s.kind==='castle'),X=window.X=b.x+s.x,Z=window.Z=b.y+s.z;P.keel.testTier('listen',2);
F(4);P.put(X,Z+20);F(3);const list=[];for(const q of P.parts)q.draw?.(list,1);const pad=list.find(o=>o.id==='test-hollow');P.put(pad.x,pad.z+2);F(3);o.sign=P.near?.label;P.act();F(2);o.on=H.on;o.hour=P.hour;
window.D=()=>{const l=[];for(const q of P.parts)q.draw?.(l,1);return l};
// Answer a question by its place in the list.
window.pick=n=>{F(16);const c=document.querySelectorAll('#choices button')[n];c?.click();F(2)};window.talk=id=>{const c=H.crew().find(c=>c.id===id);P.put(c.x+2,c.z+2);P.near=null;F(1);const l=P.near?.label;P.act();return l};
const bad=H.search().falseID,good=H.search().ids.filter(i=>i!==bad);P.put(X,Z+20);F(150);
o.prints=D().filter(q=>q.kind==='hollowprint').length;
// whose prints: near the false one's beat there are none
const c=H.crew().find(c=>c.id===bad);o.bare=D().filter(q=>q.kind==='hollowprint'&&Math.hypot(q.x-c.at.x,q.z-c.at.z)<5).length;o.others=good.map(g=>{const c=H.crew().find(c=>c.id===g);return D().filter(q=>q.kind==='hollowprint'&&Math.hypot(q.x-c.at.x,q.z-c.at.z)<5).length});
o.label=talk(good[0]);F(1);const at=P.crew[good[0]].from;pick(0);o.right=document.querySelector('#say p').textContent.includes(at);pick(0);
talk(bad);pick(0);o.wrong=!document.querySelector('#say p').textContent.includes(P.crew[bad].from);pick(0);
for(const id of [good[0],bad]){talk(id);pick(1);P.put(X+4,Z+18);F(130);(o.mirror=o.mirror||[]).push(D().some(q=>q.id==='hollow-mirror'+id));window.last=id}
talk(good[1]);pick(2);o.lock=H.search().lock>0;return o});
await shot('crew');
Object.assign(r,await p.evaluate(()=>{const P=Play,H=P.hollowFight,o={};while(P.talking){F(16);P.ui.next();F(2)}F(400);const bad=H.search().falseID;talk(bad);pick(2);let n=0;while(P.talking&&n++<9){F(16);P.ui.next();F(1)}F(1);o.fight=[!!H.state(),H.state()?.first,P.foes.map(f=>f.id)];return o}));
await p.evaluate(()=>{const P=Play,h=P.hollowFight.he();P.put(h.x+3,h.z+15);P.safe=9;yaw=Math.atan2(h.x-player.x,player.y-h.z);dir=yaw-Math.PI/2;pitch=.2;F(3)});await shot('swap');await p.evaluate(()=>{Play.safe=9;F(38)});await shot('reach');
Object.assign(r,await p.evaluate(()=>{const P=Play,H=P.hollowFight,o={};P.safe=0;P.save.hp=P.hearts();
// The first time: standing still costs hearts but never the last one, and then she goes.
let n=0;const h0=P.save.hp;while(H.on&&n++<1200){F(1)}o.first=[Math.round(n/30),h0,P.save.hp,H.on,H.met];
// A clumsy hand in the second fight: steps out of the marks a little late, runs in when her hand is up.
const game=seed=>{let r=seed;let slow=8;Math.random=()=>(r=(r*16807)%2147483647)/2147483647;H.stop();P.foes=[];P.save.hp=P.hearts();H.start(X,Z);P.put(X,Z+18);const bad=H.search().falseID;talk(bad);pick(2);let k=0;while(P.talking&&k++<9){F(16);P.ui.next();F(1)}let lost=0,had=P.save.hp,n=0,late=0,swing=0,hearts=P.save.hp,res=null,cols=new Set();while(H.on&&n<30*120){const s=H.state(),h=H.he();if(!s)break;res=s.result;const c=pirateHollow.hollowCue(s),m=P.me();if(s.copy)cols.add(s.copy.type);let to=null;if(c.vulnerable)to=h;else if(H.shapes().some(q=>Math.hypot(q.x-m.x,q.z-m.z)<q.r+1)){if(++late>slow){const a=Math.atan2(h.x-m.x,h.z-m.z)+1.57;to={x:m.x+Math.sin(a)*9,z:m.z+Math.cos(a)*9}}}else{if(late)slow=4+Math.floor(Math.random()*15);late=0}if(to){const dx=to.x-m.x,dz=to.z-m.z,d=Math.hypot(dx,dz),v=Math.min(.75,d);if(d>(c.vulnerable?7:1))P.put(m.x+dx/d*v,m.z+dz/d*v)}if(c.vulnerable&&swing--<0&&Math.hypot(h.x-m.x,h.z-m.z)<11){for(const q of P.parts)q.struck?.(P.me(),Math.atan2(h.x-m.x,h.z-m.z));swing=11}P.near=null;F(1);n++;lost+=Math.max(0,had-P.save.hp);had=P.save.hp}return [res,Math.round(n/30),lost,[...cols].join()]};
P.testing.take('emberwake');o.games=[11,222,3333,44444,55].map(s=>game(s));F(200);o.after=[H.on,P.foes.length];return o}));
console.log(look);say(/Mother Hollow/.test(r.sign)&&r.on&&r.hour==='night','her sign starts it, at night',[r.sign,r.on,r.hour]);
say(r.bare===0&&r.others.every(n=>n>0),'three leave wet prints, one doesn’t',[r.bare,r.others]);say(r.right&&r.wrong,'asked where you met, three know it and one doesn’t',[r.label,r.right,r.wrong]);say(r.mirror[0]&&!r.mirror[1],'the water shows the real ones only',r.mirror);
say(r.lock,'a wrong word shuts their ears for a while',r.lock);say(r.fight[0]&&r.fight[1]===true&&r.fight[2].includes('mother-hollow'),'the right one: she stops pretending, and can be aimed at',r.fight);
say(!r.first[3]&&r.first[4]&&r.first[2]>=.5&&r.first[2]<r.first[1]&&r.first[0]<40,'the first time: seconds, hearts before and after',r.first);
say(r.games.filter(g=>g[0]==='beaten').length>=3&&r.games.every(g=>g[1]<90)&&r.games.some(g=>g[2]>0),'later: five games by a clumsy hand: result, seconds, hearts lost, what she copied',r.games);say(!r.after[0]&&!r.after[1],'then the hall is empty',r.after);
// Every power reaches a boss with an engine of its own wherever it reaches an ordinary enemy: three uses, tap and hold, near and far.
const cast={};for(const id of await p.evaluate(()=>{const P=Play;window.E=P.engineFoe({id:'dummy',kind:'unlit',boss:'Dummy',x:X,z:Z+12,size:3.6,wounded:()=>window.hits++});window.G=11;P.parts.push({combat:true,tick(){if(window.E&&window.big){E.x=X;E.z=Z+23-G;P.engineFoe.keep(E)}}});return Object.keys(P.strayKinds)}))for(const big of [0,1])for(const gap of [11,6])for(const hold of [0,1]){
 await p.evaluate(([id,big,gap])=>{const P=Play;window.big=big;window.G=gap;P.testing.take(id);P.foes=[];P.safe=1e9;P.put(X,Z+23);yaw=0;pitch=.25;dir=-Math.PI/2;F(50);P.near=null;if(!big)window.O=P.spawn('golem',X,Z+23-gap,{hp:400,t:99,state:'rest'});F(1);window.hits=0},[id,big,gap]);let n=0;
 for(let k=0;k<3;k++){await p.evaluate(()=>{const P=Play;P.cutlassBalance=100;P.put(X,Z+23);yaw=0;dir=-Math.PI/2;if(!big){O.x=X;O.z=Z+23-G;O.t=99}F(1);const e=$('copper-action');e?.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerId:5,button:0,isPrimary:true}))});
 await p.waitForTimeout(hold?520:60);n=await p.evaluate(()=>{const e=$('copper-action');F(1);e?.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,cancelable:true,pointerId:5,button:0,isPrimary:true}));F(60);return big?window.hits:400-O.hp})}
 const c=cast[id]=cast[id]||[0,0];c[big]+=n>0?1:0}
const none=Object.entries(cast).filter(([,c])=>c[0]&&!c[1]);console.log('     ways that hit, of four: ordinary enemy, boss: '+JSON.stringify(cast));say(none.length===0,look+': every power that hits an ordinary enemy hits a boss',none.map(x=>x[0]));
await p.close()}await b.close();console.log(bad?bad+' to do':'Under the last face there is nobody');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.split('\n').slice(0,3).join(' '));process.exit(1)});
