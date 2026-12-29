// 089 · Old Bracken (V9, the owner's Keep): a stooped giant of twisted roots, half a ship's frame in his back, branches for hair, embers between his ribs, one green leaf when he is quiet.
// Only a look so far; the rules are written apart.
import {Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshLambertMaterial,PointLight,DoubleSide} from 'three';
import {kinds,ball,limb,both} from './half-beast.mjs';
import {wholeBeast} from './whole-beast.mjs';
import {leave} from './sculpted.mjs';
const {sin,cos,PI,max,min,abs,exp,hypot}=Math,sat=v=>max(0,min(1,v)),ease=v=>{v=sat(v);return v*v*(3-2*v)};
// roots wound round a line from a to b
const wound=(bone,a,b,R,r,n,turns,seed=0,col='root')=>{const o=[],N=7,d=a.map((v,i)=>b[i]-v),l=hypot(...d),D=d.map(v=>v/l),U0=abs(D[1])<.8?[D[2],0,-D[0]]:[1,0,0],dot=U0.reduce((q,v,i)=>q+v*D[i],0),U1=U0.map((v,i)=>v-dot*D[i]),ul=hypot(...U1),U=U1.map(v=>v/ul),V=[D[1]*U[2]-D[2]*U[1],D[2]*U[0]-D[0]*U[2],D[0]*U[1]-D[1]*U[0]];
 for(let k=0;k<n;k++){const p=j=>{const u=j/N,g=k/n*2*PI+u*turns*2*PI+seed,q=(R[0]+(R[1]-R[0])*u)*(1+.18*sin(j*1.9+k*2.3));return [0,1,2].map(i=>a[i]+d[i]*u+(U[i]*cos(g)+V[i]*sin(g))*q)};for(let j=0;j<N;j++)o.push(limb(bone,k%3===2?'dark':col,p(j),p(j+1),r[0]+(r[1]-r[0])*j/N,r[0]+(r[1]-r[0])*(j+1)/N,.16))}return o};
kinds.bracken={scale:1,belt:false,crisp:30,box:[[-6.1,-.05,-3.9],[6.1,13.6,4.4]],cell:.2,
 fur:{root:'#6b5140',dark:'#46362e',pale:'#96795a',plank:'#7d6248',hole:'#120b09',pelt:'#6b5140',light:'#96795a'},
 forms:[limb('hips','dark',[0,4.8,-.6],[0,6.2,-.6],.95,.8,.5),...wound('hips',[0,4.3,-.6],[0,6.6,-.5],[1.0,.85],[.32,.3],5,.4),
  // the chest is a cage: ribs of root round an empty, glowing middle
  ...both(s=>[0,1,2,3,4].flatMap(i=>{const y=6.7+i*.72,w=1.35+.22*i-.05*i*i,p=u=>[s*sin(u*PI)*w,y+.35*sin(u*2.2),-.75+(1-cos(u*PI))*1.12+.1*i];return [0,1,2,3,4].map(j=>limb('chest',i%2?'root':'dark',p(j/5.4),p((j+1)/5.4),.2-.02*j,.19-.02*j,.14))})),...wound('chest',[0,6.2,-.95],[0,10.4,-.55],[.38,.5],[.34,.34],4,.7,1),
  ball('chest','root',[0,10.3,.0],[2.2,.8,1.1],.5),...wound('chest',[-2.5,10.2,-.1],[2.5,10.2,-.1],[.62,.62],[.3,.3],4,.9,2),
  limb('head','root',[0,10.3,.7],[0,10.5,2.0],.62,.55,.4),ball('head','root',[0,10.6,2.45],[.78,.95,.82],.35),limb('head','pale',[0,10.95,3.08],[0,10.42,3.34],.15,.21,.12),...both(s=>[limb('head','dark',[s*.15,11.15,3.05],[s*.75,11.25,2.75],.2,.14,.12),ball('head','hole',[s*.34,10.82,3.1],[.23,.2,.24],.05),limb('head','root',[s*.62,10.2,2.75],[s*.95,9.0,2.9],.15,.03,.08),limb('head','dark',[s*.36,9.95,3.0],[s*.62,8.35,3.15],.13,.03,.06),limb('head','root',[s*.12,9.85,3.12],[s*.22,8.75,3.3],.11,.03,.05),limb('head','root',[s*.62,10.75,2.3],[s*1.05,10.2,2.1],.3,.1,.2)]),limb('head','root',[-.62,10.02,2.72],[.62,10.02,2.72],.34,.34,.25),ball('head','hole',[0,10.05,3.12],[.36,.13,.2],.05),
  ...both((s,k)=>[...wound('upper'+k,[s*2.3,10.1,0],[s*3.7,7.1,.3],[.42,.34],[.32,.27],4,.6,s),...wound('fore'+k,[s*3.7,7.1,.3],[s*4.6,3.6,1.1],[.38,.46],[.28,.3],4,.7,s*2),ball('hand'+k,'root',[s*4.65,3.2,1.25],[.62,.6,.62],.3),...[-1.5,-.5,.5,1.5].map((o,i)=>limb('hand'+k,i%2?'dark':'root',[s*4.7+o*.25,2.9,1.45],[s*4.75+o*.62,.95+.25*abs(o),1.9+.25*(1.5-abs(o))],.22,.07,.1)),limb('hand'+k,'pale',[s*4.3,3.1,1.6],[s*3.8,1.9,2.2],.2,.07,.1),
   ...wound('thigh'+k,[s*.8,4.7,-.6],[s*1.5,2.6,.3],[.44,.36],[.36,.3],4,.5,s),...wound('shin'+k,[s*1.5,2.6,.3],[s*1.6,.5,-.3],[.34,.36],[.3,.28],4,.5,s*3),...[-1,0,1,2].map(o=>limb('foot'+k,'dark',[s*1.6,.4,-.2],[s*1.6+o*.55*s,.12,1.4-.3*abs(o)-(o===2?1.9:0)],.32,.08,.2))]),
  // what is left of the ship: keel along the spine, five frames that end in the air
  limb('chest','plank',[0,5.6,-1.5],[0,11.6,-2.1],.24,.18,.06)],
 joints:{hips:[0,5.2,-.6],chest:[0,6.4,-.6],head:[0,10.3,.7],...Object.fromEntries(both((s,k)=>[['upper'+k,[s*2.3,10.1,0]],['fore'+k,[s*3.7,7.1,.3]],['hand'+k,[s*4.6,3.6,1.1]],['thigh'+k,[s*.8,4.7,-.6]],['shin'+k,[s*1.5,2.6,.3]],['foot'+k,[s*1.6,.5,-.3]]]))},
 above:{chest:'hips',head:'chest',...Object.fromEntries(both((s,k)=>[['upper'+k,'chest'],['fore'+k,'upper'+k],['hand'+k,'fore'+k],['thigh'+k,'hips'],['shin'+k,'thigh'+k],['foot'+k,'shin'+k]]))},claws:[],
 tubes:[...both(s=>[0,1,2,3,4].map(i=>{const y=6.6+i*1.15,w=1.7+.35*sin(i*1.2+.6);return {bone:'chest',c:i%2?'#6f573f':'#80664a',pts:[[s*.1,y,-1.7-.1*i,.17],[s*w*.75,y+.15,-2.1-.1*i,.15],[s*w*1.15,y+.75,-2.0-.1*i,.13],[s*w*1.25,y+1.5+.25*sin(i*2.7+s),-1.6-.1*i,.09]]}})),
  // hair: bare branches that stream back as in a storm that isn't there
  ...Array.from({length:13},(_,i)=>{const a=(i/12-.5)*2.6,l=2.2+1.1*abs(sin(i*4.1)),x=sin(a)*.7,y=11.1+cos(a)*.5;return {bone:'head',c:i%2?'#4a3a31':'#5f4a3b',pts:[[x,y,2.4,.15],[x*1.7,y+.75,1.5,.11],[x*2.3+.3*sin(i),y+1.05+.4*sin(i*2),.2,.07],[x*2.6+.5*sin(i*1.3),y+.9+.7*sin(i*2.6),1-l-1.0,.02]]}}),...Array.from({length:9},(_,i)=>{const a=(i/8-.5)*2.4,x=sin(a)*1.3,y=12.0+.5*cos(a)+.3*sin(i*3);return {bone:'head',c:'#4a3a31',pts:[[x,y,1.0,.07],[x*1.3+.2*sin(i*5),y+.6,.3,.045],[x*1.5+.4*sin(i*2),y+.75+.4*sin(i),-.6,.015]]}})],
 tufts:[],dress:()=>null};
function leaf(){const P=[],N=[],K=[],I=[];for(let j=0;j<=6;j++)for(const s of [-1,0,1]){const u=j/6,w=.34*sin(u*PI)**.8*(1-.25*u);P.push(s*w,u*1.15,.10*sin(u*2.4)-(s?0:.06));N.push(s*.4,.1,1);const g=s?1:.75;K.push(.36*g,.72*g,.24*g)}for(let j=0;j<6;j++)for(let k=0;k<2;k++){const a=j*3+k;I.push(a,a+1,a+3,a+1,a+4,a+3)}const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(P,3));g.setAttribute('normal',new Float32BufferAttribute(N,3));g.setAttribute('color',new Float32BufferAttribute(K,3));g.setIndex(I);return new Mesh(g,new MeshLambertMaterial({vertexColors:true,side:DoubleSide,emissive:'#1c3a10'}))}
export function makeBracken(painted){
 const s=wholeBeast('bracken',painted,{}),b=s.bones;s.root.name='Old Bracken';
 // embers: cracked coals in the cage of his chest
 const P=[],N=[],I=[],K=[];for(let i=0;i<46;i++){const a=i*2.4,h=i/45,R=.95*Math.sqrt(1-(h*2-1)**2)*(.55+.45*abs(sin(i*7.7))),x=sin(a)*R,y=.5+h*3.0,z=.55+cos(a)*R*.8,r=.09+.13*abs(sin(i*3.1)),o=P.length/3;for(const [u,v,w] of [[0,1,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1,0]]){P.push(x+u*r,y+v*r*1.3,z+w*r);N.push(u,v,w);const q=v>0?1:.45;K.push(1.7*q,.55*q*q,.08*q)}for(const [u,v,w] of [[0,2,1],[0,3,2],[0,4,3],[0,1,4],[5,1,2],[5,2,3],[5,3,4],[5,4,1]])I.push(o+u,o+v,o+w)}
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(P,3));g.setAttribute('normal',new Float32BufferAttribute(N,3));g.setAttribute('color',new Float32BufferAttribute(K,3));g.setIndex(I);s.coal=new Mesh(g,new MeshLambertMaterial({vertexColors:true,emissive:'#ff5a12',emissiveIntensity:.8}));b.chest.add(s.coal);
 s.light=new PointLight('#ff7a2c',60,16,2);s.light.position.set(0,2.0,1.2);b.chest.add(s.light);
 s.eyes=[-1,1].map(d=>{const m=new Mesh(g.clone(),s.coal.material);m.geometry.setDrawRange(0,24);m.geometry.translate(-P[0],-P[1]+.12,-P[2]);m.scale.setScalar(.5);m.position.set(d*.34,.52,2.52);b.head.add(m);return m});
 s.leaf=leaf();s.leaf.position.set(.75,1.45,1.9);s.leaf.rotation.set(-.5,.5,-.5);b.head.add(s.leaf);s.free=()=>leave(s,s.coal.material,s.leaf.material);s.last=null;s.go=0;s.fire=1;s.cycle=0;return s
}
// cue: {kind:'idle'|'walk'|'root'|'slam', phase 0..1, fire 0..1 (1 burning, 0 put out)}
export function poseBracken(s,t,cue={}){
 const b=s.bones,k=cue.kind||'idle',p=cue.phase||0,dt=s.last===null?0:max(0,min(.1,t-s.last));s.last=t;const go=(v,to,q)=>v+(to-v)*(1-exp(-dt*q));s.go=go(s.go,k==='walk'?1:0,3);s.fire=go(s.fire,cue.fire??1,1.4);s.cycle+=dt*2.3*s.go;const w=s.go,c=s.cycle,f=s.fire,root=k==='root'?ease(p*2.5)*ease((1-p)*3):0,up=k==='slam'?ease(p*2.4)*(1-ease((p-.55)*9)):0,hit=k==='slam'?ease((p-.55)*9)*ease((1-p)*3):0;
 for(const n in b)b[n].rotation.set(0,0,0);
 s.body.position.y=.25*abs(sin(c))*w-.6*root-.5*hit;s.body.rotation.z=.045*sin(c)*w;b.hips.rotation.x=.10+.18*root+.15*hit-.12*up;b.chest.rotation.x=.14+.025*sin(t*.9)+.40*root-.42*up+.45*hit;b.chest.rotation.y=.10*sin(c)*w;
 b.head.rotation.set(-.12+.05*sin(t*.55)+.2*(1-f)-.25*root,.18*sin(t*.31),.07*sin(t*.43));
 for(const [q,d] of [['-',-1],['+',1]]){const a=sin(c+(d>0?0:PI));b['upper'+q].rotation.set(-.35*a*w-.55*root-2.1*up-.35*hit,0,-d*(.12+.12*root-.25*up));b['fore'+q].rotation.set(-.12-.35*root-.4*up,0,-d*.06);b['hand'+q].rotation.set(.15*sin(t*.8+d)+.5*root,0,0);b['thigh'+q].rotation.x=.30*a*w-.12;b['shin'+q].rotation.x=.40*max(0,cos(c+(d>0?0:PI)))*w+.12+.2*root;b['foot'+q].rotation.x=-.2*a*w}
 const fl=f*(.75+.18*sin(t*7.3)+.12*sin(t*12.1+1));s.coal.material.emissiveIntensity=1.1*fl;s.coal.material.color.setScalar(.12+.88*f);s.light.intensity=70*fl;const open=ease(1-f*1.6);s.leaf.scale.setScalar(max(.001,open));s.leaf.rotation.z=-.5+.12*sin(t*1.7)
}
// A root that stands out of the ground: three strands wound to a bent point.
let rootSkins=null;
export function makeRoot(){
 const g=new Group(),mats=rootSkins||=['#6b5140','#4a3a31','#80664a'].map(c=>new MeshLambertMaterial({color:c})),P=[];
 for(let k=0;k<3;k++){const N=9,S=6,pos=[],idx=[];for(let j=0;j<=N;j++){const u=j/N,a=k*2.1+u*4.4,w=.55*(1-u)*(1-u*.4),r=.34*(1-u)**.8+.02,cx=sin(a)*w+u*u*1.5,cz=cos(a)*w,cy=u*5.2-.4;for(let i=0;i<S;i++){const q=i/S*2*PI;pos.push(cx+cos(q)*r,cy+.3*r*sin(q*2),cz+sin(q)*r)}}for(let j=0;j<N;j++)for(let i=0;i<S;i++){const a=j*S+i,b=j*S+(i+1)%S;idx.push(a,a+S,b,b,a+S,b+S)}const q=new BufferGeometry();q.setAttribute('position',new Float32BufferAttribute(pos,3));q.setIndex(idx);q.computeVertexNormals();const m=new Mesh(q,mats[k]);m.castShadow=true;g.add(m);P.push(m)}
 let up=0,last=null;return {group:g,pose(o,t){const dt=last===null?0:max(0,min(.1,t-last));last=t;up+=(1-up)*(1-exp(-dt*11));for(const m of P){m.scale.set(1,up,1);m.rotation.z=.05*sin(t*1.7+o.x)}}}
}
