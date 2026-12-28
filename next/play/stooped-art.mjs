// 088 · The Stooped (V10, the owner's yes): people twisted by a destroyed strand, still in the clothes of their old work. No wounds, no blood.
// stooplong (nurse): arms to the ground, a sudden leap. stoopheavy (baker): fists like anvils. stoopback (watchman): body and feet turned away, the face towards you; moves only while nobody looks.
import {kinds,ball,limb,both,skinOf} from './half-beast.mjs';
import {wholeBeast} from './whole-beast.mjs';
import {Mesh,SphereGeometry,MeshBasicMaterial,Group} from 'three';
const {sin,cos,PI,max,min,abs,exp}=Math,sat=v=>max(0,min(1,v)),ease=v=>{v=sat(v);return v*v*(3-2*v)};
const above={chest:'hips',head:'chest',...Object.fromEntries(both((s,k)=>[['upper'+k,'chest'],['forearm'+k,'upper'+k],['hand'+k,'forearm'+k],['thigh'+k,'hips'],['shin'+k,'thigh'+k],['foot'+k,'shin'+k]]))};
const wide=(s,p)=>[s*p[0],p[1],p[2]],mid=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
// J: hips, chest, head, shoulder, elbow, wrist, thigh, knee, ankle (right side), toe: where the feet point; r: thickness; sleeve: how far down the arm the cloth goes
function body(J,r,o){const F=[ball('hips',o.low||'cloth',J.hips,r.hips,.4),limb('chest','cloth',J.hips,J.chest,r.waist,r.chest,.5),ball('chest','cloth',J.chest,r.hump,.5),limb('chest','skin',mid(J.chest,J.head,.35),mid(J.chest,J.head,.8),r.neck*1.15,r.neck,.25)],Q={hips:J.hips,chest:mid(J.hips,J.chest,.35),head:mid(J.chest,J.head,.72)};
 for(const [s,k] of [[-1,'-'],[1,'+']]){const S=wide(s,J.shoulder),E=wide(s,J.elbow),W=wide(s,J.wrist),T=wide(s,J.thigh),N=wide(s,J.knee),A=wide(s,J.ankle),cut=mid(E,W,o.sleeve);
  F.push(ball('upper'+k,'cloth',S,[r.arm*1.25,r.arm*1.25,r.arm*1.25],.3),limb('upper'+k,'cloth',S,E,r.arm,r.arm*.85,.2),limb('forearm'+k,'cloth',E,cut,r.arm*.88,r.arm*.95,.12),limb('forearm'+k,'skin',cut,W,r.fore,r.fore*.72,.1),ball('hand'+k,'skin',[W[0],W[1]-r.hand*.8,W[2]+r.hand*.2],[r.hand*.62,r.hand,r.hand*.72],.12));
  for(let i=0;i<4;i++)F.push(limb('hand'+k,'skin',[W[0]+s*(i-1.5)*r.hand*.32,W[1]-r.hand*1.3,W[2]+r.hand*.3],[W[0]+s*(i-1.5)*r.hand*.5,W[1]-r.hand*1.3-o.finger*(1-.12*abs(i-1.5)),W[2]+r.hand*.6+o.finger*.25],r.hand*.2,r.hand*.12,.05));
  F.push(limb('hand'+k,'skin',[W[0]-s*r.hand*.4,W[1]-r.hand*.6,W[2]+r.hand*.4],[W[0]-s*r.hand*.9,W[1]-r.hand*1.5,W[2]+r.hand*1.1],r.hand*.2,r.hand*.13,.05),
   limb('thigh'+k,o.low||'cloth',T,N,r.leg*1.15,r.leg*.8,.3),limb('shin'+k,o.shin||'cloth',N,A,r.leg*.78,r.leg*.55,.15),limb('foot'+k,'boot',[A[0],.2,A[2]],[A[0]+s*.08,.17,A[2]+J.toe],.24,.19,.12));
  Q['upper'+k]=S;Q['forearm'+k]=E;Q['hand'+k]=W;Q['thigh'+k]=T;Q['shin'+k]=N;Q['foot'+k]=A}
 return {forms:F,joints:Q}}
// a long empty face, front is +z: deep sockets, a jaw that has come down too far
const face=(c,k,o={})=>[ball('head','skin',c,[.5*k,.62*k,.56*k],.2),limb('head','skin',[c[0],c[1]-.3*k,c[2]+.2*k],[c[0],c[1]-(.72+(o.jaw||0))*k,c[2]+.24*k],.34*k,.25*k,.2),...both(s=>[ball('head','hole',[c[0]+s*.2*k,c[1]+.06*k,c[2]+.52*k],[.135*k,.15*k,.12*k],.05),ball('head','skin',[c[0]+s*.5*k,c[1]-.02*k,c[2]-.02*k],[.09*k,.2*k,.12*k],.06)]),ball('head','hole',[c[0],c[1]-(.56+(o.jaw||0)*.6)*k,c[2]+.50*k],[.13*k,(.15+(o.jaw||0)*.35)*k,.10*k],.05),limb('head','skin',[c[0],c[1]+.05*k,c[2]+.54*k],[c[0],c[1]-.17*k,c[2]+.62*k],.06*k,.08*k,.08)];
const dirty=(...cloth)=>(x,y,z,n,f,C)=>{if(!cloth.includes(f.col))return null;const w=.5+.25*sin(x*3.1+sin(y*2.3)*2)+.25*sin(z*3.7+y*1.9),c=C[f.col].clone().lerp(C.stain,.62*sat((2.6-y+w*1.4)/3)+.18*sat(w-.6));return {col:c.multiplyScalar(.78+.3*w),up:.05*(w-.4)}};
{
 const J={hips:[0,3.5,-.6],chest:[0,5.55,.1],head:[0,5.0,1.95],shoulder:[.72,5.45,.45],elbow:[1.75,3.75,.55],wrist:[2.5,1.75,.8],thigh:[.38,3.25,-.55],knee:[.5,1.95,.15],ankle:[.5,.35,-.45],toe:.72},B=body(J,{hips:[.62,.55,.52],waist:.42,chest:.62,hump:[.82,.62,.62],neck:.2,arm:.22,fore:.15,hand:.3,leg:.27},{sleeve:.28,finger:.62,low:'cloth',shin:'skin'});
 kinds.stooplong={scale:1,belt:false,smooth:1,crisp:55,box:[[-3.1,-.05,-1.9],[3.1,6.6,3]],cell:.115,fur:{skin:'#a9a79c',hole:'#0c0b10',cloth:'#7fa69b',trim:'#dcd8c6',hair:'#3b2f2a',boot:'#2a2422',stain:'#3c3a34',light:'#b9b6aa',pelt:'#a9a79c'},
  forms:[...B.forms,...[0,1,2,3,4].map(i=>limb('hips','cloth',[sin(i*1.257)*.3,3.5,-.5+cos(i*1.257)*.3],[sin(i*1.257)*.78,1.75,-.45+cos(i*1.257)*.74],.38,.3,.35)),limb('hips','trim',[0,3.7,.0],[0,2.0,.42],.34,.42,.12),limb('chest','trim',[0,4.6,.42],[0,3.7,.05],.3,.32,.1),
   ...face([0,4.75,1.95],1,{jaw:.1}),ball('head','hair',[0,5.1,1.7],[.52,.42,.55],.15),...both(s=>[limb('head','hair',[s*.42,5.0,1.7],[s*.55,3.6,1.75],.16,.06,.15),limb('head','hair',[s*.2,5.3,1.4],[s*.3,3.9,1.2],.18,.07,.15)]),ball('head','trim',[0,5.55,1.75],[.42,.17,.34],.06)],
  joints:B.joints,above,claws:[],tufts:[],dress:dirty('cloth','trim')};
}
{
 const J={hips:[0,2.75,-.8],chest:[0,4.35,.05],head:[0,4.55,1.75],shoulder:[1.45,4.55,.35],elbow:[2.65,3.0,.5],wrist:[3.05,1.6,.95],thigh:[.62,2.5,-.75],knee:[.82,1.5,-.2],ankle:[.82,.35,-.65],toe:.75},B=body(J,{hips:[1.05,.85,.85],waist:1.0,chest:1.2,hump:[1.65,1.15,1.15],neck:.45,arm:.5,fore:.46,hand:.62,leg:.46},{sleeve:.05,finger:.5,low:'dark'});
 kinds.stoopheavy={scale:1,belt:false,smooth:1,crisp:55,box:[[-4.1,-.05,-2.3],[4.1,6.6,3.0]],cell:.145,fur:{skin:'#b39d8c',hole:'#0d0b0e',cloth:'#7f8a99',trim:'#d9d0bb',dark:'#3e3c48',hair:'#5a4a3c',boot:'#2b2320',stain:'#6b5a45',light:'#c2ad9b',pelt:'#b39d8c'},
  forms:[...B.forms,limb('chest','trim',[0,4.5,.95],[0,3.2,.55],.62,.78,.15),limb('hips','trim',[0,3.1,.25],[0,1.35,.12],.72,.62,.15),...both(s=>[limb('chest','trim',[s*.5,5.1,.8],[s*.75,5.45,-.1],.13,.13,.05)]),
   ...face([0,4.6,1.85],.92,{jaw:.05}),ball('head','trim',[0,5.3,1.6],[.5,.2,.46],.05),ball('head','trim',[.1,5.62,1.45],[.62,.36,.56],.15)],
  joints:B.joints,above,claws:[],tufts:[],dress:dirty('cloth','trim','dark')};
}
{// everything but the head is turned round: buttons, knees and toes point away from you
 const J={hips:[0,3.35,0],chest:[0,5.0,.42],head:[0,5.95,.75],shoulder:[.8,5.15,.4],elbow:[1.7,3.7,.75],wrist:[2.35,2.3,.35],thigh:[.42,3.15,0],knee:[.5,1.8,-.3],ankle:[.5,.35,.1],toe:-1.0},B=body(J,{hips:[.62,.52,.5],waist:.5,chest:.62,hump:[.82,.6,.52],neck:.24,arm:.27,fore:.17,hand:.3,leg:.3},{sleeve:.72,finger:.45,low:'dark'});
 kinds.stoopback={scale:1,belt:false,smooth:1,crisp:55,box:[[-3,-.05,-1.7],[3,7.6,2]],cell:.115,fur:{skin:'#9fa3a4',hole:'#0b0b10',cloth:'#2e3a55',trim:'#c9a45a',dark:'#23262f',hair:'#25232a',boot:'#1c191b',stain:'#17181f',light:'#b0b4b4',pelt:'#9fa3a4'},
  forms:[...B.forms,...[-1,-.5,0,.5,1].map(a=>limb('hips','cloth',[a*.45,3.5,.12-.2*abs(a)],[a*.72,1.6,.32-.35*abs(a)],.32,.24,.25)),...[0,1,2,3].map(i=>ball('chest','trim',[-.16,5.0-.42*i,-.24-.11*(i>1)-.02*i],[.085,.085,.07],.02)),limb('chest','trim',[-.6,5.55,.35],[.6,5.55,.35],.1,.1,.06),limb('chest','dark',[-.52,3.75,.02],[.52,3.75,.02],.5,.5,.05),
   ...face([0,6.2,.8],1,{jaw:.02}),ball('head','dark',[0,6.72,.62],[.6,.24,.6],.06),limb('head','dark',[-.3,6.55,1.2],[.3,6.55,1.2],.09,.09,.06),ball('head','trim',[0,6.76,1.16],[.1,.1,.05],.02)],
  joints:B.joints,above,claws:[],tufts:[],dress:dirty('cloth','dark')};
}
export const stooped=['stooplong','stoopheavy','stoopback'];
const dot=new SphereGeometry(.024,6,5);dot.userData.keep=true;
export function makeStooped(kind,painted){
 const s=wholeBeast(kind,painted,{}),eye=new MeshBasicMaterial({color:'#c3cdbb',fog:true}),spec=kinds[kind],h=spec.forms.filter(f=>f.col==='hole').slice(0,2),J=spec.joints.head,C=kind==='stooplong'?[0,4.75,1.95,1]:kind==='stoopheavy'?[0,4.6,1.85,.92]:[0,6.2,.8,1];
 s.kind=kind;s.root.name=kind;s.eyes=[];for(const d of [-1,1]){const m=new Mesh(dot,eye);m.position.set(d*.2*C[3]-J[0],C[1]+.05*C[3]-J[1],C[2]+.60*C[3]-J[2]);s.bones.head.add(m);s.eyes.push(m)}
 s.last=null;s.cycle=Math.random()*6;s.go=0;s.up=0;s.hit=0;s.was=0;s.seed=Math.random()*9;
 s.free=()=>{s.mesh.geometry.dispose();s.mesh.material.dispose();s.mesh.skeleton.dispose();eye.dispose()};return s
}
// o: move 0..1, wind 0..1 (readying a blow), hurt, open
export function poseStooped(s,o,t){
 const b=s.bones,k=s.kind,dt=s.last===null?0:max(0,min(.1,t-s.last));s.last=t;const go=(v,to,q)=>v+(to-v)*(1-exp(-dt*q)),wind=o.wind||0;
 if(s.was>.55&&wind<.1)s.hit=1;s.was=wind;s.hit=max(0,s.hit-dt*(k==='stoopheavy'?2.2:3.2));
 const still=k==='stoopback',m=sat(o.move||0);s.go=still?(m>.1?1:0):go(s.go,m,7);s.up=go(s.up,ease(wind),12);const w=s.go,u=s.up,h=sin(s.hit*PI),T=t+s.seed;if(w>.02)s.cycle+=dt*w*(k==='stoopheavy'?5.2:still?17:7.4);const c=s.cycle;
 // now and then a twitch runs through them; the watchman stands like a post while you look
 const n=Math.floor(T*.7),tw=(sin(n*91.7)>.35?1:0)*sin(min(1,(T*.7-n)*7)*PI)*(still?.25:1);
 for(const q in b)b[q].rotation.set(0,0,0);
 const sway=still?0:sin(T*1.1);
 s.body.position.y=(k==='stoopheavy'?.12:.09)*abs(sin(c))*w+.35*u*(k==='stoopheavy'?.6:1.5)-.35*h;s.body.rotation.z=.05*sin(c)*w*(still?.4:1.4);
 b.hips.rotation.x=.02*sway-.10*u+.12*h;b.chest.rotation.x=.04*sway+.05*sin(c*2)*w-(k==='stooplong'?.75:.42)*u+.50*h+.12*tw;b.chest.rotation.y=.12*sin(c)*w;
 b.head.rotation.x=(k==='stooplong'?.55:.3)*u-.4*h+.05*sway;b.head.rotation.y=still?.05*sin(T*.3)+.5*tw:.22*sin(T*.63)*(1-w)+.4*tw;b.head.rotation.z=.18*sin(T*.41+1)*(still?.6:1)+.35*tw;
 for(const [q,d] of [['-',-1],['+',1]]){const a=sin(c+(d>0?0:PI)),lift=k==='stoopheavy'?1:.9,inn=k==='stooplong'?.27:k==='stoopheavy'?.16:.32;
  b['upper'+q].rotation.set((still?.5:.34)*a*w*-1-lift*2.05*u+.95*h+.04*sway,0,-d*(inn-.45*u));b['forearm'+q].rotation.set(-(k==='stoopheavy'?.15:.1)-.5*u-.3*max(0,-a)*w+.05*sin(T*1.7+d),0,-d*.1);b['hand'+q].rotation.set(.1+.5*u-.5*h,0,d*.12*sin(T*2.3+d*2));
  const g=still?-a:a;b['thigh'+q].rotation.x=(still?.42:.48)*g*w-.12*u;b['shin'+q].rotation.x=(still?-1:1)*(.62*max(0,cos(c+(d>0?0:PI))*(still?-1:1)))*w+.1*u;b['foot'+q].rotation.x=-.3*g*w}
 if(o.hurt){b.chest.rotation.z=.25*o.hurt*sin(t*30);b.head.rotation.z+=.3*o.hurt}if(o.open>0&&!u&&!h){b.chest.rotation.x+=.18;b.head.rotation.x+=.2}
}
