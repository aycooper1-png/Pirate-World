// Art study only. Serve next/ on 8765. CHROME=/path/to/chromium node ship-sketch.cjs
// Build a disposable scene in memory. The game never loads this file.
const {build}=require('esbuild'),{readFileSync}=require('node:fs'),{chromium}=require('playwright');
const deck=`
 // Replace the cabin roof with the steering platform above the stern windows.
 B.part('box',oak,0,5.4,-6.32,5.6,.36,5.1);
 for(let i=0;i<11;i++)B.part('box',i%2?'#c57844':'#dc8f4a',i*.5-2.5,5.59,-6.32,.48,.055,5);
 for(const s of [-1,1]){
  for(let j=0;j<6;j++)B.bar(blue,[s*2.7,5.48,-8.6+j*.94],[s*2.7,6.28,-8.6+j*.94],.085);
  B.bar(gold,[s*2.7,6.3,-8.72],[s*2.7,6.3,-3.82],.105);
  // Forward staysail with a swallowtail hem.
  const top=[0,15.8,.25],foot=[s*.24,5.3,9.8],clew=[s*2.2,5.6,2];
  B.bar(leather,top,foot,.055);
  B.tri(top,foot,clew,s>0?'#d33939':'#b42543');
  B.tri(foot,clew,[s*1.8,5.9,3.6],gold);
  for(let i=0;i<3;i++){
   const z=-2.8+i*2.45;
   B.part('box',oak,s*3.2,2.5,z,1.35,.63,1.12);
   B.bar(ink,[s*3.05,3.06,z],[s*4.58,3.06,z],.33);
   B.bar(gold,[s*4.37,3.06,z],[s*4.5,3.06,z],.37)
  }
  B.bar(blue,[s*2.65,5.46,-8.53],[s*2.65,7.78,-8.53],.095);
  B.part('cylinder',gold,s*2.65,7.55,-8.53,.45,.93,.45);
  B.part('cylinder',sun,s*2.65,7.58,-8.53,.48,.67,.48);
  B.part('cone',blue,s*2.65,8.24,-8.53,.59,.64,.59)
 }
 // Steps from the main deck to the helm and a stern safety rail.
 for(let j=0;j<8;j++){
  B.part('box',oak,1.28,2.21+j*.44,-1.25-j*.35,1.45,.24,.43);
  B.part('box',gold,1.28,2.29+j*.44,-1.05-j*.35,1.45,.055,.08)
 }
 for(let j=-3;j<=3;j++)B.bar(blue,[j*.75,5.58,-8.65],[j*.75,6.18,-8.65],.075);
 B.bar(gold,[-2.65,6.2,-8.65],[2.65,6.2,-8.65],.11);
 const at=(i,r)=>[r*sin(i*PI/6),7.22+r*cos(i*PI/6),-5.6];
 B.bar(leather,[0,5.57,-5.6],at(0,0),.17);
 for(let i=0;i<12;i++){
  B.bar(oak,at(i,1),at(i+1,1),.115);
  B.bar(gold,at(i,0),at(i,1.36),.056);
  B.part('round',leather,...at(i,1.38),.12,.12,.12)
 }
 B.part('ball',gold,...at(0,0),.25,.25,.25);
`;
function study(src,name){
 if(name.endsWith('voyager.js'))return src.replace(/ B\.part\('roof',teal,0,5\.93.*\);/,deck);
 return src.replace('  const dist=land?',`
  if(!land){
   boat.scale.setScalar(1.56);
   hero.group.visible=true;
   hero.group.position.copy(boat.localToWorld(new T.Vector3(0,5.63,-6.8)));
   hero.group.quaternion.copy(boat.quaternion);
  }
  const dist=land?`).replace(':42/zoom',':50/zoom').replace('dist*.173','dist*.116')
}
(async()=>{
 const out=await build({entryPoints:['scenery.js'],bundle:true,write:false,minify:true,format:'iife',plugins:[{name:'study',setup(b){
  b.onLoad({filter:/\/(voyager|scenery)\.js$/},a=>({contents:study(readFileSync(a.path,'utf8'),a.path),loader:'js'}))
 }}]});
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>{
   window.requestAnimationFrame=()=>0;
   localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',reached:{Petalwind:1}}))
  });
  await p.route('**/world.js*',r=>r.fulfill({body:out.outputFiles[0].text,contentType:'text/javascript'}));
  await p.goto('http://localhost:8765/?look='+look);
  await p.evaluate(()=>{
   frame(12000);Play.ui.close();Play.panel=Play.talking=false;eyes=false;
   const b=Play.isle('Petalwind');player.x=b.x+b.port.x+30;player.y=b.y+b.port.shore+100*b.port.sign;
   if(islandAt(player.x,player.y))throw Error('Still ashore');
   dir=-Math.PI/2;pitch=.39;zoom=1;yaw=.72;frame(12050);$('tip').hidden=true;$('postcard').style.display='none'
  });
  for(const [scene,angle] of [['sail',.72],['helm',1.14],['bow',2.36]]){
   await p.evaluate(a=>{yaw=a;pitch=a===1.14?.49:.37;zoom=a===1.14?1.3:1;frame(12100)},angle);
   await p.screenshot({path:'board/shots/022-'+look+'-'+scene+'.jpg',quality:90})
  }
  if(errors.length)throw Error(errors.join(' '));await p.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
