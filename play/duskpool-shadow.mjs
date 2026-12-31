import * as T from 'three';

// A small set of terrain-following decals, allocated only on the first cast.
export function duskpoolShadow(scene){
 const grid=11,side=grid-1,uv=[],indices=[];
 for(let j=0;j<grid;j++)for(let i=0;i<grid;i++){
  uv.push(i/side,j/side);
  if(i<side&&j<side){const p=j*grid+i;indices.push(p,p+grid,p+1,p+1,p+grid,p+grid+1)}
 }
 const pools=Array.from({length:5},()=>{
  const geometry=new T.BufferGeometry(),position=new T.BufferAttribute(new Float32Array(grid*grid*3),3);
  position.setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('position',position);
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  const material=new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
   uniforms:{intensity:{value:0},spread:{value:0},phase:{value:0}},
   vertexShader:`
    varying vec2 inkUV;
    void main(){inkUV=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `,
   fragmentShader:`
    uniform float intensity,spread,phase;
    varying vec2 inkUV;
    void main(){
     float angle=atan(inkUV.y,inkUV.x);
     float radius=length(inkUV)/(spread+.035*sin(angle*5.+phase)+.026*sin(angle*9.-phase*.66));
     float edge=1.-smoothstep(.72,1.,radius);
     float rim=exp(-pow((radius-.83)*13.,2.))*.32;
     float flow=.5+.5*sin(inkUV.x*11.+inkUV.y*5.+phase*.8);
     vec3 ink=mix(vec3(.010,.018,.041),vec3(.056,.092,.148),rim+flow*.11*(1.-edge));
     gl_FragColor=vec4(ink,edge*intensity);
    }
   `
  });
  const mesh=new T.Mesh(geometry,material);
  mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=2;
  scene.add(mesh);
  return {mesh,position}
 });
 function draw(i,from,to,width,spread,intensity,phase,ground){
  const {mesh,position}=pools[i];
  if(intensity<=.01){mesh.visible=false;return}
  const x=(from.x+to.x)*.5,z=(from.z+to.z)*.5;
  const dx=to.x-from.x,dz=to.z-from.z,d=Math.hypot(dx,dz);
  const cx=d>0?dx/d:1,cz=d>0?dz/d:0;
  const length=width+d*.64;
  const h=ground(x,z);
  if(h===null){mesh.visible=false;return}
  mesh.visible=true;mesh.position.set(x,h,z);
  for(let j=0;j<grid;j++)for(let k=0;k<grid;k++){
   const u=(k/side*2-1)*length,v=(j/side*2-1)*width;
   const ox=u*cx-v*cz,oz=u*cz+v*cx,y=ground(x+ox,z+oz);
   position.setXYZ(j*grid+k,ox,y===null?-14:y-h+.09,oz);
  }
  position.needsUpdate=true;
  mesh.material.uniforms.intensity.value=intensity;
  mesh.material.uniforms.spread.value=spread;
  mesh.material.uniforms.phase.value=phase
 }
 return {
  hide(){for(const p of pools)p.mesh.visible=false},
  update(engine,ground,t,pit){
   if(pit)draw(4,pit,pit,pit.r*1.12,1,pit.k,t*1.6,ground);else pools[4].mesh.visible=false;
   const a=engine?.action,initial=a?Math.min(1,a.elapsed/.14):0;
   if(a){
    draw(0,a.from,a.from,4.6,.43+.48*initial,a.moved?.58:.96,t*2,ground);
    const target=a.target||a.to;
    draw(1,a.to,target,2.9,.74+(a.moved?.18:.12*initial),a.moved?.95:.44+.31*initial,t*2+.8,ground)
   }else{pools[0].mesh.visible=false;pools[1].mesh.visible=false}
   for(let i=0;i<2;i++){
    const p=engine?.fades.at(i-2);
    if(!p||a&&(Math.hypot(p.x-a.from.x,p.z-a.from.z)<2||Math.hypot(p.x-a.to.x,p.z-a.to.z)<2)){
     pools[i+2].mesh.visible=false;continue
    }
    draw(i+2,p,p,3.25,1-p.life*.26,p.life*.87,t*2+i,ground)
   }
  }
 }
}
