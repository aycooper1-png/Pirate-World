import {antlers} from './outfitter.js';
// Wind spirits travel across the approach to a landmark. One local cast
// shares geometry, with independent wingbeats and banking for each member.
import {Group} from 'three';
const {sin,cos,PI,hypot}=Math;
const formations={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};
export function course(form,t,i,n){
 const q=i-(n-1)/2,a=t*.53+i*2*PI/n;
 switch(form){
 case 'rise':return [q*19+sin(a)*6,25+14*sin(a),7*cos(a)];
 case 'pair':return [26*sin(a),21+5*cos(a),12*cos(a)];
 case 'glide':return [22*sin(a*.56),23+4*sin(a),9*cos(a*.56)];
 case 'chase':return [36*sin(t*.7-i*.53),23+8*sin(t*1.4-i*1.06),13*cos(t*.7-i*.53)];
 case 'ring':return [25*cos(a),30+17*sin(a),5*sin(2*a)];
 case 'spiral':return [24*cos(a),29+6*q+5*sin(a),11*sin(a)];
 case 'sweep':return [32*sin(t*.53)+q*11,14+15*cos(t*.53)**2+3*q,q*8+8*cos(t*.53)];
 case 'sway':return [14*sin(a),20+7*cos(2*a),8*cos(a)];
 case 'coil':return [21*cos(a),25+13*sin(2*a),12*sin(a)];
 case 'march':return [q*15+14*sin(t*.4),18+2*sin(a*2),q*4+6*cos(t*.4)]
 }
}
function spirit(Batch,id){
 const g=new Group(),body=new Batch(),is=(...ids)=>ids.includes(id);
 const ivory='#fff2c2',gold='#ffb638',dark='#193459',sea='#19cfc4',rose='#ff6152';
 const color={carp:rose,moth:'#b376ff',lion:'#de4633',heron:ivory,ray:sea,snake:'#14a886',bee:gold,shell:'#f78bd2',whale:'#357bd0',beetle:'#1ab398',finch:'#1c94ed',bat:'#7646a6',stag:'#ac6739',dragonfly:'#30bcfa',frog:'#85ce38',wolf:'#accaff'}[id];
 const fur=is('lion','wolf','stag'),bird=is('finch','heron'),bug=is('beetle','dragonfly','bee','moth');
 const ball=(c,...p)=>body.part('round',c,...p),bar=(c,...p)=>body.bar(c,...p);
 const add=B=>{const m=B.finish();m.castShadow=false;g.add(m)};
 const h=fur?1.6:bird?.85:0,x=fur?3:bird?2.8:1.8;
 ball(color,0,0,0,3,is('ray','dragonfly')?.66:1.44,is('shell','frog')?2.3:1.48);
 if(fur||bird)bar(color,[1,0,0],[x,h,0],.68);
 ball(color,x,h,0,bird?.92:1.27,bird?.93:1.23,bird?.91:1.33);
 if(id==='lion')ball('#ff792d',2,1.53,0,1.51,2,1.92);
 if(fur)ball(ivory,x+1,h-.34,0,.77,.51,.66);
 if(bird)bar(gold,[x+.46,h,0],[id==='heron'?6.5:4.47,h-.14,0],.19);
 if(id==='whale')ball(ivory,.35,-.81,0,2.7,.87,1.45);
 if(id==='shell'){
  ball('#ffb7e0',0,1,0,3.14,1.98,2.8);
  for(let j=-3;j<=3;j++){
   const a=[j*.67,-.68,0],b=[j*.75-1,-3-sin(j),sin(j)],c=[j*.86,-6-1.6*cos(j),sin(j)];
   bar(ivory,a,b,.1);bar(gold,b,c,.09);ball(gold,...c,.19,.26,.19)
  }
 }
 if(id==='bee')for(const j of [-1.6,-.45])ball(dark,j,0,0,.47,1.48,1.52);
 if(id==='beetle')bar(gold,[2.3,.4,0],[4.2,2.4,0],.27);
 if(id==='dragonfly'||id==='snake'||id==='ray'){
  for(let j=0;j<11;j++){
   const r=(11-j)*.09;
   ball(j%3?color:gold,-2-j*.84,sin(j*.68),0,.86,r,r)
  }
 }
 for(const s of [-1,1]){
  const z=s*(bird?.74:1.09);
  ball(dark,x+.51,h+.23,z,.28,.31,.21);
  ball(ivory,x+.62,h+.32,z*1.11,.085,.09,.09);
  if(fur){
   body.part('cone',color,x,h+1,s*.8,.46,1.75,.5);
   for(const j of [-1,1])bar(legColor(),[j*1.45,-.53,s*.65],[j*2.92,-1.94,s*.68],.32);
   if(id==='stag')antlers(body,s,x,h+.73,2.61,gold,ivory);
  }
  if(id==='frog')ball(color,-1.42,.08,1.71*s,1.2,.95,1.05);
  if(bug)bar(gold,[x,.75,s*.54],[x+1.73,2.33,s*1.55],.09);
  if(is('carp','whale')||bird){
   body.tri([-2,0,0],[-5.9,id==='carp'?s*2:0,id==='carp'?0:3*s],[-4,.2,s*.25],id==='carp'?rose:color);
   bar(ivory,[-2,0,0],[-4,.2,s*.25],.28)
  }
 }
 function legColor(){return id==='wolf'?dark:color}
 add(body);
 for(const s of [-1,1]){
  const wing=new Batch(),w=is('ray','bat','moth')?8:bug||bird?6.7:4;
  for(let j=0;j<4;j++){
   const u=1.85-j*1.18,v=w*(1-j*.12),c=id==='bat'?dark:bug?ivory:color;
   const a=[u,.33,.47*s],b=[u-1.65,.2,.43*s],tip=[u-(id==='dragonfly'?j:1.7),.53,v*s];
   const mid=[u-2.9,.12,(v-1.46)*s];
   wing.tri(a,b,tip,c);wing.tri(b,mid,tip,j%2?gold:ivory);
   wing.bar(j%2?ivory:gold,a,tip,.075)
  }
  add(wing)
 }
 return g
}
export function pageant(scene,Batch,at){
 let active,cast=[],lift=0,previous;
 function clear(){
  if(cast.length)for(const m of cast[0].children)m.geometry.dispose();
  for(const g of cast)scene.remove(g);
  cast=[];active=null;lift=0;previous=undefined
 }
 return (t,b,x,z,clearWindHarp=false)=>{
  const d=discovery(b),s=d?.site;
  if(!s||hypot(x-b.x-s.x,z-b.y-s.z)>385){if(active)clear();return}
  const n=formations[d.formation];
  if(active!==d){
   clear();active=d;
   const root=spirit(Batch,d.animal);
   for(let i=0;i<n;i++){
    const g=i?root.clone():root;
    g.scale.setScalar(1.38*(n===1?1.85:n===2?1.24:.93)*(d.animal==='whale'?1.37:1));
    scene.add(g);cast.push(g)
   }
  }
  const elapsed=Math.min(.15,Math.max(0,t-(previous??t)));
  previous=t;
  const desired=clearWindHarp&&d.animal==='moth'?24:0;
  lift+=(desired-lift)*(1-Math.exp(-elapsed*8));
  for(const [i,g] of cast.entries()){
   const [u,h,v]=course(d.formation,t,i,n),[U,,V]=course(d.formation,t+.08,i,n);
   const X=s.x+u,Z=s.z+(b.name==='Heron Ring'?-76:76)+v;
   g.position.set(b.x+X,at(b,X,Z)+h+lift,b.y+Z);
   g.rotation.set(.15*sin(t+i),Math.atan2(v-V,U-u),.09*cos(t+i),'YXZ');
   const beat=.23+.44*sin(t*(d.animal==='whale'?1.21:3.67)+i);
   g.children[1].rotation.x=beat;g.children[2].rotation.x=-beat
  }
 }
}
