import * as T from 'three';

const face=new T.MeshStandardMaterial({color:'#4daaa1',emissive:'#337f7b',emissiveIntensity:.54,roughness:.44,metalness:.12,flatShading:true});
const foot=new T.MeshStandardMaterial({color:'#579b92',emissive:'#356d64',emissiveIntensity:.43,roughness:.58});
const edge=new T.MeshStandardMaterial({color:'#8cd9c5',emissive:'#4c9d91',emissiveIntensity:.53,roughness:.36});
const seam=new T.MeshStandardMaterial({color:'#e7957e',roughness:.68,emissive:'#9f5338',emissiveIntensity:.46});

function piece(group,geometry,material,x,y,z){
 const m=new T.Mesh(geometry,material);m.position.set(x,y,z);
 m.castShadow=m.receiveShadow=true;group.add(m);return m;
}

// Buffer ownership follows the slab. Twelve streaks per tall slab are reused
// during the rise and released when the slab disappears.
function runoff(w,d,h){
 const count=12,vertices=new Float32Array(count*6),geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.BufferAttribute(vertices,3).setUsage(T.DynamicDrawUsage));
 const material=new T.LineBasicMaterial({color:'#b7ffea',transparent:true,opacity:.74,depthWrite:false});
 const lines=new T.LineSegments(geometry,material);
 lines.frustumCulled=false;
 let born;
 function update(time){
  born??=time;
  const age=Math.max(0,time-born);
  lines.visible=age<1.35;
  if(!lines.visible)return;
  material.opacity=.74*(1-age/1.35);
  for(let i=0;i<count;i++){
   const front=i<count/2?1:-1,lane=i%(count/2);
   const x=w*(lane/7.2-.35)+Math.sin(age*4+i*2.7)*w*.026;
   const y=h*(.9-((age*(.85+i%3*.18)+i*.173)%1)*.85);
   const z=front*d*.477,k=i*6;
   vertices[k]=x;vertices[k+1]=y;vertices[k+2]=z;
   vertices[k+3]=x-.034;vertices[k+4]=Math.max(.05,y-h*(.08+i%3*.027));vertices[k+5]=z;
  }
  geometry.attributes.position.needsUpdate=true;
 }
 return {lines,update,dispose(){geometry.dispose();material.dispose()}};
}

export function bulwarkArt(o){
 const group=new T.Group(),token=o.kind==='bulwark-token';
 const w=token?1.05:o.length,d=token?.65:o.width,h=token?1.25:o.height;
 const rock=new T.Shape(),a=w*.48,chip=Math.min(.36,w*.13);
 rock.moveTo(-a,0);rock.lineTo(a,0);rock.lineTo(a,h*.85);
 rock.lineTo(a-chip,h*.94);rock.lineTo(-a+chip,h);rock.lineTo(-a,h*.81);rock.closePath();
 piece(group,new T.ExtrudeGeometry(rock,{depth:d*.86,bevelEnabled:false}),face,0,0,-d*.43);
 piece(group,new T.BoxGeometry(w*.97,h*.14,d*.93),foot,0,h*.07,0);
 for(const side of [-1,1]){
  const rib=piece(group,new T.BoxGeometry(Math.min(.34,w*.12),h*.78,.065),seam,-a*.56,h*.51,side*d*.435);
  rib.rotation.z=-.085;
  if(!token){
   piece(group,new T.BoxGeometry(.13,h*.71,.065),edge,a*.85,h*.445,side*d*.446);
   const cap=piece(group,new T.BoxGeometry(w*.65,.13,.08),edge,0,h*.954,side*d*.438);
   cap.rotation.z=-.043;
  }
  piece(group,new T.BoxGeometry(w*.83,Math.min(.19,h*.12),.08),seam,0,h*.18,side*d*.45);
 }
 const water=token||h<5?null:runoff(w,d,h);
 if(water)group.add(water.lines);
 return {group,bulwark:!token,water};
}
