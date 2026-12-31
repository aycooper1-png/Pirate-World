// Original, skeleton-bound headwear. All pieces are on the head joint;
// cosmetic only, never a collider. Realistic has a narrower skull.
import {Color} from 'three';
const {sin,cos,PI}=Math,tau=2*PI;
const tint=(d,v)=>new Color(d).multiplyScalar(v);
export function captainHeadwear(M,o,real=false){
 const kind=o.headwear;
 if(!o.hero||o.marine||![2,3,4].includes(kind))return;
 const scale=real?.86:1, ybase=real?5.96:6.03;
 const pt=(a,r,h,slant=0)=>[scale*r*sin(a),ybase+h+.03*cos(a)+slant*sin(a),scale*(r*1.08*cos(a)-.045)];
 function surface(fn,shade,style='silk',n=48,m=8){
  M.part(style,'head');
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const a=tau*i/n,b=tau*(i+1)/n,t=j/m,u=(j+1)/m;
   M.quad(fn(a,t),fn(b,t),fn(b,u),fn(a,u),[shade(a,t),shade(b,t),shade(b,u),shade(a,u)])
  }
 }
 const stripe=(fn,c,style='silk')=>surface(fn,()=>c,style,48,2);
 const band=(base,lo,hi,r,curl=.018)=>surface((a,t)=>pt(a,r+curl*sin(t*PI),lo+(hi-lo)*t+.014*sin(a*4+t*6)),
  (a,t)=>tint(base,.85+.15*sin(a*12+t*6)+.20*sin(t*PI)));
 // Harbor wrap: asymmetric linen folds, an actual tied knot and two loose ends.
 if(kind===2){
  band('#86352d',-.045,.16,.59,.012);
  band('#b75b42',.085,.195,.583,.012);
  stripe((a,t)=>pt(a,.604,.067+.022*t),'#e2aa79');
  M.part('silk','head');
  const knot=[scale*.49,ybase+.065,-scale*.36];
  const p=(i,j)=>[knot[0]+scale*.095*sin(i)*cos(j),knot[1]+.078*sin(j),knot[2]+scale*.075*cos(i)*cos(j)];
  for(let j=0;j<6;j++)for(let i=0;i<12;i++){const a=tau*i/12,b=a+tau/12,h=-PI/2+PI*j/6,k=h+PI/6;M.quad(p(a,h),p(b,h),p(b,k),p(a,k),tint('#b95a42',.75+.3*sin(j*.5)))}
  for(let f=0;f<2;f++){
   const tail=(u,t)=>[knot[0]+scale*(.12*t+.10*(u-.5)+.055*f*t),knot[1]-(.34-.10*f)*t+.025*sin(u*PI),knot[2]-scale*(.22*t+.10*f*t+.06*sin(PI*u))];
   surface((a,t)=>tail(a/tau,t),(a,t)=>tint(f?'#84372c':'#b45b42',.8+.28*sin(a+t*5)), 'silk',5,12)
  }
  return
 }
 // Watch cap: a heavy knitted dome, folded cuff, fine ribbing and a seam.
 if(kind===3){
  surface((a,t)=>pt(a,.615*cos(t*PI/2)+.009*sin(28*a)*cos(t*PI/2),.045+.56*sin(t*PI/2)),
   (a,t)=>tint('#344c61',.78+.22*sin(28*a)+.25*t),'silk',64,14);
  band('#293f54',-.02,.15,.62,.017);
  stripe((a,t)=>pt(a,.643,.09+t*.018),'#9eacb2');
  return
 }
 // Rain brim: broad, dipping leather lip, waterproof high crown; warm
 // stitching and a weathered brass buckle distinguish it from the tricorn.
 surface((a,t)=>pt(a,.607*cos(t*PI*.5)**.45,.03+.56*t,-.025),(a,t)=>tint('#59402e',.71+.4*t+.10*sin(a*5)),'suede',56,12);
 band('#384c48',.02,.17,.622,.012);
 const brim=(a,t,h=0)=>pt(a,.58+.45*t,.045-.15*t+.045*sin(a*2)*t-.035*cos(a)*t+h,-.08*t);
 surface((a,t)=>brim(a,t),(a,t)=>tint('#65492e',.69+.32*t+.15*sin(a*3)),'leather',64,9);
 surface((a,t)=>brim(a,1-t,-.021),(a,t)=>tint('#35271f',.65+.20*t),'leather',64,7);
 stripe((a,t)=>brim(a,.94+.045*t,.013),'#c5a271','silk');
 M.part('metal','head');const z=scale*.63;
 const bar=(x,y,w,h)=>{const a=[scale*(x-w/2),ybase+y-h/2,z],b=[scale*(x+w/2),ybase+y-h/2,z],c=[scale*(x+w/2),ybase+y+h/2,z],d=[scale*(x-w/2),ybase+y+h/2,z];M.quad(a,b,c,d,'#c9a46c')};
 bar(0,.095,.15,.025);bar(0,.195,.15,.025);bar(-.065,.145,.025,.12);bar(.065,.145,.025,.12)
}
