import * as T from 'three';

// The stage owns these buffers for the life of one cue. All lengths are in
// world units so the same cue remains legible at either phone aspect ratio.
const {sin,cos,PI,min,max}=Math;
const segments=48, reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
const material=(color,opacity=1)=>new T.MeshBasicMaterial({
 color,opacity,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false
});
function ribbon(group,triangles,m,order){
 const data=new Float32Array(triangles*9),geometry=new T.BufferGeometry();
 const positions=new T.BufferAttribute(data,3).setUsage(T.DynamicDrawUsage);
 geometry.setAttribute('position',positions);
 const mesh=new T.Mesh(geometry,m);
 mesh.frustumCulled=false;mesh.renderOrder=order;group.add(mesh);
 return {data,positions,m};
}
function quad(data,i,a,b,c,d){
 data.set(a,i);data.set(b,i+3);data.set(c,i+6);
 data.set(a,i+9);data.set(c,i+12);data.set(d,i+15);
}
function brackets(group){
 const shade=ribbon(group,12,material('#172f3f',.82),4);
 const light=ribbon(group,12,material('#c7fbff'),5);
 function draw(layer,o,width,offset){
  const reach=o.span*(1-.36*o.phase),lift=o.span*.49,z=.56+offset;
  let i=0;
  for(const s of [-1,1]){
   const x=s*reach,n=x-s*o.span*.44,b=.56,h=lift*2.6;
   quad(layer.data,i,[x-width,b,z],[x+width,b,z],[x+width,h,z],[x-width,h,z]);i+=18;
   for(const y of [b,h]){
    quad(layer.data,i,[x,y-width,z],[n,y-width,z],[n,y+width,z],[x,y+width,z]);i+=18;
   }
  }
  layer.positions.needsUpdate=true;
 }
 return o=>{const width=Math.max(.13,o.span*.109);draw(shade,o,width*1.65,0);draw(light,o,width,.014)};
}
function cracks(group){
 const divisions=4,triangles=40*divisions;
 const dark=ribbon(group,triangles,material('#2c241d'),3);
 const cream=ribbon(group,triangles,material('#ffe3ac'),4);
 return (o,sample)=>{
  const h=(x,z)=>sample(o.x+x,o.z+z)-o.y;
  const open=min(1,.25+o.phase*2.9);
  dark.m.opacity=.94*(1-o.phase**3);cream.m.opacity=.85*(1-o.phase)**1.5;
  for(let i=0;i<5;i++){
   let x=0,z=0;
   for(let j=0;j<4;j++){
    const a=i*PI*2/5+sin(i*4.1+j*7.7)*.17,r=(j+1)*o.radius*open*.18;
    const u=cos(a)*r,v=sin(a)*r,width=.24-.047*j;
    const dx=sin(a)*width,dz=-cos(a)*width;
    for(let j2=0;j2<divisions;j2++){
     const from=j2/divisions,to=(j2+1)/divisions,k=((i*4+j)*divisions+j2)*18;
     const px=x+(u-x)*from,pz=z+(v-z)*from,qx=x+(u-x)*to,qz=z+(v-z)*to;
     const hi=h(px,pz),hj=h(qx,qz);
     if(Math.abs(hi-hj)>1.45){
      // A fracture ends at the ledge instead of connecting the two banks.
      dark.data.fill(0,k,k+18);cream.data.fill(0,k,k+18);continue
     }
     const p=[px-dx,h(px-dx,pz-dz)+.12,pz-dz],q=[px+dx,h(px+dx,pz+dz)+.12,pz+dz];
     const r0=[qx+dx,h(qx+dx,qz+dz)+.12,qz+dz],s0=[qx-dx,h(qx-dx,qz-dz)+.12,qz-dz];
     if(Math.abs(p[1]-q[1])>1.15||Math.abs(r0[1]-s0[1])>1.15){
      dark.data.fill(0,k,k+18);cream.data.fill(0,k,k+18);continue
     }
     quad(dark.data,k,p,q,r0,s0);
     quad(cream.data,k,[px+dx*.64,h(px+dx*.64,pz+dz*.64)+.139,pz+dz*.64],[q[0],q[1]+.019,q[2]],
        [r0[0],r0[1]+.019,r0[2]],[qx+dx*.64,h(qx+dx*.64,qz+dz*.64)+.139,qz+dz*.64]);
    }
    x=u;z=v;
   }
  }
  dark.positions.needsUpdate=cream.positions.needsUpdate=true;
 };
}
function air(group,inhale){
 const body=ribbon(group,segments*2,material(inhale?'#cae8e1':'#dcc5a4'),3);
 const edge=ribbon(group,segments*2,material('#fff6cb'),4);
 const grass=inhale?null:ribbon(group,segments,material('#a1b477'),2);
 return (o,sample)=>{
  const u=o.phase,fade=inhale?.52:Math.pow(1-u,1.6),h=(x,z)=>sample(o.x+x,o.z+z)-o.y;
  const radius=inhale?o.radius*(1-.44*u):2+o.radius*(1-(1-u)**2);
  body.m.opacity=.68*fade;edge.m.opacity=.8*fade;
  if(grass)grass.m.opacity=o.floor==='land' && !reduced?.matches ? .52*fade : 0;
  for(let j=0;j<segments;j++){
   const a=j/segments*PI*2,b=(j+1)/segments*PI*2;
   const gap=inhale?j%8>4:j%12===9||j%12===10;
   const sx=sin(a),sz=cos(a),tx=sin(b),tz=cos(b);
   const wobble=reduced?.matches?0:sin(j*2.1+u*4)*.35;
   const r=radius+wobble,rim=inhale?.24:.56+u*1.28;
   const ax=sx*r,az=sz*r,bx=tx*r,bz=tz*r;
   const c=h(ax,az)+(inhale?1.1:.16),d=h(bx,bz)+(inhale?1.1:.16);
   const rise=gap?.01:inhale?.54:.55+.62*(1-u)+max(0,sin(j*2.9))*.43,k=j*18;
   quad(body.data,k,[ax,c,az],[bx,d,bz],
     [bx-tx*rim,d+rise,bz-tz*rim],[ax-sx*rim,c+rise,az-sz*rim]);
   quad(edge.data,k,[ax,c+.04,az],[bx,d+.04,bz],
     [bx-tx*rim*.28,d+rise*.27,bz-tz*rim*.28],[ax-sx*rim*.28,c+rise*.27,az-sz*rim*.28]);
   if(grass){
    const gx=ax-sx*.86,gz=az-sz*.86,gy=h(gx,gz);
    const height=gap||gy+o.y<.15?0:.56+max(0,sin(j*3.129))*.52;
    grass.data.set([gx-tz*.12,gy,gz+tx*.12,gx+tz*.12,gy,gz-tx*.12,
       gx+sx*.85,gy+height,gz+sz*.85],j*9);
   }
  }
  body.positions.needsUpdate=edge.positions.needsUpdate=true;
  if(grass)grass.positions.needsUpdate=true;
 };
}
export function keelArt(kind){
 const group=new T.Group();
 const update=kind==='keel-listen'?brackets(group):kind==='keel-crack'?cracks(group):air(group,kind==='keel-inhale');
 return {group,keel:(o,y,sample)=>update({...o,y},sample)};
}
