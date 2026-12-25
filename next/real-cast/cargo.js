// Shoulder baskets, bound volumes and canvas bedrolls. Each load is
// strapped to the back, leaving the hands available for street gestures.
import {Color} from 'three';
const {sin,cos,PI}=Math,tau=2*PI;
export function cargo(M,o){
 const {job,kind,seed}=o;
 if(kind==='plume'||kind==='reef'||o.hero)return;
 const garden=job==='gardener',porter=job==='porter',books=job==='scholar'||job==='traveler';
 if(!garden&&!porter&&!books)return;
 const dark='#432621',umber='#7d4931',hemp='#b28b56',cord='#8c5b36',teal='#244649';
 M.part('leather','chest');
 const ellipse=(x,y,z,w,h,d,a)=>[x+w*sin(a),y+h,z+d*cos(a)];
 const loop=(j,f,g,dye)=>{
  let a=f(0),b=g(0);
  for(let i=1;i<=j;i++){
   const x=f(i/j*tau),y=g(i/j*tau);
   M.quad(a,b,y,x,typeof dye==='function'?dye(i):dye);a=x;b=y
  }
 };
 if(garden){
  // The withies pass alternately behind and in front of the stakes.
  // Spiral the join to keep daylight from showing between the courses.
  const weave=(v,k=0)=>a=>ellipse(0,3.34,-.526-.056*v,.316+.115*v+k,v*.873,.212+.046*v+k,a);
  M.part('suede','chest');
  const n=o.plain?7:17;
  for(let j=0;j<n;j++){
   const arc=(h,d)=>a=>weave(h,.005*sin(a*9+PI*j)+d)(a);
   loop(26,arc(j/n,0),arc((j+.76)/n,.006),j%2?'#916137':'#8a5e3e');
   loop(26,arc((j+.76)/n,.006),arc((j+1)/n,-.001),'#7b563d')
  }
  for(let j=0;j<11;j++){
   const a=j*tau/11,u=(v,d)=>weave(v,.018)(a+d);
   M.quad(u(.02,-.035),u(.02,.035),u(.992,.026),u(.992,-.026),'#805032')
  }
  for(const t of [0,.07,.88,.955])loop(24,weave(t,.017),weave(t+.052,.021),t===.88?dark:hemp);
  loop(24,weave(.995,.023),weave(1,-.029),cord);
  loop(24,weave(.984),()=>[0,4.17,-.59],'#553021');
  loop(24,weave(.006),()=>[0,3.34,-.525],umber);
  // A loosely tied armful of medicinal leaves with small flowers.
  for(let j=0;j<16;j++){
   const a=j*2.4,z=-.647+.176*sin(a),x=.322*cos(a);
   const point=(t,v)=>[x*(.74+t*t*.92)+v*.078*sin(t*PI),4.18+(.355+.151*sin(7*j))*t,z-.223*t*t+.074*Math.abs(v)*sin(t*PI)];
   const leaf=['#3e6437','#6a7936','#80914c'][j%3];
   for(let i=0;i<4;i++)for(const s of [-1,1])
    M.quad(point(i/4,s),point(i/4,0),point((i+1)/4,0),point((i+1)/4,s),s>0?leaf:new Color(leaf).multiplyScalar(.66));
   if(!o.plain&&j%3===1){
    const [u,y,w]=point(1,0);
    for(let k=0;k<5;k++){
     const p=k*tau/5,f=(t,l)=>[u+t*.087*sin(p+l),y+t*.087*cos(p+l),w-t*.041];
     M.quad(f(0,0),f(.73,-.71),f(1,0),f(.73,.71),j%2?'#d59743':'#e6d4af')
    }
   }
  }
 }else{
  const box=(h,w,d,y,z,c)=>{
   const at=(a,b,f)=>[a*w,y+b*h,z+f*d];
   for(const s of [-1,1]){
    M.quad(at(s,-1,-1),at(s,-1,1),at(s,1,1),at(s,1,-1),c);
    M.quad(at(-1,s,-1),at(-1,s,1),at(1,s,1),at(1,s,-1),c);
    M.quad(at(-1,-1,s),at(-1,1,s),at(1,1,s),at(1,-1,s),c)
   }
  };
  box(.452,.45,.225,3.833,-.592,books?teal:umber);
  box(.209,.463,.256,4.085,-.592,books?'#214455':dark);
  for(const t of [3.5,3.86,4.18])box(.028,.461,.262,t,-.59,hemp);
  for(let i=0;i<(books?3:1);i++){
   const h=books?.091:.184;
   const at=x=>a=>[x,4.27+h+(i-1)*h*.65+h*cos(a),-.547-i*h*1.51+h*sin(a)];
   loop(12,at(-.531),at(.531),books?'#ffdba0':teal);
   for(const s of [-1,1]){
    loop(12,at(s*.531),a=>at(s*.534)(0),hemp);
    loop(12,at(s*.296),a=>{const [x,y,z]=at(.36*s)(a);return [x,y+.014*cos(a),z+.014*sin(a)]},dark)
   }
  }
 }
}
