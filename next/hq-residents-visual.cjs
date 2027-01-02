const {chromium}=require('playwright'),A=require('node:assert/strict'),fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{requestAnimationFrame=()=>0;const getContext=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,options){return getContext.call(this,type,/webgl/.test(type)?{...options,preserveDrawingBuffer:true}:options)};localStorage.setItem('pirate-next.play.marine.v1',JSON.stringify({v:1,name:'Rin',side:'marine',coins:500,hp:5,hull:3,chapter:99,arc:{ch:1,i:0,flags:{}}}))});
 await p.goto((process.env.PW_URL||'http://localhost:8958/')+'?voyage=marine&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&Play.hqWatch?.residents,{},{timeout:90000});
 await p.evaluate(()=>{const P=Play,L=pirateMarineHQ,b=worlds[L.HQ.island],H=L.HQ;P.ui.close();P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};P.safe=1e9;P.save.side='marine';let t=20000;
 window.at=(u,v)=>({x:b.x+H.x+u,z:b.y+H.shore+H.sign*v});window.F=n=>{for(let i=0;i<n;i++)frame(t+=33.4)};
 window.see=(u,v,a,c)=>{const q=at(u,v),g=at(a,c);P.sea.clear();P.ship.aboard=false;P.put(q.x,q.z);vista.landAt(player);P.ship.sync();yaw=Math.atan2(g.x-q.x,q.z-g.z);dir=yaw-Math.PI/2;pitch=.08;zoom=1.35;F(7);return document.querySelector('#vista').toDataURL('image/jpeg',.9)};});
 for(const [name,u,v,a,c] of [['mess',-91,-206,-82,-213],['cook',-98,-188,-91.5,-185],['bunk',-116,-193,-122.2,-187.4],['chart',104,-207,99.5,-216.8],['rack',117,-208,119.5,-216.8]]){
  const d=await p.evaluate(args=>see(...args),[u,v,a,c]);fs.mkdirSync('../resident-shots',{recursive:true});fs.writeFileSync('../resident-shots/'+look+'-'+name+'.jpg',Buffer.from(d.split(',')[1],'base64'));console.log(look,name);
 }A.deepEqual(errors,[]);await p.close()
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
