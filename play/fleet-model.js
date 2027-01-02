// Original two-hull pilot built through the game's existing batched geometry path.
// This file has no state and no texture or geometry allocations per frame.
import {vesselProfile,hullWidth,hullTop} from './fleet-layout.js';
const {sin,cos,PI}=Math;
function quad(B,a,b,c,d,col){B.tri(a,b,c,col);B.tri(c,d,a,col)}
const wood='#79563c',brass='#d5b276',dark='#303e48';
// Same rig on the moving hull and on its 2.5-units/metre visitor deck.
function drawFishingRig(B,mast,sailTint,shade,reefed=false){
  const h=5.8;
  B.bar('#765335',[0,mast,0],[0,mast+h,0],.075);
  B.bar(wood,[0,mast+4.8,-1.8],[0,mast+5.85,1.8],.052);
  const sail=(u,v)=>[.23*sin(PI*u)*sin(PI*v),mast+(.98+u*.28)*(1-v)+(4.8+u*1.05)*v,-1.8+3.6*u];
  if(reefed){
   // After a safe boarding the net boat has hauled in its sail: roll the tan cloth along the yard.
   const at=u=>[.08,mast+4.8+1.05*u,-1.8+3.6*u];
   B.bar(sailTint,at(0),at(1),.105);for(let i=1;i<6;i++){const q=at(i/6);B.bar('#8c7652',[q[0]-.10,q[1]-.10,q[2]],[q[0]+.10,q[1]+.10,q[2]],.018)}
  }else{
  for(let i=0;i<12;i++)for(let j=0;j<7;j++)quad(B,sail(i/12,j/7),sail((i+1)/12,j/7),sail((i+1)/12,(j+1)/7),sail(i/12,(j+1)/7),shade(sailTint,.93+.03*((i+j)%3)));
  for(let i=0;i<=4;i++)B.bar('#b39c71',sail(i/4,0),sail(i/4,1),.016);
  B.bar(wood,sail(0,0),sail(1,0),.036);}
  B.bar('#a49173',[0,mast+h,0],[-1.15,mast+.17,-1.1],.018);
  B.bar('#a49173',[0,mast+h,0],[1.15,mast+.17,-1.1],.018);
}
export function fishingRig(Batch,T,tint){const B=new Batch(),g=new T.Group();drawFishingRig(B,0,tint,(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString(),true);g.add(B.finish());g.scale.setScalar(2.5);return g}
// Low real-size cabin, viewed as a cutaway: no full-height imaginary room.
export function fishingCuddyDetail(Batch,T,plan){
 const g=new T.Group(),sides=[],cx=(plan.map[0].length-1)*plan.cell/2,
  left=plan.cell/2,right=(plan.map[0].length-1.5)*plan.cell,
  aft=plan.cell/2,fore=(plan.map.length-1.5)*plan.cell,h=plan.headroom;
 for(const side of [-1,1]){
  const B=new Batch(),x=side===-1?left:right;
  for(let j=1;j<plan.map.length-1;j++){
   const z=j*plan.cell;
   for(let i=0;i<5;i++)B.part('box',['#936640','#845735','#a77b4f'][((i+j)%3)],x,(i+.5)*h/5,z,.21,h/5-.028,plan.cell-.025);
   if(j===2||j===4){B.part('box','#3b5553',x-side*.13,2.65,z,.07,.50,.83);B.part('box','#c5a16d',x-side*.17,2.99,z,.10,.12,.97)}
   B.bar('#513a2b',[x-side*.20,.22,z],[x-side*.20,h-.35,z],.14);
   B.bar('#513a2b',[x-side*.20,h-.35,z],[x-side*.68,h,z],.14);
  }
  B.bar('#b18b58',[x,h-.05,aft],[x,h-.05,fore],.15);
  const mesh=B.finish();g.add(mesh);sides.push({side,mesh});
 }
 const ends=new Batch();for(const z of [aft,fore]){for(let i=0;i<4;i++)ends.part('box','#996d46',cx,.4+i*.62,z,right-left,.58,.16);ends.bar('#775033',[left,2.6,z],[right,2.6,z],.15)}g.add(ends.finish());
 return {group:g,view(cam,eyes){for(const {side,mesh} of sides)mesh.visible=eyes||side===(cam.x<cx?1:-1)},dispose(){}}
}
export function fleetModel(Batch,T,id){
 const p=vesselProfile(id);if(!p)return null;const B=new Batch(),g=new T.Group(),M=18,bottom=id==='needlefin'?-.72:-1.2;
 const ribs=Array.from({length:M+1},(_,i)=>{const t=-1+2*i/M;return {t,z:t*p.L/2,w:hullWidth(p,t),y:hullTop(p,t)}});
 const shade=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString();
 const at=(r,s,h)=>[s*r.w*(.54+.46*Math.sqrt(h)),bottom+(r.y-bottom)*h,r.z];
 for(let i=1;i<ribs.length;i++){const a=ribs[i-1],b=ribs[i];for(const s of [-1,1]){
  for(let j=0;j<5;j++)quad(B,at(a,s,j/5),at(b,s,j/5),at(b,s,(j+1)/5),at(a,s,(j+1)/5),j===3?p.band:shade(p.hull,.67+.075*j));
  const rail=id==='needlefin'?.24:.63;B.bar(wood,[s*a.w,a.y+.06,a.z],[s*b.w,b.y+.06,b.z],id==='needlefin'?.045:.105);if(!(id==='needlefin'&&s===-1&&Math.abs((a.t+b.t)*.5+.42)<.1))B.bar(p.band,[s*a.w,a.y+rail,a.z],[s*b.w,b.y+rail,b.z],id==='needlefin'?.038:.065);if(i%2===0&&!(id==='needlefin'&&s===-1&&Math.abs(b.t+.42)<.1))B.bar(p.band,[s*b.w,b.y,b.z],[s*b.w,b.y+rail,b.z],id==='needlefin'?.035:.066);
 }for(let j=0;j<6;j++){const u=-1+j/3,v=u+1/3;quad(B,[a.w*u,a.y,a.z],[a.w*v,a.y,a.z],[b.w*v,b.y,b.z],[b.w*u,b.y,b.z],shade(p.deck,.9+((i+j)%3)*.09))}}
 const stern=ribs[0];quad(B,[-stern.w*.54,bottom,stern.z],[stern.w*.54,bottom,stern.z],[stern.w,stern.y,stern.z],[-stern.w,stern.y,stern.z],p.hull);
 if(id==='needlefin'){
  // A working 8 m boat: covered low stern cuddy, one tan lug sail,
  // starboard net rack, foredeck catch hatch, hand tiller and no guns.
  const y=p.H,z=-2.92;
  B.part('box',p.band,0,y+.35,z,1.28,.70,1.16);
  B.part('box','#6d4931',0,y+.78,z,1.43,.12,1.29);
  for(const side of [-1,1]){B.part('box','#3b5553',side*.645,y+.47,z,.025,.26,.45);B.bar('#bb9866',[side*.66,y+.74,z-.59],[side*.66,y+.74,z+.59],.035)}
  B.part('box','#754b31',-.35,y+.34,z+.59,.42,.53,.05);B.bar(wood,[0,y+.12,-3.72],[0,y+.43,-3.45],.05);
  B.bar(wood,[0,y+.40,-3.45],[.38,y+.45,-2.95],.045);
  drawFishingRig(B,hullTop(p,0),p.sail,shade);
  const hx=0,hz=2.12,hy=hullTop(p,hz/(p.L/2));
  B.part('box','#745332',hx,hy+.025,hz,.50,.05,.46);B.part('box',p.band,hx,hy+.055,hz,.48,.04,.43);
  const nx=1.02,nz=.38;for(const a of [-.44,.44])B.bar(wood,[nx,y,nz+a],[nx,y+.66,nz+a],.04);
  for(let i=0;i<=5;i++)B.bar('#cbb68c',[nx,y+.18,nz-.44+i*.176],[nx,y+.61,nz-.44+i*.176],.016);
  for(let i=0;i<4;i++)B.bar('#a99572',[nx,y+.18+i*.145,nz-.44],[nx,y+.18+i*.145,nz+.44],.016);
  const hull=B.finish();g.add(hull);g.userData.vessel=id;g.userData.list=0;return g
 }
 const z=-p.L*.30,dy=hullTop(p,-.57),rear=p.rig==='flagship'?3.6:1.2,w=p.W*.62,dep=p.L*.22;
 B.part('box',p.hull,0,dy+rear*.5,z,w,rear,dep);B.part('box',p.deck,0,dy+rear+.08,z,w+.2,.16,dep+.2);
 for(let j=0;j<Math.round(rear/.3);j++){const k=j+1;for(const side of (p.rig==='flagship'?[-1,1]:[1]))B.part('box',p.deck,side*w*.23,dy+.15*k,z+dep*.5+(rear/.3-k)*.45,w*.28,.30*k,.48)}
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
  if(p.rig==='square'||p.rig==='patch'||p.rig==='flagship'){
   for(let row=0;row<(p.rig==='flagship'?2:1);row++){
   const hi=y+h*(.94-row*.45),lo=row?y+1.1:y+h*.30,width=m.w*(1-row*.20),point=(u,v)=>[(u-.5)*width*(.76+.24*v),lo+(hi-lo)*v,z+.8*sin(PI*u)*sin(PI*v)+.16*sin(u*2*PI)];
   for(let i=0;i<8;i++)for(let j=0;j<5;j++)if(p.rig!=='patch'||j!==0||i%4!==2)quad(B,point(i/8,j/5),point((i+1)/8,j/5),point((i+1)/8,(j+1)/5),point(i/8,(j+1)/5),shade(p.sail,.9+.04*((i+j)%3)));
   if(p.rig==='patch')B.part('box','#c4a77c',-width*.19,lo+(hi-lo)*.48,z+.63,1.23,1.45,.038);
   B.bar(wood,[-width*.55,hi,z],[width*.55,hi,z],.10);for(let i=0;i<=8;i+=2)B.bar(shade(p.sail,.73),point(i/8,0),point(i/8,1),.035);
   }
  }else{
   const a=[0,y+h,z-.5],b=[0,y+1.8,z-m.w*.8],d=[0,y+h*.28,z+m.w*.75],f=(u,v)=>{const k=1-u-v;return [.7*sin(PI*u)*sin(PI*v)*4,a[1]*k+b[1]*u+d[1]*v,a[2]*k+b[2]*u+d[2]*v]};
   for(let i=0;i<10;i++)for(let j=0;j<10-i;j++){B.tri(f(i/10,j/10),f((i+1)/10,j/10),f(i/10,(j+1)/10),p.sail);if(j<9-i)B.tri(f((i+1)/10,j/10),f((i+1)/10,(j+1)/10),f(i/10,(j+1)/10),shade(p.sail,.97))}
   B.bar(wood,a,b,.09);B.bar(brass,b,d,.045);
  }
  for(const s of [-1,1])B.bar('#625344',[0,y+h*.9,z],[s*p.W*.42,p.H+.38,z-p.L*.14],.035);
  // Original maritime pennant, two pale bars on the Marine flag, no external symbol.
  const a=[0,y+h+.45,z],b=[0,y+h+.35,z-2.2],c=[0,y+h-.12,z-1.6],d=[0,y+h-.6,z-2.2],e=[0,y+h-.57,z];B.tri(a,b,c,p.band);B.tri(a,c,e,p.band);B.tri(c,d,e,p.band);
  if(id==='bluecant'||id==='crownhold'){B.bar('#f5efdb',[.025,y+h+.05,z-.1],[.025,y+h+.02,z-1.45],.055);B.bar('#f5efdb',[-.025,y+h+.05,z-.1],[-.025,y+h+.02,z-1.45],.055)}
 }
 for(const s of [-1,1])for(let i=0;i<p.guns;i++){const z=p.L*(-.25+(i+.5)*.65/p.guns),t=z/(p.L*.5),w=hullWidth(p,t),y=hullTop(p,t);B.part('box',wood,s*w*.70,y+.2,z,.8,.4,.65);B.bar(dark,[s*w*.55,y+.64,z],[s*(w+.6),y+.66,z],.15)}
 if(id==='hearthbell'||id==='patchwake')for(const s of [-1,1])for(let i=0;i<3;i++){const x=s*p.W*.24,z=p.L*(-.04+i*.12);B.part('box',i%2?'#8e6c42':'#9c784c',x,p.H+.58,z,1.25,1.1,1.20);B.part('box','#5d4836',x,p.H+1.16,z,1.30,.1,1.2);B.part('box','#b88b59',x,p.H+.65,z-.62,.12,.95,.08)}
 else for(const s of [-1,1])for(let i=0;i<2;i++)B.part('box','#d5e5e8',s*w*.51,dy+.73,z-dep*.25+i*dep*.42,.10,.44,.6);
 if(id==='crownhold'){
  const zz=p.L*.34;B.part('box',p.hull,0,p.H+.47,zz,p.W*.57,.94,p.L*.16);B.part('box',p.deck,0,p.H+1.02,zz,p.W*.59,.16,p.L*.17);
  for(let i=0;i<3;i++)B.part('box',p.deck,-p.W*.16,p.H+.15*(i+1),zz-p.L*.085-(2-i)*.46,1.3,.3*(i+1),.48);
  for(const side of [-1,1])for(let i=0;i<4;i++){
   for(const h of [.23,.60])B.part('box','#2a4d6a',side*w*.51,dy+rear*h,z-dep*.4+i*dep*.26,.12,.62,.62);
   const z2=p.L*(-.34+.19*i),hw=hullWidth(p,z2/(p.L*.5));
   B.part('box','#1b3446',side*hw*.88,p.H*.48,z2,.18,.85,.82);B.part('box','#dbad6c',side*hw*.89,p.H*.48+.51,z2,.2,.09,.93);
  }
 }
 if(id==='patchwake')for(const side of [-1,1])for(let i=0;i<4;i++){
  const z=p.L*(-.32+.19*i),t=z/(p.L*.5),w=hullWidth(p,t),y=hullTop(p,t);
  B.part('box',i%2?'#9c6d45':'#b18b61',side*w*.96,y-.57,z,.16,.68,3.1);
 }
 const hull=B.finish();hull.rotation.z=p.list||0;g.add(hull);g.userData.vessel=id;g.userData.list=p.list||0;return g
}
