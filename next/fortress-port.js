// Fixed geometry for Greyglass Roads. Coordinates are from the site's chart pin,
// with v increasing seaward. The watch can consume the same layout as the art.
const path=[
 [248,-249,0],[249,-148,27],[231,-57,56],[201,24,86],
 [150,35,104],[93,34,122],[57,21,134],[27,-7,145],[-42,-7,145]
];
const approach=[[0,-217],[59,-217],[118,-224],[182,-236],[248,-249]];
const halfWidth=7;
const cliffs=[[-113,-75,72,77,262,2],[110,-75,68,75,239,4],[-161,-116,39,49,183,5],[150,-128,43,52,195,3]];
const houses=[
 {id:'stores',u:-52,v:-131,w:28,d:24,h:15,label:'the arsenal',rank:1},
 {id:'command',u:51,v:-130,w:29,d:26,h:20,label:'the signal office',rank:3}
];
const gates=[{id:'sea',u:0,v:52,w:14,label:'the sea gate'},{id:'road',u:0,v:-176,w:12,label:'the land gate'}];
const walls=gates.flatMap(({v,w})=>[-1,1].map(side=>[side*(39+w/2),v,78-w,4.5,11]));
const bastions=[[-111,69,23],[111,69,23]];
export const greyglassFleet=[
 {id:'crownhold',u:-57,v:265,heading:.08,size:2.4},
 {id:'bluecant',u:63,v:246,heading:-.07,size:2.3},
 {id:'crownhold',u:74,v:335,heading:.09,size:2.0}
];

export const fortressLayout={
 name:'Greyglass Roads',island:'Bosun',path,approach,
 gates,
 doors:houses.map(({id,u,v,d,label,rank})=>({id,u,v:v+d/2+1.3,label,rank})),
 posts:[
  {id:'sea-left',path:[[-21,61],[-21,86],[-11,99],[-11,61]]},
  {id:'sea-right',path:[[21,63],[27,91],[15,103],[15,63]]},
  {id:'court',path:[[-26,-23],[-26,-90],[27,-90],[27,-23]]},
  {id:'stores',path:[[-29,-113],[-29,-159],[-12,-159],[-12,-111]]},
  {id:'road',path:[[8,-163],[8,-195],[-8,-195],[-8,-163]]}
 ],
 box:{u:-29,v:-147,label:'the dispatch chest'},
 reach:260,
 reveal:{u:93,v:34,lift:122}
};

const shoulder=path.map((_,i)=>{
 const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],du=b[0]-a[0],dv=b[1]-a[1];
 const k=halfWidth/Math.hypot(du,dv);
 return [dv*k,-du*k];
});
const edges=path.map(([u,v,y],i)=>[-1,1].map(k=>[u+k*shoulder[i][0],v+k*shoulder[i][1],y]));
const strips=edges.slice(1).map(([c,d],i)=>{const [a,b]=edges[i];return [a,b,c,d]});

function local(b,x,z){
 const s=b?.fortressPort;
 if(!s)return null;
 const u=x-b.x-s.x,v=(z-b.y-s.z)*s.sign;
 return Math.abs(u)<280&&v>-285&&v<222?[u,v]:null;
}

function triangleLift(u,v,a,b,c){
 const du=b[0]-a[0],dv=b[1]-a[1],eu=c[0]-a[0],ev=c[1]-a[1],d=du*ev-dv*eu;
 const x=u-a[0],z=v-a[1],p=(x*ev-z*eu)/d,q=(du*z-dv*x)/d;
 return p>=-1e-6&&q>=-1e-6&&p+q<1.000001?a[2]+p*(b[2]-a[2])+q*(c[2]-a[2]):null;
}

export function fortressLift(b,x,z){
 const point=local(b,x,z);
 if(!point)return 0;
 const [u,v]=point;
 if(v>53||v< -255||u< -50)return 0;
 for(const [a,c,d,e] of strips){
  const h=triangleLift(u,v,a,c,e)??triangleLift(u,v,a,e,d);
  if(h!==null)return h;
 }
 return 0;
}

const rectangle=(u,v,r,[x,z,w,d])=>Math.abs(x-u)<w/2+r&&Math.abs(z-v)<d/2+r;
const ellipsoid=(u,v,r,[x,z,w,d])=>((u-x)/(w+r))**2+((v-z)/(d+r))**2<1;
const houseRects=houses.map(({u,v,w,d})=>[u,v,w,d]);

export function fortressSolid(b,x,z,r=0){
 const point=local(b,x,z);
 if(!point)return false;
 const [u,v]=point;
 if(walls.some(w=>rectangle(u,v,r,w))||houseRects.some(w=>rectangle(u,v,r,w)))return true;
 if(bastions.some(([a,c,k])=>Math.hypot(u-a,v-c)<k+r))return true;
 // Keep bodies out of the rock cores even when the distant mesh has not been
 // sliced yet. The upper walk is outside these cores.
 return cliffs.some(([a,c,w,d])=>ellipsoid(u,v,r,[a,c,w*.76,d*.76]));
}

export function buildFortressPort(B,s,at,detail,crags=B){
 const stone='#9d9d91',dark='#333943',trim='#c9bf9c',bronze='#ad8051',iron='#5c6871',blue='#365874';
 const ochre='#efb566',lantern='#fff0ae',wood='#5a4437',seaStone='#797b76';
 const rock=['#303940','#394248','#3d474e','#465058','#4c555a'];
 const moss='#4f5745',seep='#343c43',crack='#272f35';
 const ground=(u,v)=>at(s.x+u,s.z+s.sign*v);
 const world=(u,v,y)=>[s.x+u,y,s.z+s.sign*v];
 const box=(c,u,v,y,w,d,h,angle=0)=>B.part('box',c,s.x+u,y,s.z+s.sign*v,w,h,d,s.sign*angle);
 const part=(form,c,u,v,y,w,d,h)=>B.part(form,c,s.x+u,y,s.z+s.sign*v,w,h,d);
 const tri=(c,a,b,d)=>{
  const p=world(...a),q=world(...b),t=world(...d);
  if(s.sign>0)B.tri(p,q,t,c);else B.tri(p,t,q,c);
 };
 const both=(c,a,b,d,e)=>{tri(c,a,b,d);tri(c,a,d,e);tri(c,a,d,b);tri(c,a,e,d)};
 const bar=(c,a,b,r)=>B.bar(c,world(...a),world(...b),r);
 const base=ground(0,0);
 const lamp=(u,v,y)=>{
  box(iron,u,v,y,.85,.85,1.4);
  box(ochre,u,v+.43,y,.60,.09,1.0);
  box(lantern,u,v+.48,y,.26,.06,.67);
  part('cone',iron,u,v,y+.78,1.2,1.2,.52);
 };
 const flag=(u,v,y)=>{
  const tall=y>95?2.15:1;
  const point=(x,z,h)=>[u+x*tall,v+z*tall,y+h*tall];
  bar(iron,point(0,0,0),point(0,0,13),.24*tall);
  both(blue,point(0,0,12.6),point(7,-.55,11.5),point(6.6,-.67,6.7),point(0,0,8));
  tri(trim,point(.6,-.1,11.1),point(5.7,-.53,10.55),point(.6,-.12,9.8));
 };
 const stoneTri=(ink,a,b,c)=>{
  const p=world(...a),q=world(...b),r=world(...c);
  if(s.sign>0)crags.tri(p,q,r,ink);else crags.tri(p,r,q,ink);
 };
 for(const [u,v,w,d,height,seed] of cliffs){
  const n=21;
  const layers=[[-8,1.13],[7,1.01],[height*.11,.98],[height*.15,.87],
   [height*.32,.85],[height*.36,.92],[height*.54,.78],[height*.59,.76],
   [height*.72,.67],[height*.77,.70],[height*.9,.55],[height,.50]];
  const points=layers.map(([y,t],j)=>Array.from({length:n},(_,i)=>{
   const a=i*Math.PI*2/n;
   const ribs=.88+.11*Math.cos(a*4+seed)+.069*Math.sin(a*8-seed+j*.22);
   const seaward=Math.max(0,Math.cos(a)),inland=Math.max(0,-Math.cos(a));
   const lean=Math.sin(j*.57+seed)*4+j*(seed%2===0?-.84:.7);
   const V=v+Math.cos(a)*d*t*ribs+lean*.3-inland*(1-j/(layers.length-1))*36;
   const X=u+Math.sin(a)*w*t*ribs+lean;
   const Y=j===0?ground(X,V)-10:base+y+(5+8*j/layers.length)*Math.sin(a*2.8+seed)+4*Math.cos(a*5+j*.62)-seaward*3;
   return [X,V,Y];
  }));
  const mix=(a,b,t,raise=0)=>a.map((v,i)=>v+(b[i]-v)*t+(i===2?raise:0));
  for(let j=0;j<points.length-1;j++)for(let i=0;i<n;i++){
   const k=(i+1)%n,a=points[j][i],b=points[j][k],c=points[j+1][k],d=points[j+1][i];
   const seam=Math.sin(i*.94+seed)*.75+Math.sin(i*2.22+seed)*.25;
   const ledge=(j===2||j===5||j===8)&&seam>-.28;
   const ink=ledge?(seam>.38?moss:rock[3]):rock[Math.max(0,Math.min(4,Math.round(j*.25+seam+.15)))];
   stoneTri(ink,a,b,c);stoneTri(ink,a,c,d);
   if((i+seed)%5===0&&j>0&&j<points.length-3){
    // Narrow seams share the sloping rock and vary in width by stratum.
    const expanded=(p,q,t)=>{const r=mix(p,q,t);r[0]+=(r[0]-u)*.006;r[1]+=(r[1]-v)*.006;return r};
    stoneTri(j%3===1?crack:seep,expanded(a,c,.12),expanded(a,c,.34),expanded(d,c,.15));
   }
  }
  const p=points.at(-1);
  for(let i=0;i<n;i++)stoneTri(i%3?rock[4]:moss,[u,v,base+height+4.5],p[i],p[(i+1)%n]);
 }
 for(const side of [-1,1]){
  for(const [du,v,y] of [[109,-75,side<0?268:244],[153,-124,side<0?185:196],[118,-12,96]]){
   const u=side*du,Y=base+y;
   part('cylinder',stone,u,v,Y,15,15,8);
   part('round',blue,u,v,Y+5.2,16,16,11);
   box(dark,u,v+9.8,Y+1,8,3.5,4.1);
   bar(iron,[u,v+6,Y+1],[u,v+18,Y+1.9],1);
   flag(u-6,v,Y+8);
  }
  for(const [y,v] of [[24,1],[51,-2],[82,-9],[113,-18],[154,-24]]){
   const u=side*111;
   box(seaStone,u,v,base+y,36,2.6,7.8);
   for(let k=-2;k<=2;k++){
    box(dark,u+k*6.2,v+1.39,base+y,3.4,.17,4.8);
    box(lantern,u+k*6.2,v+1.50,base+y-.3,2.6,.11,3.8);
    if(detail)box(trim,u+k*6.2,v+1.78,base+y-2.6,4,.86,.3);
   }
  }
  const u=side*111;
  for(const a of [-9,9])box(seaStone,u+a,19,base+6,5.6,24,12);
  box(stone,u,19,base+13,23,24,4.6);
  box(dark,u,7.2,base+5.3,14,.14,11);
  lamp(u-10,31,base+6);lamp(u+10,31,base+6);
  const [a,v,k]=bastions[side<0?0:1],y=ground(a,v);
  part('cylinder',seaStone,a,v,y+6,k,k,12);
  part('cylinder',stone,a,v,y+12.1,k+1,k+1,1.8);
  for(let j=0;j<14;j++){
   const angle=j*Math.PI/7;
   box(stone,a+Math.sin(angle)*k,v+Math.cos(angle)*k,y+14,4.2,3.9,3.5,angle);
  }
 }
 for(const [u,v,w,d,h] of walls){
  const y=ground(u,v);
  box(seaStone,u,v,y+h/2,w,d,h);
  box(trim,u,v,y+h,w+.5,d+.8,1);
  for(let x=u-w/2+3;x<u+w/2-1;x+=6)box(stone,x,v,y+h+1.3,3.2,d,2.7);
 }
 for(const {v,w} of gates){
  for(const side of [-1,1]){
   const u=side*(w+2.6),y=ground(u,v);
   box(dark,u,v,y+10,5.2,7,20);
   box(trim,u,v,y+19.8,6.4,8,1.4);
   lamp(u,v+3.8,y+7);
  }
  box(stone,0,v,ground(0,v)+19.6,w*2+5,6.7,4.2);
  box(blue,0,v+3.48,ground(0,v)+19.8,10,.7,1.9);
 }
 for(const {u,v,w,d,h} of houses){
  const y=ground(u,v);
  box(stone,u,v,y+h/2,w,d,h);
  part('roof',blue,u,v,y+h+2.8,w*.66,d*.72,7);
  box(dark,u,v+d/2+.24,y+3.6,4.4,.62,7.2);
  box(wood,u,v+d/2+.63,y+3.3,3.45,.29,6.1);
  box(bronze,u+.9,v+d/2+.82,y+3.4,.33,.19,.46);
  lamp(u+4,v+d/2+.60,y+5.4);
  flag(u+w*.31,v,y+h+4);
 }
 // A sunken dispatch alcove and empty brackets for the watch's box and lantern.
 const boxPoint=fortressLayout.box;
 const by=ground(boxPoint.u,boxPoint.v);
 box(seaStone,boxPoint.u,boxPoint.v,by+.48,6,5,.96);
 box(iron,boxPoint.u,boxPoint.v-3.0,by+2.8,8,.75,5.6);
 lamp(boxPoint.u-4.2,boxPoint.v,by+3.8);

 for(let v=-274;v<138;v+=6){
  const width=v>76?12:13,a=[-width,v,ground(-width,v)+.07],c=[width,v+6,ground(width,v+6)+.07];
  both(v%12===0?trim:stone,a,[width,v,ground(width,v)+.07],c,[-width,v+6,ground(-width,v+6)+.07]);
 }
 for(let v=-209;v<=109;v+=33)for(const u of [-15,15]){
  const y=ground(u,v);
  box(iron,u,v,y+1.88,.32,.32,3.77);lamp(u,v,y+4.15);
 }
 // Paved way from the land gate to the cliff ramp. Its forks are visible
 // from the ordinary island road and from inside the court.
 for(let i=1;i<approach.length;i++){
  const [u,v]=approach[i-1],[x,z]=approach[i],n=Math.ceil(Math.hypot(x-u,z-v)/5);
  const at=(j,side)=>{
   const a=u+(x-u)*j/n,b=v+(z-v)*j/n+side*5;
   return [a,b,ground(a,b)+.09];
  };
  for(let j=0;j<n;j++)both(j%4?stone:trim,at(j,-1),at(j,1),at(j+1,1),at(j+1,-1));
 }
 for(const [u,v] of [[24,-225],[105,-232],[188,-247],[242,-258]]){
  const y=ground(u,v);
  box(iron,u,v,y+1.9,.35,.35,3.8);
  lamp(u,v,y+4.1);
 }
 // The roadway and its collision share a strip. Lower terrain follows its
 // existing triangle mesh, so every outer post sits on the built surface.
 const roadPoint=([u,v,h])=>[u,v,h+ground(u,v)+.10];
 const blend=(a,b,t)=>a.map((n,i)=>n+(b[i]-n)*t);
 for(const [segment,[a,b,c,d]] of strips.entries()){
  const n=Math.max(2,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/6));
  for(let i=0;i<n;i++){
   const p=roadPoint(blend(a,c,i/n)),q=roadPoint(blend(b,d,i/n));
   const r=roadPoint(blend(b,d,(i+1)/n)),s=roadPoint(blend(a,c,(i+1)/n));
   both(i%3?trim:stone,p,q,r,s);
   for(const [start,end] of [[p,s],[q,r]]){
    const shift=(o,h)=>[o[0],o[1],o[2]+h];
    if(start[2]-ground(start[0],start[1])<4)continue;
    both(dark,start,end,shift(end,-4),shift(start,-4));
    bar(iron,shift(start,2.9),shift(end,2.9),.27);
    bar(iron,start,shift(start,3.1),.24);
   }
   if(segment<strips.length-1&&i===Math.floor(n/2)&&p[2]-ground(p[0],p[1])>12){
    const u=(p[0]+q[0])*.5,v=(p[1]+q[1])*.5,y=ground(u,v),length=(p[2]+q[2])*.5-y;
    box(seaStone,u,v,y+length/2,4.5,4.8,length);
    box(dark,u,v,y+1.35,6.6,6.9,2.7);
   }
  }
 }
 for(let u=-38;u<25;u+=9)for(const v of [-13,-1]){
  const y=ground(u,v)+145;
  bar(iron,[u,v,y-7],[u+8.6,v,y-.8],.46);
  bar(iron,[u,v,y-7],[u+9,v,y-7],.50);
 }
 flag(93,30,ground(93,34)+122);
}
