// Still compositions only. The mock water is camera-local so that each look
// shows the same gap. Serve next/ on 8765, CHROME=... node wave-sketch.cjs.
const {build}=require('esbuild'),{readFileSync}=require('node:fs'),{chromium}=require('playwright');
const sea=`
 vec2 q=vec2(p.x,-p.y);
 float fx=q.x;
 float along=q.y-.18*q.x+2.8*sin(fx*.09)+1.3*cos(fx*.23);
 float channel=smoothstep(6.,29.,abs(fx-25.));
 float d=along+68.;
 float breaker=exp(-pow(abs(d)/(d>0.?13.:32.),1.55));
 float ridges=sin(.23*fx)+.5*sin(.87*fx)+1.5*sin(.07*fx);
 float high=(18.+ridges*1.4)*breaker*(.28+.72*channel);
 float second=12.*exp(-pow(abs(along+175.)/43.,2.));
 world.y+=high+second+1.45*sin(along*.107)+.55*sin(q.x*.29+q.y*.045);
 world.z+=breaker*channel*4.;
`;
const brush=`
 float crestH=world.y;
 float froth=texture2D(grain,world.xz*.017).r+.5*texture2D(grain,world.xz*.072).b;
 float veins=sin(world.x*.4+world.z*.14+6.*froth)+.4*sin(world.x*1.3);
 vec3 stormDepth=vec3(.028,.12,.22);
 vec3 lip=vec3(.05,.63,.65);
 vec3 face=mix(stormDepth,lip,smoothstep(.1,16.,crestH+2.*veins));
 col=mix(col*.72,face,smoothstep(.1,4.,crestH)*.87);
 col=mix(col,vec3(.87,.97,1.),smoothstep(13.,17.,crestH+veins+5.*(froth-.85)));
 col+=vec3(.09,.16,.17)*smoothstep(1.04,1.27,froth)*smoothstep(-2.,5.,crestH);
 col=mix(col,horizonTint,smoothstep(110.,470.,dist));
`;
function study(src){
 return src.replace('2,2,96,96','2,2,210,210')
 .replace('135.+4165.*pow(abs(p.xy),vec2(2.))','220.+4080.*pow(abs(p.xy),vec2(5.))')
 .replace('world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));',m=>m+sea)
 .replace('fragmentShader:REAL?realLook.sea:oceanShader','fragmentShader:(REAL?realLook.sea:oceanShader).replace("gl_FragColor=vec4(col,1.);",'+JSON.stringify(brush+'gl_FragColor=vec4(col,1.);')+')')
 .replace('const wet=rain*k','const wet=.95')
 .replace('atmosphere.storm.value=wet;', 'atmosphere.storm.value=wet;atmosphere.horizonTint.value.setHex(0x7391a2);atmosphere.zenith.value.setHex(0x20354b);')
 .replace('boat.rotation.set(.03*sin(t),lastAngle,.055*sin(1.5*t)', 'boat.rotation.set(-.11,lastAngle,-.16')
}
(async()=>{
 const out=await build({entryPoints:['scenery.js'],bundle:true,write:false,minify:true,format:'iife',plugins:[{name:'study',setup(b){
  b.onLoad({filter:/\/(scenery)\.js$/},a=>({contents:study(readFileSync(a.path,'utf8'),a.path),loader:'js'}))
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
   const b=Play.isle('Petalwind');player.x=b.x+b.port.x+30;player.y=b.y+b.port.shore+760*b.port.sign;
   if(islandAt(player.x,player.y))throw Error('Still ashore');
   dir=-Math.PI/2;pitch=.39;zoom=1;yaw=.72;frame(12050);$('tip').hidden=true;$('postcard').style.display='none'
  });
  for(const [scene,angle] of [['gap',.08],['swell',-.49]]){
   await p.evaluate(a=>{yaw=a;pitch=.37;zoom=1;frame(12100)},angle);
   await p.screenshot({path:'board/shots/023-'+look+'-'+scene+'.jpg',quality:90})
  }
  if(errors.length)throw Error(errors.join(' '));await p.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
