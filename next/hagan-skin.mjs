// Original procedural continuous upper-body shell, with blended shoulders and elbow bones.
// Marching tetrahedra makes a single surface rather than disconnected primitive limbs.
import * as T from 'three';
const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=(a,b,k)=>{const h=clamp(.5+.5*(b-a)/k);return mix(b,a,h)-k*h*(1-h)};
const ell=(x,y,z,cx,cy,cz,rx,ry,rz,n=2)=>{const a=Math.abs((x-cx)/rx),b=Math.abs((y-cy)/ry),c=Math.abs((z-cz)/rz);return (Math.pow(a**n+b**n+c**n,1/n)-1)*Math.min(rx,ry,rz)};
function field(x,y,z){const a=Math.abs(x);
 let d=ell(x,y,z,0,.99,-.02,1.24,.86,.67,3.4);
 d=smooth(d,ell(x,y,z,0,.19,.02,.82,.58,.57,2.5),.19);
 d=smooth(d,ell(x,y,z,0,1.72,.03,.46,.34,.44),.17);
 d=smooth(d,ell(a,y,z,1.18,1.20,0,.48,.47,.49),.23);
 d=smooth(d,ell(a,y,z,1.35,.75,.01,.42,.58,.40),.20);
 d=smooth(d,ell(a,y,z,1.49,.23,.02,.43,.52,.38),.18);
 d=smooth(d,ell(a,y,z,1.53,-.24,.08,.34,.37,.31),.15);
 // Rounded cloth wrinkles concentrated in the sleeve, not on the forearm or face.
 const sleeve=clamp((a-.82)/.35)*clamp((1.46-y)/.22)*clamp((y-.48)/.27);
 return d+.034*sleeve*Math.sin(y*27+x*5+z*4)+.014*sleeve*Math.sin(z*21+y*7);
}
const step=.058,lo=[-2.05,-.78,-.85],hi=[2.05,2.12,.85];
export function upperBody(parent){
 const bones=[new T.Bone(),new T.Bone(),new T.Bone(),new T.Bone(),new T.Bone()];
 bones[0].name='chest';for(const [i,s] of [[1,-1],[3,1]]){bones[i].name=s<0?'left shoulder':'right shoulder';bones[i].position.set(s*1.10,1.32,0);bones[0].add(bones[i]);bones[i+1].position.set(s*.32,-.63,.02);bones[i].add(bones[i+1]);bones[i+1].name=s<0?'left elbow':'right elbow'}
 const ps=[],ns=[],cs=[],ids=[],ws=[],heat=[],base=[],index=[],weld=new Map();
 const shirt=new T.Color('#354b53'),shirtLit=new T.Color('#677985'),skin=new T.Color('#bd7954'),skinShade=new T.Color('#9e5b3d');
 const normal=(p)=>{const [x,y,z]=p,e=.006;return new T.Vector3(field(x+e,y,z)-field(x-e,y,z),field(x,y+e,z)-field(x,y-e,z),field(x,y,z+e)-field(x,y,z-e)).normalize()};
 function push(p){const key=p.map(v=>Math.round(v*100000)).join(',');if(weld.has(key)){index.push(weld.get(key));return}const at=ps.length/3;weld.set(key,at);index.push(at);const [x,y,z]=p,a=Math.abs(x),n=normal(p);ps.push(...p);ns.push(n.x,n.y,n.z);
  const arm=clamp((a-.76)/.51),fore=clamp((.95-y)/.50)*arm,neck=clamp((y-1.60)/.13)*(1-clamp((a-.36)/.16));const skinW=Math.max(fore,neck),c=shirt.clone().lerp(shirtLit,clamp((y+.1)*.21+n.y*.16)).lerp(skin.clone().lerp(skinShade,clamp(.30-n.y*.4)),skinW);const clothNoise=.85+.13*Math.sin(y*38+x*17+z*13)*Math.cos(x*42-z*16)+.05*Math.sin(y*107+z*69);
  const soot=fore*clamp((.45-y)/.65)*clamp(.40+.38*Math.sin(x*21+y*18+z*26)+.24*Math.sin(z*43-y*32));
  c.multiplyScalar(mix(Math.max(.68,clothNoise),.93-.46*soot,skinW));cs.push(c.r,c.g,c.b);base.push(c.r,c.g,c.b);heat.push(Math.max(neck*.38,fore*clamp((.62-y)/1.12)));
  const b=x<0?1:3,elbow=clamp((.96-y)/.49),shoulder=clamp((a-.73)/.53);ids.push(0,b,b+1,0);ws.push(1-shoulder,shoulder*(1-elbow),shoulder*elbow,0)}
 function tri(a,b,c){const U=new T.Vector3(...b).sub(new T.Vector3(...a)),V=new T.Vector3(...c).sub(new T.Vector3(...a));if(U.cross(V).dot(normal(a))<0)[b,c]=[c,b];push(a);push(b);push(c)}
 const off=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]],tets=[[0,5,1,6],[0,1,2,6],[0,2,3,6],[0,3,7,6],[0,7,4,6],[0,4,5,6]];
 const N=hi.map((h,i)=>Math.ceil((h-lo[i])/step));const positions=[],values=[];function idx(x,y,z){return (x*(N[1]+1)+y)*(N[2]+1)+z}
 for(let x=0;x<=N[0];x++)for(let y=0;y<=N[1];y++)for(let z=0;z<=N[2];z++){const p=[lo[0]+x*step,lo[1]+y*step,lo[2]+z*step];positions.push(p);values.push(field(...p))}
 const edge=(a,b)=>{const t=values[a]/(values[a]-values[b]);return positions[a].map((v,i)=>mix(v,positions[b][i],t))};
 for(let x=0;x<N[0];x++)for(let y=0;y<N[1];y++)for(let z=0;z<N[2];z++){const q=off.map(o=>idx(x+o[0],y+o[1],z+o[2]));const count=q.filter(i=>values[i]<0).length;if(!count||count===8)continue;
  for(const t of tets){const ins=t.map(i=>q[i]).filter(i=>values[i]<0),outs=t.map(i=>q[i]).filter(i=>values[i]>=0);if(ins.length===1)tri(...outs.map(b=>edge(ins[0],b)));else if(ins.length===3)tri(...ins.map(a=>edge(a,outs[0])));else if(ins.length===2){const [a,b]=ins,[c,d]=outs,p=edge(a,c),q=edge(a,d),r=edge(b,c),s=edge(b,d);tri(p,q,r);tri(q,s,r)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('normal',new T.Float32BufferAttribute(ns,3));g.setAttribute('color',new T.Float32BufferAttribute(cs,3));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(ws,4));g.setIndex(index);g.computeBoundingSphere();
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.83});
 // Local warm bounce, proportional to the sculpted vertex colour. The
 // original heat gradient remains visible in the game's shadows.
 material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <emissiveMap_fragment>','#include <emissiveMap_fragment>\n#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )\n totalEmissiveRadiance += vColor.rgb * (0.69 + 1.05 * max(0.0, vColor.r - max(vColor.g,vColor.b)*1.7));\n#endif');};const mesh=new T.SkinnedMesh(g,material);mesh.add(bones[0]);parent.add(mesh);parent.updateMatrixWorld(true);mesh.bind(new T.Skeleton(bones));mesh.frustumCulled=false;
 const hot=new T.Color();function warmth(h){const c=g.attributes.color;for(let i=0;i<heat.length;i++){const t=clamp(h*heat[i]*1.4),l=t>.78?(t-.78)/.22:0;hot.setRGB(mix(1,1,l),mix(.08,.96,clamp((t-.2)*1.5)),mix(.015,.78,l));const n=i*3;const k=clamp(t*1.4);c.setXYZ(i,mix(base[n],hot.r,k),mix(base[n+1],hot.g,k),mix(base[n+2],hot.b,k))}c.needsUpdate=true}
 return {mesh,bones,warmth,vertices:ps.length/3};
}
