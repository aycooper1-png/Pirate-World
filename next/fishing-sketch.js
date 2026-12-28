'use strict';
{
const canvas=document.querySelector('#boat'), ctx=canvas.getContext('2d');
const labels={
 water:'A low-sided line boat with a short lookout and an open working deck.',
 deck:'From the boarding gate, walk past the cuddy hatch to the foredeck lookout. Nets stay on the starboard rail.',
 hold:'The companionway ends in a low passage. The cuddy berth sits to port and the fish boxes stay under the foredeck.'
};
let view='water',turn=1.19;
const ribs=[[-8,1.7,1.65],[-5,2.7,1.38],[-1.75,3.1,1.16],[2.4,2.88,1.19],[5.6,2.07,1.44],[8.2,.1,2.18]];
const cedar=['#79523b','#ad7445','#6a9685'];
function world(w,h){
 const scale=Math.min(w/37,h/16), u=Math.cos(turn),v=Math.sin(turn);
 const iso=([x,y,z])=>[w*.5+(z*v+x*u)*scale,h*.65+((z*u-x*v)*.51-y)*scale];
 const poly=(points,tint,edge)=>shape(points.map(iso),tint,edge);
 const line=(a,b,c,size=1)=>stroke([iso(a),iso(b)],c,size);
 const hull=(rib,side,level)=>{
  const [z,w,y]=rib;return [side*w*(.53+.47*level),-1.1+level*(y+1.1),z]
 };
 const sail=()=>{
  const z=-3.5;line([0,1.4,z],[0,8.0,z],'#3e352b',3);
  poly([[0,7.7,z],[.15,5.8,z],[.35,3.37,z],[.9,3,1.4],[.18,5.32,.3]],'#bfa573','#503d26');
  poly([[0,7.7,z],[.04,5.78,z],[.26,5.19,.17],[.66,4.9,-.02]],'#aeb0a2');
  line([0,7.85,z],[0,1.96,7.3],'#5b5947');line([0,3.4,z],[.73,3.0,1.43],'#4d3c2f',2);
  line([0,7.79,z],[-1.12,7.6,z],'#e4d0a1',1.4)
 };
 const fittings=()=>{
  const rail=turn<Math.PI?-1:1;
  for(const side of [rail,-rail]){
   for(let j=0;j<4;j++){
    line([side*(2.60-j*.15),1.49,-5+j*1.7],[side*(2.60-j*.15),2.16,-5+j*1.7],'#946748',2);
    if(j<3)line([side*(2.60-j*.15),2.16,-5+j*1.7],[side*(2.45-j*.15),2.16,-3.3+j*1.7],'#d2ae74',2)
   }
  }
  // Roof and matching companionway, with a clear working aisle beside it.
  poly([[-1.4,1.38,-5.8],[.72,1.38,-5.8],[.72,2.74,-5.8],[-1.4,2.74,-5.8]],'#654431');
  poly([[.72,1.38,-5.8],[.72,1.28,-2.25],[.72,2.63,-2.25],[.72,2.74,-5.8]],'#80614a');
  poly([[-1.6,2.74,-6],[.89,2.74,-6],[.89,2.65,-2.13],[-1.6,2.65,-2.13]],'#386e67','#204e46');
  poly([[.73,1.72,-5.34],[.73,1.72,-3.75],[.73,2.37,-3.75],[.73,2.37,-5.34]],'#a6c0af','#524740');
  // Long handrail on the short foredeck lookout.
  line([0,1.60,6.0],[0,2.61,6.0],'#ab8554',2);line([0,2.61,6.0],[0,2.45,7.72],'#dbb676',2);
  for(let j=0;j<7;j++)line([1.68,1.48,1+j*.31],[2.1,2.22,.85+j*.29],'#3c7660',2);
  for(let j=0;j<3;j++)line([1.67+j*.14,1.48+j*.24,1],[1.67+j*.14,1.48+j*.24,3.0],'#6d9472')
 };
 const drawSide=(side,lit)=>{
  for(let j=1;j<ribs.length;j++)for(let i=0;i<3;i++){
   const a=i/3,b=(i+1)/3;
   poly([hull(ribs[j-1],side,a),hull(ribs[j],side,a),hull(ribs[j],side,b),hull(ribs[j-1],side,b)],lit?cedar[i]:['#624334','#795339','#957049'][i],'#6c4e38')
  }
 };
 ctx.fillStyle='#2d646d';ctx.fillRect(0,h*.42,w,h);
 for(let i=0;i<22;i++){
  const y=h*(.47+i*.024),x=(i*73)%w;
  stroke([[x-60,y],[x+14,y-3],[x+79,y+1]],i%4?'#59929a':'#92b2a8',1)
 }
 drawSide(turn<Math.PI?-1:1,false);
 poly([...ribs.map(r=>hull(r,-1,1)),...ribs.slice().reverse().map(r=>hull(r,1,1))],'#d2a56b','#44382a');
 for(let i=1;i<18;i++)line([-1.55+(i%4)*.15,1.45,-7+i*.73],[1.49,1.45,-6.95+i*.73],'#9b7549');
 fittings();sail();drawSide(turn<Math.PI?1:-1,true);
}
function shape(points,fill,edge){
 ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);
 ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(edge){ctx.strokeStyle=edge;ctx.lineWidth=1.15;ctx.stroke()}
}
function stroke(points,edge,width){
 ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);
 ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke()
}
function plan(w,h){
 const scale=Math.min(w/25,h/10),at=(z,x)=>[w*.5+z*scale,h*.5+x*scale];
 const shapeAt=(ps,c)=>shape(ps.map(([z,x])=>at(z,x)),c,'#775437');
 shapeAt([...ribs.map(([z,x])=>[z,-x]),...ribs.slice().reverse().map(([z,x])=>[z,x])],'#b48a57');
 const rect=(z,x,d,b,c)=>shapeAt([[z,x],[z+d,x],[z+d,x+b],[z,x+b]],c);
 const line=(pts,c,k)=>stroke(pts.map(([z,x])=>at(z,x)),c,k);
 if(view==='deck'){
  rect(-6.4,-2.2,4.25,2.2,'#395f50');rect(-4.0,-1.55,1.3,.94,'#a7c5a8');
  rect(-.1,1.75,3.7,.80,'#487264');
  line([[-6.6,1.2],[-2.4,.92],[.3,.2],[3.9,-.28],[6.2,0]],'#fae6b2',3);
  line([[-2.4,.92],[-3,-.65]],'#fae6b2',2);
  mark(-6.5,1.4,0,'Boarding gate');mark(-3,-.65,-1,'Cuddy hatch');mark(1.2,1.95,1,'Net rack');mark(6.15,0,-1,'Lookout')
 }else{
  rect(-6.4,-1.85,3.6,1.26,'#8f6050');rect(2.6,-1.4,2.55,1.02,'#65868a');rect(2.6,.62,2.55,.96,'#65868a');
  line([[-4.05,.15],[-.65,.08],[2.3,0],[4.43,.02]],'#fae6b2',3);
  mark(-4.02,.14,1,'Back to deck');mark(-4.8,-1.30,-1,'Cuddy berth');mark(3.8,.38,-1,'Fish hold')
 }
 function mark(z,x,side,title){
  const [u,v]=at(z,x),bottom=side>=0,edge=bottom?h*.77:h*.23;
  ctx.beginPath();ctx.arc(u,v,4,0,Math.PI*2);ctx.fillStyle='#ffe3a3';ctx.fill();
  stroke([[u,v],[u,edge+(bottom?-14:9)]],'#ffe3a3',1);
  ctx.fillStyle='#fff3ce';ctx.textAlign='center';ctx.font='600 '+(w<440?11:14)+'px system-ui';
  ctx.fillText(title,Math.max(53,Math.min(w-53,u)),edge)
 }
}
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio||1,2);
 if(!w||!h)return;
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle='#274f57';ctx.fillRect(0,0,w,h);
 if(view==='water'){
  const sky=ctx.createLinearGradient(0,0,0,h*.42);sky.addColorStop(0,'#3c6970');sky.addColorStop(1,'#cfb58c');
  ctx.fillStyle=sky;ctx.fillRect(0,0,w,h*.42);
  world(w,h)
 }else plan(w,h)
}
const controls=[...document.querySelectorAll('[data-view]')],turnButton=document.querySelector('#turn');
for(const b of controls)b.onclick=()=>{
 view=b.dataset.view;for(const item of controls)item.setAttribute('aria-pressed',String(item===b));
 document.querySelector('#detail').textContent=labels[view];turnButton.disabled=view!=='water';draw()
};
turnButton.onclick=()=>{turn=(turn+.73)%(Math.PI*2);draw()};
new ResizeObserver(draw).observe(canvas);draw()
}
