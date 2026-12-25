// Fantasy traits for the five humanoid island lineages. Keep every ornament
// on the character's skin, using the same bone as the surface it grows from.
import {Color,Vector3} from 'three';
const {PI,cos,sin,abs,max}=Math,tau=2*PI;
const ochre='#e69842',gold='#ffdc89',shell='#ffefd8',sea='#5de8db',opal='#a4bcff',coral='#fd6040';
const mix=(a,b,t)=>a.map((x,k)=>x+(b[k]-x)*t);
const shade=(c,v)=>new Color(c).multiplyScalar(v);
export function folk(M,o){
 const {kind,plain,seed}=o;
 if(!['plume','grove','gem','moss','reef'].includes(kind))return;
 const part=(m='silk',b='head')=>M.part(m,b);
 function grid(n,m,get,color){
  let last;
  for(let j=0;j<=m;j++){
   const t=j/m,row=[];
   for(let i=0;i<=n;i++){
    const u=i/n;
    row.push([get(u,t),color(u,t)]);
    if(i&&j){
     const a=last[i-1],b=last[i],c=row[i],d=row[i-1];
     M.quad(a[0],b[0],c[0],d[0],[a[1],b[1],c[1],d[1]])
    }
   }
   last=row
  }
 }
 function orb([x,y,z],r,dye,h=r,d=r,n=7){
  grid(n,4,(u,t)=>[x+r*sin(t*PI)*sin(u*tau),y-h*cos(t*PI),z+d*sin(t*PI)*cos(u*tau)],(u,t)=>shade(dye,.45+.77*t))
 }
 function bough(a,b,w,r,c){
  const dir=new Vector3(...b).sub(new Vector3(...a)).normalize();
  const normal=new Vector3(0,0,1).cross(dir).normalize(),up=dir.clone().cross(normal);
  grid(6,1,(u,t)=>{
   const p=new Vector3(...mix(a,b,t)),f=w+(r-w)*t;
   return p.addScaledVector(normal,f*cos(u*tau)).addScaledVector(up,f*sin(u*tau)).toArray()
  },(u,t)=>shade(c,.74+.35*t))
 }
 // A curled leaf or a swept feather. A keel catches the sunlight.
 function feather(a,b,r,c,h,curve=0){
  const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
  grid(plain?2:4,plain?5:8,(u,t)=>{
   const [x,y,z]=mix(a,b,t),v=u*2-1,w=r*v*(.045+sin(t*PI)**.76)+curve*sin(t*PI);
   return [x-w*sin(ang),y+w*cos(ang),z+.049*sin(t*PI)-.043*abs(v)]
  },(u,t)=>new Color(c).lerp(new Color(h),t*t).multiplyScalar(.72+.37*u+.15*(u===.5)))
 }
 const breadth=(o.female?.976:1.052)*(1+.013*(seed%5-2));
 if(kind==='gem'||kind==='plume'){
  part('metal');
  const at=(u,t)=>{
   const a=tau*u,r=.491+.02*t;
   return [breadth*r*sin(a),5.956+.1*cos(a)+.074*t+.021*sin(a)**2,(r+.018+.023*cos(a))*cos(a)-.019]
  };
  grid(26,2,at,(u,t)=>t===.5?gold:ochre);
  orb([0,6.039,.531],.079,ochre,.103,.033);
  orb([0,6.042,.554],.053,kind==='gem'?sea:'#368aba',.081,.031)
 }
 if(kind==='plume'){
  for(const s of [-1,1]){
   part();
   for(let j=0;j<3;j++)feather([s*.344,5.983,.239],[s*(.809-.095*j),6.287+.171*j,-.029],.071,opal,shell,s*.033);
   part('silk','chest');
   for(let j=0;j<2;j++){
    const count=j?7:9;
    for(let i=0;i<count;i++){
     const t=i/(count-1);
     const root=[s*(.308+.28*t),4.28+.37*t,-.303-.363*t-.067*j];
     const tip=[s*((j?1.489:1.941)-.826*t+.293*sin(PI*t)),(j?3.551:2.96)+2.227*t,-1.66-.228*t-.158*j];
     feather(root,tip,j?.163:.217,j?'#447bb4':'#6296d8',j?'#fffce7':'#ceffff',s*.169)
    }
   }
   part('metal','chest');
   orb([s*.403,4.542,-.379],.144,gold,.187,.104)
  }
 }
 if(kind==='grove'){
  const leaves=o.b?.cold?'#d6f5ee':seed%2?'#89d55d':'#5cb96a';
  for(const s of [-1,1]){
   const a=[s*.263,6.137,-.042],joint=[s*.523,6.496,-.128],tip=[s*.396,6.875,-.168],branch=[s*.889,6.593,-.116];
   part('suede');
   bough(a,joint,.117,.071,'#734236');bough(joint,tip,.076,.019,'#984c34');
   bough(joint,branch,.058,.016,'#995439');
   bough(joint,[s*.711,6.828,-.167],.041,.011,'#ab6340');
   for(const [k,p] of [tip,branch,joint].entries()){
    part();
    for(let j=-1;j<2;j++){
     const angle=.918+j*1.013+.17*sin(2.6*k+seed);
     feather(p,[p[0]+s*.261*cos(angle),p[1]+.239*sin(angle),p[2]+j*.099],.093,'#19604c',leaves,.039*s)
    }
    if(k===1||k===2){
     part('metal');
     bough(p,[p[0],p[1]-.14,p[2]],.009,.008,gold);
     orb([p[0],p[1]-.168,p[2]],.052,'#ffab34',.079)
    }
   }
  }
 }
 if(kind==='gem'){
  part();
  for(let j=-2;j<=2;j++){
   const f=abs(j),r=.138-.014*f;
   const root=[j*.129,5.994,.107-.063*f],point=[j*.308,6.971-.173*f,.163-.134*f];
   const ring=k=>{
    const p=mix(root,point,.675);
    return [p[0]+r*cos(tau*k/6),p[1]-j*.021*cos(tau*k/6),p[2]+r*sin(tau*k/6)]
   };
   for(let k=0;k<6;k++){
    const c=f===1?['#2574a0',sea,'#bdffff']:['#5c428c','#af73fa','#f5cffd'];
    const a=ring(k),b=ring(k+1);
    const lo=a=>mix(a,root,.968);
    M.quad(lo(a),lo(b),b,a,[c[0],c[0],c[k%2+1],c[1]]);
    M.tri(a,b,point,[c[1],c[(k+1)%3],c[2]])
   }
  }
 }
 if(kind==='moss'){
  part('suede');
  const dye=o.b?.id%2?'#df4958':'#6851bf';
  const edge=(a,r,h)=>[r*sin(a),h+.039*sin(4*a)*r+.097*r*sin(a),.929*r*cos(a)-.054];
  const cap=(u,t)=>{
   const b=PI*t*.5;
   return edge(tau*u,.904*sin(b),6.058+.531*cos(b)+.088*sin(PI*t))
  };
  const n=plain?24:38;
  grid(n,8,cap,(u,t)=>shade(dye,.789+.32*cos(t*PI)+.069*cos(9*tau*u)));
  grid(n*2,3,(u,t)=>edge(tau*u,.902-.569*t,6.058+.022*sin(t*PI)+.061*t),
   (u,t)=>shade(shell,.61+.173*cos(n*tau*u)-.22*t));
  grid(n,2,(u,t)=>edge(tau*u,.901+.013*sin(t*PI),6.056+.052*t),()=>shell);
  for(let j=0;j<12;j++){
   const angle=(j*.382)%1,rad=.394+.462*((.62*j+.21)%1),r=.066+.021*cos(j*5);
   grid(8,1,(u,t)=>{
    const [x,y,z]=cap(angle+t*.19*r*sin(u*tau),rad+t*.888*r*cos(u*tau));
    return [x*1.008,y+.021-.009*t,z*1.008]
   },()=>shell)
  }
 }
 if(kind==='reef'){
  // Ray fins grow out from the cheeks, with each membrane spanning two spines.
  const spine=(a,b,c,t)=>mix(mix(a,b,t),mix(b,c,t),t);
  for(const s of [-1,1]){
   const ray=(u,t)=>spine([s*.361,5.498+.251*u,.024],[s*(.669+.174*u),5.337+.517*u,.057],[s*(.773+.148*u),5.416+.837*u,-.38],t);
   part();
   grid(16,5,(u,t)=>ray(u,t*(1-.141*abs(sin(4*PI*u)))),(u,t)=>new Color(o.skin).lerp(new Color(coral),t).multiplyScalar(.88+.18*cos(8*PI*u)));
   part('metal');
   for(let k=0;k<=4;k++)for(let j=0;j<3;j++)
    bough(ray(k/4,j/3),ray(k/4,(j+1)/3),.017-.004*j,.013-.004*j,gold)
  }
  part();
  for(let j=0;j<5;j++)feather([0,6.03,.34-j*.161],[0,6.563+.18*sin(j*.879),.137-j*.193],.103,'#a82c39','#ffa347',.051);
  part('skin','hips');
  grid(12,9,(u,t)=>{
   const r=.207-.147*t;
   return [r*cos(tau*u),3.144+.19*t+.161*sin(t*PI)+r*sin(tau*u),-.166-1.164*t]
  },(u,t)=>shade(o.skin,.8+.21*sin(tau*u)));
  part('silk','hips');
  for(const s of [-1,1])feather([0,3.35,-1.266],[s*.592,3.64,-1.714],.176,o.skin,coral,-.156*s)
 }
}
