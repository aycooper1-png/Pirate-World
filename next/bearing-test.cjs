// A captain who charges sideways must look where they go: the drawn body's nose against the way it moves, in four directions.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});let bad=0;const say=(ok,n,i)=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+JSON.stringify(i))};
const p=await b.newPage({viewport:{width:420,height:300}});p.on('pageerror',e=>say(false,'page error',e.message));await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});await p.goto('http://localhost:8765/?test',{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:60000});
const r=await p.evaluate(()=>{const P=Play,o={};let ct=2e4;P.fade=m=>m();const F=(n,see)=>{for(let i=0;i<n;i++){ct+=33.4;P.safe=9;P.cutlassBalance=100;if(see&&i===n-1)frame(ct);else{step(1/30,ct);P.tick(1/30,ct)}}};F(3);const I=P.isle('Test Island'),s=I.sites.find(s=>s.kind==='stage'),O={x:I.x+s.x+40,z:I.y+s.z+70};
const find=n=>{let g;vista.stage.group.parent.traverse(q=>{if(q.name===n)g=q});return g};
P.testing.take('lanternstag');o.stag=[];for(const a of [0,1.4,-1.4,2.6]){P.lanternstag.reset();P.put(O.x,O.z);yaw=a;F(20);const m=P.me(),x=m.x,z=m.z;if(P.lanternstag.hold()!=='grow'){o.stag.push([a,'no room']);continue}F(18,1);const q=P.me(),d=[q.x-x,q.z-z],l=Math.hypot(...d),t=find('Lanternstag whole stag').rotation.y;o.stag.push([a,+l.toFixed(1),+((Math.sin(t)*d[0]+Math.cos(t)*d[1])/l).toFixed(2)])}
return o});
const good=l=>{const m=l.filter(q=>q[1]>1&&q[2]!=null);return m.length>1&&m.every(q=>q[2]>.95)};
say(good(r.stag),'the stag looks where it charges',r.stag);
await b.close();console.log(bad?bad+' to do':'Nose first');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
