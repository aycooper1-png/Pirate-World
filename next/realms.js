import {Color} from 'three';
// Tint, horizon, zenith, spark, shadow, magic, whimsy, warmth, density, pace.
const styles=[
 ['Wilds',0xffffff,0xffffff,0xffffff,0xffffff,0,0,0,0,0,1],
 ['Creepy',0x677448,0xabb5a0,0x627990,0xd7e47b,.24,0,0,0,.00022,.91],
 ['Haunted',0x405472,0x748799,0x252745,0x7affec,.66,.2,0,0,.00094,.67],
 ['Horror',0x631528,0x852331,0x170d2c,0xff4a23,1,0,0,1,.00143,.49],
 ['Fantasy',0x39b391,0xffe5bd,0x398beb,0xffe982,0,.49,.1,0,.00004,1.05],
 ['High fantasy',0x8294ed,0xffedd0,0x6052d0,0x9cffff,0,1,.08,0,.00014,1.11],
 ['Dark fantasy',0x663b8a,0x94699e,0x261348,0xe495ff,.61,.93,0,.1,.00049,.84],
 ['Whimsical',0xff8abb,0xffd8b5,0x48bcef,0xffca43,0,.75,1,0,.00009,1.32],
 ['Celestial',0x2767a6,0x80cadf,0x111048,0x8affef,.35,1,0,0,.00021,.74]
].map(([name,stone,fog,sky,glow,dark,magic,play,red,mist,speed])=>({
 name,stone:new Color(stone),fog:new Color(fog),sky:new Color(sky),glow:new Color(glow),
 dark,magic,play,red,mist,speed,power:Math.min(1,dark+magic)
}));
export const wild=styles[0];
// Three connected zones per island, including unenchanted refuges.
const routes=['104','405','210','540','012','074','620','746','081','502','018','041'];
const assigned={
 0:'745',1:'405',5:'210',8:'540',9:'584',11:'012',13:'120',15:'458',16:'321',
 24:'218',25:'802',29:'102',32:'854',36:'621',39:'123',41:'362',42:'312',
 43:'321',45:'321',46:'412',49:'263',54:'048',60:'825',66:'462',73:'548',
 75:'754',76:'741',78:'628',90:'458',95:'740',99:'685',105:'548',107:'321',114:'857',
 132:'047',133:'458',134:'310',135:'164',136:'285',137:'018',138:'548',139:'320',140:'685',141:'458'
};
const gradients=new Map();
function mix(a,b,i){
 if(i===0||a===b)return styles[a];
 if(i===512)return styles[b];
 const key=(a*10+b)*513+i;
 if(gradients.has(key))return gradients.get(key);
 const u=i/512,t=u*u*(3-2*u),A=styles[a],B=styles[b],m={name:t<.5?A.name:B.name};
 for(const k of ['stone','fog','sky','glow'])m[k]=A[k].clone().lerp(B[k],t);
 for(const k of ['dark','magic','play','red','mist','speed','power'])m[k]=A[k]+(B[k]-A[k])*t;
 gradients.set(key,m);return m
}
function layout(b){
 const s=b.sites.find(p=>p.kind==='town');
 const a=s?Math.atan2(s.z/b.h,s.x/b.w):b.id*2.4;
 const route=assigned[b.id]||routes[(b.id*7+Math.floor(b.id/5))%routes.length];
 return {u:Math.cos(a),v:Math.sin(a),order:route.split('').map(Number)}
}
export function realm(b,x,z){
 if(!b?.culture)return wild;
 const {u,v,order}=b.zones??=layout(b);
 const X=x/b.w,Z=z/b.h,cross=Z*u-X*v;
 const d=X*u+Z*v+.105*Math.sin(7*cross)+.055*Math.sin(13*cross+3*X*Z);
 const i=Math.min(512,Math.round(Math.abs(d)*1100));
 return mix(order[1],order[d>0?0:2],i)
}
export function routeNames(b){
 if(!b.culture)return '';
 const {order}=b.zones??=layout(b);
 return order.map(i=>styles[i].name).join(' · ')
}
