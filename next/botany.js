// One locally painted sheet. The opaque corner preserves solid wood and
// buildings in the same draw. Alpha testing also cuts out the shadow map.
import {botanicalSheet} from './orchard.js';
import {CanvasTexture} from 'three';
import {REAL} from './realism.js';
const cache=new WeakMap();
let atlas;
function paint(){
 if(!REAL)return new CanvasTexture(botanicalSheet());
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
 smallLeaves();
 return new CanvasTexture(sheet)
}
export function painted(mat){
 if(!cache.has(mat)){
  const m=mat.clone();
  m.onBeforeCompile=shader=>{
   mat.onBeforeCompile(shader);
   shader.fragmentShader=shader.fragmentShader.replace("#include <emissivemap_fragment>",'#include <emissivemap_fragment>\n if(vMapUv.x+vMapUv.y>.001)totalEmissiveRadiance+=diffuseColor.rgb*'+(REAL?'.05':'.31')+';')
  };
  m.customProgramCacheKey=()=>mat.customProgramCacheKey()+"-sprays";
  m.map=atlas??=paint();m.alphaTest=.39;cache.set(mat,m)
 }
 return cache.get(mat)
}
export function uvFor(B){
 const uv=new Float32Array(2*B.p.length/3);
 for(const [i,x,custom] of B.sprays)uv.set(custom||[x,.5,x,1,x+.5,.5,x+.5,.5,x,1,x+.5,1],2*i);
 return uv
}
