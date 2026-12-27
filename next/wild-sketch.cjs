// Disposable art studies. Serve next/ on 8765, CHROME=... node wild-sketch.cjs.
const {build}=require('esbuild'),{readFileSync}=require('node:fs'),{chromium}=require('playwright');
const models=`
  if(kind==='bellreef'){
   const light='#60ffed',copper='#f48c64',ink='#192550';
   skin(B,[[0,0,-12],[0,.4,-7],[0,1,0],[0,1,4],[0,.3,7],[0,-.1,8.4]],[[.1,.1],[2.9,2.6],[5,4.2],[4.8,3.8],[3,2.1],[.15,.15]],(i,u)=>cos(u)<-.3?'#ac6fc0':sin(11*u+i*.5)>.5?'#475c93':ink,24);
   for(const s of [-1,1]){
    for(let j=0;j<12;j++){
     const z=-9+j*1.3,r=sin((j+1)*PI/13),x=3.4*r;
     const h=6.2*r+1.2*sin(j*.9);
     const A=[s*x,2*r,z],D=[s*(x+2),h+2,z-2];
     skin(B,[A,[s*(x+1),h,z-.5],D],[.69,.45,.13],j%3?copper:'#ffce73');
     B.part('round',light,...D,.32,.44,.32);
     const W=[s*(4+10*r),-.1+2*cos(j*.53),z-3.6];
     B.tri(A,W,[s*x,.6,z+2],j%2?'#2e92a3':'#465d94');
     B.bar('#73cfbf',A,W,.11);B.part('round',light,...W,.19,.21,.22)
    }
    for(let j=0;j<6;j++){
     const x=s*(.8+j*.46),y=.08*j,k=j*.96;
     const pts=Array.from({length:11},(_,i)=>[x+s*(1+j*.39)*sin(.57*i+k),y-i*.74+sin(i*.82+k)*1.3,6+i*.98-2*sin(k)]);
     skin(B,pts,pts.map((v,i)=>.63-i*.054),(i,u)=>cos(u)>.6?light:i%3?ink:'#9162a7');
     B.part('round',light,...pts[10],.24,.51,.24)
    }
    for(let j=0;j<3;j++){
     const x=(3.38+j*.64)*s,y=1.9+j*.31,z=6.2-j*1.34,r=1.03-j*.23;
     B.part('round',ink,x,y,z,r,r,r);
     B.part('ball','#ffa565',x+s*r*.39,y,z+.25*r,.8*r,.82*r,.84*r);
     B.part('ball','#1b0d29',x+s*r*.66,y,z+.71*r,.29*r,.64*r,.42*r);
     B.part('ball',bone,x+s*r*.82,y+.34*r,z+.97*r,.14,.14,.14)
    }
   }
  }else if(kind==='skipper'){
   const rust='#c94a34',peach='#ffb147',teal='#135170',blue='#40d9cb';
   B.part('round',rust,0,1.42,-.15,1.06,.91,1.41);
   B.part('round',peach,0,2.22,.78,1.1,1,1.04);
   B.part('round',bone,0,1.86,1.44,.85,.44,.58);
   B.part('ball',teal,0,2.05,2.03,.19,.15,.13);
   for(const s of [-1,1]){
    for(let j=0;j<6;j++){
     const u=.26+j*.29,r=1.64+.5*sin(j*.68);
     const a=[s*.57,2.48,.44],d=[s*(.54+r*sin(u)),2.42+r*cos(u),-.51+.08*j];
     skin(B,[a,[(a[0]+d[0])*.5,(a[1]+d[1])*.5,.18],d],[.15,.36,.03],j%2?blue:teal);
     B.part('ball',peach,...d,.09,.09,.09)
    }
    B.part('ball',teal,s*.58,2.42,1.59,.29,.37,.24);
    B.part('ball',bone,s*.61,2.55,1.79,.09,.11,.07);
    for(const z of [-.97,.54]){
     B.part('round',rust,s*.7,.86,z,.39,.74,.48);
     B.part('round',teal,s*.72,.27,z+.19,.38,.26,.58)
    }
    for(let j=0;j<3;j++)B.part('ball',peach,s*1.01,1.63,-.07-.32*j,.091,.11,.1)
   }
   skin(B,[[0,1.23,-.85],[0,1.5,-2],[0,2.3,-2.7],[0,2.85,-2.3],[0,3,-1.86]],[.3,.45,.52,.35,.1],(i,u)=>i>1?blue:teal)
  }else `;
function study(src){
 return src.replace('export const beasts={',"export const beasts={bellreef:{c:['#4864ae','#164155','#ffe553']},skipper:{c:['#fb9455','#753343','#fff']},")
 .replace('if(o.legs===4){',models+'if(o.legs===4){')
}
(async()=>{
 const out=await build({entryPoints:['scenery.js'],bundle:true,write:false,minify:true,format:'iife',plugins:[{name:'study',setup(b){
  b.onLoad({filter:/\/beasts\.js$/},a=>({contents:study(readFileSync(a.path,'utf8'),a.path),loader:'js'}))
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
   frame(12000);Play.ui.close();Play.panel=Play.talking=false;eyes=false;yaw=0;zoom=1;
   const b=Play.isle('Petalwind');player.x=b.x+b.port.x+33;player.y=b.y+b.port.shore-13*b.port.sign;
   if(!islandAt(player.x,player.y))throw Error('No shore');
   yaw=b.port.sign===1?Math.PI:0;dir=.94;Play.facing=25;pitch=.38;
   Play.parts.push({draw(list){
    const x=player.x,z=player.y;
    if(Play.land()){
     list.push({id:'guide',kind:'skipper',x:x-6,z:z+7*b.port.sign,rot:2.45,size:1.26});
     list.push({id:'kit',kind:'skipper',x:x-11,z:z+5*b.port.sign,rot:1.94,size:.77})
    }else list.push({id:'giant',kind:'bellreef',x:x-40,z:z-71,rot:1.04,size:3.25,lift:10})
   }});
   frame(12050);$('tip').hidden=true;$('postcard').style.display='none'
  });
  const shot=name=>p.screenshot({path:'board/shots/024-'+look+'-'+name+'.jpg',quality:90});
  await shot('guide');
  await p.evaluate(()=>{
   const b=Play.isle('Petalwind');player.y=b.y+b.port.shore+770*b.port.sign;
   if(islandAt(player.x,player.y))throw Error('Still ashore');
   dir=-Math.PI/2;pitch=.415;zoom=1;yaw=0;frame(12100)
  });
  await shot('giant');
  if(errors.length)throw Error(errors.join(' '));await p.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
