import {rigFour,gaits} from './four-legs.mjs';
import {rigBird} from './bird-rig.mjs';
import {rigSnake} from './snake-rig.mjs';
import {rigSpider} from './spider-rig.mjs';
import {mantaArt} from './manta-art.js';
// Every creature that can hunt you, or only looks at you. Drawn by stage.js; how each one fights is in foes.js.
import * as T from 'three';
const {sin,cos,PI,max}=Math,tau=PI*2;
// ---- Creatures. Every body is made here; a few numbers make the difference.
// body: [width,height,length], legs: count, reach; head: size; extra parts by name.
export const beasts={
 bellreef:{c:['#4864ae','#164155','#ffe553']},
 skipper:{legs:4,h:2.16,body:[.57,.63,1.45],head:.49,snout:.93,tail:3,c:['#b65a27','#253645','#ffe1a6']},
 threadwing:{wings:2.9,fly:3.8,body:[.31,.34,1.1],head:.32,c:['#baf1f2','#285464','#fff6b5']},
 glassmoth:{wings:2.8,fly:3.5,body:[.4,.45,.9],head:.34,stalks:1,c:['#89f9ee','#234891','#ffeab7']},
 glassbloom:{c:['#7eece4','#245b5d','#fff7bd']},
 dunesail:{c:['#cf9252','#72432e','#ffdd8f']},
 tidebeetle:{legs:6,h:1.35,body:[1.23,.86,1.6],head:.57,horns:1,c:['#284c64','#182e34','#a6e5cd']},
 driftwood:{c:['#a48660','#605139','#e9c5a1']},
 rimehorn:{legs:4,h:2.65,body:[1.32,1.48,2.46],head:.91,snout:.52,tail:1,c:['#6b8397','#121f2f','#ffbd66']},
 pawprint:{c:['#77533a','#5c4438','#ae825c']},
 reedlamp:{c:['#bad795','#264046','#fff7ad']},
 wakeglow:{c:['#70ffdf','#23457e','#fff']},

 hound:{legs:4,h:1.9,body:[.75,.8,1.6],head:.62,snout:1,ears:1,tail:1,c:['#4f5566','#2d3140','#e8d36b']},
 boar:{legs:4,h:1.5,body:[1.1,1.1,1.7],head:.8,snout:.7,tusks:1,c:['#6d4331','#3c2622','#ffd9a0']},
 cat:{legs:4,h:1.9,body:[.8,.75,2],head:.68,ears:1,tail:2,c:['#c9823a','#5d3520','#9df08a']},
 bull:{legs:4,h:2.7,body:[1.5,1.6,2.3],head:1,snout:.6,horns:1,c:['#5a3f3a','#2b2024','#ff9a4a']},
 stag:{legs:4,h:3,body:[.9,1,1.7],head:.62,snout:.8,horns:2,c:['#9a6b45','#5a3a26','#e9f6ff']},
 rat:{legs:4,h:.8,body:[.6,.6,1.1],head:.42,snout:1,ears:1,tail:2,c:['#6c6470','#3c3742','#ff8f7a']},
 lizard:{legs:4,h:1.1,body:[1,.65,2.4],head:.8,snout:1.1,tail:3,fins:1,c:['#4f8a5c','#2c4f45','#ffd34a']},
 crab:{legs:6,h:1.1,body:[1.9,.8,1.3],head:0,claws:1,stalks:1,c:['#d4573c','#8f2f2c','#fff0c0']},
 spider:{legs:8,h:1.7,body:[1.1,.9,1.3],head:.7,c:['#3b3344','#221c2c','#ff5964']},
 beetle:{legs:6,h:.9,body:[1.2,1,1.6],head:.6,horns:1,c:['#2f6a78','#173842','#b8ff8a']},
 crow:{wings:2.3,fly:4,body:[.55,.55,1],head:.42,snout:1,c:['#2a2b3c','#15161f','#ffcf5a']},
 moth:{wings:2.8,fly:4,body:[.4,.45,.9],head:.34,stalks:1,c:['#cdb7e6','#8169a8','#fff']},
 bat:{wings:2.4,fly:4.4,body:[.45,.5,.6],head:.42,ears:1,c:['#4a3550','#2b2033','#ff7a6a']},
 wasp:{wings:1.6,fly:3.6,body:[.5,.5,1.1],head:.4,tail:1,c:['#f2b632','#3a2a1c','#ff6a4a']},
 ray:{wings:3,fly:3,body:[.9,.3,1.4],head:.3,tail:2,c:['#3f77a8','#22456b','#c6fbff']},
 jelly:{bell:1,fly:3.4,c:['#8fe3ff','#d98cff','#fff']},
 wisp:{orb:1,fly:3,c:['#ffe9a0','#ffb14a','#fff']},
 slack:{ghost:1,c:['#cfd8dd','#8b98a6','#10151f']},
 drowned:{ghost:1,c:['#7fa79c','#3f5f60','#ffeea0']},
 shade:{ghost:1,c:['#2a2440','#15112a','#ff5a6a']},
 bride:{ghost:1,veil:1,c:['#efe9f7','#b9add0','#4a2f66']},
 golem:{golem:1,c:['#85808c','#5b5765','#ffb14a']},
 brass:{golem:1,c:['#c08c3c','#7a5526','#8af0ff']},
 ice:{golem:1,c:['#a9def2','#6da9c9','#ffffff']},
 scarecrow:{golem:1,thin:1,hat:1,c:['#b9975a','#6b4a2c','#ff8a3a']},
 puppet:{golem:1,thin:1,c:['#d9b48a','#8a3f4a','#222']},
 mossman:{golem:1,c:['#5f8f4a','#3b5a35','#ffe27a']},
 snake:{coils:9,c:['#5e9a4a','#2f5a34','#ffd34a']},
 eel:{coils:9,c:['#3f5f86','#1f3353','#d7ff8a']},
 worm:{coils:8,c:['#c98f6a','#8a5a44','#ffe0c0']},
 slime:{blob:1,c:['#7fcf7a','#4f9a5c','#103018']},
 cap:{blob:1,cap:1,c:['#f4e6cc','#c0425c','#2a1a20']},
 urchin:{blob:1,spikes:1,c:['#5c3f78','#2f2142','#ffb0d0']},
 // At sea
 fin:{fin:1,c:['#4a6378','#2b3d50','#fff']},
 serpent:{hump:6,c:['#2f8a78','#17504e','#ffe06a']},
 leviathan:{hump:5,big:1,c:['#4a4668','#282543','#ff7a5a']},
 arms:{arms:7,c:['#a8455c','#6b2440','#ffe0b0']},
 whale:{whale:1,c:['#4d6d8c','#c9dbe6','#111']},
 maw:{maw:1,c:['#0f3c52','#0a2536','#c8fbff']}
};
// Local forms borrow the animation family, not the look of tale creatures.
beasts.archcrab={...beasts.crab,c:['#6c9b85','#344f52','#e1d89e']};
beasts.dusthound={...beasts.hound,c:['#c79965','#703f28','#ffe2a1'],body:[.7,.8,1.82]};
beasts.cliffcrow={...beasts.crow,c:['#71828b','#20313c','#fff0bf'],wings:2.65};
beasts.stormray={...beasts.ray,c:['#527e9e','#23495b','#d8f5fd'],wings:3.25};
beasts.sporecap={...beasts.cap,c:['#e2dcb2','#637758','#eeeaa0']};
const localForms={archcrab:'crab',dusthound:'hound',cliffcrow:'crow',stormray:'ray',sporecap:'cap'};
// A colour between two others.
const mix=(a,b,k)=>'#'+new T.Color(a).lerp(new T.Color(b),k).getHexString();
// Skin stretched over a line of rings: pts [[x,y,z],…], rad [[across,deep],…]. shade(i,u) gives each strip its colour; u=0 is the back, PI the belly.
const V=(x,y,z)=>new T.Vector3(x,y,z);
const skin=(q,pts,rad,shade,n=8)=>{
 const P=pts.map(p=>V(...p)),X=V(1,0,0),Z=V(0,0,1),rings=P.map((p,i)=>{
  const t=P[Math.min(P.length-1,i+1)].clone().sub(P[max(0,i-1)]).normalize(),up=t.clone().cross(Math.abs(t.x)>.9?Z:X).normalize(),side=up.clone().cross(t).normalize(),r=Array.isArray(rad[i])?rad[i]:[rad[i],rad[i]];
  return Array.from({length:n},(_,j)=>{const u=j/n*tau;return p.clone().addScaledVector(side,sin(u)*r[0]).addScaledVector(up,cos(u)*r[1]).toArray()})});
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++){
  const k=(j+1)%n,c=typeof shade==='string'?shade:shade(i,(j+.5)/n*tau),A=rings[i],B=rings[i+1];
  q.tri(A[j],B[j],B[k],c);q.tri(A[j],B[k],A[k],c)
 }
};
const thorn=(q,c,a,b,r)=>{const v=V(...b).sub(V(...a)),l=v.length();q.part('cone',c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,l,r,new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize()))};
export const beastMaker=(ActorBatch,glow)=>{
 // A cool edge catches the sky even on dark fur. Warm the same edge during
 // the existing attack warning. All three materials share a shader and geometry.
 function peltLight(emissive,fill=0){
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive});
  mat.onBeforeCompile=shader=>{
   shader.uniforms.armGlow={value:fill};
   shader.fragmentShader='uniform float armGlow;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    float rim=1.-abs(dot(normal,normalize(vViewPosition)));
    vec3 edge=vec3(.18,.36,.51)+totalEmissiveRadiance*3.;
    // Keep facial paint and shadows. Only weapon limbs retain the warm fill.
    outgoingLight-=totalEmissiveRadiance*(1.-armGlow);
    outgoingLight+=edge*rim*rim*rim*rim;
    #include <opaque_fragment>`)
  };
  return mat
 }
 const quiet=peltLight(0),warning=peltLight(0xbb2a06),weapon=peltLight(0x954008,1);
 return function(kind,tint,tint2,eye){
  const variant=kind,o=beasts[kind];kind=localForms[kind]||kind;
  if(kind==='ray'){
   const group=mantaArt({coat:tint||'#385e68',wing:tint2||'#86a7a8'});
   group.userData.fly=o.fly;
   return {group,o};
  }
  const a=tint||o.c[0],b=tint2||o.c[1],e=eye||o.c[2],g=new T.Group(),B=new ActorBatch(),moving=[],pale=mix(a,'#fff2dc',o.legs===4?.2:.35),deep=mix(b,'#05060c',.45),bone='#f3e8cf';
  const pelt=(i,u)=>cos(u)>.55?b:cos(u)<-.6?pale:a;
  const sub=(x,y,z,f)=>{const q=new ActorBatch();f(q);const m=q.finish(quiet);m.position.set(x,y,z);g.add(m);moving.push(m);return m};
  // An eye under a brow that has made up its mind.
  const stare=(q,s,x,y,z,r,cross=1)=>{q.part('ball',deep,s*x,y,z-r*.15,r*1.3,r*1.15,r*.9);q.part('ball',e,s*x,y,z+r*.25,r*.85,r*.75,r*.7);q.part('ball','#0b0a10',s*x*.97,y,z+r*.85,r*.2,r*.5,r*.18);if(cross)q.tri([s*(x-r*1.3),y+r*.35,z+r*1.1],[s*(x+r*1.6),y+r*1.5,z+r*.5],[s*(x-r*.6),y+r*1.7,z-r*.2],b)};

  if(variant==='archcrab'){
   // A true open arch, not a solid crab with stones on its back. Six legs
   // under the two springers carry a shell of independent wedge-shaped slabs.
   const stone=['#91a498','#b5bca7','#748b83','#a4af9c'];
   const quad=(A,C,D,E,c)=>{B.tri(A,C,D,c);B.tri(A,D,E,c)};
   for(let i=0;i<11;i++){
    const u=i*PI/11+.016,v=(i+1)*PI/11-.016;
    const at=(r,t,z)=>[r*cos(t),2.35+r*sin(t),z];
    const ring=z=>[at(2.05,u,z),at(3.15,u,z),at(3.15,v,z),at(2.05,v,z)];
    const A=ring(-.98),C=ring(.98);
    quad(...A,stone[i%4]);quad(...C,stone[(i+1)%4]);
    for(let j=0;j<4;j++)quad(A[j],A[(j+1)%4],C[(j+1)%4],C[j],j===3?'#485c54':stone[(i+j)%4]);
    const mid=(u+v)/2;B.part('round','#b9bd9c',...at(3.19,mid,-.45),.23,.22,.29)
   }
   for(const side of [-1,1]){
    B.part('round',a,side*2.63,2.33,0,.68,1.18,1.04);
    B.part('round',b,side*2.72,2.67,.68,.64,.57,.61);
    B.bar(b,[side*2.48,3.05,.87],[side*2.43,3.49,1.03],.13);
    stare(B,side,2.43,3.52,1.06,.21,0);
    for(let j=0;j<3;j++)sub(side*2.74,1.94,(j-1)*.77,q=>{
     skin(q,[[0,0,0],[side*.56,-.12,0],[side*.93,-.93,.07],[side*.5,-1.86,.24]],[.22,.28,.18,.12],(i)=>i%2?a:b,7);
     q.part('round',b,side*.53,-1.82,.26,.27,.13,.26)
    });
   }
   for(const side of [-1,1])sub(side*2.75,2.4,.76,q=>{
    skin(q,[[0,0,0],[side*.44,-.17,.58],[side*.25,-.38,1.12]],[.33,.29,.32],b,8);
    q.part('round',a,side*.24,-.37,1.54,.61,.52,.73);
    skin(q,[[side*.54,-.3,1.91],[side*.68,-.08,2.41],[side*.37,-.09,2.98]],[.31,.23,.025],e,8);
    skin(q,[[side*.02,-.39,1.95],[-side*.10,-.64,2.41],[side*.28,-.55,2.81]],[.27,.19,.03],b,8)
   });
  }else if(kind==='bellreef'){
   const light='#60ffed',copper='#f48c64',ink='#192550';
   skin(B,[[0,0,-12],[0,.4,-7],[0,1,0],[0,1,4],[0,.3,7],[0,-.1,8.4]],[[.1,.1],[2.9,2.6],[5,4.2],[4.8,3.8],[3,2.1],[.15,.15]],(i,u)=>cos(u)<-.3?'#ac6fc0':sin(11*u+i*.5)>.5?'#475c93':ink,24);
   for(const s of [-1,1]){
    for(let j=0;j<12;j++){
     const z=-9+j*1.3,r=sin((j+1)*PI/13),x=3.4*r;
     const h=6.2*r+1.2*sin(j*.9);
     const A=[s*x,2*r,z],D=[s*(x+2),h+2,z-2];
     skin(B,[A,[s*(x+1),h,z-.5],D],[.69,.45,.13],j%3?copper:'#ffce73');
     B.part('round',light,...D,.32,.44,.32);
     const gl=new T.Mesh(new T.SphereGeometry(.23,6,5),new T.MeshBasicMaterial({color:0xa8ffeb}));gl.position.set(...D);g.add(gl);
     const vein=new T.Mesh(new T.CylinderGeometry(.09,.16, new T.Vector3(...D).distanceTo(new T.Vector3(...A)),6),new T.MeshBasicMaterial({color:0xb6fff0}));vein.position.copy(new T.Vector3(...A).lerp(new T.Vector3(...D),.5));vein.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...D).sub(new T.Vector3(...A)).normalize());g.add(vein);
     const W=[s*(4+10*r),.22+1.6*cos(j*.53),z-3.6];
     sub(0,0,0,q=>{q.tri(A,W,[s*x,.6,z+2],j%2?'#2e92a3':'#465d94');
     q.bar('#73cfbf',A,W,.11);q.part('round',light,...W,.19,.21,.22)})
    }
    for(let j=0;j<6;j++){
     const x=s*(.8+j*.46),y=.08*j,k=j*.96;
     const pts=Array.from({length:11},(_,i)=>[x+s*(1+j*.39)*sin(.57*i+k),y-i*.74+sin(i*.82+k)*1.3,6+i*.98-2*sin(k)]);
     skin(B,pts,pts.map((v,i)=>.63-i*.054),(i,u)=>cos(u)>.6?light:i%3?ink:'#9162a7');
     B.part('round',light,...pts[10],.24,.51,.24)
    }
    for(let j=0;j<3;j++){
     const x=(3.38+j*.64)*s,y=1.9+j*.31,z=6.2-j*1.34,r=1.03-j*.23;
     B.part('round',ink,x,y,z,r,r,r);
     B.part('ball','#ffa565',x+s*r*.39,y,z+.25*r,.8*r,.82*r,.84*r);
     B.part('ball','#1b0d29',x+s*r*.66,y,z+.71*r,.29*r,.64*r,.42*r);
     B.part('ball',bone,x+s*r*.82,y+.34*r,z+.97*r,.14,.14,.14)
    }
   }
     g.userData.fans=true;
   // Runoff in broken threads under the luminous comb.
   for(const side of [-1,1])for(let j=1;j<11;j++){
    const z=-9+j*1.3,h=6.2*sin((j+1)*PI/13)+1.2*sin(j*.9),x=side*(3.4*sin((j+1)*PI/13)+2);
    for(let k=0;k<3;k++)B.bar('#9ae3dc',[x,h*.33*k+.12,z-2],[x+.07*side,h*.33*(k+1),z-2.08],.036)
   }
  }else if(kind==='dunesail'){
   B.part('round',b,0,1.15,0,2.4,1.1,3.1);
   B.part('round',a,0,1.6,-.2,2.2,1.35,2.6);
   for(let j=0;j<9;j++){const u=j*2.4,r=.2+.12*j;B.part('cliff',j%3?b:'#d8c38d',1.8*r*sin(u),2.5-.55*r,1.7*r*cos(u),.65,.42,.7)}
   const sail=sub(0,2.1,-.35,q=>{
    const edge=[];for(let i=0;i<=10;i++){const k=i/10,phi=(k-.5)*PI;edge.push([3.25*Math.sin(phi),.25+5.8*Math.cos(phi),-.7+2.2*Math.abs(Math.sin(phi))])}
    for(let i=0;i<10;i++){
     const root=[-.6+i*.12,.05,0],a0=edge[i],a1=edge[i+1],mid=v=>[v[0]*.62,v[1]*.58,v[2]*.62];
     q.tri(root,mid(a0),mid(a1),i%2?'#1e8b83':'#2dafa1');
     q.tri(mid(a0),a0,a1,i%2?'#ed7644':'#ffc568');q.tri(mid(a0),a1,mid(a1),'#dc4c3e');
     q.bar('#f6df95',root,a0,.065);q.bar('#6d3329',a0,a1,.085)
    }
   });sail.userData.retract=true;
   B.part('round','#8c8258',0,1.05,2.5,.78,.57,.9);for(const v of [-1,1])B.part('ball',e,v*.51,1.2,2.9,.13,.17,.12);
   for(const a0 of [-1,1])for(const z0 of [-1,1])sub(a0*1.35,.65,z0*1.36,q=>q.part('round','#776148',a0*.32,-.15,0,.48,.6,.81));
  }else if(kind==='glassbloom'){
   B.bar(b,[0,0,0],[0,1.35,0],.15);
   for(let j=0;j<8;j++){const u=j*PI/4,x=sin(u),z=cos(u);
    B.tri([0,1.3,0],[x*.7-z*.45,1.65,z*.7+x*.45],[x*1.55,2.14,z*1.55],j%2?a:'#c6fff5');
    B.tri([0,1.3,0],[x*1.55,2.14,z*1.55],[x*.7+z*.45,1.65,z*.7-x*.45],j%2?'#c6fff5':a);
    B.bar('#d8fff6',[0,1.48,0],[x*1.52,2.15,z*1.52],.045)
   }
   const center=new T.Mesh(new T.IcosahedronGeometry(.48,1),new T.MeshBasicMaterial({color:0xfff5b6}));center.position.y=1.73;g.add(center);
  }else if(kind==='driftwood'){
   B.bar(a,[-1.9,.44,-.1],[1.85,.56,.23],.37);B.bar(b,[.1,.5,0],[1.05,.86,1.05],.19);B.part('round',e,-1.92,.44,-.1,.15,.31,.31);
  }else if(kind==='pawprint'){
   const m=new T.Mesh(new T.CircleGeometry(.5,9),new T.MeshBasicMaterial({color:new T.Color(a),polygonOffset:true,polygonOffsetFactor:-1}));m.rotation.x=-PI/2;m.position.y=.12;m.scale.set(.57,1,1);g.add(m);
   for(let j=0;j<3;j++){const q=m.clone();q.geometry=m.geometry.clone();q.scale.set(.20,.28,1);q.position.set((j-1)*.25,.13,-.5+.09*Math.abs(j-1));g.add(q)}
  }else if(kind==='wakeglow'){
   const foam=new T.Mesh(new T.CircleGeometry(1,24),glow(a,.48));
   foam.rotation.x=-PI/2;foam.scale.set(1,.24,1);g.add(foam)
  }else if(kind==='reedlamp'){
   g.userData.fly=2;
   B.part('round',e,0,0,0,.46,.8,.46);
   for(let j=0;j<8;j++){
    const u=j*PI/4,at=(r,y)=>[sin(u)*r,y,cos(u)*r];
    skin(B,[at(.12,-1),at(.67,-.24),at(.6,.4),at(.07,1.12),at(.39,1.61)],[.06,.15,.09,.08,.012],j%2?a:b);
    skin(B,[at(.1,-.8),at(.23,-1.4),at(.42,-1.86)],[.06,.042,.015],a)
   }
   const aura=new T.Mesh(new T.SphereGeometry(.95,12,10),glow('#dfff79',.23));g.add(aura)
  }else if(o.legs===4){
   const [w,h,l]=o.body,y=o.h,H=o.head,Z=l+H*.5,Y=y+h*.45,lean={hound:.5,cat:.6,rat:.85,stag:.62,boar:.95,bull:.78,lizard:.9}[kind]||.7,crest={hound:.25,boar:.45,bull:.55}[kind]||.08;
   skin(B,[[0,y+.12*h,-l*1.02],[0,y+.1*h,-l*.78],[0,y+.14*h,-l*.25],[0,y,l*.25],[0,y+.12*h,l*.66],[0,y+.32*h,l*.98],[0,Y,Z]],[[.2*w,.25*h],[.82*w,.84*h],[lean*w,lean*h],[.98*w,1.02*h],[.88*w,(.92+crest*.5)*h],[H*.78,H*.85],[H*.6,H*.6]],pelt,10);
   // Skull, muzzle, and a jaw that hangs a little open.
   const m=o.snout||.35,J=Z+H*(.55+1.25*m);
   skin(B,[[0,Y+.1*H,Z-H*.8],[0,Y+.2*H,Z-H*.2],[0,Y+.16*H,Z+H*.45],[0,Y-.02*H,Z+H*(.5+.6*m)],[0,Y-.08*H,J]],[[.55*H,.6*H],[.92*H,.84*H],[.7*H,.6*H],[.42*H,.32*H],[.24*H,.18*H]],(i,u)=>i>2&&cos(u)>.4?deep:cos(u)>.5?b:a);
   skin(B,[[0,Y-.34*H,Z],[0,Y-.52*H,Z+H*(.4+.5*m)],[0,Y-.5*H,J-H*.12]],[[.5*H,.22*H],[.34*H,.15*H],[.16*H,.09*H]],(i,u)=>cos(u)>.3?'#7a2a34':b);
   B.part('ball',deep,0,Y+.02*H,J,.14*H,.12*H,.12*H);
   for(const s of [-1,1]){
    stare(B,s,H*.5,Y+.34*H,Z+H*.5,H*.2,!['stag','rat'].includes(kind));
    if(m>.5||kind==='cat')for(const k of [.05,.32,.6]){const z=J-H*(.1+k*m),r=k<.1?.1:.06;thorn(B,bone,[s*H*(.16+.2*k),Y-.2*H,z],[s*H*(.15+.2*k),Y-(k<.1?.62:.42)*H,z],r*H);thorn(B,bone,[s*H*(.12+.2*k),Y-.5*H,z-.12*H],[s*H*(.13+.2*k),Y-.24*H,z-.12*H],r*.8*H)}
    if(o.ears){const u=kind==='rat'?1.25:1;B.tri([s*H*.25,Y+.85*H,Z-.1*H],[s*H*.85,Y+.55*H,Z-.35*H],[s*H*.72*u,Y+1.75*H,Z-.55*H],b);B.tri([s*H*.33,Y+.85*H,Z-.04*H],[s*H*.78,Y+.6*H,Z-.26*H],[s*H*.69*u,Y+1.55*H,Z-.46*H],kind==='rat'?'#d99a94':deep)}
    if(kind==='skipper'){
     for(let j=0;j<7;j++){
      const u=j*.23+.16,root=[s*.34,Y+.31,Z-.09],tip=[s*(.34+1.16*sin(u)),Y+.31+cos(u),Z-.69];
      skin(B,[root,[s*(.4+.65*sin(u)),Y+.28+.56*cos(u),Z-.39],tip],[.055,.11,.015],j%2?'#429b96':b)
     }
     for(let j=0;j<14;j++){
      const t=j/14;
      B.part('round',j%3?'#f2cf96':'#38747a',s*(.48+.06*cos(t*5)),y+.12*sin(t*11),l*(t*1.4-.65),.047,.048,.11)
     }
    }
    if(kind==='rimehorn'){
     for(let i=0;i<8;i++)thorn(B,'#142031',[s*w*.37,y+h*.65,l*.77-i*.33],[s*w*.77,y+h*(1.36-i*.03),l*.75-i*.35],.21);
     const root=[s*.58,Y+.51,Z],arch=[s*1.47,Y+2.16,Z-.84];
     skin(B,[root,[s*1.35,Y+1.15,Z+.22],arch,[s*.93,Y+2.56,Z-1.31],[s*.67,Y+2.34,Z-1.88]],[.38,.32,.24,.14,.02],(i,u)=>i===1?'#7094b9':'#d8fcfa');
     for(let k=0;k<6;k++)thorn(B,'#d0edee',[s*.8,y+.95,1.8-.53*k],[s*1.48,y-.3+.21*sin(k),1.4-.53*k],.36)
    }
    if(kind==='hound'){
     // Pale cheek tufts frame the dark muzzle at street scale.
     const cheek=(x,y,z)=>[s*x*H,Y+y*H,Z+z*H];
     B.tri(cheek(.34,.06,.78),cheek(.83,.52,.2),cheek(1.38,.04,-.36),bone);
     B.tri(cheek(.34,.06,.78),cheek(1.38,.04,-.36),cheek(.72,-.65,.15),pale);
     B.tri(cheek(.27,.75,.25),cheek(.98,.65,-.06),cheek(.75,1.65,-.39),e)
    }
    if(o.tusks){let p=[s*H*.38,Y-.4*H,J-.3*H];for(const [x,yy,z,r] of [[.72,-.3,.02,.14],[.86,.12,.12,.1],[.74,.5,.02,.05]]){const v=[s*H*x,Y+yy*H,J+z*H];B.bar(bone,p,v,r*H);p=v}}
    if(kind==='bull'){let p=[s*H*.6,Y+.62*H,Z];for(const [x,yy,z,r] of [[1.25,.66,.1,.22],[1.75,1,.45,.16],[1.8,1.5,.85,.09]]){const v=[s*H*x,Y+yy*H,Z+z*H];B.bar(p[0]===s*H*.6?'#4b3a34':bone,p,v,r*H);p=v}thorn(B,bone,p,[p[0]-s*.1,p[1]+.35*H,p[2]+.3*H],.09*H)}
    if(kind==='stag'){// Antlers like a winter tree: they carry a little of the light.
     const Q=(x,yy,z)=>[s*H*x,Y+yy*H,Z+z*H];B.bar(bone,Q(.35,.75,-.1),Q(.9,1.7,-.5),.1);B.bar(bone,Q(.9,1.7,-.5),Q(1.25,2.8,-.35),.085);B.bar(bone,Q(1.25,2.8,-.35),Q(.95,4,0),.06);
     for(const [f,t] of [[[.6,1.2,-.28],[.8,1.7,.7]],[[1,2,-.47],[1.9,2.5,.1]],[[1.25,2.8,-.35],[2.1,3.6,-.4]],[[1.12,3.4,-.18],[1.5,4.4,.1]]]){thorn(B,bone,Q(...f),Q(...t),.08);B.part('ball',e,s*H*t[0],Y+t[1]*H,Z+t[2]*H,.09,.09,.09)}
    }
   }
   if(kind==='hound')for(let i=0;i<9;i++){const z=l*.95-i*l*.2,q=y+h*(1.02-.04*i)-(i===5||i===6?.2*h:0);thorn(B,i<3?bone:i%2?deep:b,[0,q-.15,z],[0,q+.62-.045*i,z-.42],.17)}
   if(kind==='hound')for(const s of [-1,1])for(let i=0;i<4;i++)B.bar(mix(a,bone,.25),[s*w*.5,y+h*.62,l*(.3-.2*i)],[s*w*(.93-.09*i),y-h*.1,l*(.22-.2*i)],.05);
   if(kind==='boar')for(let i=0;i<11;i++){const z=l*.95-i*l*.15,q=y+h*(1.18-.04*Math.abs(i-3));thorn(B,i%2?deep:'#8a5a3e',[(i%3-1)*.1,q-.3,z],[(i%3-1)*.2,q+.45,z-.3],.13)}
   if(kind==='bull'){B.part('round',b,0,y+h*.85,l*.35,w*.72,h*.55,l*.42);B.part('round',deep,0,Y-.1*H,Z-.35*H,H*.95,H*1.05,H*.5);for(let i=0;i<5;i++)B.bar('#d8a83c',[.2*H*sin(i*1.05-2.1),Y-.42*H-.2*H*(1-cos(i*1.05-2.1)),J+.1],[.2*H*sin(i*1.05-1.05),Y-.42*H-.2*H*(1-cos(i*1.05-1.05)),J+.1],.04)}
   if(kind==='stag')for(let i=0;i<8;i++){const u=i/8*tau;thorn(B,pale,[H*.7*sin(u),y+.45*h+H*.6*cos(u),l*.92],[H*1.15*sin(u),y+.1*h+H*.95*cos(u),l*.72],.2)}
   if(kind==='cat')for(const s of [-1,1]){for(let i=0;i<5;i++)B.bar(deep,[s*w*.2,y+h*(i===2?.82:.98),l*(.5-.28*i)],[s*w*(i===2?.68:.9),y+h*.15,l*(.42-.28*i)],.055);thorn(B,bone,[s*H*.24,Y-.15*H,Z+H*.72],[s*H*.26,Y-1.02*H,Z+H*.68],.11*H)}
   if(kind==='lizard'){for(let i=0;i<9;i++){const z=l*.9-i*l*.24,r=.75-.05*Math.abs(i-3);B.tri([0,y+h*.8,z+.22],[0,y+h*.75,z-.3],[0,y+h+r*.8,z-.22],i%2?e:mix(e,b,.4))}for(const s of [-1,1])for(let i=0;i<4;i++)B.tri([s*H*.55,Y+.5*H-.3*H*i,Z-.35*H],[s*H*.55,Y+.2*H-.3*H*i,Z-.35*H],[s*H*1.55,Y+.9*H-.55*H*i,Z-.75*H],i%2?b:mix(e,a,.5))}
   if(o.tail){const n=6,T0=o.tail,pts=[],rr=[];for(let i=0;i<=n;i++){const u=i/n,long=[0,1.35,1.9,2.6][T0];pts.push([kind==='cat'||kind==='rat'?.35*sin(u*4):0,y+(T0===1?.95*u*u+.1:kind==='cat'?-.35*sin(u*3)+.7*u*u*u:-(y-.25)*.8*u*u),-l*.9-long*u]);rr.push((T0===3?.5*h+.1:.2)*(1-u)+.035)}
    skin(B,pts,rr,(i,u)=>kind==='rat'?'#c98d88':kind==='cat'&&i%2?deep:cos(u)>.3?b:a,6)}
   const L=y-h*.2;
   for(const s of [-1,1])for(let i=0;i<2;i++){const z=l*.72*(1-2*i),k=max(.6,h)*(kind==='stag'?.75:1);
    sub(s*w*.62,L,z,q=>{const back=i?1:0;skin(q,[[0,.3*h,0],[0,-.12*L,back*.08],[0,-.42*L,back*.2-.04],[0,-.66*L,-back*.22],[0,-.9*L,.02]],[[.3*k,.42*k],[.29*k,.4*k],[.17*k,.22*k],[.11*k,.14*k],[.13*k,.15*k]],(j,u)=>j>2?b:cos(u)<-.5?b:a,7);
     if(kind==='stag'||kind==='bull'||kind==='boar')q.part('box',deep,0,-L+.12,.08,.36*k,.24,.42*k);
     else{q.part('ball',b,0,-L+.14,.12,.26*k,.16,.34*k);for(const x of [-.14,0,.14])thorn(q,bone,[x*k,-L+.14,.36*k],[x*1.25*k,-L+.02,.62*k],.055*k)}})}
  }else if(o.legs){
   const [w,h,l]=o.body,y=o.h,H=o.head;
   if(kind==='spider'){
    skin(B,[[0,y+.5,-l*.15],[0,y+.85,-l*.55],[0,y+1.05,-l*1.2],[0,y+.75,-l*1.9],[0,y+.35,-l*2.25]],[[.35,.3],[1,.85],[1.35,1.15],[.9,.8],[.12,.12]],(i,u)=>cos(u)>.85?e:cos(u)>.2?b:a,10);
    B.part('round',a,0,y+.15,l*.25,w*.85,h*.62,l*.62);B.part('round',b,0,y+.2,l+.15,H,H*.8,H*.8);
    for(const [x,yy,z,r] of [[.2,.42,.86,.17],[.5,.5,.66,.12],[.25,.72,.62,.11],[.62,.28,.55,.09]])for(const s of [-1,1])B.part('ball',e,s*x,y+yy,l+z,r,r,r);
    for(const s of [-1,1]){B.bar(deep,[s*.25,y,l+.75],[s*.32,y-.3,l+1.05],.13);thorn(B,bone,[s*.32,y-.25,l+1.05],[s*.15,y-.95,l+.95],.1)}
    for(let i=0;i<9;i++){const u=i*2.4;thorn(B,deep,[sin(u)*.9,y+1.2+.4*cos(u),-l*(.7+.12*i)],[sin(u)*1.6,y+1.9+.5*cos(u),-l*(.85+.12*i)],.05)}
   }else if(kind==='crab'){
    skin(B,[[0,y+.05,-l*1.02],[0,y+.2,-l*.7],[0,y+.25,0],[0,y+.18,l*.65],[0,y+.02,l]],[[w*.5,h*.3],[w*.92,h*.8],[w*1.12,h*1.05],[w*.95,h*.75],[w*.55,h*.28]],(i,u)=>cos(u)<-.1?pale:i%2?b:a,12);
    for(let i=0;i<9;i++){const u=(i-4)*.33;thorn(B,bone,[w*1.02*sin(u),y+.35+.45*cos(u),-.1],[w*1.35*sin(u),y+.6+1.05*cos(u),-.45],.16)}
    for(const [x,z] of [[.5,.35],[-.7,-.2],[-.2,.55]])B.part('cone','#e9e2d2',x,y+h*1.1,z,.22,.3,.22);
    for(const s of [-1,1])B.bar(deep,[s*.12,y-.1,l*1.02],[s*.3,y-.42,l*1.12],.07)
   }else{
    skin(B,[[0,y+.05,-l*1.05],[0,y+.3,-l*.6],[0,y+.35,0],[0,y+.2,l*.55]],[[.2,.2],[w*.95,h*.85],[w*1.05,h],[w*.75,h*.6]],(i,u)=>cos(u)>.93?deep:cos(u)<-.2?deep:i%2?a:mix(a,e,.18),14);
    B.part('round',b,0,y+.15,l*.75,w*.72,h*.6,.5);B.part('round',a,0,y+.1,l+.3,H*.85,H*.65,H*.8);
    let p=[0,y+.45,l+.55];for(const [yy,z,r] of [[.95,.85,.16],[1.55,.95,.12]]){const v=[0,y+yy,l+z];B.bar(deep,p,v,r);p=v}for(const s of [-1,1])thorn(B,deep,p,[s*.45,y+2.1,l+1.15],.11);
    for(const s of [-1,1]){thorn(B,deep,[s*.25,y,l+.8],[s*.12,y-.05,l+1.45],.1);B.part('ball',e,s*H*.6,y+.25,l+.65,.14,.14,.12)}
   }
   if(o.stalks)for(const s of [-1,1]){B.bar(a,[s*.5,y+h*.6,l*.8],[s*.6,y+h+.7,l],.1);B.part('ball',e,s*.6,y+h+.8,l,.24,.24,.24);B.part('ball','#0b0a10',s*.6,y+h+.8,l+.18,.08,.16,.1)}
   const n=o.legs/2;
   for(const s of [-1,1])for(let i=0;i<n;i++){const z=l*.72*(1-2*i/(n-1)),f=(i-(n-1)/2)*-.42,up=kind==='spider'?1.25:.5,far=kind==='spider'?1.9:1.4;
    sub(s*w*.8,y,z,q=>{const K=[s*w*.85,up,f],F=[s*w*far,-y,f*1.9];skin(q,[[0,0,0],[K[0]*.5,up*.62,K[2]*.5],K],[.13,.19,.12],a,6);skin(q,[K,[(K[0]+F[0])/2+s*.12,(K[1]+F[1])/2+.2,(K[2]+F[2])/2],F],[.13,.11,.02],(j)=>j?deep:b,6)})}
   if(o.claws)for(const s of [-1,1])sub(s*w*.9,y,l*.8,q=>{skin(q,[[0,0,0],[s*.55,.1,.35],[s*.75,.25,.95]],[.18,.24,.2],b,7);q.part('round',a,s*.78,.38,1.55,.56,.5,.72);skin(q,[[s*.95,.5,1.9],[s*1.05,.66,2.45],[s*.72,.55,2.95]],[.3,.22,.03],(i)=>i?bone:a,7);skin(q,[[s*.55,.2,1.95],[s*.4,.12,2.4],[s*.62,.22,2.8]],[.22,.15,.03],(i)=>i?bone:b,7);for(let i=0;i<3;i++)q.part('cone',bone,s*(.72+.03*i),.42,2.1+.24*i,.07,.2,.07)})
  }else if(o.wings){
   const [w,h,l]=o.body,H=o.head,W=o.wings;
   skin(B,[[0,0,-l*1.05],[0,0,-l*.5],[0,.03,l*.2],[0,.12,l*.8],[0,.18,l+.1]],[[w*.15,h*.15],[w*.75,h*.7],[w,h],[w*.7,h*.75],[H*.6,H*.6]],(i,u)=>kind==='wasp'||['moth','glassmoth'].includes(kind)?(i%2?b:a):pelt(i,u),9);
   B.part('round',a,0,.2,l+.15,H,H*.95,H);
   if(kind==='crow'){skin(B,[[0,.16,l+.45],[0,.1,l+.85],[0,-.08,l+1.25]],[.17,.12,.02],'#e2a63a',6);for(const x of [-1,0,1])B.tri([x*.1-.08,0,-l*.8],[x*.1+.08,0,-l*.8],[x*.42,-.05,-l*1.9],x?b:a);for(let i=0;i<4;i++)thorn(B,b,[0,.45+.05*i,l+.2-.15*i],[0,.85-.03*i,l-.15-.2*i],.09)}
   if(kind==='wasp'){thorn(B,deep,[0,0,-l],[0,-.35,-l-1],.11);for(const s of [-1,1]){thorn(B,deep,[s*.2,0,l+.4],[s*.05,-.1,l+.85],.08);B.bar(deep,[s*.12,.5,l+.3],[s*.4,.95,l+.75],.035);for(const z of [.4,0,-.4])B.bar(deep,[s*.3,-.3,z],[s*.55,-1,z-.2],.04)}}
   if(kind==='bat')for(const s of [-1,1]){thorn(B,bone,[s*.12,.02,l+.5],[s*.12,-.25,l+.52],.05);B.tri([s*.08,.5,l+.15],[s*.42,.35,l+.05],[s*.5,1.35,l-.05],b);B.tri([s*.14,.52,l+.19],[s*.38,.42,l+.12],[s*.46,1.15,l+.02],'#c0707a')}
   if(['moth','glassmoth'].includes(kind))for(let i=0;i<9;i++)B.part('ball',pale,.36*sin(i*.7),.2+.3*cos(i*.7),l*.75,.16,.16,.16);
   for(const s of [-1,1]){
    B.part('ball',e,s*H*.6,.3,l+.1+H*.6,kind==='wasp'||['moth','glassmoth'].includes(kind)?.2:.14,kind==='wasp'?.26:.14,.13);
    if(o.stalks)for(let i=0;i<4;i++){B.bar(b,[s*(.1+.12*i),.4+.18*i,l+.2+.14*i],[s*(.22+.12*i),.58+.18*i,l+.34+.14*i],.035);B.bar(b,[s*(.2+.12*i),.55+.18*i,l+.32+.14*i],[s*(.45+.1*i),.6+.18*i,l+.3+.14*i],.02)}
    sub(s*w*.6,.1,0,q=>{
     if(kind==='crow'){const E=[s*W*.62,.18,.42];q.tri([0,0,l*.8],E,[0,0,-l*.7],a);q.tri(E,[s*W*.5,.05,-l*.9],[0,0,-l*.7],b);for(let i=0;i<6;i++){const u=.1+i*.3;q.tri([E[0]-s*.09*i,.16,E[2]-.16*i],[E[0]-s*(.09*i+.14),.14,E[2]-.16*i-.22],[s*(W*.62+cos(u)*W*.5-.08*i),.12,E[2]+.25-sin(u)*W*.62],i%2?a:b)}}
     else if(kind==='bat'){const tip=[s*W,.35,-.1],F=[tip,[s*W*.86,.05,-l*2.1],[s*W*.5,0,-l*2.2],[s*W*.16,0,-l*1.4]],K=[s*W*.42,.42,.55],dip=[[s*W*.82,.1,-l*1],[s*W*.62,.05,-l*1.55],[s*W*.3,.02,-l*1.4]];q.bar(b,[0,0,.2],K,.07);for(const f of F)q.bar(b,K,f,.035);for(let i=0;i<3;i++){q.tri(K,F[i],dip[i],a);q.tri(K,dip[i],F[i+1],mix(a,e,.12))}q.tri(K,F[3],[0,0,.2],a);thorn(q,bone,K,[K[0]+s*.05,K[1]+.35,K[2]+.2],.05)}
     else if(['moth','glassmoth'].includes(kind)){q.tri([0,0,l*.7],[s*W*.9,.3,l*1.3],[0,0,-.1],a);q.tri([s*W*.9,.3,l*1.3],[s*W*.95,.2,-.15],[0,0,-.1],mix(a,b,.4));q.tri([0,0,0],[s*W*.72,.1,-.3],[s*W*.6,.02,-l*1.9],b);q.tri([0,0,0],[s*W*.6,.02,-l*1.9],[s*.2,0,-l*1.1],a);q.part('ball',deep,s*W*.62,.23,.35,.36,.05,.36);q.part('ball',e,s*W*.62,.26,.35,.22,.06,.22);q.part('ball',e,s*W*.42,.06,-.75,.16,.05,.16)}
     else if(kind==='threadwing'){const tip=[s*W*1.18,.3,l*.92],bend=[s*W*.64,.08,-l*.9];q.tri([0,0,l*.56],tip,bend,a);q.tri([0,0,l*.56],bend,[0,0,-l*.8],b);for(let j=0;j<4;j++){const f=(j+1)/5;q.bar('#d0ffff',[0,.035,l*.3],[tip[0]*f,.06,tip[2]*f],.04)}q.bar('#defcff',tip,bend,.04)}
     else if(kind==='wasp'){q.tri([0,.1,.25],[s*W*1.15,.35,.15],[s*W*.85,.2,-.55],'#dfeaf2');q.tri([0,.1,.25],[s*W*.85,.2,-.55],[0,.05,-.1],'#b9cbd8');q.tri([0,.05,-.1],[s*W*.75,.15,-.6],[s*W*.4,.05,-1],'#cfdde6')}
     else{const T1=[s*W,.25,-.25];q.tri([0,0,l*.95],[s*W*.5,.15,l*.65],[0,0,-l*.7],a);q.tri([s*W*.5,.15,l*.65],T1,[s*W*.42,.06,-l*.55],mix(a,b,.35));q.tri([s*W*.5,.15,l*.65],[s*W*.42,.06,-l*.55],[0,0,-l*.7],b);for(const [x,z] of [[.35,.25],[.55,0],[.3,-.3]])q.part('ball',e,s*W*x,.16,z,.12,.04,.12)}
    })
   }
   g.userData.fly=o.fly
  }else if(o.ghost){
   // Something that kept the outline of a person, and nothing else.
   const hem=(i,u)=>i<2?(cos(u*5+i)>0?deep:b):cos(u*3)>.4?b:a,thin=kind==='shade';
   const S=thin?.72:1;
   skin(B,o.veil?[[0,.1,-.3],[0,.9,-.12],[0,2.1,0],[0,3.1,0],[0,4.1,0],[0,4.65,.05]]:[[.1,.55,-.15],[-.05,1.2,-.05],[.08,2.1,0],[0,3.1,0],[0,4.1,-.05],[0,4.6,.05]],o.veil?[[2.2,2.4],[1.75,1.8],[1.05,1],[.55,.45],[.75,.5],[.25,.25]]:[[1.05*S,.9*S],[.82*S,.72*S],[.72*S,.6*S],[.68*S,.5*S],[.95*S,.55*S],[.3,.3]],o.veil?(i,u)=>cos(u*7)>0?a:mix(a,b,.45):hem,12);
   if(kind==='slack'){// An empty coat with its hood up. There is nobody in the hood.
    skin(B,[[0,4.4,-.1],[0,5,-.22],[0,5.75,-.12],[0,6.15,.3]],[[.62,.55],[.78,.7],[.62,.66],[.08,.1]],(i,u)=>cos(u)<-.35?deep:a,12);
    B.part('ball','#07080d',0,5.15,.38,.5,.62,.32);B.part('ball',e,0,5.02,.62,.2,.34,.12);
    for(let i=0;i<5;i++)B.bar(mix(b,'#fff',.3),[-.5+.25*i,4.05-.1*(i%2),.5],[-.42+.25*i,2.6-.3*(i%3),.62],.045)
   }else if(kind==='drowned'){
    B.part('round',a,0,5.2,.05,.6,.74,.6);B.part('ball','#0a1a1c',0,4.92,.52,.24,.34,.16);
    for(const s of [-1,1]){B.part('ball','#0a1a1c',s*.24,5.35,.5,.18,.2,.14);B.part('ball',e,s*.24,5.35,.6,.08,.09,.08)}
    for(let i=0;i<11;i++){const u=1.35+i*.36;skin(B,[[.5*sin(u),5.65,.5*cos(u)],[.72*sin(u),4.9,.7*cos(u)],[.8*sin(u+.2),4-.5*(i%3),.75*cos(u+.2)]],[.13,.1,.02],i%2?'#2f6a4a':'#1f4a3c',5)}
    for(let i=0;i<7;i++)B.part('round',i%2?'#8a5a3a':'#5f4030',.95*sin(-1.3+i*.42),4.35-.42*i,.7*cos(-1.3+i*.42),.18,.13,.12);
    for(const [x,yy] of [[.4,3.6],[-.3,2.7],[.35,2]])B.part('cone','#dcd6c4',x,yy,.55,.16,.16,.16)
   }else if(kind==='shade'){
    skin(B,[[0,4.5,.02],[0,5,.05],[0,5.7,.02],[0,6.1,-.1]],[[.22,.24],[.42,.46],[.5,.5],[.1,.12]],a,10);
    for(const s of [-1,1]){B.tri([s*.1,5.28,.56],[s*.46,5.62,.4],[s*.16,5.42,.58],e);let p=[s*.35,5.85,0];for(const v of [[s*.8,6.5,-.15],[s*.75,7.2,.05]]){B.bar(a,p,v,.09);p=v}thorn(B,a,p,[s*.4,7.75,.25],.09);for(let i=0;i<3;i++)thorn(B,a,[s*.75,4.15-.25*i,-.1],[s*(1.5-.2*i),4.75-.35*i,-.5],.12)}
    for(let i=0;i<6;i++)B.tri([-.27+.09*i,5.02,.5],[-.18+.09*i,5.02,.5],[-.225+.09*i,4.84,.53],e)
   }else{
    B.part('round','#e9e2ee',0,5.2,.05,.52,.7,.52);for(const s of [-1,1])B.part('ball',e,s*.2,5.25,.48,.13,.2,.1);B.bar(e,[-.14,4.88,.5],[.16,4.92,.5],.03);
    skin(B,[[0,6,-.05],[0,5.6,-.3],[0,4.6,-.62],[0,3.1,-1],[0,1.4,-1.7],[0,.15,-2.8]],[[.12,.12],[.72,.45],[1,.42],[1.15,.36],[1.35,.3],[1.6,.12]],(i,u)=>cos(u*6)>.2?a:mix(a,b,.3),12);
    for(let i=0;i<8;i++)B.part('ball',i%2?'#7a3050':'#caa8b8',.6*sin(i*.79),5.85+.04*(i%2),.55*cos(i*.79),.17,.15,.17);for(let i=0;i<4;i++)B.part('ball',i%2?'#7a3050':'#caa8b8',-.2+.14*i,3.4+.1*(i%2),.75,.17,.17,.15)
   }
   for(const s of [-1,1])sub(s*.8*(thin?.85:1),4.1,0,q=>{const k=thin?1.25:1;skin(q,[[0,.1,0],[s*.16,-.8*k,.35],[s*.22,-1.7*k,.85],[s*.3,-2.3*k,1.25]],[o.veil?.3:.24,o.veil?.24:.2,.14,.12],(i)=>i>1?mix(a,b,.6):a,7);for(let i=0;i<4;i++)thorn(q,kind==='slack'?b:thin?a:pale,[s*(.3+.08*(i-1.5)),-2.25*k,1.25],[s*(.32+.2*(i-1.5)),-2.95*k,1.55+.1*(i%2)],.06)});
   for(let i=0;i<6;i++)sub(sin(i*tau/6)*.7,.9,cos(i*tau/6)*.5,q=>{const u=i*tau/6;q.tri([-.2*cos(u),.45,.2*sin(u)],[.2*cos(u),.45,-.2*sin(u)],[sin(u)*.45,-.9,cos(u)*.45],i%2?b:deep)});
   g.userData.drift=1
  }else if(kind==='puppet'||kind==='scarecrow'){
   // Four independent pivots in stage order: left arm and leg, then right.
   const straw=kind==='scarecrow',gold='#f9bd51',ink='#21152a',cord='#e7d098';
   if(straw){
    // A torn, stuffed smock on a crooked orchard pole.
    B.bar(deep,[0,1.2,0],[0,5.2,0],.15);
    B.bar(b,[-2.42,4.24,-.12],[2.4,3.82,-.12],.13);
    skin(B,[[0,1.5,0],[0,2.6,0],[0,3.6,0],[0,4.02,0],[0,4.2,0]],
     [[.96,.54],[.52,.39],[.84,.54],[1,.38],[.35,.28]],(i,u)=>cos(4*u+i)>.5?mix(b,a,.24):b,10);
    for(let i=0;i<14;i++){
     const u=i*tau/14,v=(i+1)*tau/14;
     B.tri([.92*sin(u),1.65,.52*cos(u)],[.92*sin(v),1.65,.52*cos(v)],[1.21*sin(v),.74+.63*sin(7*u+.7),.69*cos(v)],i%2?b:deep);
     thorn(B,i%2?gold:a,[.5*sin(u),2.7,.38*cos(u)],[1.05*sin(u),1.45+.24*sin(i*5),.67*cos(u)],.075)
    }
    B.part('cylinder',cord,0,2.62,0,.6,.13,.43);
    B.part('round',a,0,4.87,.07,.76,.83,.69);
    B.part('cylinder','#9f3826',0,4.19,0,.68,.28,.53);
    B.tri([-.3,4.28,.4],[-.4,3.96,.35],[-1.96,3.12,.12],'#d44823');
    // A collapsed brim and a bent crown, tied on with red wool.
    skin(B,[[0,5.34,0],[0,5.46,0],[.1,5.6,0],[.25,6.12,0],[.73,6.34,0],[.99,6.16,0]],
     [1.49,1.53,.82,.53,.21,.04],(i,u)=>i===2?'#ad3729':i===0?deep:b,12);
    for(let i=0;i<9;i++){
     const x=(i-4)*.132,y=4.49+x*x*.67,z=.72-x*x*.49;
     B.bar(ink,[x-.08,y-.035,z],[x+.08,y+.035,z],.045);
     if(i%2)B.bar(ink,[x-.04,y+.12,z],[x+.04,y-.13,z],.029)
    }
   }else{
    // Lacquered theatre automaton, cut porcelain face, split jaw and escapement.
    B.part('cylinder',deep,0,2.15,0,.66,.45,.5);
    skin(B,[[0,2.22,0],[0,3.02,0],[0,3.82,0],[0,4.14,0]],
     [[.59,.41],[.54,.45],[.89,.55],[.55,.32]],(i,u)=>cos(5*u)>.7?mix(a,b,.36):b,10);
    B.part('cylinder',gold,0,2.41,0,.66,.13,.48);
    B.part('ball',gold,0,3.19,.48,.39,.41,.12);
    B.part('ball',ink,0,3.19,.56,.27,.29,.09);
    B.bar(gold,[0,3.14,.65],[.14,3.39,.65],.043);
    B.part('ball',deep,0,4.96,-.04,.83,.91,.72);
    B.part('round',bone,0,4.97,.23,.76,.71,.6);
    B.part('box',ink,0,4.52,.62,.8,.24,.24);
    B.part('box',pale,0,4.32,.54,.86,.24,.43);
    for(let i=0;i<12;i++){
     const u=tau*i/12;
     B.tri([0,4.28,0],[sin(u),4+.12*(i%2),cos(u)*.74],[sin(u+.54),4+.12*((i+1)%2),cos(u+.54)*.74],i%2?bone:gold)
    }
    for(let i=-1;i<=1;i++)B.part('box',bone,.22*i,4.58,.76,.14,.12,.08);
    B.bar(gold,[0,5.7,0],[0,6.38,0],.065);
    for(const s of [-1,1]){
     B.part('ball',gold,s*.23,6.35,0,.26,.23,.08);
     B.part('ball',deep,s*.23,6.35,.06,.13,.11,.04);
     B.part('ball','#b22e43',s*.49,4.74,.66,.14,.12,.07)
    }
   }
   for(const s of [-1,1]){
    const y=straw?4.96:5.07,z=straw?.65:.81;
    B.part('ball',ink,s*.31,y,z,.245,.22,.1);
    B.part('ball',straw?e:gold,s*.31,y,z+.08,.115,.145,.055);
    B.part('ball',straw?gold:e,s*.31,y,z+.13,.045,.1,.03);
    if(straw)for(let i=0;i<5;i++)thorn(B,i%2?a:gold,[s*.52,5.27,.09*i],[s*(.89+i*.1),4.77+.32*sin(i*2),.1*i],.079);
    sub(s*.88,4-s*.08,0,q=>{
     const elbow=[s*(straw?1.02:.3),straw?-.25:-1,.11],hand=[s*(straw?1.47:.64),straw?-1.19:-1.86,.46];
     q.bar(b,[0,0,0],elbow,.25);q.bar(a,elbow,hand,.14);
     q.part('ball',straw?cord:gold,...elbow,.24,.23,.24);
     q.part('round',straw?b:bone,...hand,.23,.28,.22);
     for(let j=-2;j<=2;j++)thorn(q,straw?(j%2?a:gold):deep,hand,[hand[0]+j*.17,hand[1]-.48-.18*cos(j),.76],.07)
    });
    sub(s*.37,1.99,0,q=>{
     const knee=[s*.12,-.97,.18];
     q.bar(b,[0,0,0],knee,.21);q.bar(a,knee,[s*.21,-1.81,.05],.15);
     q.part('round',straw?cord:gold,...knee,.22,.22,.22);
     q.part('box',deep,s*.21,-1.8,.18,.5,.33,.84)
    })
   }
  }else if(o.golem){
   const w=o.thin?.62:1.15,stoneish=!o.thin&&kind!=='brass';
   if(o.thin){
    B.part('cliff',a,0,3.1,0,w*1.1,2.2,w*.8);B.part('box',b,0,1.95,0,w*1.5,.5,w*1.1);B.part('round',a,0,4.75,.1,.6,.7,.6)
   }else if(kind==='brass'){
    // Riveted boiler, chimney, a grille for a mouth.
    B.part('cylinder',a,0,3.1,0,1.35,2.1,1.1);B.part('cylinder',b,0,2.15,0,1.45,.25,1.2);B.part('cylinder',b,0,4.05,0,1.45,.25,1.2);
    B.part('cylinder',b,.75,5,-.6,.22,1.6,.22);B.part('cylinder',a,0,4.75,.15,.8,.95,.75);B.part('ball',b,0,5.35,.15,.8,.35,.75);
    for(const x of [-.3,0,.3])B.part('box',b,x,4.45,.85,.12,.3,.1);B.part('round',e,0,3.2,1,.45,.45,.2);
    for(let i=0;i<8;i++)B.part('ball','#ffe2a0',1.4*sin(i*tau/8),4.05,1.15*cos(i*tau/8),.1,.1,.1)
   }else{
    // Boulders that have agreed to be a person: no two alike, a slab for a brow.
    B.part('round',a,0,3.35,-.05,1.65,1.2,1.15);B.part('round',b,.35,2.35,.1,1.1,.8,.95);B.part('round',a,-.75,4,-.2,.9,.75,.85);B.part('round',b,.85,4.05,-.15,.8,.7,.8);
    B.part('cliff',a,0,4.85,.25,.72,.95,.7);B.part('box',b,0,5.2,.55,1.35,.3,.6);
    if(kind==='ice')for(let i=0;i<7;i++)B.part('cone',i%2?e:a,-1.2+.4*i,4.6+.5*sin(i*2),-.7,.24,1.6+.5*cos(i*3),.24,.2*(i-3));
    else if(kind==='mossman'){for(let i=0;i<11;i++)B.part('ball',i%3?'#7fb85a':'#a5d06a',1.5*sin(i*2.4),2.6+.24*i,.95*cos(i*2.4)-.1,.42,.24,.42);B.bar('#6b4a2c',[-.3,5.2,.1],[-.8,6.5,-.2],.1);B.bar('#6b4a2c',[.3,5.2,.1],[.9,6.3,-.2],.1);B.part('ball','#8fc46a',-.8,6.6,-.2,.4,.3,.4);B.part('ball','#8fc46a',.9,6.4,-.2,.35,.28,.35)}
    else{for(let i=0;i<5;i++)B.part('cliff',i%2?b:a,-1+.5*i,4.6+.3*sin(i*2),-.75,.35,.8+.4*(i%2),.35,i);B.part('box',e,0,3.4,1.08,.14,1,.1);B.part('box',e,.25,3.6,1.08,.5,.12,.1)}
   }
   for(const s of [-1,1]){
    B.part('ball',e,s*.27,o.thin?4.85:4.9,o.thin?.6:.92,.16,.15,.1);
    sub(s*w*1.25,3.9,0,q=>{q.bar(b,[0,0,0],[s*.25,-1.4,.1],.3*w);if(stoneish){q.part('round',a,s*.12,-.5,0,.55,.7,.55);q.part('round',a,s*.35,-1.95,.2,.78,.82,.78);q.part('cliff',b,s*.7,-2.2,.55,.25,.5,.25)}else q.part(o.thin?'ball':'cylinder',a,s*.3,-1.9,.2,.5*w,.55*w,.5*w)});
    sub(s*w*.6,1.8,0,q=>{q.bar(b,[0,0,0],[0,-1.4,0],.32*w);q.part(stoneish?'round':'box',a,0,-1.5,.15,(stoneish?.62:.75)*w,.45,(stoneish?.75:1)*w)})}
   if(o.hat){B.part('cylinder',b,0,5.35,.1,1.2,.12,1.2);B.part('cone',b,0,5.9,.1,.65,1.2,.65);for(let i=0;i<7;i++)B.part('box','#e0c070',.7*sin(i*.9),1.4,.5*cos(i*.9),.07,.8,.07,i);B.part('box','#3a241c',0,4.6,.62,.5,.07,.06)}
  }else if(o.coils){
   const mark=(i,u,j)=>cos(u)<-.35?pale:kind==='worm'?(i?b:a):(cos(u)>.7?(j%2?e:deep):(i+j)%2?a:b);
   for(let i=0;i<o.coils;i++){const r=max(.12,.64-.055*i),r2=max(.05,.64-.055*(i+1));sub(0,.6,-i*.8,q=>{
    skin(q,[[0,0,.5],[0,.02,.1],[0,0,-.5]],[[r*.96,r*.88],[r*(kind==='worm'?1.14:1.04),r*(kind==='worm'?1.06:.95)],[r2,r2*.92]],(k,u)=>mark(k,u,i),9);
    if(kind==='eel'&&i)q.tri([0,r*.7,.45],[0,r*.6,-.5],[0,r+.5,-.35],i%2?e:b);
    if(!i&&kind==='worm'){// No face. Only a door, with teeth all the way round.
     skin(q,[[0,.1,.4],[0,.3,.95],[0,.42,1.3]],[.66,.86,.7],(k)=>k?b:a,12);q.part('ball','#3a0d18',0,.42,1.22,.62,.62,.16);for(let k=0;k<12;k++){const u=k/12*tau;thorn(q,bone,[.62*sin(u),.42+.62*cos(u),1.28],[.24*sin(u),.42+.24*cos(u),1.5],.1)}
    }else if(!i){
     if(kind==='snake')for(const s of [-1,1]){q.tri([s*.25,.95,.1],[s*1.25,.75,-.05],[s*.45,-.45,.15],b);q.tri([s*.35,.8,.16],[s*1,.66,.02],[s*.5,-.1,.2],e)}
     skin(q,[[0,.2,.2],[0,.42,.55],[0,.45,.95],[0,.36,1.4],[0,.3,1.62]],[[.5,.42],[.66,.42],[.58,.34],[.36,.22],[.14,.1]],(k,u)=>cos(u)>.2?(k%2?a:b):a,9);
     skin(q,[[0,.12,.5],[0,.0,1],[0,.02,1.45]],[[.46,.16],[.38,.12],[.12,.06]],(k,u)=>cos(u)>.2?'#a03a4a':pale,8);
     for(const s of [-1,1]){stare(q,s,.4,.62,1,.15);thorn(q,bone,[s*.2,.26,1.4],[s*.17,-.16,1.46],.06);if(kind==='eel')for(let k=0;k<4;k++)thorn(q,bone,[s*(.34-.06*k),.04,.95+.14*k],[s*(.36-.06*k),.3,1+.14*k],.04)}
     if(kind==='snake'){q.bar('#d2354a',[0,.08,1.4],[0,.02,1.95],.035);for(const s of [-1,1])q.bar('#d2354a',[0,.02,1.95],[s*.14,.08,2.2],.025)}
     else{q.bar(b,[0,.75,.9],[0,1.35,1.4],.035);q.part('ball',e,0,1.35,1.5,.15,.15,.15)}
    }})}
   g.userData.coil=1
  }else if(o.blob){
   if(kind==='slime'){skin(B,[[0,.02,0],[0,.35,0],[0,1,0],[0,1.65,0],[0,2.05,0]],[1.45,1.35,1.12,.72,.08],(i)=>i<1?b:i>2?pale:a,12);for(const [x,y,z,r] of [[.45,.7,.75,.16],[-.6,1.2,.35,.12],[.1,1.6,.35,.1]])B.part('ball',pale,x,y,z,r,r,r);skin(B,[[-.45,.72,1.12],[0,.58,1.27],[.45,.72,1.12]],[.03,.11,.03],e,6);B.part('box',bone,-.12,.42,.95,.1,.5,.08);B.part('ball',b,1.35,.15,.6,.3,.17,.3);B.part('ball',b,-1.3,.12,-.7,.22,.13,.22)}
   else B.part('round',a,0,1,0,1.15,1,1.15);
   if(o.cap){skin(B,[[0,1.6,0],[0,1.75,0],[0,2.25,0],[0,2.85,0],[0,3.1,0]],[1.1,2,1.75,.95,.08],(i)=>i?b:pale,14);for(let i=0;i<8;i++){const u=i*2.4,h=i/8;B.part('ball','#fff4dc',sin(u)*(1.75-1.1*h),2.15+.75*h,cos(u)*(1.75-1.1*h),.3-.12*h,.15,.3-.12*h)}for(const s of [-1,1])B.part('ball',b,s*.62,.85,.88,.18,.12,.1);skin(B,[[-.2,.85,1.07],[0,.78,1.12],[.2,.85,1.07]],[.02,.05,.02],e,5)}
   if(o.spikes)for(let i=0;i<26;i++){const u=i*2.4,h=1-i/13,r=Math.sqrt(max(0,1-h*h));thorn(B,i%3?b:mix(b,e,.45),[r*cos(u)*.9,1+h*.9,r*sin(u)*.9],[2.15*r*cos(u),1+2.15*h,2.15*r*sin(u)],.13)}
   for(const s of [-1,1]){B.part('ball',e,s*.4,1.25,.95,.19,.26,.14);B.part('ball','#fff',s*.4+.06,1.35,1.07,.06,.07,.04)}
   g.userData.hop=1
  }else if(o.bell){
   skin(B,[[0,-.05,0],[0,.15,0],[0,.7,0],[0,1.2,0],[0,1.45,0]],[1.25,1.42,1.25,.7,.06],(i,u)=>i<1?b:cos(u*7)>.2?a:mix(a,'#ffffff',.4),14);B.part('round',e,0,.5,0,.5,.42,.5);
   for(let i=0;i<14;i++)B.part('ball',i%2?e:b,1.32*sin(i*tau/14),0,1.32*cos(i*tau/14),.13,.16,.13);
   for(let i=0;i<7;i++)sub(sin(i*.9)*.8,0,cos(i*.9)*.8,q=>skin(q,[[0,.1,0],[.16,-.7,.05],[-.14,-1.5,0],[.1,-2.4,.1]],[i%2?.16:.08,i%2?.14:.07,.07,.015],i%2?a:b,5));
   g.userData.fly=o.fly
  }else if(o.orb){
   const m=new T.Mesh(new T.IcosahedronGeometry(.62,1),new T.MeshBasicMaterial({color:a}));g.add(m);
   const h=new T.Mesh(new T.IcosahedronGeometry(1.25,1),glow(b,.35));g.add(h);g.userData.fly=o.fly
  }else if(o.fin){
   B.tri([0,0,2],[0,5,-1],[0,0,-2],a);B.tri([.4,0,0],[0,5,-1],[0,0,-2],b);B.part('round',a,0,-1.4,0,1.7,1.6,5);
   B.tri([0,0,-6],[0,2.4,-7.6],[0,0,-7],b);
   for(const s of [-1,1])B.part('ball',o.c[2],s*1,-.5,3.7,.2,.2,.2)
  }else if(o.hump){
   const k=o.big?2:1,scale=(i,u)=>cos(u)<-.45?pale:cos(u)>.72?deep:i%2?a:b;
   // Each turn of the body comes up out of the water and goes down again.
   for(let i=0;i<o.hump;i++)sub(0,0,-i*7*k,q=>{const r=(1.75-.2*i)*k,P=[],R=[];for(let j=0;j<=8;j++){const u=j/8*PI;P.push([0,(-2.2+4.6*sin(u)*(1-.07*i))*k,cos(u)*3.1*k]);R.push([r,r*1.05])}skin(q,P,R,scale,9);
    for(let j=1;j<8;j++){const u=j/8*PI,y=(-2.2+4.6*sin(u)*(1-.07*i))*k,z=cos(u)*3.1*k,n=r*.9;q.tri([0,y+n*sin(u),z+n*cos(u)+.5*k],[0,y+n*sin(u),z+n*cos(u)-.5*k],[0,y+(n+1.5*k)*sin(u),z+(n+1.2*k)*cos(u)-.5*k],j%2?e:mix(e,b,.5))}
    if(o.big&&i===1){q.bar('#6b4a34',[.6,3.2,0],[2.6,12,-1.5],.4);q.bar('#6b4a34',[-.4,9.2,-1.6],[4.6,8.2,-.6],.22);q.tri([.4,9,-1.5],[4.2,8.1,-.7],[2,4.6,-.6],'#cfc4a8')}});
   sub(0,0,6*k,q=>{const P=[],R=[];for(let j=0;j<=8;j++){const u=j/8;P.push([0,(-3+11.2*u)*k,(-3.4+3.4*sin(u*2.6)+.6*u)*k*.9]);R.push([(1.95-.7*u)*k,(1.95-.7*u)*k])}skin(q,P,R,scale,10);
    for(let j=1;j<8;j++){const u=j/8,y=(-3+11.2*u)*k,z=(-3.4+3.4*sin(u*2.6)+.6*u)*k*.9-(1.8-.7*u)*k;q.tri([0,y-.7*k,z+.2],[0,y+.7*k,z+.2],[0,y+.7*k,z-1.7*k],j%2?e:mix(e,b,.5))}
    // Skull, and a jaw hung open.
    skin(q,[[0,8.1*k,-1.4*k],[0,8.9*k,-.2*k],[0,9*k,1.6*k],[0,8.5*k,3.4*k],[0,8.25*k,4.9*k]],[[1.1*k,1*k],[2*k,1.45*k],[1.75*k,1.1*k],[1.15*k,.7*k],[.55*k,.35*k]],(i,u)=>cos(u)>.5?b:a,10);
    skin(q,[[0,7.7*k,-.6*k],[0,6.7*k,1.6*k],[0,6.35*k,3.2*k],[0,6.4*k,4.4*k]],[[1.4*k,.7*k],[1.35*k,.42*k],[.95*k,.32*k],[.35*k,.18*k]],(i,u)=>cos(u)>.2?'#8f2c3a':pale,9);
    for(const s of [-1,1]){stare(q,s,1.45*k,9.45*k,1.5*k,.48*k);if(o.big)for(const [x,y,z] of [[1.6,9.1,.4],[1.05,9.2,2.6]])q.part('ball',e,s*x*k,y*k,z*k,.26*k,.24*k,.24*k);
     for(let j=0;j<6;j++){const z=(1.7+.52*j)*k,x=s*(1.35-.17*j)*k;thorn(q,bone,[x,8.15*k,z],[x*.96,(j===4?6.8:7.45)*k,z+.1*k],.17*k);thorn(q,bone,[x*.8,6.65*k,z-.2*k],[x*.82,7.3*k,z-.15*k],.13*k)}
     let p=[s*1.1*k,10*k,-.3*k];for(const [x,y,z,r] of [[1.6,11.2,-1.1,.36],[1.9,12.4,-1.4,.24]]){const v=[s*x*k,y*k,z*k];q.bar(o.big?bone:e,p,v,r*k);p=v}thorn(q,o.big?bone:e,p,[s*1.7*k,13.6*k,-1*k],.24*k);
     for(let j=0;j<4;j++)q.tri([s*1.3*k,(9.2-.55*j)*k,-.3*k],[s*1.2*k,(8.6-.55*j)*k,-.5*k],[s*(3.9-.35*j)*k,(10.2-1.15*j)*k,-1.7*k],j%2?e:mix(a,e,.35));
     if(!o.big)skin(q,[[s*.5*k,8.2*k,4.7*k],[s*1.7*k,7.4*k,5.4*k],[s*2.3*k,5.8*k,5*k]],[.12*k,.08*k,.02],e,5)}
    if(o.big){q.bar(b,[0,10.1*k,.4*k],[0,12*k,3.2*k],.11*k);q.bar(b,[0,12*k,3.2*k],[0,11*k,5.4*k],.09*k);q.part('ball','#ffe9a8',0,10.7*k,5.6*k,.5*k,.55*k,.5*k)}
   });
  }else if(o.arms){
   for(let i=0;i<o.arms;i++)sub(sin(i*tau/o.arms)*8,0,cos(i*tau/o.arms)*8,q=>{const P=[],R=[],f=i*tau/o.arms,ix=-sin(f),iz=-cos(f);for(let j=0;j<=11;j++){const u=j/11,c=u>.6?(u-.6)*2.5:0;P.push([1.6*sin(j*.55+i)+ix*c*c*3.2,-3+17.5*u-c*c*c*3.4,.96*cos(j*.55+i)+iz*c*c*3.2]);R.push(1.35*(1-u)**.8+.05)}
     skin(q,P,R,(k,u)=>k%3===0?b:a,8);for(let j=1;j<10;j++)for(const s of [-1,1]){const p=P[j],r=R[j];q.part('cylinder',e,p[0]+ix*r*.85+iz*s*r*.42,p[1],p[2]+iz*r*.85-ix*s*r*.42,r*.32,r*.32,r*.32)}});
   skin(B,[[0,-4,0],[0,-1,0],[0,2.2,-.6],[0,5.2,-1.8],[0,7,-3.2]],[5.2,5.2,4.3,2.6,.4],(i,u)=>cos(u*5+i)>.6?b:a,12);
   for(const s of [-1,1]){stare(B,s,2.3,2,3.6,1.05);B.bar(deep,[s*.2,-.4,4.9],[s*1.3,.2,4.7],.2)}
   thorn(B,'#2b2028',[0,.9,4.2],[0,-.7,5.7],.75)
  }else if(o.whale){
   skin(B,[[0,.6,-13],[0,.4,-9.5],[0,.1,-4],[0,0,2],[0,.1,7.5],[0,-.2,11.5],[0,-.5,13.2]],[[.6,.6],[2,1.8],[4.4,3.3],[5.1,3.8],[4.7,3.5],[3.1,2.4],[1,.9]],(i,u)=>cos(u)<-.25?(sin(u*22)>0?b:mix(b,a,.25)):a,18);
   sub(0,.4,-12,q=>{for(const s of [-1,1]){q.tri([0,0,.6],[s*6.4,1.4,-5],[0,.4,-2.8],a);q.tri([0,0,.6],[s*3.6,1,-1.4],[s*6.4,1.4,-5],mix(a,b,.15))}});
   for(const s of [-1,1]){B.part('ball','#e8eef2',s*4.35,.3,8.4,.42,.42,.42);B.part('ball','#111',s*4.55,.3,8.5,.3,.32,.32);B.tri([s*4.2,-1.4,4.5],[s*9.5,-3.4,1],[s*4.1,-1.6,1.4],a);skin(B,[[s*4.4,-.6,9],[s*3.3,-.9,11.4],[0,-1.1,13.1]],[.12,.14,.12],mix(a,'#05060c',.4),5)}
   for(let i=0;i<13;i++)B.part('cone','#e9e6da',3.2*sin(i*2.1),3.1+.5*cos(i*1.7),6.5-i*.9,.35,.4,.35);B.tri([0,3.2,-3.4],[0,2.6,-6.6],[0,5,-6.2],b)
  }else if(o.maw){
   for(let i=0;i<5;i++){const r=26-i*5;const m=new T.Mesh(new T.RingGeometry(r-2.6,r,40,1,0,tau*.82),glow(i%2?e:'#6fd6ea',.35));m.rotation.x=-PI/2;m.position.y=.5-.1*i;g.add(m);moving.push(m)}
   const d=new T.Mesh(new T.CircleGeometry(8,30),new T.MeshBasicMaterial({color:b}));d.rotation.x=-PI/2;d.position.y=.35;g.add(d);g.userData.spin=1
  }
  // Extra recognizable silhouettes, visible at normal camera distance.
  if(variant==='dusthound'){
   for(const side of [-1,1])for(let i=0;i<5;i++){
    const z=-.8+.34*i;B.bar('#ead5a9',[side*.48,2.65,z],[side*.73,2.18,z-.08],.07)
   }
   B.part('round','#e9c992',0,2.85,1.14,.69,.43,.5)
  }else if(variant==='cliffcrow'){
   B.part('round','#e9e4cd',0,.02,.88,.5,.42,.38);
   B.part('ball','#e7bf61',0,-.23,1.3,.14,.12,.14)
  }else if(variant==='sporecap'){
   for(let i=0;i<13;i++){const u=i*tau/13;B.part('ball','#d8efa8',.89*sin(u),1.75+.08*(i%3),.89*cos(u),.16,.12,.16)}
  }
  if(B.p.length){const m=B.finish(quiet);g.add(m);g.userData.body=m}
  // Four legs: joints instead of stiff pieces (play/four-legs.mjs).
  let rig=null;if(o.legs===4&&gaits[variant]){rig=rigFour(g,moving,g.userData.body,o,variant);moving.splice(0,4,...rig.pieces.slice(0,4));g.userData.body=rig.pieces[4]}
  else if(kind==='crow'&&moving.length===2&&g.userData.body){rig=rigBird(g,moving,g.userData.body,o);moving.splice(0,2,...rig.pieces.slice(0,2));g.userData.body=rig.pieces[2]}
  else if(kind==='snake'&&moving.length===9){rig=rigSnake(g,moving);moving.splice(0,9,...rig.pieces)}
  else if(kind==='spider'&&moving.length===8&&g.userData.body){rig=rigSpider(g,moving,g.userData.body,o);moving.splice(0,8,...rig.pieces.slice(0,8));g.userData.body=rig.pieces[8]}
  function warn(on,attack){
   for(const m of g.children)if(m.material===quiet||m.material===warning||m.material===weapon)m.material=on?warning:quiet;
   if(on){
    if(o.golem||o.ghost){moving[0].material=weapon;if(attack==='slam')moving[2].material=weapon}
    if(o.claws)for(const m of moving.slice(-2))m.material=weapon
   }
  }
  return {group:g,moving,o,warn,rig}
 }
};
