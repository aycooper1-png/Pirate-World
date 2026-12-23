// One locally painted sheet. The opaque corner preserves solid wood and
// buildings in the same draw. Alpha testing also cuts out the shadow map.
import {CanvasTexture} from 'three';
import {REAL} from './realism.js';
const cache=new WeakMap();
let atlas;
function paint(){
 const sheet=document.createElement('canvas');sheet.width=sheet.height=512;
 const c=sheet.getContext('2d'),r=rand(6451);
 c.fillStyle='white';c.fillRect(0,448,64,64);
 function blade(x,y,a,l,w,t){
  c.save();c.translate(x,y);c.rotate(a);
  c.fillStyle='rgb('+t+','+t+','+t+')';
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(w,-l*.32,1,-l);
  c.quadraticCurveTo(-w*.82,-l*.64,0,0);c.fill();
  c.fillStyle='rgba(255,255,246,.45)';c.beginPath();c.moveTo(0,0);
  c.quadraticCurveTo(w,-l*.32,1,-l);c.fill();c.restore()
 }
 function smallLeaves(){
 for(let tile=0;tile<2;tile++){
  c.save();c.translate(tile===1?256:0,0);
  c.beginPath();c.rect(6,6,244,244);c.clip();
  c.strokeStyle='rgb(70,60,52)';
  const twig=[];
  for(let i=0;i<13;i++){
   const a=(r()-.5)*2.9,l=52+r()*52,x=128+Math.sin(a)*l,y=160-Math.cos(a)*l;
   c.lineWidth=2;c.beginPath();c.moveTo(128,170);c.quadraticCurveTo(128+Math.sin(a)*l*.3,160-l*.6,x,y);c.stroke();
   for(let j=0;j<44;j++){const t=.25+r()*.85,s=(r()-.5)*34;twig.push([128+Math.sin(a)*l*t+s*Math.cos(a),165-Math.cos(a)*l*t+s*Math.sin(a)+(r()-.5)*16,a])}
  }
  twig.forEach(([x,y,a],n)=>{
   const lit=95+Math.floor(150*n/twig.length*(.55+.45*r()));
   if(tile===1){for(let k=0;k<5;k++)blade(x,y,n+k*1.257,7+r()*2,6,lit+20);c.fillStyle='rgb('+lit+','+(lit-40)+','+(lit-40)+')';c.beginPath();c.arc(x,y,1.4,0,6.29);c.fill()}
   else blade(x,y,a+(r()-.5)*2.6,10+r()*8,5+r()*3,lit)
  });
  c.restore()
 }
 }
 if(REAL)smallLeaves();else
 for(let tile=0;tile<2;tile++){
  c.save();c.translate(tile===1?256:0,0);
  c.beginPath();c.rect(6,6,244,244);c.clip();
  for(let i=0;i<18;i++){
   const a=(r()-.5)*2.72,l=45+r()*47,x=128+Math.sin(a)*l,y=138-Math.cos(a)*l;
   blade(128,162,a,l+13,18,117);
   for(let j=0;j<9;j++){
    const t=r()*6.28,u=x+Math.sin(t)*r()*26,v=y+Math.cos(t)*r()*24;
    if(tile===1){
     const size=5+r()*9;
     for(let k=0;k<5;k++)blade(u,v,t+k*1.257,size,size*.87,150+Math.floor(r()*105));
     c.fillStyle='#fff3be';c.beginPath();c.arc(u,v,size*.18,0,6.29);c.fill()
    }else blade(u,v,a+(r()-.5)*3,18+r()*26,11+r()*12,126+Math.floor(r()*129))
   }
  }
  c.restore()
 }
 return new CanvasTexture(sheet)
}
export function painted(mat){
 if(!cache.has(mat)){
  const m=mat.clone();
  m.onBeforeCompile=shader=>{
   mat.onBeforeCompile(shader);
   shader.fragmentShader=shader.fragmentShader.replace("#include <emissivemap_fragment>",'#include <emissivemap_fragment>\n if(vMapUv.y>.49)totalEmissiveRadiance+=diffuseColor.rgb*'+(REAL?'.05':'.23')+';')
  };
  m.customProgramCacheKey=()=>mat.customProgramCacheKey()+"-sprays";
  m.map=atlas??=paint();m.alphaTest=.39;cache.set(mat,m)
 }
 return cache.get(mat)
}
export function spray(B,x,y,z,a,w,h,s,flowers=false){
 const u=Math.cos(a),v=Math.sin(a),edge=(p,q)=>[x-v*w*p+u*w*q*.46,y+h*q,z+u*w*p+v*w*q*.46];
 const i=B.p.length/3,L=edge(-.5,-.42),R=edge(.5,-.42),A=edge(-.5,.58),D=edge(.5,.58);
 B.tri(L,A,R,s);B.tri(R,A,D,s);
 (B.sprays??=[]).push([i,flowers?.5:0])
}
export function uvFor(B){
 const uv=new Float32Array(2*B.p.length/3);
 for(const [i,x] of B.sprays)uv.set([x,.5,x,1,x+.5,.5,x+.5,.5,x,1,x+.5,1],2*i);
 return uv
}
