const fs=require('node:fs'),vm=require('node:vm'),{chromium}=require('playwright'),layout=require('./marine-hq-layout.js');
const sandbox={console,URLSearchParams,Path2D:class{lineTo(){}closePath(){}},...layout};vm.createContext(sandbox);
const data=vm.runInContext(fs.readFileSync(__dirname+'/seas.js','utf8')+'\n'+
`const b=worlds[HQ.island];Array.from({length:132},(_,j)=>Array.from({length:84},(_,i)=>coastDistance(b,HQ.x-210+i*5,HQ.shore+(-315+j*5)*HQ.sign)))`,sandbox);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:900,height:800},deviceScaleFactor:1});await p.setContent('<body style="margin:0;background:#1c2e3b"><canvas width="900" height="800"></canvas></body>');await p.evaluate(({data,layout})=>{
 const c=document.querySelector('canvas').getContext('2d'),X=u=>450+u*.95,Y=v=>407+v*.95;
 c.fillStyle='#1c2e3b';c.fillRect(0,0,900,800);c.fillStyle='#f2ead6';c.font='bold 27px Georgia';c.fillText('Marine Headquarters — Copperlight coast',36,43);c.font='16px sans-serif';c.fillStyle='#c0d2d6';c.fillText('104 · surveyed layout sketch · north (seaward) at bottom · metres',36,70);
 for(let j=0;j<data.length;j++)for(let i=0;i<data[j].length;i++){let d=data[j][i];c.fillStyle=d>=0?(d<32?'#c3b080':d<95?'#9c9b71':'#777f62'):(d> -30?'#4c8a92':d>-95?'#356d7e':'#25536a');c.fillRect(X(-210+i*5),Y(-315+j*5),5,5)}
 const rect=(u,v,w,d,fill,outline)=>{c.fillStyle=fill;c.fillRect(X(u-w/2),Y(v-d/2),w*.95,d*.95);c.strokeStyle=outline;c.lineWidth=1;c.strokeRect(X(u-w/2),Y(v-d/2),w*.95,d*.95)};
 for(const [u,v,w,d] of layout.courts)rect(u,v,w,d,'#bfc2ae','#dcdacf');
 for(const [u,v,w,d] of layout.piers)rect(u,v,w,d,'#8f7055','#cfb196');
 for(const [u,v,w,d,t] of layout.walls)rect(u,v,w,d,t==='closed-gate'?'#b28d51':t==='breakwater'||t==='sea-wall'?'#c4c7bd':'#b5bcc0','#404a52');
 for(const [u,v,r] of layout.towers){c.beginPath();c.arc(X(u),Y(v),r*.95,0,Math.PI*2);c.fillStyle='#e1d7b8';c.fill();c.strokeStyle='#354a5b';c.lineWidth=2;c.stroke()}
 function label(u,v,t,side){c.font='bold 15px sans-serif';c.textAlign='center';c.fillStyle='#f5efe1';c.fillText(t,X(u),Y(v));if(side)c.textAlign='left'}
 label(0,-289,'Land entrance');label(0,-174,'Courtyard');label(-81,153,'Pier');label(81,153,'Pier');label(0,216,'Closed basin');label(0,315,'Closed sea gate');
 c.textAlign='left';c.font='15px sans-serif';c.fillStyle='#f1e7d4';c.fillText('Existing public port',35,130);c.fillText('2.38 km away; unchanged',35,153);c.fillText('Ground survey',35,202);c.fillText('1,755 dry points',35,224);c.fillText('2,990 water points',35,246);c.fillStyle='#f1e7d4';c.fillText('50 m',690,734);c.fillRect(690,748,47.5,2);
 c.font='14px sans-serif';c.fillText('Not yet playable',35,766);
}, {data,layout:{walls:layout.walls,towers:layout.towers,piers:layout.piers,courts:layout.courts}});await p.screenshot({path:process.env.SHOT||'marine-hq-sketch.png'});}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
