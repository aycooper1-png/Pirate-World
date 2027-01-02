// 084 · Four free octopus arms on the back of the half octopus: long, tapering, curling at the end, pale with suckers below.
// They float when he stands, trail when he runs, tuck in for a roll and lash forward one after the other when he strikes.
import {Group,Mesh,BufferGeometry,BufferAttribute,Color,Vector3} from 'three';
const {sin,cos,PI,max,min,exp}=Math,rows=19,sides=8,arms=4;
export function freeArms({colours,material,length=5.4,thick=.36}){
 const root=new Group(),n=arms*rows*sides,pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3),idx=[],top=new Color(colours.top),low=new Color(colours.low),c=new Color();
 for(let a=0;a<arms;a++)for(let i=0;i<rows;i++)for(let k=0;k<sides;k++){const v=(a*rows+i)*sides+k,under=-cos(k/sides*2*PI),u=i/(rows-1);c.copy(top).lerp(low,under>.5?1:under>.1?.25:0);if(under>.5&&i%2)c.multiplyScalar(.68);c.multiplyScalar(.85+.3*u);c.toArray(col,v*3);if(i<rows-1){const w=(a*rows+i)*sides+(k+1)%sides;idx.push(v,v+sides,w,w,v+sides,w+sides)}}
 const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(pos,3));g.setAttribute('normal',new BufferAttribute(nor,3));g.setAttribute('color',new BufferAttribute(col,3));g.setIndex(idx);
 const m=new Mesh(g,material);m.castShadow=true;m.frustumCulled=false;root.add(m);
 const P=Array.from({length:rows},()=>new Vector3()),T=new Vector3(),U=new Vector3(),V=new Vector3(),state=[0,1,2,3].map(()=>({lash:0,run:0,tuck:0}));let last=null;
 const pose=s=>{const t=s.time||0,dt=last===null?.1:max(0,min(.1,t-last));last=t;
  for(let a=0;a<arms;a++){const q=state[a],d=a%2?1:-1,high=a<2,go=(v,to,k)=>v+(to-v)*(1-exp(-dt*k));
   const mine=s.strike&&(high||s.heavy);q.lash=go(q.lash,mine?s.strike:0,mine?20:7);q.run=go(q.run,s.run?1:0,5);q.tuck=go(q.tuck,s.roll?1:s.guard?-.7:0,12);
   // yaw round the body (0 = out to the side, + = forward), pitch up; both turn along the arm: that is the curl.
   P[0].set(d*.42,high?.62:.12,-.62);const seg=length*(high?1:.9)*(1-.45*max(0,q.tuck))/(rows-1),ph=a*1.7;let yaw=-.85,rise=high?.62:-.05;
   for(let i=1;i<rows;i++){const u=i/(rows-1),wave=sin(t*(1.5+1.9*q.run)-u*4.2+ph)*(.035+.075*u);
    yaw+=.075+wave*.6+q.lash*(u<.55?.13:.03)-q.run*.055-q.tuck*.1+(q.tuck<0?.05:0);
    rise+=(high?(u<.35?.05:u<.62?-.17:.2):(u<.4?-.05:.17))+wave-q.lash*(u<.6?.05:.13)+q.tuck*.05;
    const r=rise*(1-.55*q.run*(high?1:.4));const x=P[i-1];P[i].set(x.x+d*cos(yaw)*cos(r)*seg,x.y+sin(r)*seg,x.z+sin(yaw)*cos(r)*seg)}
   for(let i=0;i<rows;i++){const u=i/(rows-1),p=P[i];T.subVectors(P[min(rows-1,i+1)],P[max(0,i-1)]).normalize();V.set(-T.y*T.x,1-T.y*T.y,-T.y*T.z);if(V.lengthSq()<.02)V.set(0,0,1);V.normalize();U.crossVectors(T,V).normalize();const R=thick*(1-u)**.8+.035;
    for(let k=0;k<sides;k++){const w=k/sides*2*PI,o=((a*rows+i)*sides+k)*3,e=cos(w),f=sin(w),bump=e<-.5&&i%2?1.12:1;const nx=V.x*e+U.x*f,ny=V.y*e+U.y*f,nz=V.z*e+U.z*f;pos[o]=p.x+nx*R*bump;pos[o+1]=p.y+ny*R*bump;pos[o+2]=p.z+nz*R*bump;nor[o]=nx;nor[o+1]=ny;nor[o+2]=nz}}}
  g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true};
 pose({time:0});return {root,pose}
}
