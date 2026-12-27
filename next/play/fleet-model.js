// Original two-hull pilot built through the game's existing batched geometry path.
// This file has no state and no texture or geometry allocations per frame.
import {vesselProfile,hullWidth,hullTop} from './fleet-layout.js';
const {sin,cos,PI}=Math;
function quad(B,a,b,c,d,col){B.tri(a,b,c,col);B.tri(c,d,a,col)}
const wood='#79563c',brass='#d5b276',dark='#303e48';
export function fleetModel(Batch,T,id){
 const p=vesselProfile(id);if(!p)return null;const B=new Batch(),g=new T.Group(),M=18,bottom=-1.2;
 const ribs=Array.from({length:M+1},(_,i)=>{const t=-1+2*i/M;return {t,z:t*p.L/2,w:hullWidth(p,t),y:hullTop(p,t)}});
 const shade=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString();
 const at=(r,s,h)=>[s*r.w*(.54+.46*Math.sqrt(h)),bottom+(r.y-bottom)*h,r.z];
 for(let i=1;i<ribs.length;i++){const a=ribs[i-1],b=ribs[i];for(const s of [-1,1]){
  for(let j=0;j<5;j++)quad(B,at(a,s,j/5),at(b,s,j/5),at(b,s,(j+1)/5),at(a,s,(j+1)/5),j===3?p.band:shade(p.hull,.67+.075*j));
  B.bar(wood,[s*a.w,a.y+.09,a.z],[s*b.w,b.y+.09,b.z],.105);B.bar(p.band,[s*a.w,a.y+.63,a.z],[s*b.w,b.y+.63,b.z],.065);if(i%2===0)B.bar(p.band,[s*b.w,b.y,b.z],[s*b.w,b.y+.65,b.z],.066);
 }for(let j=0;j<6;j++){const u=-1+j/3,v=u+1/3;quad(B,[a.w*u,a.y,a.z],[a.w*v,a.y,a.z],[b.w*v,b.y,b.z],[b.w*u,b.y,b.z],shade(p.deck,.9+((i+j)%3)*.09))}}
 const stern=ribs[0];quad(B,[-stern.w*.54,bottom,stern.z],[stern.w*.54,bottom,stern.z],[stern.w,stern.y,stern.z],[-stern.w,stern.y,stern.z],p.hull);
 const z=-p.L*.30,dy=hullTop(p,-.57),rear=1.2,w=p.W*.62,dep=p.L*.22;
 B.part('box',p.hull,0,dy+rear*.5,z,w,rear,dep);B.part('box',p.deck,0,dy+rear+.08,z,w+.2,.16,dep+.2);
 for(let j=0;j<4;j++){const k=j+1;B.part('box',p.deck,w*.23,dy+.15*k,z+dep*.5+(4-k)*.45,w*.28,.30*k,.48)}
 for(const s of [-1,1]){for(let i=0;i<4;i++)B.bar(p.band,[s*w*.49,dy+rear,z-dep*.48+i*dep*.32],[s*w*.49,dy+rear+.60,z-dep*.48+i*dep*.32],.06);B.bar(p.band,[s*w*.49,dy+rear+.6,z-dep*.52],[s*w*.49,dy+rear+.6,z+dep*.52],.08);}
 B.bar(wood,[0,dy+rear,z],[0,dy+rear+1.8,z],.13);const c=[0,dy+rear+1.5,z],ring=(a,r)=>[sin(a)*r,c[1]+cos(a)*r,z];for(let i=0;i<12;i++){B.bar(brass,ring(i*PI/6,.67),ring((i+1)*PI/6,.67),.08);if(i%2===0)B.bar(wood,c,ring(i*PI/6,.81),.05)}
 B.part('box','#754b31',-p.W*.18,p.H+.13,p.L*.17,p.W*.23,.24,p.L*.14);B.part('box',brass,-p.W*.18,p.H+.31,p.L*.20,.6,.12,.08);
 for(const m of p.masts){const z=m.z*p.L,y=p.H+.25,h=m.h;
  if(m.broken){
   B.bar('#604332',[0,y,z],[0,y+3.2,z],.22);
   for(const side of [-1,1])B.bar('#b78357',[0,y+2.8,z],[side*.18,y+3.15+side*.35,z+.09],.09);
   const a=[0,y+2.6,z],b=[-p.W*.38,y+.5,z+p.L*.19];
   B.bar('#79543d',a,b,.15);quad(B,a,[-p.W*.15,y+1.3,z+p.L*.10],b,[-p.W*.11,y+.3,z+.4],p.sail);
   B.bar('#c7ac85',a,[p.W*.35,y+.1,z-.7],.055);continue
  }
  B.bar(wood,[0,y,z],[0,y+h+.6,z],.17);B.part('ball',brass,0,y+h+.53,z,.36,.36,.36);
  if(p.rig==='square'||p.rig==='patch'){
   const hi=y+h*.94,lo=y+h*.30,width=m.w,point=(u,v)=>[(u-.5)*width*(.76+.24*v),lo+(hi-lo)*v,z+.8*sin(PI*u)*sin(PI*v)+.16*sin(u*2*PI)];
   for(let i=0;i<8;i++)for(let j=0;j<5;j++)if(p.rig!=='patch'||j!==0||i%4!==2)quad(B,point(i/8,j/5),point((i+1)/8,j/5),point((i+1)/8,(j+1)/5),point(i/8,(j+1)/5),shade(p.sail,.9+.04*((i+j)%3)));
   if(p.rig==='patch')B.part('box','#c4a77c',-width*.19,lo+(hi-lo)*.48,z+.63,1.23,1.45,.038);
   B.bar(wood,[-width*.55,hi,z],[width*.55,hi,z],.10);for(let i=0;i<=8;i+=2)B.bar(shade(p.sail,.73),point(i/8,0),point(i/8,1),.035);
  }else{
   const a=[0,y+h,z-.5],b=[0,y+1.8,z-m.w*.8],d=[0,y+h*.28,z+m.w*.75],f=(u,v)=>{const k=1-u-v;return [.7*sin(PI*u)*sin(PI*v)*4,a[1]*k+b[1]*u+d[1]*v,a[2]*k+b[2]*u+d[2]*v]};
   for(let i=0;i<10;i++)for(let j=0;j<10-i;j++){B.tri(f(i/10,j/10),f((i+1)/10,j/10),f(i/10,(j+1)/10),p.sail);if(j<9-i)B.tri(f((i+1)/10,j/10),f((i+1)/10,(j+1)/10),f(i/10,(j+1)/10),shade(p.sail,.97))}
   B.bar(wood,a,b,.09);B.bar(brass,b,d,.045);
  }
  for(const s of [-1,1])B.bar('#625344',[0,y+h*.9,z],[s*p.W*.42,p.H+.38,z-p.L*.14],.035);
  // Original maritime pennant, two pale bars on the Marine flag, no external symbol.
  const a=[0,y+h+.45,z],b=[0,y+h+.35,z-2.2],c=[0,y+h-.12,z-1.6],d=[0,y+h-.6,z-2.2],e=[0,y+h-.57,z];B.tri(a,b,c,p.band);B.tri(a,c,e,p.band);B.tri(c,d,e,p.band);
  if(id==='bluecant'){B.bar('#f5efdb',[.025,y+h+.05,z-.1],[.025,y+h+.02,z-1.45],.055);B.bar('#f5efdb',[-.025,y+h+.05,z-.1],[-.025,y+h+.02,z-1.45],.055)}
 }
 for(const s of [-1,1])for(let i=0;i<p.guns;i++){const z=p.L*(-.25+(i+.5)*.65/p.guns),t=z/(p.L*.5),w=hullWidth(p,t),y=hullTop(p,t);B.part('box',wood,s*w*.70,y+.2,z,.8,.4,.65);B.bar(dark,[s*w*.55,y+.64,z],[s*(w+.6),y+.66,z],.15)}
 if(id==='hearthbell'||id==='patchwake')for(const s of [-1,1])for(let i=0;i<3;i++){const x=s*p.W*.24,z=p.L*(-.04+i*.12);B.part('box',i%2?'#8e6c42':'#9c784c',x,p.H+.58,z,1.25,1.1,1.20);B.part('box','#5d4836',x,p.H+1.16,z,1.30,.1,1.2);B.part('box','#b88b59',x,p.H+.65,z-.62,.12,.95,.08)}
 else for(const s of [-1,1])for(let i=0;i<2;i++)B.part('box','#d5e5e8',s*w*.51,dy+.73,z-dep*.25+i*dep*.42,.10,.44,.6);
 if(id==='patchwake')for(const side of [-1,1])for(let i=0;i<4;i++){
  const z=p.L*(-.32+.19*i),t=z/(p.L*.5),w=hullWidth(p,t),y=hullTop(p,t);
  B.part('box',i%2?'#9c6d45':'#b18b61',side*w*.96,y-.57,z,.16,.68,3.1);
 }
 const hull=B.finish();hull.rotation.z=p.list||0;g.add(hull);g.userData.vessel=id;g.userData.list=p.list||0;return g
}
