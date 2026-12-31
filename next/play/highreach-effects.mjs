// Highreach's heavy mass is grounded rather than a floating ring. All ages and
// locations follow the existing stamp and throw, not separate attack events.
import * as T from 'three';
const {sin,cos,PI,min,max}=Math,clamp=x=>max(0,min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
function impact(o){
 const group=new T.Group(),N=60,geo=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array((N+1)*4*3),3),indices=[],colors=[],color=new T.Color();
 group.name='Highreach broken-earth impact';positions.setUsage(T.DynamicDrawUsage);
 for(let i=0;i<=N;i++)for(let j=0;j<4;j++){color.set(j===1?'#d3a465':j===2?'#aa7647':'#5a4332');colors.push(color.r,color.g,color.b);if(i<N&&j<3){const a=i*4+j;indices.push(a,a+1,a+4,a+1,a+5,a+4)}}
 geo.setAttribute('position',positions);geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(indices);
 const ring=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,depthWrite:false,opacity:.8}));ring.frustumCulled=false;group.add(ring);
 const crackGeometry=new T.BufferGeometry(),crackPos=new T.BufferAttribute(new Float32Array(18*6*3),3);crackPos.setUsage(T.DynamicDrawUsage);crackGeometry.setAttribute('position',crackPos);
 const cracks=new T.Mesh(crackGeometry,new T.MeshBasicMaterial({color:'#3f3026',transparent:true,opacity:.85,depthWrite:false,side:T.DoubleSide}));cracks.frustumCulled=false;group.add(cracks);
 const rubble=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),new T.MeshStandardMaterial({color:'#a17d59',roughness:.95,transparent:true,opacity:1}),32),dummy=new T.Object3D();
 rubble.frustumCulled=false;group.add(rubble);
 return {group,tick(o,t,y,sample){
  const age=max(0,o.age),range=o.range||12,reach=range*ease(age/.33),fade=clamp((.83-age)/.28),at=(x,z)=>(sample?.(o.x+x,o.z+z)??y)-y;
  ring.material.opacity=.76*fade;cracks.material.opacity=.74*fade;
  for(let i=0;i<=N;i++){const a=i/N*PI*2,r=reach*(1+.055*sin(a*9)+.04*cos(a*17));for(let j=0;j<4;j++){const d=max(0,r+(j-1.5)*range*.036),x=sin(a)*d,z=cos(a)*d;
   positions.setXYZ(i*4+j,x,at(x,z)+.035+sin(PI*j/3)*range*.035*fade,z)}}
  positions.needsUpdate=true;
  // Short triangular wedges terminate at sharp terrain discontinuities instead
  // of bridging cliffs. 18 stable facets keep the mobile draw call count low.
  for(let j=0;j<18;j++){const a=j*2.39996,d=reach*(.60+.38*((j*17)%19)/19),w=range*.011,inner=d*.24,k=j*6,x=sin(a)*inner,z=cos(a)*inner,X=sin(a+.12*sin(j))*d,Z=cos(a+.12*sin(j))*d;
   const y0=at(x,z),y1=at(X,Z),valid=Math.abs(y1-y0)<max(1.25,.48*(d-inner)),m=(x+X)*.5,n=(z+Z)*.5,sideX=cos(a)*w,sideZ=-sin(a)*w;
   const pts=valid?[[x,z],[m+sideX,n+sideZ],[X,Z],[x,z],[X,Z],[m-sideX,n-sideZ]]:Array(6).fill([x,z]);
   for(let i=0;i<6;i++){const [u,v]=pts[i];crackPos.setXYZ(k+i,u,at(u,v)+.06,v)}
  }
  crackPos.needsUpdate=true;
  for(let j=0;j<32;j++){const a=j*2.39996,p=clamp((age-j%6*.015)/.66),d=range*(.27+.62*((j*13)%31)/31)*ease(p),x=sin(a)*d,z=cos(a)*d;dummy.position.set(x,at(x,z)+.13+range*.12*sin(PI*p),z);dummy.rotation.set(a+age*6,age*7+j,a*2+age*5);const size=range*.025*(.5+((j*11)%13)/13)*sin(PI*p)*fade;dummy.scale.set(size,size*.72,size*1.25);dummy.updateMatrix();rubble.setMatrixAt(j,dummy.matrix)}
  rubble.instanceMatrix.needsUpdate=true;rubble.material.opacity=fade;
 }};
}
function toss(){
 const group=new T.Group(),N=24,geo=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array((N+1)*4*3),3),indices=[];
 group.name='Highreach bronze throw wake';p.setUsage(T.DynamicDrawUsage);
 for(let i=0;i<N;i++)for(let j=0;j<3;j++){let a=i*4+j;indices.push(a,a+1,a+4,a+1,a+5,a+4)}
 geo.setAttribute('position',p);geo.setIndex(indices);
 const wake=new T.Mesh(geo,new T.MeshBasicMaterial({color:'#e9b77b',side:T.DoubleSide,transparent:true,opacity:.65,depthWrite:false}));wake.frustumCulled=false;group.add(wake);
 return {group,tick(o){
  const points=o.trail?.length?o.trail:[[0,0,0]],a=o.bearing||0,k=clamp((o.age-.6)/.65);
  for(let i=0;i<=N;i++){const u=i/N*fraction(points.length-1),j=Math.floor(u),f=u-j,x=points[j]||points[0],z=points[min(j+1,points.length-1)]||x;
   const X=x[0]+(z[0]-x[0])*f,Y=x[1]+(z[1]-x[1])*f,Z=x[2]+(z[2]-x[2])*f,r=(1-i/N)*.75;
   for(let j=0;j<4;j++){const d=(j-1.5)*r,spread=j%2?.13:-.13;p.setXYZ(i*4+j,X+cos(a)*d,Y+spread*r,Z+sin(a)*d)}
  }
  p.needsUpdate=true;wake.material.opacity=.64*(1-k*.5);
 }};
}
const fraction=v=>max(0,v);
export const highreachEffectModels={'sp-hr-impact':impact,'sp-hr-toss':toss};
