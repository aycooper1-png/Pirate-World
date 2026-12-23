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
 // Two scalloped gouache stamps in the unused bottom of the atlas. Keep
 // the white corner clear for bark, buildings and other opaque geometry.
 if(!REAL)for(let pink=0;pink<2;pink++){
  c.save();c.translate(176+224*pink,384);
  const dab=(x,y,w,h,angle,ink)=>{
   c.fillStyle=ink;c.beginPath();c.ellipse(x,y,w,h,angle,0,Math.PI*2);c.fill()
  };
  const wash=(v)=>`rgb(${v},${v},${Math.min(255,v+9)})`;
  dab(0,3,77,60,0,wash(126));
  const lobes=[];
  for(let j=0;j<14;j++){
   const a=j*6.283/14;
   lobes.push([Math.cos(a)*(58+8*r()),Math.sin(a)*(54+9*r()),23+9*r()])
  }
  lobes.push([-34,17,39],[26,12,44],[-6,-25,45],[45,-28,28],[-46,-31,27]);
  for(const [x,y,w] of lobes){
   const t=161-y*.68+r()*18;
   dab(x,y,w,w*.88,0,wash(t-39));
   for(let j=0;j<10;j++){
    const a=j*.628,X=x+Math.cos(a)*w*.81,Y=y+Math.sin(a)*w*.71;
    dab(X,Y,w*.32,w*.27,a,wash(t-30-17*Math.sin(a)))
   }
   dab(x-2,y-w*.15,w*.91,w*.68,-.18,wash(t));
   for(let j=0;j<9;j++){
    const angle=3+j*.4,dx=Math.cos(angle),dy=Math.sin(angle);
    dab(x+w*dx*.69,y+w*dy*.58-w*.12,w*.28,w*.28,0,wash(t+15-17*dy))
   }
   for(let j=0;j<8;j++){
    const X=x+(r()-.5)*w*1.52,Y=y+(r()-.66)*w*1.36;
    if(pink&&j%3===0){
     for(let i=0;i<5;i++){
      const a=i*1.257;
      dab(X+3*Math.cos(a),Y+3*Math.sin(a),3.6,2.6,a,'#fff6f1')
     }
     dab(X,Y,1.9,1.9,0,'#ffa879')
    }else{
     const tone=wash(j%3?t+52:t-29);
     dab(X-3,Y,5,2.4,.62,tone);dab(X+3,Y-1,4.6,2.1,-.83,tone)
    }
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
  if(!REAL){
   const shade=m.onBeforeCompile;
   m.onBeforeCompile=shader=>{
    shade(shader);
    // Orient each individual brush impression towards the viewer. Its
    // centre stays attached to the branch in 3D, including in the wind.
    shader.vertexShader='attribute vec4 leafOffset;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     if(leafOffset.w!=0.){
      mat3 frame=mat3(modelViewMatrix);
      #ifdef USE_INSTANCING
       frame=frame*mat3(instanceMatrix);
      #endif
      vec3 right=normalize(vec3(frame[0].x,frame[1].x,frame[2].x));
      vec3 high=normalize(vec3(frame[0].y,frame[1].y,frame[2].y));
      transformed+=right*leafOffset.w+high*leafOffset.y-leafOffset.xyz;
     }`)
     .replace('#include <defaultnormal_vertex>',`#include <defaultnormal_vertex>
      if(leafOffset.w!=0.)transformedNormal=normalize(vec3(0.,.68,1.));`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     if(vMapUv.x>.124 && vMapUv.y<.48) totalEmissiveRadiance+=.43*diffuseColor.rgb;`)
   }
  }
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
 for(const [i,x,custom] of B.sprays)uv.set(custom||[x,.5,x,1,x+.5,.5,x+.5,.5,x,1,x+.5,1],2*i);
 return uv
}

// Keep the original orientations for the canopy shadow. All stamps share
// the mesh and draw call with the trunk, with zero offsets on the wood.
export function tuft(B,x,y,z,a,w,h,base,light,pink=false){
 const u=Math.cos(a),v=Math.sin(a),left=pink?.5625:.125;
 const start=B.p.length/3,uv=[];
 for(const [i,j] of [[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){
  const dx=w*(i-.5),dy=h*(j-.5);
  B.push(x+dx*u,y+dy,z+dx*v,j?light:base);
  uv.push(left+.4375*i,.03125+.4375*j);
  (B.offsets??=[]).push(B.p.length/3-1,dx*u,dy,dx*v,dx)
 }
 (B.sprays??=[]).push([start,null,uv])
}
export function offsetsFor(B){
 const out=new Float32Array(B.p.length/3*4),o=B.offsets||[];
 for(let i=0;i<o.length;i+=5)out.set(o.slice(i+1,i+5),o[i]*4);
 return out
}
