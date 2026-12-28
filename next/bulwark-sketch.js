(function(){
'use strict';
const {safeWall}=BulwarkPlacement;
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const status=document.querySelector('#status');
const sites={
 quay:{occupants:[{x:0,z:4,radius:.7}],protectedPoints:[{x:10,z:3,radius:1.5}]},
 alley:{occupants:[{x:0,z:3,radius:.7}],protectedPoints:[]},
 crew:{occupants:[{x:0,z:4,radius:.7},{x:3,z:1,radius:.7}],protectedPoints:[]}
};
const moves={step:{length:5,width:1.4,height:1.25},wall:{length:12,width:1.4,height:4.5},meeting:{length:4,width:1.2,height:2.7}};
let site='quay',angle=0,chosen='wall',active=null;
let width,height,scale;
function candidate(type){return {x:0,z:0,angle,...moves[type]}}
function isGround(p,r){
 return Math.abs(p.x)+r<=29&&Math.abs(p.z)+r<=24
   &&(site!=='alley'||Math.abs(p.x)+r<=6.4&&p.z+r<=8);
}
function project(p,y=0){
 return [width*.5+(p.x-.64*p.z)*scale,height*.49+(p.x*.24+p.z*.43-y)*scale];
}
function face(points,y,fill,stroke){
 const path=points.map(p=>project(p,y));
 shape(path,fill,stroke);
}
function shape(path,fill,stroke){
 ctx.beginPath();path.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
 ctx.fillStyle=fill;ctx.fill();
 if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}
}
function slab(w,preview){
 const a=Math.cos(w.angle),b=Math.sin(w.angle),j=w.width/2;
 const at=(x,z)=>({x:w.x+x*a-z*b,z:w.z+x*b+z*a});
 const n=Math.ceil(w.length/2.3);
 for(let i=n-1;i>=0;i--){
  const x=w.length*(i/n-.5)+.06,next=w.length*((i+1)/n-.5)-.06;
  const arr=[at(x,-j),at(next,-j),at(next,j),at(x,j)];
  const h=w.height*(i===0||i===n-1?.83:1);
  ctx.save();ctx.globalAlpha=preview?.47:1;
  shape([project(arr[2]),project(arr[3]),project(arr[3],h),project(arr[2],h)],'#247976','#f6a680');
  shape([project(arr[3]),project(arr[0]),project(arr[0],h),project(arr[3],h)],'#154e53','#f6a680');
  face(arr,h,'#75bbad','#ffc09b');
  ctx.restore();
 }
}
function person(p){
 const [x,y]=project(p);ctx.fillStyle='#152e35';ctx.beginPath();ctx.ellipse(x,y,scale*.55,scale*.22,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#dc8b63';ctx.fillRect(x-scale*.34,y-scale*1.4,scale*.68,scale*1.26);
 ctx.fillStyle='#f3cca5';ctx.beginPath();ctx.arc(x,y-scale*1.55,scale*.31,0,Math.PI*2);ctx.fill();
}
function draw(){
 const gradient=ctx.createLinearGradient(0,0,0,height);
 gradient.addColorStop(0,'#294a59');gradient.addColorStop(1,'#182d3b');ctx.fillStyle=gradient;ctx.fillRect(0,0,width,height);
 const tile=site==='alley'?6.4:16,back=site==='alley'?8:12;
 const land=[{x:-tile,z:-13},{x:tile,z:-13},{x:tile,z:back},{x:-tile,z:back}];
 face(land,0,'#a68565','#d7b08a');
 for(let z=-12;z<back;z+=3){
  ctx.beginPath();ctx.moveTo(...project({x:-tile,z}));ctx.lineTo(...project({x:tile,z}));ctx.strokeStyle='#bfa07c';ctx.stroke();
 }
 if(site==='alley'){
  for(const x of [-7,7])slab({x,z:1,angle:Math.PI/2,length:14,width:1.2,height:4.8},false);
  slab({x:0,z:8.5,angle:0,length:14,width:1.2,height:4.8},false);
 }
 if(active)slab(active,false);else slab(candidate(chosen),true);
 for(const p of sites[site].occupants)person(p);
}
const refusals={'bad footing':'Choose firm ground.','access point':'Leave the access point clear.','body in the footprint':'Wait for the crew to move.','blocks a way out':'Leave a gap so everyone can get out.'};
function place(type){
 chosen=type;
 const test=candidate(type),reason=safeWall(test,{...sites[site],clear:isGround});
 active=reason?null:test;
 status.textContent=reason?refusals[reason]:type==='wall'?'Slipwall raised. Both flanks are open.':type==='step'?'Low step raised.':'Counter shield raised.';
 status.dataset.result=reason?'refused':'placed';
 draw();
}
function size(){
 const dpr=Math.min(devicePixelRatio,2),r=canvas.getBoundingClientRect();
 width=r.width;height=r.height;
 canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);
 scale=Math.min(width/49,height/26);
 draw();
}
for(const b of document.querySelectorAll('[data-site]')){
 b.setAttribute('aria-pressed',String(b.dataset.site===site));
 b.addEventListener('click',()=>{
  site=b.dataset.site;active=null;angle=0;
  document.querySelectorAll('[data-site]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  status.textContent='Choose a shape to test its placement.';delete status.dataset.result;draw();
 });
}
for(const b of document.querySelectorAll('[data-cast]'))b.addEventListener('click',()=>place(b.dataset.cast));
document.querySelector('#rotate').addEventListener('click',()=>{
 angle+=Math.PI/12;active=null;status.textContent='Check the new angle.';delete status.dataset.result;draw();
});
window.addEventListener('resize',size);
status.textContent='Choose a shape to test its placement.';
size();
})();
