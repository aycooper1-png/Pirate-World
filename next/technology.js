// Working scale exhibits. Only the facility in walking range is constructed.
// Animated assemblies share the game's Lambert material and dispose geometry
// when the player leaves. Keep the walking lane open below the displays.
import {Group,Color} from 'three';
import {alienColors} from './alien-cities.js';
const {sin,cos,PI,hypot,min,max}=Math,tau=PI*2;
const actions={
 velshari:'Unfurl the magsail',lumen:'Flash the light lattice',stone:'Launch an ore capsule',
 myco:'Awaken the spore pod',thal:'Send a sonar pulse',skaari:'Signal a flyby',
 arb:'Energize the force cage',rem:'Assemble a probe',choir:'Call a stellar flare',arch:'Run a forecast'
};
export function technology(scene,Batch,at){
 let active,model,start=-20,now=0;
 const update=(t,b,x,z)=>{
  const s=b?.alien&&b.sites.find(o=>o.kind==='farm');
  const d=s?hypot(x-b.x-s.x,z-b.y-s.z):Infinity;
  if(model&&(b!==active||d>360)){
   scene.remove(model.root);model.root.traverse(m=>{if(m.geometry)m.geometry.dispose()});
   active=model=null
  }
  if(d>360)return '';
  if(!model){
   active=b;start=-20;model=display(Batch,b.alien);
   model.root.position.set(b.x+s.x,at(b,s.x,s.z),b.y+s.z);
   scene.add(model.root)
  }
  now=t;
  const elapsed=t-start,burst=elapsed>=0&&elapsed<6;
  const phase=burst?elapsed/6:(t%18)/18;
  model.tick(phase,t,burst?sin(PI*phase):0);
  return d<94?actions[b.alien]:''
 };
 update.activate=()=>{if(model)start=now};
 return update
}
function display(Batch,id){
 const root=new Group(),base=new Batch(),moving=new Batch(),extra=new Batch();
 const [wall,ink,tile,trim,edge]=alienColors(id),light=new Color(edge).multiplyScalar(2.8);
 const sun=new Color('#ffbb48').multiplyScalar(2.5),blue=new Color('#48ebff').multiplyScalar(2.6);
 const orb=(B,c,x,y,z,r,h=r,w=r)=>B.part('round',c,x,y,z,r,h,w);
 const box=(B,c,x,y,z,w,h,d,a=0)=>B.part('box',c,x,y,z,w,h,d,a);
 // Two-sided ribbon, drawn without a separate material or line primitives.
 function band(B,c,path,r,n=40){
  for(let i=0;i<n;i++){
   const a=tau*i/n,b=tau*(i+1)/n;
   B.tri(path(a,-r),path(a,r),path(b,r),c);
   B.tri(path(a,-r),path(b,r),path(b,-r),c)
  }
 }
 const hoop=(B,c,R,y,H=R)=>band(B,c,(a,r)=>[(R+r)*cos(a),y+(H+r)*sin(a),0],.31);
 const disc=(B,c,R,y)=>band(B,c,(a,r)=>[(R+r)*cos(a),y,(R+r)*sin(a)],.48);
 const add=B=>{const m=B.finish();m.castShadow=false;root.add(m);return m};
 const put=(m,x,y,z,k=1)=>{m.position.set(x,y,z);m.scale.setScalar(k)};
 let animate;
 for(const side of [-1,1]){
  for(const v of [-16,18]){
   const x=side*17;
   base.part('cylinder',ink,x,1,v,3,4,3);
   for(let i=0;i<6;i++){
    const a=tau*i/6,u=cos(a),w=sin(a);
    base.bar(wall,[x+3.2*u,.25,v+3.2*w],[x+1.48*u,4.4,v+1.48*w],.29);
    base.bar(trim,[x+1.48*u,4.4,v+1.48*w],[x+.43*u,6.2,v+.43*w],.11)
   }
   base.part('cylinder',trim,x,3,v,3.3,.7,3.3);
   orb(base,light,x,4.2,v,1.25,1.8,1.25)
  }
 }
 switch(id){
 case 'velshari':
  for(const R of [18.7,19.4,19.7])band(moving,R>19?blue:trim,(a,r)=>[(R+r)*cos(a),(R+r)*sin(a)*.68,.38*sin(6*a)],.068,88);
  hoop(moving,blue,19,0,11);hoop(moving,trim,18.4,0,10.5);
  for(let j=0;j<12;j++){
   const a=j*tau/12;
   moving.bar(trim,[0,0,5],[19*cos(a),11*sin(a),0],.09)
  }
  orb(moving,trim,0,0,5,6,1.8,2.8);
  for(let j=-2;j<=2;j++)box(moving,tile,2*j,.6,7,1.6,1.7,1.5);
  extra.part('cone',blue,0,0,0,2.2,6,2.2);
  animate=(m,e,p,t,f)=>{put(m,6*sin(p*tau),22+3*sin(t),-2,1+.25*f);m.rotation.y=.63*sin(p*tau);put(e,0,9,13,1+.5*f);e.rotation.y=t};break;
 case 'lumen':
  for(let i=0;i<16;i++){
   const a=i*tau/16;
   moving.bar(trim,[0,0,0],[10*cos(a),4,10*sin(a)],.059);
   moving.bar(wall,[0,7,0],[10*cos(a),4,10*sin(a)],.079)
  }
  for(let j=-5;j<=5;j++){
   const at=(u,y)=>[u*2,y+u*u*.15,cos(u*.3)*3];
   moving.tri(at(j,0),at(j+1,0),[0,9,0],j%2?wall:'#fffce9');
   orb(extra,j%2?sun:light,2*j,1.7*cos(j),0,1.15);
   if(j<5)extra.bar(trim,[2*j,1.7*cos(j),0],[2*j+2,1.7*cos(j+1),0],.2)
  }
  for(const s of [-1,1])orb(moving,trim,4*s,-1,0,1.9,2.6,1.9);
  animate=(m,e,p,t,f)=>{put(m,0,14+23*p*p,-3,1-.64*p**8);m.rotation.z=.16*sin(t);put(e,0,8,3,1+.2*f);e.rotation.y=.22*sin(t)};break;
 case 'stone':
  for(const s of [-1,1]){
   for(let i=0;i<10;i++){
    const x=-15+i*3,h=6+(x+16)*24/29;
    base.bar(tile,[x,0,s*2],[x,h,s*2],.31);
    base.bar(trim,[x,h-1,s*2],[x+3,0,s*2],.13)
   }
   base.bar(ink,[-16,6,s*2],[13,30,s*2],1);
   for(let j=0;j<12;j++)orb(base,blue,-16+2.6*j,6.8+2.15*j,s*2,.57);
   base.bar(trim,[s*13,0,0],[s*13,18+s*10.76,0],1.1)
  }
  orb(moving,sun,0,0,0,3.4,1.4,1.4);moving.part('cylinder',wall,0,0,0,1.6,1,1.6);
  for(let i=0;i<6;i++)extra.part('cone',blue,cos(i)*3,1,sin(i)*3,1.7,6+i%3,1.7);
  animate=(m,e,p,t,f)=>{const u=p*p;put(m,-16+50*u,7+41.38*u,0,1-u**6);m.rotation.z=.692;put(e,12,6,11,1+.23*f);e.rotation.y=t*.4};break;
 case 'myco':
  for(let i=0;i<12;i++){
   const x=14*cos(i*2.4),z=10*sin(i*2.4);
   for(let j=0;j<5;j++){
    const p=k=>[x*k/5,.45+.23*sin(k*1.7+i),z*k/5+sin(k*1.6+i)];
    moving.bar(trim,p(j),p(j+1),.12);
    moving.bar(light,p(j),[p(j)[0]+sin(j),.4,p(j)[2]+1.1],.049)
   }
   moving.bar('#ffe1ac',[0,0,0],[x,1,z],.28);
   moving.bar(wall,[x,0,z],[x,5+i%4,z],.5);
   orb(moving,i%2?tile:light,x,5+i%4,z,2.2,1.2,2.2);
   extra.part('ball',light,.6*x,i,.6*z,.42,.6,.42)
  }
  for(const s of [-1,1])orb(base,trim,s*3,4,0,3,4,5);
  animate=(m,e,p,t,f)=>{put(m,0,.4,0,.2+.85*sin(PI*p));put(e,0,6+p*17,0,1+.3*f);e.rotation.y=t};break;
 case 'thal':
  for(let i=0;i<3;i++){
   const a=i*tau/3;
   base.bar(tile,[cos(a)*7,0,sin(a)*7],[cos(a)*4,11,sin(a)*4],.9)
  }
  for(let j=0;j<8;j++)band(base,j%2?blue:trim,(a,r)=>[(5.4+r)*cos(a)*cos(j*.39),12+(5.4+r)*sin(a),(5.4+r)*cos(a)*sin(j*.39)],.063);
  orb(base,tile,0,12,0,5);hoop(base,light,5.6,12);
  for(const B of [moving,extra]){hoop(B,blue,14,0);disc(B,light,14,0)}
  animate=(m,e,p,t,f)=>{for(const [q,k] of [[m,0],[e,.5]]){const u=(3*p+k)%1;put(q,0,12,3+15*u,.19+u);q.rotation.y=.36*sin(t)}};break;
 case 'skaari':
  for(const s of [-1,1]){
   for(let i=-5;i<=5;i++){
    const w=3.16-.043*i*i;
    box(moving,i===-2?'#be3737':'#8a99ba',i*1.9,0,w*s,1.76,2.52,.52);
    box(moving,blue,i*1.9,.55,(w+.3)*s,.72,.21,.16)
   }
   for(let j=0;j<4;j++)moving.part('cone',j%2?sun:'#d05531',-11-j,0,s*2,1-.21*j,1.2,1-.21*j);
  }
  orb(moving,ink,0,0,0,13,2.4,3);box(moving,trim,-2,1,0,13,2,6);
  box(moving,blue,1,2,2,26,.56,.7);
  for(const s of [-1,1]){
   moving.tri([7,0,0],[-11,0,10*s],[-6,0,0],wall);
   orb(moving,sun,-11,0,s*2,3,1,1)
  }
  orb(extra,blue,0,0,0,5,.47,.47);
  animate=(m,e,p,t,f)=>{const x=50*p-25;put(m,x,22+2*sin(t),0);m.rotation.x=.3*sin(t);put(e,x+14+33*p,24+2*sin(t),2,p<.6?1:.04)};break;
 case 'arb':
  for(let j=0;j<8;j++)band(extra,j%2?sun:trim,(a,r)=>[(5.35+j*.43+r)*cos(a),.16*sin(4*a+j), (5.35+j*.43+r)*sin(a)],.114,68);
  hoop(base,sun,5.33,18);
  orb(base,'#09061d',0,18,0,5.1);
  for(let j=0;j<6;j++){
   const a=j*tau/6;
   box(moving,ink,13*cos(a),13*sin(a),0,3.6,3.6,3.6);
   box(moving,light,13*cos(a),13*sin(a),1.9,2,.61,.34)
  }
  hoop(moving,light,13,0);disc(extra,sun,8,0);disc(extra,light,6.2,0);
  animate=(m,e,p,t,f)=>{put(m,0,18,0,1-.27*f);m.rotation.z=p*tau;put(e,0,18,0);e.rotation.set(.32,0,t*.46)};break;
 case 'rem':
  for(let j=0;j<18;j++){
   const a=j*tau/18;
   box(moving,ink,4*cos(a),2*sin(a*3),4*sin(a),2,3,2,a);
   orb(extra,light,8*cos(a),3*sin(a*3),8*sin(a),.55)
  }
  for(let s of [-1,1])for(let j=-1;j<=1;j++){
   moving.bar(wall,[3*s,0,j*2],[s*8,-4,j*6],.48);
   moving.bar(ink,[s*8,-4,j*6],[s*9,-9,j*7],.39)
  }
  for(let i=-4;i<=4;i++)for(let j=-2;j<=2;j++)if(i*i+j*j<18)
   box(moving,(i+j)%4?'#576477':light,i*.93,j*.97,4.4-.088*i*i,.81,.86,.62);
  orb(moving,light,0,1,5,1.4);
  animate=(m,e,p,t,f)=>{put(m,0,10+p**4*24,0,min(1,.12+2*p));put(e,0,12,0,1.7-p);e.rotation.y=t*2;m.rotation.y=.41*sin(t)};break;
 case 'choir':
  for(let j=0;j<9;j++){
   band(moving,j%3?'#ff721c':sun,(a,r)=>[(8+j*.67+r)*cos(a),(7+.58*j+r)*sin(a)+.5*sin(6*a+j*.41),sin(a*2+j*.53)*5],.12,72)
  }
  orb(base,sun,0,16,0,6.8);
  for(let j=-4;j<=4;j++)box(base,tile,4*j,29-j*j*.28,-3,3.1,4,1,.15*j);
  for(const s of [-1,1])band(moving,sun,(a,r)=>[12*cos(a)+r,8*sin(a)+2*sin(6*a+s)+r,2*cos(6*a+s)],.45,84);
  orb(extra,blue,0,0,0,1.7);
  animate=(m,e,p,t,f)=>{put(m,0,18,0,1+.41*f);m.rotation.z=t*.34;put(e,12*cos(p*tau),18+9*sin(p*tau),3)};break;
 case 'arch':
  for(let i=0;i<6;i++){
   const pt=j=>[cos(j*PI/3)*4,0,sin(j*PI/3)*4];
   moving.tri(pt(i),pt(i+1),[0,8,0],i%2?trim:sun);
   moving.tri(pt(i+1),pt(i),[0,-8,0],i%2?'#dc8030':sun);
   orb(extra,i%2?edge:blue,12*cos(i*PI/3),12*sin(i*PI/3),0,1.3)
  }
  for(let j=0;j<3;j++){
   const k=j*1.047;
   band(extra,sun,(a,r)=>[(13+r)*cos(a),(13+r)*sin(a)*cos(k),(13+r)*sin(a)*sin(k)],.097,64)
  }
  hoop(extra,light,12,0);disc(extra,trim,15,0);
  animate=(m,e,p,t,f)=>{put(m,0,17+2*sin(t),0,1+.28*f);m.rotation.y=t;put(e,0,17,0);e.rotation.set(.3,p*tau,t*.27)};break
 }
 add(base);const m=add(moving),e=add(extra);
 return {root,tick:(p,t,f)=>animate(m,e,p,t,f)}
}
