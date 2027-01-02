// Static, Plumb, Constant and Cornelius Fenn as AJ kept them (AI: Claude; rules by GPT). Each actor: {group, play({kind,t,...}, now), free}.
import {T,PI,sin,cos,abs,lerp,mat,lit,body,put,ell,box,rod,line,cloth,sleeves,coat,rope,glowLine,halo,TORSO} from './kept-kit.mjs';
import {clamp,mover,pack,free} from './kept-moves.mjs';
function speck(p,m,x,y,z,a,b,c){const q=put(p,new T.OctahedronGeometry(1,0),m,x,y,z);q.scale.set(a,b,c);return q}
function statik(){
 const A=body({seed:24,kind:'slender',arm:'#7b7d80',face:{pale:1,tone:'#a9a9a6',gaunt:.62,old:.8,flat:'#a3a3a0',stern:.5,brow:'#77787a',eye:'#dfe9ee',ink:'#3f4246'},skin:'#b7b6b2',hair:'#8f9091',iris:'#b9c0c4',shirt:'#8d8e8f',legs:'#5c5e61',boots:'#4a4b4e',cuffs:'#77787a'});
 const c=mat('#7b7d80',.98),d=mat('#5d5f63',.98),dust=mat('#c9c6bd',1);
 coat(A,c,{open:.10,hem:.16,flare:1.12,fold:.0,tail:.1,flutes:6});sleeves(A,c,{top:.27,mid:.235,end:.25,fold:0,cuff:d});
 // stiff folds that never move: cut like stone
 for(let i=0;i<15;i++){const a=.35+i*(2*PI-.7)/14;rod(A.on.hips,d,[sin(a)*.68,3.3,cos(a)*.51],[sin(a)*1.13,.18,cos(a)*.95-.15],.012,.004)}
 cloth(A.on.chest,d,[[5.62,.42,.40,-.10],[5.3,.40,.36,-.05],[5.0,.50,.36,0],[4.86,.64,.42,0]],.62,2*PI-.62,{seg:40});
 for(let i=0;i<7;i++)ell(A.on[i<4?'chest':'hips'],mat('#46484c',.5,.3),.07,4.6-i*.38+(i>3?-.05:0),i<4?.515-.035*i:.47+.09*(i-3),.036,.036,.022);
 // dust that has lain on him for years
 for(const s of [-1,1])for(let i=0;i<150;i++){const x=.30+.62*((i*.618)%1),z=.27*sin(i*5.3);speck(A.on.chest,dust,s*x,4.975-.30*(x-.3)**2+.018*sin(i*2),z*.95,.035+.02*abs(sin(i)),.014,.035)}
 for(let i=0;i<60;i++){const a=i*2.4,r=.36*((i*.618)%1)**.5;speck(A.on.head,dust,sin(a)*r,6.30-.5*r*r,cos(a)*r-.05,.03,.012,.03)}
 return A}

function plumbBob(p,h){const lead=mat('#6d747c',.35,.5),g=new T.Group();const pts=[[0,-.62],[.05,-.5],[.27,-.12],[.31,.1],[.29,.26],[.16,.34],[.10,.44],[0,.46]].map(q=>new T.Vector2(...q));put(g,new T.LatheGeometry(pts,24),lead);put(g,new T.TorusGeometry(.09,.028,8,16),lead,0,.52,0);rod(g,mat('#f2efe6',.9),[0,.6,0],[0,.6+h,0],.018);p.add(g);return g}
function plumb(){
 const A=body({seed:24,arm:'#5b6168',face:{stern:1,flat:'#c08c6b',old:.75,gaunt:.35,brow:'#4b4540',eye:'#9fb2bf'},kind:'broad',skin:'#c79372',hair:'#59524c',iris:'#5b6670',shirt:'#d8d2c4',legs:'#4a4a4e',boots:'#38322f',cuffs:'#c79372'});
 A.g.scale.multiplyScalar(1.28);
 const ap=mat('#8a6f50',.9),st=mat('#6b5339',.9),coatm=mat('#5b6168',.95),dk=mat('#41464c',.95),chalk=mat('#f4f2ea',1),brass=mat('#c49a4a',.35,.5);
 // square-cut mason's coat
 cloth(A.on.chest,coatm,[[5.0,.52,.35,0],[4.95,.92,.44,0],[4.75,.98,.52,.02],[4.2,.94,.56,.03],[3.42,.92,.58,0]],.55,2*PI-.55,{seg:60});
 cloth(A.on.hips,coatm,[[3.55,.92,.58,0],[2.5,.96,.62,-.02],[1.75,.98,.64,-.03]],.6,2*PI-.6,{seg:60});
 sleeves(A,coatm,{top:.37,mid:.33,end:.33,fold:.005,cuff:dk,low:3.45});
 for(const s of [-1,1]){box(A.on.chest,dk,s*.78,4.98,0,.52,.10,.78);line(A.on.chest,dk,[[s*.5,4.95,.32],[s*.52,4.4,.52],[s*.5,3.5,.52]],.04)}
 cloth(A.on.chest,ap,[[4.62,.42,.55,.06],[4.2,.66,.60,.04],[3.5,.70,.62,.02]],-.62,.62,{seg:30});cloth(A.on.hips,ap,[[3.55,.74,.62,.02],[2.4,.80,.68,.02],[1.35,.84,.72,0]],-.66,.66,{seg:30});
 for(const s of [-1,1])line(A.on.chest,st,[[s*.30,4.6,.58],[s*.40,4.95,.36],[s*.38,5.02,0]],.045);
 cloth(A.on.hips,st,[[3.52,.97,.66,0],[3.30,.98,.67,0]],-PI,PI);box(A.on.hips,brass,0,3.41,.69,.26,.24,.05);
 // set square and folding rule on the belt
 box(A.on.hips,brass,-.80,2.95,.50,.07,.85,.03);box(A.on.hips,brass,-.60,2.56,.55,.45,.07,.03);for(let i=0;i<4;i++)box(A.on.hips,mat('#e0c078',.7),.70+.055*i,2.95,.52-.02*i,.045,.85,.03);
 // chalked gloves
 for(const s of [-1,1]){const k=s<0?'-':'+',H=A.on['hand'+k];ell(H,chalk,s*1.05,2.86,.15,.15,.21,.22);for(let j=0;j<4;j++)ell(H,chalk,s*1.01,2.62,.285-.082*j,.062,.17,.055);ell(H,chalk,s*.97,2.80,.33,.07,.14,.075);cloth(A.on['forearm'+k],mat('#ddd8ca',1),[[3.42,.24,.25,.06,0,s*1.02],[3.0,.17,.2,.125,0,s*1.035]],-PI,PI,{seg:20})}
  // jaw and brow like a cut block
 const sk=mat('#c79372',.8);box(A.on.head,mat('#4b4540',.95),0,6.20,-.03,1.02,.36,1.04);box(A.on.head,mat('#3a3531',.95),0,6.05,.0,1.08,.09,1.12);
 return A}

function constant(age=0){
 const A=body({female:true,elder:age===2,seed:22,face:[{eye:'#63b57a'},{eye:'#63b57a',old:.75,gaunt:.4},{eye:'#63b57a',old:1.5,gaunt:1.1,stern:.6,brow:'#d9d6d0'}][age],skin:['#f3c8a8','#e8b999','#dcb39a'][age],hair:['#c98b3e','#a79a86','#f2f0ec'][age],iris:'#5a9a6a',shirt:'#f6d34a',legs:'#f3c8a8',boots:'#f7efe0',cuffs:['#f3c8a8','#e8b999','#dcb39a'][age],belt:'#fff4d6'});
 const y=mat(['#ffd84a','#e9bd3a','#c79c30'][age],.9,0,.09),w=mat('#fff6df',.9,0,.06),petal=mat('#ff8f9c',.7,0,.15);
 cloth(A.on.chest,y,[[4.86,.50,.36,.0],[4.70,.70,.46,.02],[4.45,.69,.52,.05],[4.1,.60,.46,.03],[3.75,.545,.41,0],[3.5,.60,.46,0]],-PI,PI,{seg:60});
 cloth(A.on.hips,y,[[3.6,.57,.43,0,.006],[3.2,.75,.58,0,.03],[2.4,1.05,.9,0,.06],[1.45,1.32,1.16,0,.085]],-PI,PI,{seg:120,flutes:15});
 cloth(A.on.hips,w,[[1.56,1.27,1.11,0,.08],[1.32,1.32,1.17,0,.085]],-PI,PI,{seg:120,flutes:15});
 cloth(A.on.hips,w,[[3.66,.575,.445,0],[3.48,.62,.49,0]],-PI,PI);for(const s of [-1,1]){const q=ell(A.on.hips,w,s*.24,3.55,-.56,.24,.13,.07);q.rotation.z=s*.3;rod(A.on.hips,w,[s*.05,3.5,-.56],[s*.25,2.6,-.85],.05,.09)}
 for(const s of [-1,1]){const k=s<0?'-':'+';cloth(A.on['upper'+k],y,[[4.98,.10,.12,0,0,s*.60],[4.9,.26,.28,0,.01,s*.70],[4.68,.34,.34,0,.03,s*.80],[4.40,.27,.27,-.02,.02,s*.86]],-PI,PI,{seg:36,flutes:7});cloth(A.on['upper'+k],w,[[4.43,.28,.28,-.02,.02,s*.86],[4.36,.27,.27,-.02,.02,s*.87]],-PI,PI,{seg:36,flutes:7})}
 cloth(A.on.chest,w,[[5.13,.34,.32,0,.006],[4.97,.56,.42,.01,.01],[4.80,.72,.535,.03,.02]],-PI,PI,{seg:80,flutes:12});
 const f=new T.Group(),n=[10,0,0][age];for(let i=0;i<n;i++){const a=i/10*2*PI,e=ell(f,petal,cos(a)*.115,sin(a)*.115,0,.085,.042,.018);e.rotation.z=a}ell(f,mat('#ffcf3f',.8,0,.2),0,0,.02,.055,.055,.04);rod(f,mat('#5b8a3c'),[0,0,-.01],[-.08,-.24,-.06],.014);f.position.set(.42,5.83,.20);f.rotation.y=.75;A.on.head.add(f);
 return A}

function fenn(){
 const A=body({seed:24,arm:'#191b21',face:{dark:'#0c1210'},kind:'slender',skin:'#4b5550',hair:'#15181a',iris:'#5dff8a',shirt:'#d9dcd2',legs:'#17191d',boots:'#101215',cuffs:'#17191d',belt:'#17191d'});
 const b=mat('#191b21',.82),gr=mat('#35d86a',.7,0,.22),cap=mat('#23262c',.95),wd=mat('#4a2c1c',.5);
 cloth(A.on.chest,b,TORSO.map(([y,w,d,z])=>[y,w,d,z]),.50,2*PI-.50,{seg:60});cloth(A.on.chest,mat('#2c5a40',.8),[[4.75,.60,.46,.02],[4.2,.62,.48,.03],[3.5,.60,.46,0]],-.62,.62,{seg:30});
 for(let i=0;i<4;i++)ell(A.on.chest,mat('#d9dcc0',.3,.5),0,4.45-i*.26,.52-.02*i,.028);
 for(const s of [-1,1]){cloth(A.on.chest,gr,[[4.98,.50,.34,0],[4.6,.70,.51,.045],[4.0,.62,.47,.03]],s*.42,s*.62,{seg:8});
  // tails, black outside and bright green inside
  for(const [m,o] of [[b,0],[gr,-.028]])cloth(A.on.hips,m,[[3.6,.63+o,.47+o,0],[3.1,.74+o,.60+o,-.02,.01],[2.0,.86+o,.78+o,-.12,.02],[.72,.95+o,.95+o,-.30,.03]],s>0?1.55:PI+.10,s>0?PI-.10:2*PI-1.55,{seg:40})}
 cloth(A.on.hips,b,[[3.62,.64,.47,0],[3.35,.69,.52,0]],.5,2*PI-.5,{seg:60});
 sleeves(A,b,{top:.28,mid:.24,end:.23,fold:.006,cuff:gr});
 line(A.on.chest,gr,[[-.17,4.98,.36],[0,4.90,.44],[.17,4.98,.36]],.06);
 const H=A.on.head;const c=ell(H,cap,0,6.17,-.02,.56,.20,.57);c.rotation.x=.08;const v=ell(H,cap,0,6.10,.42,.38,.045,.30);v.rotation.x=.22;ell(H,cap,0,6.36,-.02,.06,.03,.06);
 // the face is only shadow with two green points
 for(const s of [-1,1])halo(H,'#38ff7c',s*.155,5.72,.50,.13,.6);
 // long pipe
 line(H,wd,[[.10,5.44,.42],[.16,5.30,.80],[.24,5.10,1.25],[.28,5.04,1.45]],.024);const p=put(H,new T.CylinderGeometry(.095,.07,.20,14),wd,.29,5.12,1.50);const e=new T.Mesh(new T.CircleGeometry(.075,14),lit('#6dffa0'));e.rotation.x=-PI/2;e.position.set(.29,5.225,1.50);H.add(e);halo(H,'#38ff7c',.29,5.25,1.5,.25,.8);
 return A}
function smoke(S,txt,x,y,z,w,o=.9,rot=0){const k=document.createElement('canvas');k.width=512;k.height=128;const g=k.getContext('2d');g.font='italic 74px Georgia, "DejaVu Serif", serif';g.textAlign='center';g.fillStyle='#c9ffd8';g.shadowColor='#4dff8c';g.shadowBlur=22;for(let i=0;i<3;i++){g.globalAlpha=.42;g.fillText(txt,256+i*4-4,84-i*4)}g.globalAlpha=1;const s=new T.Mesh(new T.PlaneGeometry(w,w/4,20,2),new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide})),p=s.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+.14*sin(p.getX(i)*2.4+x));s.position.set(x,y,z);s.rotation.z=rot;S.add(s)}

const legs={'thigh-':[-.20,0,-.12],'shin-':[.26,0,0],'thigh+':[.12,0,.14],'shin+':[.14,0,0]};
const lunge={'thigh-':[-.42,0,-.1],'shin-':[.46,0,0],'thigh+':[.34,0,.14],'shin+':[.10,0,0],y:-.13};
const kneel={chest:[.42,0,0],head:[.34,0,0],'upper-':[-.35,0,-.1],'forearm-':[-.7,0,.2],'upper+':[-.35,0,.1],'forearm+':[-.7,0,-.2],'thigh+':[-.08,0,.1],'shin+':[1.62,0,0],'thigh-':[-.08,0,-.1],'shin-':[1.62,0,0],'foot-':[.5,0,0],'foot+':[.5,0,0],y:-1.42};
function actor(A,size,poses,{quick=[],keep=[],first='stand',more}={}){const root=new T.Group(),move=mover(A);root.add(A.root);pack(root,A.grips.map(g=>g[0]).concat(keep));let last=null;
 return {group:root,play(c={},now=0){const dt=last===null?.033:Math.max(0,now-last);last=now;const k=poses[c.kind]?c.kind:first;move(poses[k],dt,quick.includes(k)?26:9);root.scale.setScalar(size*Math.max(.001,c.whole??1));more?.(c,now,dt,root)},free:free(root)}}
// ---- Static: he stands. He is simply somewhere else when you look again.
export function makeStatic(){const A=statik(),ring=halo(A.root,'#dfe9ee',0,3.4,0,4.4,0);
 return actor(A,1.28,{stand:{'upper-':[0,0,-.02],'upper+':[0,0,.02]},step:{'upper-':[0,0,-.02],'upper+':[0,0,.02]},
  touchTell:{chest:[0,-.25,0],head:[0,.22,0],'upper-':[0,0,-.02],'upper+':[-.75,0,.10],'forearm+':[-1.55,0,0]},touch:{chest:[.10,.30,0],head:[0,-.25,0],'upper-':[0,0,-.02],'upper+':[-1.50,0,.02],'forearm+':[-.05,0,0]},
  hushTell:{head:[-.12,0,0],'upper-':[-2.3,0,-.55],'forearm-':[-.30,0,0],'upper+':[-2.3,0,.55],'forearm+':[-.30,0,0]},hush:{head:[.18,0,0],'upper-':[-1.15,0,-.62],'forearm-':[-.05,0,0],'upper+':[-1.15,0,.62],'forearm+':[-.05,0,0]},
  shaken:{chest:[-.20,.25,.10],head:[-.15,-.5,.1],'upper-':[-1.2,0,-.3],'forearm-':[-1.6,0,0],'upper+':[-.5,0,.8],'forearm+':[-.7,0,0],...legs,y:-.08},kneel,soft:{head:[-.22,.3,.06],'upper-':[.02,0,-.06],'upper+':[-.95,0,.12],'forearm+':[-.9,0,0]}},
  {quick:['touch','hush','step'],more:(c,now)=>{ring.material.opacity=c.kind?.endsWith('Tell')?.32*clamp(c.t||0):c.kind==='hush'?.4:0}})}
function bird(p,x,y,z,c='#dfe3e6'){const g=new T.Group(),m=mat(c,.9);ell(g,m,0,0,0,.15,.14,.34);ell(g,m,0,.09,.33,.10,.10,.12);const b=put(g,new T.ConeGeometry(.035,.15,6),mat('#d8973a',.7),0,.08,.49);b.rotation.x=PI/2;
 const wings=[-1,1].map(s=>{const h=new T.Group(),w=put(h,new T.PlaneGeometry(1.05,.38,6,1),m,s*.5,0,0),q=w.geometry.attributes.position;for(let i=0;i<q.count;i++){const u=(q.getX(i)*s+.5);q.setY(i,q.getY(i)*(1-.7*u*u)-.12*u)}w.rotation.x=-PI/2;g.add(h);return [h,s]});g.position.set(x,y,z);p.add(g);return {g,wings}}
export function makeStillThing(what){const g=new T.Group(),stone=mat('#8b8f93',.9),iron=mat('#59626b',.5,.5),brass=mat('#b99a5c',.35,.55);let tick;
 if(what==='bird'){const flock=[0,1,2,3,4].map(i=>{const b=bird(g,1.5*sin(i*2.5),4.2+.8*i,1.5*cos(i*2.5),i%2?'#eef1f2':'#cfd6da');b.g.scale.setScalar(1.7);b.g.rotation.y=i*1.3;return b});tick=(f,now)=>flock.forEach((b,i)=>{const a=i*1.3+f*now*1.1;if(f>0){b.g.position.set(3.4*sin(a),4.2+.8*i+f*2+.3*sin(now*3+i),3.4*cos(a));b.g.rotation.y=a+PI/2}for(const [h,s] of b.wings)h.rotation.z=s*(.35+f*.6*sin(now*13+i))})}
 else if(what==='bell'){for(const s of [-1,1])rod(g,stone,[s*1.5,0,0],[s*1.3,6.2,0],.22);rod(g,stone,[-1.6,6.2,0],[1.6,6.2,0],.20);const h=new T.Group();h.position.y=6.1;put(h,new T.LatheGeometry([[0,-.5],[.35,-.55],[.5,-.9],[.58,-1.5],[.85,-2],[.95,-2.1]].map(q=>new T.Vector2(...q)),24),brass);rod(h,iron,[0,-.5,0],[0,-2.2,0],.05);ell(h,iron,0,-2.25,0,.16,.2,.16);g.add(h);tick=(f,now)=>{h.rotation.x=f?.55*f*sin(now*3.1):.42}}
 else{rod(g,iron,[0,0,0],[0,6.4,0],.13,.08);const h=new T.Group();h.position.y=6.5;rod(h,iron,[0,0,-1.5],[0,0,1.5],.06);const t=put(h,new T.ConeGeometry(.3,.8,4),brass,0,0,1.8);t.rotation.x=PI/2;box(h,brass,0,.05,-1.4,.05,.9,.8);g.add(h);for(const a of [0,PI/2])rod(g,iron,[-.8*cos(a),5.6,-.8*sin(a)],[.8*cos(a),5.6,.8*sin(a)],.04);tick=(f,now)=>{h.rotation.y=.9+f*now*2.4}}
 const hush=halo(g,'#dfe9ee',0,5,0,3,.22);return {group:g,pose(o){const f=clamp(o.free||0);tick(f,o.now||0);hush.material.opacity=.22*(1-f)},free:free(g)}}
// ---- Plumb: a wall of a man, and a lead weight that draws the line.
export function makePlumb(){const A=plumb(),bob=plumbBob(new T.Group(),.01),string=rod(new T.Group(),mat('#f2efe6',.9),[0,0,0],[0,1,0],.022),far=new T.Group();A.root.add(far);far.add(bob,string);const h=new T.Vector3(),w=new T.Vector3(),v=new T.Vector3(),up=new T.Vector3(0,1,0),at=new T.Vector3(1,1.5,.3);bob.scale.setScalar(1.3);
 const sw={'upper-':[.2,0,-.35],'forearm-':[-.6,0,0],'upper+':[-2.6,0,.35],'forearm+':[-.35,0,0],...legs};
 return actor(A,1.2,{stand:{'upper-':[.02,0,-.12],'forearm-':[-.15,0,0],'upper+':[-.45,0,.12],'forearm+':[-.55,0,0],...legs},swingTell:sw,cageTell:{...sw,'upper-':[-2.4,0,-.5],head:[-.1,0,0]},
  line:{...lunge,chest:[.25,-.35,0],head:[-.15,.3,0],'upper+':[-1.35,0,-.25],'forearm+':[-.05,0,0],'upper-':[.5,0,-.4],'forearm-':[-.5,0,0]},cage:{chest:[.40,0,0],head:[-.2,0,0],'upper+':[-1.3,0,.6],'upper-':[-1.3,0,-.6],...legs,y:-.2},
  throwTell:{chest:[0,-.75,0],head:[0,.7,0],'upper+':[.75,0,.5],'forearm+':[-1.0,0,0],'upper-':[-1.1,0,.2],'forearm-':[-.4,0,0],...legs,y:-.25},throw:{...lunge,chest:[.35,.55,0],head:[-.2,-.5,0],'upper+':[-1.15,0,-.35],'forearm+':[0,0,0],'upper-':[.6,0,-.5]},
  open:{chest:[.35,.2,0],head:[.35,0,0],'upper-':[-.2,0,-.3],'upper+':[-.35,0,.3],'forearm+':[-.2,0,0],...legs,y:-.2},kneel},{quick:['line','throw','cage'],keep:[far,bob,string],more:(c,now,dt)=>{A.root.updateMatrixWorld(true);A.B['hand+'].localToWorld(h.set(0,-.4,.1));A.root.worldToLocal(h);const k=c.kind,s=k==='swingTell'||k==='cageTell',a=now*9;
   if(s)w.set(h.x+2.1*sin(a),h.y+.9,h.z+2.1*cos(a));else if(k==='throwTell')w.set(h.x+.9*sin(a),h.y+.2,h.z-.9+.6*cos(a));else if(k==='line'||k==='throw')w.set(h.x-.3,h.y-.5,h.z+5.2);else w.set(h.x+.1*sin(now*1.3),Math.max(.6,h.y-1.5),h.z+.1);
   if(c.weight)at.set(c.weight.x,c.weight.y,c.weight.z);else at.lerp(w,s?1:1-Math.exp(-dt*(k==='line'||k==='throw'?24:7)));bob.position.copy(at);v.copy(h).sub(at);const L=v.length();bob.quaternion.setFromUnitVectors(up,v.normalize());string.position.copy(at).lerp(h,.5);string.scale.y=Math.max(.01,L);string.quaternion.copy(bob.quaternion)}})}
export function makeTrueline(){const g=new T.Group(),m=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}),core=new T.MeshBasicMaterial({color:'#ffffff'}),sheet=put(g,new T.PlaneGeometry(1,7),m('#bfe3ff',.14),0,3.5,0),lines=[0,1,2].map(i=>put(g,new T.BoxGeometry(1,.06,.06),core,0,[.12,3.4,7][i],0)),glow=lines.map(l=>put(g,new T.BoxGeometry(1,.34,.34),m('#9fd2ff',.34),0,l.position.y,0)),ends=[-1,1].map(s=>put(g,new T.BoxGeometry(.06,7,.06),core,s,3.5,0));
 return {group:g,pose(o){const L=Math.max(.1,o.len||10),a=clamp(o.age||0),fall=a>.9?(1-a)*10:1,grow=Math.min(1,a*14+.05);for(const q of [sheet,...lines,...glow])q.scale.x=L*grow;ends.forEach((e,i)=>{e.position.x=(i?1:-1)*L*grow/2;e.visible=!o.flat});sheet.visible=!o.flat;[...lines,...glow].forEach((q,i)=>{const n=i%3;q.visible=!o.flat||n===0;q.position.y=o.flat?1.25:[.12,3.4,7][n]*fall});sheet.scale.y=fall;sheet.position.y=3.5*fall;sheet.material.opacity=.14*fall},free:free(g)}}
// ---- Constant: the same day, the same dress. Three ages of her stand ready; only one is shown.
export function makeConstant(){const root=new T.Group(),S=[null,null,null];let last=null;const light=[0,1,2].map(i=>{const g=new T.Group();root.add(g);const pts=[];for(let j=0;j<=40;j++){const t=j/40*2*PI;pts.push([(1.5+.28*i)*sin(t),.16*sin(2*t+i),(1.5+.28*i)*cos(t)])}glowLine(g,'#ffe27a',pts,.02,.75);return g});
 const hand={'upper-':[-.5,0,-.7],'forearm-':[-.5,0,0]},poses=old=>{const b=old===2?{hips:[.18,0,0],chest:[.34,0,0],head:[-.32,0,0]}:{},p=(o,keep)=>({...legs,...b,...o});return {stand:p({'upper-':[.02,0,-.30],'forearm-':[-.3,0,.1],'upper+':[.02,0,.30],'forearm+':[-.3,0,-.1]}),
  touchTell:p({'upper+':[.3,0,.7],'forearm+':[-1.2,0,0],...hand}),touch:{...lunge,...b,chest:[.15,.35,0],head:[-.05,-.3,0],'upper+':[-1.45,0,0],'forearm+':[-.05,0,0],'upper-':[.4,0,-.5]},
  backTell:p({'upper-':[-1.2,0,-.55],'upper+':[-1.2,0,.55],'forearm-':[-.9,0,0],'forearm+':[-.9,0,0]}),back:p({'upper-':[-1.3,0,.3],'upper+':[-1.3,0,-.3],'forearm-':[-.9,0,.4],'forearm+':[-.9,0,-.4]}),
  giveTell:p({'upper+':[-1.9,0,.5],'forearm+':[-.9,0,0],'upper-':[.1,0,-.4]}),give:{...lunge,...b,chest:[.25,0,0],'upper-':[-1.5,0,.1],'upper+':[-1.5,0,-.1]},
  floorTell:p({'upper-':[-2.5,0,-.4],'upper+':[-2.5,0,.4]}),floor:{chest:[.75,0,0],head:[-.5,0,0],'thigh-':[-.1,0,-.1],'shin-':[1.62,0,0],'thigh+':[-.1,0,.1],'shin+':[1.62,0,0],'upper-':[-.7,0,0],'upper+':[-.7,0,0],y:-1.42},
  undo:p({head:[0,0,.16],'upper-':[-.9,0,-.7],'forearm-':[-.9,0,0],'upper+':[-.9,0,.7],'forearm+':[-.9,0,0]}),heal:p({'upper+':[-1.1,0,.5],'forearm+':[-.3,0,0]}),spent:kneel}};
 const make=i=>{const A=constant(i),petals=[];if(!i){const f=A.on.head.children.at(-1);f.children.slice(0,10).forEach(p=>petals.push(p))}const a=actor(A,1.22,poses(i),{quick:['touch','give','back','undo','floor'],keep:petals});a.petals=petals;a.glass=null;root.add(a.group);return a};
 return {group:root,play(c={},now=0){const i=Math.max(0,Math.min(2,c.age|0));S[i]||=make(i);S.forEach((a,j)=>{if(a)a.group.visible=j===i});S[i].petals.forEach((p,n)=>p.visible=n<(c.petals??10));S[i].play(c,now);
   const k=c.kind||'',on=k==='undo'||k.startsWith('back')||k.startsWith('floor')||k==='heal';light.forEach((g,j)=>{g.visible=on;g.position.y=(i===2?4.2:3.4)+.6*j;g.rotation.y=-now*(2.4+j);g.scale.setScalar(1.15+.25*sin(now*4+j)*(.2))});
   if(c.echo&&!S[i].glass){S[i].glass=1;S[i].group.traverse(o=>{if(o.isMesh){o.material=[].concat(o.material).map(m=>{const q=m.clone();q.transparent=true;q.opacity=.45;q.emissive?.set('#ffe27a');q.emissiveIntensity=.3;return q});if(o.material.length===1)o.material=o.material[0]}})}},free(){S.forEach(a=>a?.free());free(root)()}}}
export function makeOldArrow(){const g=new T.Group(),w=mat('#6b5339',.9),f=mat('#a53b34',.9),i=mat('#4b5258',.5,.5),n=[];for(let k=0;k<9;k++){const a=new T.Group(),r=k?1.3+.9*(k%3):0,b=k*2.4;rod(a,w,[0,0,0],[0,2.6,0],.05);put(a,new T.ConeGeometry(.11,.42,5),i,0,2.8,0);for(const s of [0,PI/2]){const q=box(a,f,0,.35,0,.34,.6,.02);q.rotation.y=s}a.position.set(r*sin(b),0,r*cos(b));a.rotation.set(.16*sin(k*3),0,.16*cos(k*5));pack(a);g.add(a);n.push(a)}return {group:g,pose(o){const t=clamp(o.t||0);n.forEach((a,k)=>a.position.y=-3.2+(t<.7?.55*t/.7:.55+(t-.7)*26)+.1*sin(k*4))},free:free(g)}}
// ---- Cornelius Fenn: a good coat, a long pipe, two green points.
export function makeFenn(){const A=fenn();return actor(A,1.12,{watch:{'upper-':[.02,0,-.08],'forearm-':[-.15,0,0],'upper+':[-.45,0,.05],'forearm+':[-1.55,0,-.35],...legs},smokeTell:{chest:[-.12,0,0],head:[-.20,0,0],'upper+':[-.95,0,0],'forearm+':[-1.5,0,-.4],'upper-':[.1,0,-.2],...legs},
  smoke:{chest:[.16,0,0],head:[.12,0,0],'upper+':[-.95,0,.35],'forearm+':[-.7,0,0],'upper-':[-.95,0,-.35],'forearm-':[-.4,0,0],...legs},reach:{...lunge,y:-.2,chest:[.2,0,0],'upper-':[-1.4,0,0],'forearm-':[-.15,0,0],'upper+':[.1,0,.2]},small:{hips:[.1,0,0],chest:[.35,0,0],head:[.45,0,0],'upper-':[-.25,0,.05],'forearm-':[-1.0,0,.35],'upper+':[-.25,0,-.05],'forearm+':[-1.0,0,-.35],'thigh-':[-.2,0,0],'shin-':[.35,0,0],'thigh+':[-.2,0,0],'shin+':[.35,0,0],y:-.1}},{first:'watch',quick:['smoke']})}
function letters(text,ink,glow,w=512,h=128){const k=document.createElement('canvas');k.width=w;k.height=h;const g=k.getContext('2d');g.font='italic 74px Georgia,"DejaVu Serif",serif';g.textAlign='center';g.fillStyle=ink;g.shadowColor=glow;g.shadowBlur=22;for(let i=0;i<3;i++){g.globalAlpha=.42;g.fillText(text,w/2+i*4-4,h*.66-i*4,w-30)}const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;return t}
export function makeNameSmoke(text){const g=new T.Group(),s=new T.Sprite(new T.SpriteMaterial({map:letters(text||'','#c9ffd8','#4dff8c'),transparent:true,depthWrite:false})),puffs=[0,1,2].map(i=>halo(g,'#38ff7c',1.6*(i-1),4.2,0,2.4,.16));s.scale.set(6,1.5,1);g.add(s);
 return {group:g,pose(o){const n=o.now||0;s.position.y=4.4+.25*sin(n*1.3);s.material.rotation=.07*sin(n*.9);s.material.opacity=.9*(o.fade??1);puffs.forEach((q,i)=>q.position.y=4.2+.4*sin(n*1.4+i*2))},free:free(g)}}
export function makeNamePaper(){const g=new T.Group(),k=document.createElement('canvas');k.width=160;k.height=210;const c=k.getContext('2d');c.fillStyle='#efe7c8';c.fillRect(0,0,160,210);c.strokeStyle='#4a4436';c.lineWidth=3;for(let i=0;i<9;i++){c.beginPath();c.moveTo(18,26+i*14);c.lineTo(142-(i*23)%50,26+i*14);c.stroke()}c.strokeStyle='#0c7a38';c.lineWidth=4;c.beginPath();c.moveTo(24,182);for(let i=0;i<22;i++)c.lineTo(24+i*5,182-10*abs(sin(i*1.7)));c.stroke();const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;
 const p=put(g,new T.PlaneGeometry(1.5,2,8,10),new T.MeshLambertMaterial({map:t,side:T.DoubleSide,emissive:'#3b4a3c',emissiveIntensity:.35}),0,2.6,0),a=halo(g,'#38ff7c',0,2.6,0,1.7,.3),fire=halo(g,'#ff9a3c',0,2.4,.1,1.6,0),q=p.geometry.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,.16*sin(q.getY(i)*2)+.1*q.getX(i)**2);p.geometry.computeVertexNormals();
 return {group:g,pose(o){const b=clamp(o.burn||0),n=o.now||0;p.rotation.y=n*.7;p.position.y=2.6+.15*sin(n*1.7)+b*1.5;p.scale.setScalar(Math.max(.001,1-b));p.material.color.setScalar(1-.8*b);a.material.opacity=.3*(1-b);fire.material.opacity=b>0&&b<1?.8:0;fire.position.y=p.position.y},free:free(g)}}
