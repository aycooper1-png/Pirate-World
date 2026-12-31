// 084 · Whole animals from the same soft forms as the half ones, on a skeleton of their own: four legs with three joints each, a back that bends, neck, head, tail.
// The stag's gallop follows the owner's references: 0.6 s a stride, hind legs push, forelegs reach one after the other, all feet gather under the belly in the air.
import {Group,Bone,Skeleton,SkinnedMesh,BufferGeometry,Float32BufferAttribute,Uint16BufferAttribute,Matrix4,PointLight,Vector3} from 'three';
import {kinds,ball,limb,both,form,skinOf} from './half-beast.mjs';
import {featherWings} from './feather-wing.mjs';
import {beat,ease} from './beast-performance.js';
const {sin,cos,PI,max,min,abs}=Math,TAU=2*PI,sat=v=>max(0,min(1,v));
const legs=both((s,k)=>[
 // foreleg
 ball('fore'+k,'pelt',[s*.92,5.0,2.0],[.62,1.15,.85],.6),limb('fore'+k,'pelt',[s*.92,4.5,2.05],[s*.9,3.0,2.15],.5,.33,.3),limb('fshin'+k,'pelt',[s*.9,2.95,2.16],[s*.9,1.7,2.1],.33,.2,.15),limb('fshin'+k,'dark',[s*.9,1.7,2.1],[s*.9,.95,2.08],.21,.19,.12),ball('fshin'+k,'dark',[s*.9,2.85,2.24],[.3,.32,.32],.1),
 ball('fhoof'+k,'mane',[s*.9,.85,2.06],[.26,.24,.27],.1),limb('fhoof'+k,'dark',[s*.9,.8,2.08],[s*.9,.4,2.26],.2,.22,.1),...[-.13,.13].map(o=>limb('fhoof'+k,'web',[s*.9+o,.3,2.2],[s*.9+o,.17,2.5],.2,.14,.05)),
 // hind leg: thigh forward and down, shank back to the hock, cannon down
 ball('thigh'+k,'pelt',[s*.86,5.0,-2.55],[.72,1.35,1.12],.6),limb('thigh'+k,'pelt',[s*.92,4.6,-2.3],[s*.94,3.7,-2.0],.72,.5,.4),limb('shank'+k,'pelt',[s*.94,3.65,-2.0],[s*.92,2.35,-3.15],.48,.27,.25),limb('cannon'+k,'pelt',[s*.92,2.3,-3.18],[s*.92,1.5,-3.05],.27,.2,.12),limb('cannon'+k,'dark',[s*.92,1.5,-3.05],[s*.92,.9,-2.96],.2,.19,.1),
 ball('hhoof'+k,'mane',[s*.92,.85,-2.95],[.26,.24,.27],.1),limb('hhoof'+k,'dark',[s*.92,.8,-2.92],[s*.92,.4,-2.72],.2,.22,.1),...[-.13,.13].map(o=>limb('hhoof'+k,'web',[s*.92+o,.3,-2.78],[s*.92+o,.17,-2.48],.2,.14,.05))]);
const up=(l,k,y,z)=>l.map(([a,b,c,r])=>[a*k,(b-6.8)*k+y,(c-.4)*k+z,r*k*1.05]),H=[10.05,4.02],K=1.62;
kinds.wholealbatross={scale:1,feather:1,belt:false,box:[[-1.9,-.1,-5.6],[1.9,6.7,5.7]],cell:.13,
 fur:{pelt:'#f1ead8',light:'#fffaf0',dark:'#2c4660',belly:'#fffaf0',nose:'#e39a3f',ear:'#d8793a',web:'#d98b3c'},
 forms:[ball('core','pelt',[0,3.5,-.4],[1.28,1.18,2.5],.6),ball('core','pelt',[0,3.55,1.4],[1.2,1.2,1.25],.6),ball('core','belly',[0,3.0,.4],[1.0,.95,2.2],.4),ball('core','dark',[0,4.1,-.9],[1.0,.75,2.2],.35),limb('core','pelt',[0,3.6,-2.2],[0,3.75,-3.3],.75,.4,.5),
  limb('neck','pelt',[0,4.1,1.9],[0,5.2,2.75],.86,.6,.5),ball('head','light',[0,5.6,3.0],[.68,.64,.82],.35),limb('head','nose',[0,5.55,3.65],[0,5.45,5.0],.28,.19,.12),limb('head','nose',[0,5.45,4.95],[0,5.12,5.25],.19,.08,.08),limb('head','ear',[0,5.32,3.65],[0,5.22,4.75],.18,.1,.05),
  ...both(s=>[limb('head','dark',[s*.26,5.82,3.62],[s*.62,5.84,3.15],.1,.12,.08)]),...[-2,-1,0,1,2].map(i=>limb('tail',i%2?'pelt':'dark',[i*.16,3.75,-3.1],[i*.5,3.7,-5.0+.12*abs(i)],.2,.17,.12)),
  ...both((s,k)=>[ball('thigh'+k,'pelt',[s*.62,2.6,-.1],[.42,.7,.5],.35),limb('thigh'+k,'web',[s*.62,2.2,-.05],[s*.62,1.5,-.25],.17,.14,.12),limb('shank'+k,'web',[s*.62,1.45,-.25],[s*.62,.3,.0],.15,.13,.1),ball('shank'+k,'ear',[s*.62,1.46,-.25],[.19,.19,.19],.08),...[-1,0,1].map(i=>limb('hoof'+k,'web',[s*.62,.16,.05],[s*.62+i*.45,.1,1.15],.13,.1,.16)),ball('hoof'+k,'web',[s*.62,.09,.65],[.45,.08,.5],.12)])],
 joints:{core:[0,3.5,-.3],chest:[0,3.7,1.0],neck:[0,4.0,1.7],head:[0,5.4,2.75],tail:[0,3.7,-3.0],scarf:[0,4.7,1.7],tip:[0,4.0,1.0],...Object.fromEntries(both((s,k)=>[['thigh'+k,[s*.62,2.7,-.1]],['shank'+k,[s*.62,1.46,-.25]],['hoof'+k,[s*.62,.2,0]]]))},
 above:{chest:'core',neck:'core',head:'neck',tail:'core',scarf:'neck',tip:'scarf',...Object.fromEntries(both((s,k)=>[['thigh'+k,'core'],['shank'+k,'thigh'+k],['hoof'+k,'shank'+k]]))},
 claws:both((s,k)=>[-1,0,1].map(i=>['hoof'+k,[s*.62+i*.45,.12,1.18],[i*.2,-.18,1],.07,.24])),tufts:[],eyes:[[.46,5.7,3.55],.12],band:[0,0,0,0],scarf:{at:[0,4.62,2.25],r:.8,tube:.2,tilt:1.3,tail:[.35,-.35,2.6]},dress:()=>null};

kinds.wholestag={scale:1,box:[[-2.0,-.1,-4.7],[2.0,10.7,6.6]],cell:.145,shine:.4,belt:false,
 fur:{pelt:'#8f5b34',light:'#cfa777',dark:'#4c2f20',belly:'#ecd9b4',nose:'#2a1c1a',ear:'#d9a283',web:'#2c2320',mane:'#e2c79a'},
 forms:[ball('chest','pelt',[0,5.55,1.6],[1.28,1.6,1.62],.7),ball('core','pelt',[0,5.55,-.35],[1.22,1.28,2.1],.7),ball('rump','pelt',[0,5.75,-2.35],[1.22,1.32,1.42],.7),ball('core','belly',[0,4.75,-.4],[.85,.7,1.9],.35),ball('chest','mane',[0,4.95,2.55],[.85,1.15,.8],.5),
  ball('rump','belly',[0,5.5,-3.35],[.7,.85,.55],.3),limb('tail','dark',[0,6.2,-3.6],[0,5.5,-4.1],.27,.18,.2),limb('tail','belly',[0,6.05,-3.72],[0,5.4,-4.05],.2,.17,.08),
  limb('neck','pelt',[0,6.35,2.3],[0,9.0,3.55],1.12,.66,.6),limb('neck','mane',[0,5.7,2.95],[0,8.4,3.9],.92,.52,.45),
  ball('head','pelt',[0,9.45,3.95],[.72,.72,.88],.4),limb('head','pelt',[0,9.35,4.4],[0,8.85,5.85],.54,.34,.25),limb('head','light',[0,9.0,4.7],[0,8.62,5.7],.34,.27,.15),ball('head','nose',[0,8.9,6.12],[.27,.2,.18],.08),limb('head','dark',[0,9.82,4.5],[0,9.22,5.65],.2,.15,.12),
  ...both(s=>[limb('head','pelt',[s*.5,9.75,3.65],[s*1.25,9.95,3.4],.24,.26,.15),limb('head','ear',[s*.7,9.77,3.72],[s*1.2,9.95,3.52],.13,.13,.05),limb('head','pelt',[s*1.2,9.95,3.4],[s*1.72,9.85,3.25],.23,.07,.12),ball('head','dark',[s*.46,9.62,4.4],[.18,.15,.18],.08)]),...legs],
 joints:{core:[0,5.55,-.4],rump:[0,5.9,-1.4],chest:[0,5.7,1.0],neck:[0,6.3,2.3],head:[0,9.2,3.65],tail:[0,6.2,-3.55],scarf:[0,7.4,1.9],tip:[0,6.6,1.0],...Object.fromEntries(both((s,k)=>[['fore'+k,[s*.92,5.2,1.9]],['fshin'+k,[s*.9,2.95,2.15]],['fhoof'+k,[s*.9,.95,2.07]],['thigh'+k,[s*.86,5.5,-2.5]],['shank'+k,[s*.94,3.7,-1.98]],['cannon'+k,[s*.92,2.3,-3.18]],['hhoof'+k,[s*.92,.92,-2.95]]]))},
 above:{rump:'core',chest:'core',neck:'chest',head:'neck',tail:'rump',scarf:'neck',tip:'scarf',...Object.fromEntries(both((s,k)=>[['fore'+k,'chest'],['fshin'+k,'fore'+k],['fhoof'+k,'fshin'+k],['thigh'+k,'rump'],['shank'+k,'thigh'+k],['cannon'+k,'shank'+k],['hhoof'+k,'cannon'+k]]))},
 claws:[],tubes:kinds.stag.tubes.map(q=>({...q,pts:up(q.pts,K,...H)})),flames:up(kinds.stag.flames.map(a=>[...a,0]),K,...H).map(a=>a.slice(0,3)),flameSize:1.45,
 tufts:[['chest','mane',[0,5.2,2.5],.8,.8,14,.6],['neck','mane',[0,7.2,3.2],.8,.8,12,.6],...both((s,k)=>[['fhoof'+k,'mane',[s*.9,1.0,2.0],.24,.34,6,.18],['hhoof'+k,'mane',[s*.92,1.0,-2.95],.24,.34,6,.18]])],
 eyes:[[.56,9.6,4.55],.125],band:[0,0,0,0],scarf:{at:[0,7.35,2.85],r:1.0,tube:.24,tilt:1.35,tail:[.35,2.1,2.75]},dress:()=>null};

export function wholeBeast(kind,painted,cloth={coat:'#2f5f9e',trim:'#d8a63c',breeches:'#4a4766',scarf:'#c43128'}){
 const {spec,P,N,K:C,B,W,I,eyes}=form(kind,cloth),names=Object.keys(spec.joints),bones=Object.fromEntries(names.map(n=>{const b=new Bone();b.name=n;return [n,b]})),root=new Group(),body=new Group();root.add(body);
 for(const n of names){const p=spec.joints[n],a=spec.above[n],o=a?spec.joints[a]:[0,0,0];bones[n].position.set(p[0]-o[0],p[1]-o[1],p[2]-o[2]);bones[n].userData.home=bones[n].position.clone();(a?bones[a]:body).add(bones[n])}
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(P,3));g.setAttribute('normal',new Float32BufferAttribute(N,3));g.setAttribute('color',new Float32BufferAttribute(C,3));g.setAttribute('skinIndex',new Uint16BufferAttribute(B.map(k=>names.indexOf(k)),4));g.setAttribute('skinWeight',new Float32BufferAttribute(W,4));g.setIndex(I);g.computeBoundingSphere();g.userData.eyes=eyes;
 const m=new SkinnedMesh(g,skinOf(painted));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.name='whole-'+kind;body.add(m);m.bind(new Skeleton(names.map(n=>bones[n]),names.map(n=>new Matrix4().makeTranslation(...spec.joints[n]).invert())),new Matrix4());
 return {root,body,bones,mesh:m,names,cloth}
}
export function makeStag(painted){const s=wholeBeast('wholestag',painted);s.root.name='Lanternstag whole stag';s.light=new PointLight('#ffae57',112,22,2);s.light.position.set(0,12.5,4.2);s.body.add(s.light);s.cycle=0;s.go=0;s.fast=0;s.last=null;return s}
// One leg over one stride: on the ground it sweeps back, in the air it folds and reaches out again.
const step=(p,duty,A,B)=>{p=p-Math.floor(p);if(p<duty)return {a:-A+(A+B)*p/duty,f:0};const s=(p-duty)/(1-duty);return {a:B-(A+B)*ease(s),f:sin(PI*s**.8)}};
export function poseStag(s,t,moving,action,cue,spell){
 const b=s.bones,kind=cue?.kind,ph=cue?.phase??0,dt=s.last===null?0:max(0,min(.1,t-s.last));s.last=t;
 const charge=action?.kind==='run',wind=charge&&action.time<.36?ease(action.time/.36):0,run=charge&&!wind||kind==='run',walk=run||moving||kind==='walk',go=(v,to,k)=>v+(to-v)*(1-Math.exp(-dt*k));
 s.go=go(s.go,walk?1:0,9);s.fast=go(s.fast,run?1:0,7);s.cycle+=dt*(run?1/.6:1/1.15);const c=s.cycle,w=s.go,f=s.fast,wave=o=>sin(TAU*(c-o));
 const quick=action?.kind==='strike'?beat(action.time/.58,.38,.45):kind==='strikeQuick'?beat(ph):0,heavy=kind==='strikeHeavy'?beat(ph,.46,.31):0,air=kind==='jump'?sin(ph*PI):0,tuck=kind==='roll'?beat(ph):0,sink=kind==='land'?beat(ph,.14,.72):kind==='change'?1-ease(ph):0,guard=kind==='guard'?1:0,hurt=kind==='hurt'?beat(ph,.13,.51):0;
 const calm=1-w,breath=sin(t*1.9);
 for(const n in b)b[n].rotation.set(0,0,0);
 s.body.position.y=w*(f*(.34*cos(TAU*(c-.9))+.05)+(1-f)*.07*cos(TAU*2*c))-1.0*sink-.45*guard-.5*wind-.55*quick+.3*air;
 b.core.rotation.x=w*f*.085*wave(.32)-.62*heavy-.26*air+.1*sink+.1*wind+.12*quick+.3*tuck;b.core.rotation.z=.16*hurt;
 b.rump.rotation.x=-w*f*(.2*cos(TAU*(c-.92))+.03)+.12*air-.3*tuck-.1*wind;b.chest.rotation.x=w*f*.07*cos(TAU*(c-.92))+.02*breath*calm;
 b.neck.rotation.x=w*(f*(.42+.16*wave(.3))+(1-f)*(.12+.05*sin(TAU*2*c)))+.03*breath*calm+.62*guard+.75*quick+.55*wind-.25*heavy+.35*tuck-.2*hurt;b.neck.rotation.y=calm*(1-guard)*.13*sin(t*.47)*sat(sin(t*.23)+.6);
 b.head.rotation.x=-w*f*(.26+.1*wave(.42))+.42*guard+.38*quick+.3*wind+.25*heavy+.2*tuck;b.head.rotation.y=calm*.16*sin(t*.61+1);b.head.rotation.z=.1*hurt;
 b.tail.rotation.x=.12*breath*calm+w*f*(.95+.16*wave(.6))+.4*air;b.scarf.rotation.x=.15+w*(.35+.75*f)+.1*sin(t*5.3)*(.3+w);b.tip.rotation.x=.1+w*f*.25+.2*sin(t*5.3-1);
 for(const k of ['-','+']){const L=k==='-',g1=step(c-(L?.44:.56),.27,.82,.62),g2=step(c-(L?0:.11),.28,.66,.74),w1=step(c-(L?.25:.75),.62,.34,.3),w2=step(c-(L?0:.5),.62,.3,.32),m=(x,y)=>w*(x*f+y*(1-f)),fa=m(g1.a,w1.a),ff=m(g1.f*1.5,w1.f*.72),ha=m(g2.a,w2.a),hf=m(g2.f,w2.f*.45),side=L?1:-1;
  b['fore'+k].rotation.x=fa-.12*ff+(-1.0-.35*side*sin(ph*9))*heavy-.75*air-.5*tuck-.28*quick*(L?1:.2)+(.5*sink+.24*guard+.3*wind)*-.8;
  b['fshin'+k].rotation.x=ff*1.05+1.35*heavy+1.35*air+1.5*tuck+(.5*sink+.24*guard+.3*wind)*1.6;b['fhoof'+k].rotation.x=ff*.75-.25*max(0,-fa)*f+.5*heavy+.6*air+.6*tuck-(.5*sink+.24*guard+.3*wind)*.8;
  b['thigh'+k].rotation.x=ha-.25*hf+.62*heavy+.6*air-.6*tuck-.5*sink-.22*guard-.3*wind-.1*quick;b['shank'+k].rotation.x=hf*1.0+.1*air+1.1*tuck+.8*sink+.34*guard+.48*wind;b['cannon'+k].rotation.x=-hf*1.15-.15*air-1.0*tuck-.6*sink-.24*guard-.36*wind+.2*max(0,ha)*w*f;b['hhoof'+k].rotation.x=hf*.75+.35*air+.5*tuck+.25*sink+.12*wind}
 // A rearing cast folds the forelegs and extends the lit antlers.
 // Opposing hind-joint rotations keep the feet under the rump rather than
 // simply tipping the entire actor (which used to leave this form unposed).
 const r=spell?.stagRear||0,land=spell?.stagLand||0,cast=spell?.stagShot||0,glow=spell?.stagCharge||0;
 if(r||land||cast||glow){
  const mix=(a,v,k)=>a*(1-k)+v*k;
  b.core.rotation.x=mix(b.core.rotation.x,-.82,r)+.13*land+.10*cast;
  b.rump.rotation.x=mix(b.rump.rotation.x,.26,r);b.chest.rotation.x-=.1*r;b.neck.rotation.x-=.28*r+.22*glow;b.head.rotation.x+=.27*r+.16*cast;
  s.body.position.y+=.48*r-.4*land;
  for(const k of ['-','+']){b['fore'+k].rotation.x=mix(b['fore'+k].rotation.x,-1.1,r);b['fshin'+k].rotation.x=mix(b['fshin'+k].rotation.x,1.65,r);b['fhoof'+k].rotation.x+=.42*r;b['thigh'+k].rotation.x=mix(b['thigh'+k].rotation.x,.55,r);b['shank'+k].rotation.x+=.22*r;b['cannon'+k].rotation.x-=.21*r}
  if(r>0){
   const hoof=new Vector3(),floor=Math.min(...['-','+'].map(k=>s.root.worldToLocal(b['hhoof'+k].getWorldPosition(hoof)).y));
   // Anchor the rear support at its standing hoof joint height (.92).
   s.body.position.y+=(.92-floor)*sat(r*6);
  }
 }
 s.light.intensity=112+14*sin(t*9)+85*glow+155*r
}

// The whole albatross stands about as high as a rider; its wings are the half one's, half as long again.
export function makeBird(painted){const s=wholeBeast('wholealbatross',painted),w=s.wings=featherWings({material:s.mesh.material,span:1.95,hang:1.32,tight:.58,colours:{white:'#f4eddc',mid:'#3d5b78',dark:'#26405a',black:'#141d2a'}});s.root.name='whole-albatross';for(const q of w.pair){q.arm.position.set(q.side*1.0,.8,1.15);s.bones.core.add(q.arm)}s.cycle=0;s.go=0;s.air=0;s.last=null;return s}
export function poseBird(s,t,air,cue){
 const b=s.bones,kind=cue?.kind,ph=cue?.phase??0,wing=cue?.wing||{},dt=s.last===null?0:max(0,min(.1,t-s.last));s.last=t;const go=(v,to,k)=>v+(to-v)*(1-Math.exp(-dt*k)),run=kind==='run',walk=run||kind==='walk';
 s.go=go(s.go,walk&&!air?1:0,9);s.air=go(s.air,air?1:0,6);s.cycle+=dt*(run?2.5:1.5);const c=s.cycle,w=s.go,f=s.air,tuck=kind==='roll'?beat(ph,.22,.23):0,sink=kind==='land'?beat(ph,.19,.58):kind==='change'?1-ease(ph):0,quick=kind==='strikeQuick'?beat(ph,.37,.37):0,heavy=kind==='strikeHeavy'?beat(ph,.52,.34):0,guard=kind==='guard'?1:0,hurt=kind==='hurt'?beat(ph,.11,.55):0,calm=1-max(w,f);
 for(const n in b)b[n].rotation.set(0,0,0);
 s.body.position.y=w*.2*abs(sin(TAU*c))-.55*sink-.3*guard-.2*quick-.9*f+.05*sin(t*2.2)*calm;
 b.core.rotation.x=-.12*(1-f)+w*.12+.3*quick-.45*heavy+.2*sink+.4*tuck;b.core.rotation.z=w*.09*sin(TAU*c)+.2*hurt;
 // In the air the neck stretches forward; the head stays level while the body turns.
 b.neck.rotation.x=.55*f+.12*(1-f)+.35*quick-.2*heavy+.4*guard-.12*w*sin(TAU*2*c);b.head.rotation.x=-.42*f+.22*quick+.1*w*sin(TAU*2*c);b.head.rotation.y=calm*.35*sin(t*.7)*sat(sin(t*.31)+.5);
 b.tail.rotation.x=.12*f+.1*sin(t*2.6)*calm-.3*heavy;b.scarf.rotation.x=.15+.8*f+.3*w+.1*sin(t*6);b.tip.rotation.x=.25*sin(t*6-1);
 for(const k of ['-','+']){const g=step(c+(k==='-'?0:.5),.55,.5,.5);b['thigh'+k].rotation.x=w*g.a+1.15*f-.7*heavy*(1-.3*(k==='-'))+.4*sink-.5*tuck;b['shank'+k].rotation.x=w*g.f*1.1+.35*f+.4*heavy-.6*sink+.9*tuck;b['hoof'+k].rotation.x=-w*(g.a*.8-g.f*.7)+.7*f+.35*heavy+.2*sink}
 s.wings.pose({time:t,air:air||wing.storm,climb:wing.climb||wing.storm,dive:wing.dive,roll:kind==='roll',guard,jump:kind==='jump'||sink>.3,run:walk,strike:max(quick,heavy,wing.beat>0?1-wing.beat/.4:0),which:quick?1:0})
}
