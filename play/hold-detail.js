// Visible inside the own-ship hold, never in boarding arenas or shore caves.
// A rotating cutaway preserves the sightline to the captain. All fittings
// are visual and remain outside the exact, already approved hold footprint.
import * as T from 'three';
const wood=['#805434','#95613b','#a06c44','#75482e','#ac784c','#885634'];
export function holdDetail(Batch,plan){
 const cell=plan.cell,map=plan.map,w=map[0].length,rows=map.length,cx=(w-1)*cell/2,left=cell*.5+.15,right=(w-1.5)*cell-.15,front=cell*.5+.15,back=(rows-1.5)*cell-.15;
 const group=new T.Group(),sides=[],bulkheads=[],lights=[],roof=new Batch(),ribs=new Batch();
 const box=(B,c,x,y,z,w,h,d)=>B.part('box',c,x,y,z,w,h,d);
 const bar=(B,c,a,b,r)=>B.bar(c,a,b,r);
 const poolMat=new T.ShaderMaterial({
  uniforms:{clock:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  vertexShader:'varying vec2 q; varying float phase; void main(){q=uv*2.-1.;phase=modelMatrix[3].z*.37;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 q;varying float phase;uniform float clock;void main(){vec2 p=q+vec2(.17*sin(clock*1.6+phase),.12*cos(clock*1.2+phase));float r=dot(p,p);float soft=(1.-smoothstep(.22,1.,r))*(.8+.2*sin(clock*1.3+phase));float lines=.68+.32*sin(p.y*13.+clock*2.3+phase);gl_FragColor=vec4(.33,.67,.94,soft*lines*.43);}'
 });
 const seaMat=new T.ShaderMaterial({
  uniforms:{clock:{value:0}},side:T.DoubleSide,
  vertexShader:'varying vec2 q;varying float phase;void main(){q=uv*2.-1.;phase=modelMatrix[3].z*.19;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 q;varying float phase;uniform float clock;void main(){float y=q.y+.10*sin(q.x*5.+clock*1.45+phase);vec3 air=vec3(.37,.70,.85);vec3 sea=vec3(.07,.30,.48);float m=smoothstep(-.08,.06,y);float ripple=.035*sin(q.x*15.+q.y*11.+clock*2.+phase);gl_FragColor=vec4(mix(sea+ripple,air,m),1.);}'
 });
 const ringMat=new T.MeshStandardMaterial({color:'#b78d56',metalness:.52,roughness:.46}),trimMat=new T.MeshStandardMaterial({color:'#3e3026',roughness:.8});
 const owned=new Set([poolMat,seaMat,ringMat,trimMat]);
 function port(side,x,z,assembly){
  const inward=-side,dir=side>0?-Math.PI/2:Math.PI/2,Y=4.3,px=x+inward*.25;
  const ring=new T.Mesh(new T.TorusGeometry(.82,.12,8,32),ringMat);ring.rotation.y=dir;ring.position.set(px,Y,z);assembly.add(ring);
  const rim=new T.Mesh(new T.TorusGeometry(.68,.05,6,24),trimMat);rim.rotation.y=dir;rim.position.set(px+inward*.055,Y,z);assembly.add(rim);
  const glass=new T.Mesh(new T.CircleGeometry(.67,32),seaMat);glass.rotation.y=dir;glass.position.set(px+inward*.065,Y,z);assembly.add(glass);
  const pool=new T.Mesh(new T.PlaneGeometry(4.6,3.0),poolMat);pool.rotation.x=-Math.PI/2;pool.position.set(x+inward*2.7,.055,z+.25);pool.renderOrder=3;group.add(pool);lights.push({pool,side,phase:z*.29,x:pool.position.x,z:pool.position.z})
 }
 for(const side of [-1,1]){
  const x=side<0?left:right,assembly=new T.Group(),B=new Batch();
  for(let j=1;j<rows-1;j++){
   const z=j*cell;
   // Individual wood strakes and little bronze nail caps. The lower hull
   // has a visible rounded outside rim beneath the existing floor.
   for(let k=0;k<8;k++)box(B,wood[(j+k)%wood.length],x,1.04+k*.69+.345,z,.34,.67,cell-.025);
   box(B,'#4d3124',x+side*.12,.55,z,.65,1.1,cell);
   box(B,'#9b764d',x+side*.10,6.62,z,.68,.30,cell);
   box(B,'#5d402e',x+side*.42,-.32,z,.83,.61,cell);
   if(j%2===0){
    // Rounded frame timbers arc inward at the roofline without filling
    // the overhead view. No collision or movement authority is changed.
    for(const [a,b] of [[[x-inward(side)*.20,.35,z],[x-inward(side)*.20,3.7,z]],[[x-inward(side)*.20,3.7,z],[x-inward(side)*.20,5.3,z]],[[x-inward(side)*.20,5.3,z],[x+inward(side)*1.5,6.7,z]],[[x+inward(side)*1.5,6.7,z],[x+inward(side)*2.8,6.85,z]]])bar(B,'#513626',a,b,.30)
   }
   if(j%2===1&&j!==1)port(side,x,z,assembly);
  }
  assembly.add(B.finish());sides.push({side,assembly});group.add(assembly);
 }
 // Ends and internal bulkheads: preserve the actual hallway opening.
 for(const j of [0,3,6,rows-1]){
  const z=j===0?front:j===rows-1?back:j*cell,assembly=new T.Group(),B=new Batch(),end=j===0||j===rows-1;
  for(let i=1;i<w-1;i++){
   if(!end&&map[j][i]!== '#')continue;const x=i*cell;
   for(let k=0;k<8;k++)box(B,wood[(i+k+j)%wood.length],x,1.04+k*.69+.345,z,cell-.04,.67,.33);
   box(B,'#583822',x,6.62,z,cell,.38,.57)
  }
  if(!end){for(const x of [cx-cell/2-.18,cx+cell/2+.18])box(B,'#4b3022',x,3.7,z,.42,6.3,.63);box(B,'#4b3022',cx,6.65,z,cell+.65,.6,.7)}
  assembly.add(B.finish());group.add(assembly);bulkheads.push({z,assembly});
 }
 // Cross-beams at compartment borders, a shallow deck overhead only in
 // first person. The cutaway in third-person leaves the center clear.
 for(const j of [1,3,6,9])box(ribs,'#593b29',cx,6.85,j*cell,right-left+.28,.32,.43);
 const beams=ribs.finish();group.add(beams);
 for(let j=1;j<rows-1;j++)for(let i=0;i<7;i++)box(roof,wood[(i+j)%wood.length],left+(i+.5)*(right-left)/7,7.12,j*cell,(right-left)/7-.025,.22,cell-.025);
 const ceiling=roof.finish();ceiling.visible=false;group.add(ceiling);
 function view(cam,eyes,t){
  // Hide the half nearest the orbit camera. In first person, the whole
  // cabin surrounds the captain; overhead remains visible between rooms.
  let farSide=cam.x<cx?1:-1;
  for(const {side,assembly} of sides)assembly.visible=eyes||side===farSide;
  for(const {z,assembly} of bulkheads)assembly.visible=eyes||Math.abs(z-cam.z)>9&&((cam.z>plan.exit.z+cell*3.5)?z<cam.z:z>cam.z);
  ceiling.visible=!!eyes;beams.visible=true;
  poolMat.uniforms.clock.value=t;seaMat.uniforms.clock.value=t;
  for(const {pool,phase,x,z} of lights){pool.position.x=x+.23*Math.sin(t*1.52+phase);pool.position.z=z+.32*Math.cos(t*1.2+phase)}
 }
 function dispose(){for(const m of owned)m.dispose()}
 return {group,view,dispose,sides,bulkheads,lights,ceiling,beams};
}
const inward=side=>-side;
