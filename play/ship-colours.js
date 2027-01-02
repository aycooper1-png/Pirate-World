// Original heraldry, drawn once when a saved captain changes colours.
// Two small canvases share the same choices; cloth meshes deform with the existing sail.
import {CanvasTexture,Mesh,MeshBasicMaterial,BufferGeometry,Float32BufferAttribute,DoubleSide,SRGBColorSpace} from 'three';
const variants={'a lit match and a key':'match','a gull on a chest':'gull','one broken link':'link'};
function paint(canvas,kind){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height; c.fillStyle=kind==='marine'?'#f3f2e8':'#17262d';c.fillRect(0,0,w,h);
 c.strokeStyle=kind==='marine'?'#23455e':'#b98c47';c.lineWidth=2;c.strokeRect(3,3,w-6,h-6);c.save();c.translate(w/2,h/2);const k=Math.min(w,h)/75;c.scale(k,k);
 c.strokeStyle='#f6d591';c.fillStyle='#f6d591';c.lineWidth=4;c.lineCap='round';c.lineJoin='round';
 const line=(...p)=>{c.beginPath();for(let i=0;i<p.length;i+=2)i?c.lineTo(p[i],p[i+1]):c.moveTo(p[i],p[i+1]);c.stroke()};
 const circle=(x,y,r,a=0,b=Math.PI*2)=>{c.beginPath();c.arc(x,y,r,a,b);c.stroke()};
 if(kind==='marine'){c.strokeStyle='#23455e';c.fillStyle='#23455e';c.lineWidth=5;line(-29,16,-18,7,-8,16,2,7,12,16,23,7,29,13);line(-29,25,-18,16,-8,25,2,16,12,25,23,16,29,22);c.strokeRect(-9,-22,18,21);line(-13,-22,0,-30,13,-22);c.fillStyle='#bc8d48';c.fillRect(-3,-17,6,11)}
 if(kind==='match'){line(-21,22,15,-15);c.fillStyle='#f59847';c.beginPath();c.moveTo(12,-12);c.quadraticCurveTo(5,-25,24,-29);c.quadraticCurveTo(19,-12,12,-12);c.fill();circle(-15,-16,8);line(-9,-10,21,20,26,14);line(13,12,18,6)}
 if(kind==='gull'){line(-27,-15,-15,-20,-6,-11,0,-15,6,-11,15,-20,27,-15);c.strokeRect(-20,3,40,22);line(-20,12,20,12);c.fillRect(-3,9,6,7);line(-20,3,-14,-2,14,-2,20,3)}
 if(kind==='link'){c.save();c.rotate(-.55);circle(-14,0,13,.62,Math.PI*2-.62);circle(14,0,13,Math.PI+.62,Math.PI*3-.62);line(-5,-11,-1,-5);line(5,11,1,5);c.restore()}
 c.restore();
}
function clothMesh(map,texture,cols=12,rows=12){
 const p=[],uv=[],idx=[];for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){const u=i/cols,v=j/rows; p.push(...map(u,v));uv.push(u,v);if(i<cols&&j<rows){const a=j*(cols+1)+i;idx.push(a,a+1,a+cols+2,a,a+cols+2,a+cols+1)}}
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(p,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const mesh=new Mesh(g,new MeshBasicMaterial({map:texture,side:DoubleSide}));mesh.frustumCulled=false;mesh.visible=false;return {mesh,rest:g.attributes.position.array.slice()};
}
export function shipColours(group,yard,cloth,pennant,customFlag=false,preview=false,sightCloth=[]){
 if(typeof document==='undefined')return null;
 const texture=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return {c,t}};
 const s=texture(192,192),f=texture(196,76),sails=[-.24,.34].map(offset=>clothMesh((u,v)=>cloth(-3.5+7*u,6.42+7.06*v,offset),s.t));
 for(const m of sails){yard.add(m.mesh);sightCloth.push(m.mesh)}
 const flag=clothMesh((u,v)=>[-6*u,16.63+(2*v-1)*(.95-.32*u)+.16*Math.sin(5*u),.035],f.t,20,5);group.add(flag.mesh);
 group.userData.flagTextures=[s.t,f.t];
 let last='',flagKey='',flagImage='';
 if(!preview)globalThis.pirateFlagLikeness=label=>{
  const kind=variants[label];if(!kind)return '';
  if(flagKey!==kind){const c=document.createElement('canvas');c.width=196;c.height=76;paint(c,kind);flagImage=c.toDataURL('image/png');flagKey=kind}return flagImage
 };
 const deform=(o,fn)=>{const p=o.mesh.geometry.attributes.position;for(let i=0;i<p.count;i++){const k=i*3;p.setXYZ(i,...fn(o.rest[k],o.rest[k+1],o.rest[k+2]))}p.needsUpdate=true};
 return (save,t,walking,relative,ripple,luff,flat=()=>0)=>{
  const kind=save?.side==='marine'?save.assize==='break'?'':'marine':save?.side==='pirate'?variants[save.colours]||'':'';if(kind!==last){last=kind;if(kind){paint(s.c,kind);paint(f.c,kind);s.t.needsUpdate=f.t.needsUpdate=true}pennant.visible=customFlag||!kind;for(const m of sails)m.mesh.visible=!!kind;flag.mesh.visible=!!kind&&!customFlag}
  if(!kind)return;
  for(const m of sails)deform(m,(x,y,z)=>{const belly=Math.max(0,Math.min(1,(14.4-y)/8.96));return [x,y,z-flat(y)+ripple*belly*Math.sin(t*(luff?13:5)+x*.7-belly*5)]});
  flag.mesh.rotation.y=Math.PI/2+relative;deform(flag,(x,y,z)=>{const u=-x/6,w=Math.sin(t*(walking?8:4)-6*u)*u;return [x,y+.24*w,z+.73*w]});
 };
}
