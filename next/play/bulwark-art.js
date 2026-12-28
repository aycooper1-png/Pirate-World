import * as T from 'three';

const face=new T.MeshStandardMaterial({color:'#439f99',emissive:'#267c76',emissiveIntensity:.39,roughness:.86,flatShading:true});
const foot=new T.MeshStandardMaterial({color:'#305b68',roughness:.91});
const seam=new T.MeshStandardMaterial({color:'#e7957e',roughness:.68,emissive:'#9f5338',emissiveIntensity:.46});

function piece(group,geometry,material,x,y,z){
 const m=new T.Mesh(geometry,material);m.position.set(x,y,z);
 m.castShadow=m.receiveShadow=true;group.add(m);return m;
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
  piece(group,new T.BoxGeometry(w*.83,Math.min(.19,h*.12),.08),seam,0,h*.18,side*d*.45);
 }
 return {group,bulwark:!token};
}
