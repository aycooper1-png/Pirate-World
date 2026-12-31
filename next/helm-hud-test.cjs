// Actual game, two phone orientations, both thumb layouts. Frames are staged
// at sea so the control and its valid ring indication have a readable subject.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['painted',667,375],['painted',390,844],['real',844,390],['real',390,844]].filter(r=>!process.env.FIXTURE||r.join('-')===process.env.FIXTURE)){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true});let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
 await p.goto((process.env.PW_URL||'http://localhost:8781/')+'?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.helmTouch&&vista,{},{timeout:90000});
 await p.evaluate(()=>{const P=Play;P.fade=m=>m();P.ui.close();P.panel=P.talking=false;P.roam=false;const w=P.isle('Petalwind');player.x=w.x;player.y=w.y+w.h*1.25+1450;P.ship.sync();P.ship.aboard=true;P.ship.deck=null;P.ship.trip=null;P.ship.moor=null;P.helm.release();P.ship.course=0;P.helm.setSail(1.5);P.sea.clear();P.safe=999;let ct=30000;window.helmF=(n=1)=>{for(let i=0;i<n;i++){ct+=33.4;P.safe=999;frame(ct)}};const m=P.me();P.sea.add('cutter',m.x,m.z-120);P.sea.add('cutter',m.x,m.z+125);helmF(4)});
 await p.waitForTimeout(6500);
 for(const left of [false,true]){
 if(left)await p.locator('#helm-swap').click();await p.evaluate(()=>{const P=Play,S=P.ship;P.sea.clear();P.helm.setSail(0);S.speed=0;const m=P.me(),a=S.course-Math.PI/2,e=P.sea.add('cutter',m.x+Math.cos(a)*145,m.z+Math.sin(a)*145,{t:999});e.k={...e.k,v:0};helmF(2)});
 await p.evaluate(()=>{const bar=document.querySelector('#bar');bar.hidden=false;bar.innerHTML='Hostile cutter<div><i style="width:80%"></i></div>';Play.ui.note('Wheel to steer · trim to gold · hold and release a lit gun.',4800)});
 const q=await p.evaluate(()=>{
  const ids=['#helm-wheel','#helm-trim','#helm-ring','#helm-swap','#helm-anchor','#tools','#act','#jump','#operate','#hit','#roll','#logb','#aim','#heart','#location','#bar','#note','#leaveTest'];
  const hit=(sel)=>{const e=document.querySelector(sel);if(!e||!e.getClientRects().length)return null;const r=e.getBoundingClientRect();return {sel,left:Math.max(0,r.left),top:Math.max(0,r.top),right:Math.min(innerWidth,r.right),bottom:Math.min(innerHeight,r.bottom),raw:[r.left,r.top,r.right,r.bottom],visible:getComputedStyle(e).visibility!=='hidden'}};
  const zones=ids.map(hit).filter(x=>x?.visible&&x.right>x.left&&x.bottom>x.top),over=[];
  for(let i=0;i<zones.length;i++)for(let j=i+1;j<zones.length;j++){const a=zones[i],b=zones[j];if(!a.sel.startsWith('#helm')&&!b.sel.startsWith('#helm')&&a.sel!=='#tools'&&b.sel!=='#tools'&&!([a.sel,b.sel].filter(v=>['#note','#leaveTest','#act'].includes(v)).length===2))continue;const x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(x>2&&y>2)over.push([a.sel,b.sel,Math.round(x),Math.round(y)])}
  const wheel=zones.find(z=>z.sel==='#helm-wheel'),trim=zones.find(z=>z.sel==='#helm-trim');return {viewport:[innerWidth,innerHeight],zones,over,wheelWhole:wheel.raw.every((v,i)=>i<2?v>=0:v<=(i===2?innerWidth:innerHeight)),trimLength:Math.max(trim.raw[2]-trim.raw[0],trim.raw[3]-trim.raw[1])};
 });
 console.log(look,left?'left':'right',JSON.stringify(q));
 assert.deepEqual(q.over,[],'interactive controls overlap');assert(q.wheelWhole);assert(q.trimLength>=115,q.trimLength);
 const normal=await p.evaluate(()=>{const m=$('leaveTest');m.hidden=true;const rect=id=>$(id).getBoundingClientRect(),a=rect('act'),n=rect('note');const overlap=Math.min(a.right,n.right)-Math.max(a.left,n.left)>2&&Math.min(a.bottom,n.bottom)-Math.max(a.top,n.top)>2;m.hidden=false;return {overlap}});assert(!normal.overlap,'normal note covers leave wheel');

 const ring=await p.locator('#helm-ring [data-side=port]').boundingBox(),c=await p.context().newCDPSession(p),touch={x:ring.x+ring.width/2,y:ring.y+ring.height/2,id:1};
 await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[touch]});
 await p.evaluate(()=>helmF(16));assert.equal(await p.evaluate(()=>Play.sea.aimSector),'port');
 const projection=await p.evaluate(()=>{
 const {eye,direction:d,hero}=vista.cameraProbe(),ar=pirateViewport.width/pirateViewport.height,ty=Math.tan((ar<.8?74:60)*Math.PI/360),len=Math.hypot(d[0],d[2]),r=[-d[2]/len,0,d[0]/len],u=[r[1]*d[2]-r[2]*d[1],r[2]*d[0]-r[0]*d[2],r[0]*d[1]-r[1]*d[0]].map(x=>-x);
 const project=(x,y,z)=>{const a=[x-eye[0],y-eye[1],z-eye[2]],dot=v=>a.reduce((s,x,i)=>s+x*v[i],0),depth=dot(d);return [dot(r)/depth/ty/ar,dot(u)/depth/ty,depth]};
 const inside=q=>q[2]>0&&Math.abs(q[0])<.97&&Math.abs(q[1])<.97;
 const list=[];Play.parts.find(p=>p.draw&&p.draw.toString().includes('helm-aim-')).draw(list);
 const guide=list.filter(g=>g.id.startsWith('helm-aim-')),points=guide.map(g=>project(g.x,g.y,g.z)),target=guide.find(g=>g.id==='helm-aim-end');
 return {all:points.length,visible:points.filter(inside).length,end:!!target&&inside(project(target.x,target.y,target.z)),hero:inside(project(...hero)),points};
 });
 console.log('AIM PROJECTION',look,width,height,left,JSON.stringify(projection));assert(projection.all===15&&projection.visible>=12&&projection.end&&projection.hero,'guide or target or captain out of frame');

 if(process.env.SHOTS){await p.evaluate(()=>{Play.helm.setSail(1);paintSail()});fs.mkdirSync(process.env.SHOTS,{recursive:true});const path=process.env.SHOTS+'/'+look+'-'+width+'x'+height+'-'+(left?'left':'right')+'.jpg';await p.screenshot({path,type:'jpeg',quality:85,timeout:120000});console.log('SCREENSHOT',path)}
 await c.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
 }
 assert.deepEqual(errors,[]);await p.close();
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
