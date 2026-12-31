// 087 · Mother Hollow (V1, the owner's Keep): very tall, arms too long, a grey dress torn at the hem, wet black hair, and faces she wears as masks.
// Only a look so far. Our own design; see board/references.md, "Villains and monsters shaped like people".
import {Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshLambertMaterial,DoubleSide,Color} from 'three';
import {kinds,ball,limb,both,skinOf} from './half-beast.mjs';
import {wholeBeast} from './whole-beast.mjs';
const {sin,cos,PI,max,min,abs,hypot,exp}=Math,sat=v=>max(0,min(1,v)),ease=v=>{v=sat(v);return v*v*(3-2*v)};
const hollowNoise=(x,y,z)=>.5+.25*sin(x*2.1+sin(y*1.3+z)*1.7)+.25*sin(z*2.7+sin(y*.9-x)*2.1+1.3);
const fold=(a,r0,r1,k='dress')=>limb('skirt',k,[sin(a)*.42,6.2,cos(a)*.34],[sin(a)*1.12,1.75,cos(a)*1.02],r0,r1,.3);
kinds.hollow={scale:1,belt:false,crisp:55,box:[[-3.3,.6,-2.1],[3.3,11.5,2.1]],cell:.115,
 fur:{pelt:'#8b8f98',dress:'#8b8f98',light:'#a9adb4',dark:'#565a66',belly:'#a9adb4',nose:'#17161d',ear:'#c3c0bb',web:'#17161d',hair:'#1d1c26',mane:'#1d1c26',stain:'#34333c'},
 forms:[limb('skirt','dress',[0,6.3,-.02],[0,2.1,-.05],.5,1.02,.4),...[0,1,2,3,4,5,6].map(i=>fold(i*.8976+.3,.26,.36+.08*(i%3),i%3===1?'dark':'dress')),
  limb('chest','dress',[0,6.3,0],[0,8.0,-.08],.5,.62,.4),ball('chest','dress',[0,8.35,-.1],[.98,.42,.46],.35),limb('chest','dark',[0,8.35,.32],[0,6.4,.42],.1,.06,.15),
  limb('neck','ear',[0,8.5,-.02],[0,9.75,.34],.24,.2,.15),ball('head','ear',[0,10.25,.5],[.47,.66,.52],.2),
  ball('head','hair',[0,10.55,.22],[.6,.62,.62],.25),...both(s=>[limb('head','hair',[s*.44,10.6,.4],[s*.62,8.9,.42],.24,.2,.25),limb('hair','hair',[s*.6,9.1,.3],[s*.78,6.1,.34],.2,.07,.25),limb('hair','hair',[s*.35,9.6,-.15],[s*.5,5.2,-.5],.34,.1,.35)]),limb('hair','hair',[0,10.1,-.2],[0,4.6,-.62],.46,.12,.4),
  ...both((s,k)=>[ball('upper'+k,'dress',[s*.98,8.2,-.08],[.3,.34,.3],.25),limb('upper'+k,'dress',[s*1.05,8.1,-.06],[s*1.95,5.75,-.08],.23,.22,.12),limb('forearm'+k,'dress',[s*1.95,5.7,-.08],[s*2.5,4.1,.08],.23,.33,.1),limb('forearm'+k,'ear',[s*2.42,4.3,.05],[s*2.72,3.05,.2],.14,.11,.06),
   ball('hand'+k,'ear',[s*2.8,2.72,.24],[.15,.27,.2],.08),...[-.13,-.045,.045,.13].map((o,i)=>limb('hand'+k,'ear',[s*2.83,2.58,.24+o*1.3],[s*(2.98-.05*i),1.5+.14*abs(i-1.4),.34+o*2.1],.066,.036,.03)),limb('hand'+k,'ear',[s*2.72,2.72,.38],[s*2.62,2.05,.6],.066,.036,.03)])],
 joints:{chest:[0,6.3,0],skirt:[0,6.2,0],neck:[0,8.5,-.02],head:[0,9.75,.34],hair:[0,9.7,-.1],scarf:[0,8.4,-.1],tip:[0,7,-.3],...Object.fromEntries(both((s,k)=>[['upper'+k,[s*.98,8.2,-.08]],['forearm'+k,[s*1.95,5.72,-.08]],['hand'+k,[s*2.74,2.98,.2]]]))},
 above:{skirt:'chest',neck:'chest',head:'neck',hair:'head',scarf:'chest',tip:'scarf',...Object.fromEntries(both((s,k)=>[['upper'+k,'chest'],['forearm'+k,'upper'+k],['hand'+k,'forearm'+k]]))},
 claws:[],tufts:[],
 // wet and dirty from below, patched by time
 dress:(x,y,z,n,f,C)=>{if(!/dress|dark/.test(f.col))return null;const q=hollowNoise(x,y,z),low=sat((4.6-y+q*1.6)/3.6),c=C[f.col].clone().lerp(C.stain,.72*low);if(q>.62)c.multiplyScalar(.86);return {col:c.multiplyScalar(.80+.26*hollowNoise(x*3.1,y*.55,z*3.1)),up:.05*hollowNoise(x*4,y*.7,z*4)}}};
// A face as a mask: only the front of a head, eyes cut out, painted by the look on it. mood: -1 grief .. 1 a smile that is a little too wide.
function mask({skin='#d9b496',mood=0,brow='#4a342b',lip='#8f4d47',old=0},mat){
 const W=46,H=60,P=[],N=[],K=[],I=[],S=new Color(skin),D=new Color('#07060b'),B=new Color(brow),L=new Color(lip),c=new Color(),g2=(x,y,cx,cy,rx,ry)=>exp(-(((x-cx)/rx)**2)-((y-cy)/ry)**2);
 const height=(x,y)=>{const ax=abs(x),dome=Math.sqrt(max(0,1-x*x*.92))*Math.sqrt(max(0,1-y*y*.8));return dome*.36+.17*g2(x,y,0,-.09,.10,.17)+.05*g2(x,y,0,.12,.07,.2)+.035*g2(ax,y,.36,.36,.2,.07)-.115*g2(ax,y,.35,.13,.17,.13)+.05*g2(ax,y,.5,-.06,.13,.12)-.05*g2(ax,y,.5,-.38,.14,.17)+.035*g2(x,y,0,-.47,.2,.07)+.05*g2(x,y,0,-.78,.17,.12)};
 for(let j=0;j<=H;j++)for(let i=0;i<=W;i++){const u=i/W*2-1,v=j/H*2-1,w=Math.sqrt(max(0,1-v*v*.97))*(v<0?1-.26*v*v:1),x=u*w,y=v,ax=abs(x),e=.02,z=height(x,y),dx=(height(x+e,y)-height(x-e,y))/(2*e)/.52,dy=(height(x,y+e)-height(x,y-e))/(2*e)/.7,l=hypot(dx,dy,1);
  P.push(x*.52,y*.7,z);N.push(-dx/l,-dy/l,1/l);
  // cut-out eyes that droop or lift a little at the outside, a mouth that ends too far out
  const ex=(ax-.345)/.175,ey=(y-.125-.10*mood*(ax-.345)-.02)/(.088+.02*(mood<0)),hole=ex*ex+ey*ey,reach=.21+.24*max(0,mood),my=-.50+(mood>0?.30*mood*max(0,ax-.12)**1.15:mood*.34*ax*ax/.09*.4),lipk=exp(-(((y-my)/.036)**2))*(ax<reach?1:exp(-(((ax-reach)/.03)**2)));
  const shade=.60*g2(ax,y,.35,.12,.24,.19)+.22*g2(ax,y,.52,-.36,.15,.2)+.25*g2(ax,y,.075,-.23,.05,.05)+.18*g2(x,y,0,-.62,.22,.05)+.3*(abs(u)>.93||abs(v)>.96)+.12*g2(ax,y,.13,.05,.05,.2);
  c.copy(S).multiplyScalar(max(.2,1.02-shade));if(old&&(sin(y*52+x*x*11)>.8&&y>.45||abs(ax-.30-.42*(-.2-y))<.018&&y<-.16&&y>-.52))c.multiplyScalar(.72);
  const by=.335+(mood<0?.16*(.5-ax)-.05:.05*cos((ax-.34)*6));if(ax>.13&&ax<.56&&abs(y-by)<.024)c.lerp(B,.75);c.lerp(L,.8*lipk);if(ax<reach&&abs(y-my)<.011)c.copy(D);if(hole<1)c.copy(D);else if(hole<1.5)c.multiplyScalar(.45);
  K.push(c.r,c.g,c.b)}
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const a=j*(W+1)+i;I.push(a,a+1,a+W+1,a+1,a+W+2,a+W+1)}
 // far back in each eye a small pale point
 const dot=new Color('#dfe8ef');for(const s of [-1,1]){const o=P.length/3;for(const [a,b] of [[0,0],[.010,0],[0,.010],[-.010,0],[0,-.010]]){P.push(s*.183+a,.092+b,height(s*.352,.13)+.004);N.push(0,0,1);K.push(dot.r*.7,dot.g*.7,dot.b*.7)}I.push(o,o+1,o+2,o,o+2,o+3,o,o+3,o+4,o,o+4,o+1)}
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(P,3));g.setAttribute('normal',new Float32BufferAttribute(N,3));g.setAttribute('color',new Float32BufferAttribute(K,3));g.setIndex(I);const m=new Mesh(g,mat);m.castShadow=true;m.frustumCulled=false;return m
}
// Torn hem and sleeves: narrow rags of different length that hang from a ring and lag behind.
export function rags(mat,n,r,len,y,cols,seed=1){const P=[],N=[],K=[],I=[],base=[];for(let i=0;i<n;i++){const a=i/n*2*PI+.13*sin(i*7.1*seed),w=r*PI/n*(1.1+.5*abs(sin(i*3.3))),l=len*(.45+.55*abs(sin(i*12.9898*seed)*43.7%1)),c=new Color(cols[i%cols.length]).multiplyScalar(.8+.25*abs(sin(i*5.1)));for(let j=0;j<=3;j++)for(const s of [-1,1]){const u=j/3,W=w*(1-.75*u*u);base.push([a,s*W,u,l]);P.push(0,0,0);N.push(sin(a),.2,cos(a));K.push(c.r,c.g,c.b)}const o=i*8;for(let j=0;j<3;j++)I.push(o+j*2,o+j*2+1,o+j*2+2,o+j*2+1,o+j*2+3,o+j*2+2)}
 const g=new BufferGeometry(),p=new Float32BufferAttribute(P,3);g.setAttribute('position',p);g.setAttribute('normal',new Float32BufferAttribute(N,3));g.setAttribute('color',new Float32BufferAttribute(K,3));g.setIndex(I);const m=new Mesh(g,mat);m.frustumCulled=false;m.castShadow=true;
 return {mesh:m,move(t,back){base.forEach(([a,s,u,l],k)=>{const R=r+.12*u,x=sin(a)*R+cos(a)*s,z=cos(a)*R-sin(a)*s;p.setXYZ(k,x+.14*u*sin(t*1.7+a*3),y-l*u+.10*back*u,z-back*u*u*.9+.1*u*sin(t*1.3+a*2))});p.needsUpdate=true}}}
export const FACES=[{skin:'#cdb7a4',mood:.75},{skin:'#7d5641',mood:-.8,brow:'#201612',lip:'#5a302d'},{skin:'#cfc0b0',mood:.05,old:1,brow:'#a9a59e'},{skin:'#b08a6c',mood:-.25,brow:'#5b2f1c'}];
export function makeHollow(painted){
 const s=wholeBeast('hollow',painted,{}),mat=skinOf(painted),b=s.bones;s.root.name='Mother Hollow';
 const masks=FACES.map(f=>mask(f,mat));s.masks=masks;
 masks[0].position.set(.035,.52,.36);masks[0].rotation.set(.06,.05,-.13);masks[0].scale.setScalar(1.06);b.head.add(masks[0]);
 const hang=(m,x,y,z,ry,k)=>{const g=new Group();g.position.set(x,y,z);m.position.set(0,-.72,0);m.scale.setScalar(k);g.rotation.y=ry;g.add(m);b.chest.add(g);return g};
 s.hung=[hang(masks[1],-.52,-.25,.72,-.5,.95),hang(masks[2],.6,-.75,.74,.55,.92)];
 b['hand+'].add(masks[3]);masks[3].position.set(.12,-1.25,.42);masks[3].rotation.set(1.02,-.25,.1);masks[3].scale.setScalar(1.02);
 s.hem=rags(mat,34,1.62,2.0,-4.35,['#4b4b55','#3c3b45','#2f2e37']);b.skirt.add(s.hem.mesh);
 s.cuffs=['-','+'].map((k,i)=>{const r=rags(mat,9,.36,1.0,-1.75,['#8b8f98','#6d717d'],2+i);b['forearm'+k].add(r.mesh);r.mesh.position.set(k==='-'?-.6:.6,0,.17);r.mesh.rotation.z=0;return r});
 s.last=null;s.go=0;s.tilt=0;return s
}
// how far the right arm turns so that its mask lies on her face (found by search, see 087)
export const SW=[0.569,1.670,0.688,-0.431];
// cue: {kind:'idle'|'walk'|'look'|'swap'|'reach', phase 0..1}. She glides; her head moves in small jerks, as if somebody else turned it.
export function poseHollow(s,t,cue={}){
 const b=s.bones,k=cue.kind||'idle',p=cue.phase||0,dt=s.last===null?0:max(0,min(.1,t-s.last));s.last=t;s.go+=((k==='walk'?1:0)-s.go)*(1-exp(-dt*4));const w=s.go;
 const beatN=Math.floor(t*.55),jerk=ease((t*.55-beatN)*9),pick=n=>sin(n*78.233+3.1),turn=pick(beatN-1)+(pick(beatN)-pick(beatN-1))*jerk,lean=pick(beatN*1.7-1.7)+(pick(beatN*1.7)-pick(beatN*1.7-1.7))*jerk;
 const swap=k==='swap'?sin(sat(p)*PI):0,reach=k==='reach'?ease(p*2.2)*ease((1-p)*3):0,look=k==='look'?ease(p*3)*ease((1-p)*4):0;
 for(const n in b)b[n].rotation.set(0,0,0);
 s.body.position.y=.08*sin(t*1.1);b.chest.rotation.x=.07+.10*w+.42*reach+.34*look;b.chest.rotation.z=.035*sin(t*.7);b.skirt.rotation.x=-.06-.04*w-.40*reach-.32*look;
 b.neck.rotation.x=.12-.1*w-.2*reach+.35*look;b.neck.rotation.z=.10*lean;b.head.rotation.set(.05-.3*reach-.25*look,.34*turn*(1-reach),.26*lean+.5*look);b.hair.rotation.x=.05+.22*w+.05*sin(t*1.4);b.hair.rotation.z=-.12*lean;
 for(const [q,d] of [['-',-1],['+',1]]){const mine=d>0;b['upper'+q].rotation.set(.05*sin(t*.9+d)-(mine?SW[0]*swap+.32:.10)-1.45*reach+.2*w,0,d*(-.17+.04*sin(t*.8)-.12*reach+(mine?SW[2]*swap:0)));b['forearm'+q].rotation.set(-(mine?.62+SW[1]*swap:.16)-.12*reach,0,d*-.13+(mine?SW[3]*swap:0));b['hand'+q].rotation.set(-.12-.5*reach,0,d*.1*sin(t*1.9+d));if(mine){const u=b['upper+'].rotation.x+b['forearm+'].rotation.x+b['hand+'].rotation.x;s.masks[3].rotation.x=-u-.07}}
 // the change: the hand covers the face, and when it comes down another one looks at you
 if(k==='swap'&&p>.5&&!s.done){s.done=1;const a=s.masks[0],c=s.masks[3],h=a.parent,o=c.parent,pa=a.position.clone(),ra=a.rotation.clone(),pc=c.position.clone(),rc=c.rotation.clone(),ka=a.scale.x,kc=c.scale.x;h.add(c);o.add(a);c.position.copy(pa);c.rotation.copy(ra);c.scale.setScalar(ka);a.position.copy(pc);a.rotation.copy(rc);a.scale.setScalar(kc);s.masks[0]=c;s.masks[3]=a}if(k!=='swap')s.done=0;
 s.hung.forEach((g,i)=>{g.rotation.x=.1*sin(t*1.6+i*2)+.2*w;g.rotation.z=.08*sin(t*1.2+i)});s.hem.move(t,w);s.cuffs.forEach(r=>r.move(t,w*.6))
}
