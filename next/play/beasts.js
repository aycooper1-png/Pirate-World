// Every creature that can hunt you, or only looks at you. Drawn by stage.js; how each one fights is in foes.js.
import * as T from 'three';
const {sin,cos,PI,max}=Math,tau=PI*2;
// ---- Creatures. Every body is made here; a few numbers make the difference.
// body: [width,height,length], legs: count, reach; head: size; extra parts by name.
export const beasts={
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
export const beastMaker=(ActorBatch,glow)=>{
 return function(kind,tint,tint2,eye){
  const o=beasts[kind],a=tint||o.c[0],b=tint2||o.c[1],e=eye||o.c[2],g=new T.Group(),B=new ActorBatch(),moving=[];
  const sub=(x,y,z,f)=>{const q=new ActorBatch();f(q);const m=q.finish();m.position.set(x,y,z);g.add(m);moving.push(m);return m};
  if(o.legs){
   const [w,h,l]=o.body,y=o.h;
   B.part('round',a,0,y,0,w,h,l);B.part('round',b,0,y+h*.35,-l*.1,w*.8,h*.75,l*.86);
   if(o.legs>4)B.part('round',b,0,y+h*.2,0,w*1.04,h*.6,l*1.04);
   if(o.head){
    const Z=l+o.head*.5,Y=y+h*.45;
    B.part('round',a,0,Y,Z,o.head,o.head*.95,o.head);
    if(o.snout)B.part('round',b,0,Y-.18*o.head,Z+o.head*.9*o.snout,o.head*.5,o.head*.4,o.head*.8*o.snout);
    for(const s of [-1,1]){
     B.part('ball',e,s*o.head*.45,Y+o.head*.25,Z+o.head*.75,o.head*.2,o.head*.2,o.head*.16);
     if(o.ears)B.part('cone',b,s*o.head*.55,Y+o.head*1.05,Z-.1,o.head*.28,o.head*.8,o.head*.18);
     if(o.tusks)B.part('cone','#fff2d6',s*o.head*.5,Y-.1,Z+o.head*.95,.12,.7,.12);
     if(o.horns){B.bar('#efe2c4',[s*o.head*.5,Y+o.head*.6,Z],[s*o.head*1.5,Y+o.head*(o.horns>1?2.6:1.3),Z+(o.horns>1?-.5:.5)],.13*o.head+.03);
      if(o.horns>1)for(const k of [.45,.75])B.bar('#efe2c4',[s*o.head*(.5+k),Y+o.head*(.6+2*k),Z-.4*k],[s*o.head*(1.1+k),Y+o.head*(1.6+2*k),Z+.4],.08)}
    }
   }
   if(o.stalks)for(const s of [-1,1]){B.bar(a,[s*.5,y+h*.6,l*.8],[s*.6,y+h+.7,l],.1);B.part('ball',e,s*.6,y+h+.8,l,.22,.22,.22)}
   if(o.fins)for(let i=0;i<5;i++)B.part('cone',e,0,y+h,l*.7-i*.75,.12,.6,.35);
   if(o.tail){let p=[0,y,-l*.8];for(let i=1;i<4;i++){const q=[0,y+(o.tail===1?.35*i:-.12*i),-l*.8-i*.45*o.tail];B.bar(b,p,q,.2-.04*i);p=q}}
   const n=o.legs/2;
   for(const s of [-1,1])for(let i=0;i<n;i++){
    const z=n===1?0:l*.72*(1-2*i/(n-1));
    if(o.legs>4)sub(s*w*.8,y,z,q=>{q.bar(b,[0,0,0],[s*w*.8,.5,(i-n/2)*-.2],.14);q.bar(b,[s*w*.8,.5,0],[s*w*1.35,-y,0],.1)});
    else sub(s*w*.62,y-h*.2,z,q=>{q.bar(b,[0,.1,0],[0,-(y-h*.2)+.1,0],.2*max(.6,h));q.part('ball',b,0,-(y-h*.2)+.14,.12,.26*max(.6,h),.18,.34*max(.6,h))})
   }
   if(o.claws)for(const s of [-1,1])sub(s*w*.9,y,l*.8,q=>{q.bar(a,[0,0,0],[s*.7,.2,.9],.2);q.part('round',a,s*.75,.35,1.5,.5,.42,.75);q.part('cone','#fff0d8',s*.55,.4,2.3,.18,.7,.18)})
  }else if(o.wings){
   const [w,h,l]=o.body;
   B.part('round',a,0,0,0,w,h,l);B.part('round',b,0,-.1,-.2,w*.85,h*.7,l*.9);
   B.part('round',a,0,.15,l+.1,o.head,o.head,o.head);
   if(o.snout)B.part('cone','#f0b040',0,.05,l+.1+o.head*1.2,.14,.5,.14);
   for(const s of [-1,1]){
    B.part('ball',e,s*o.head*.6,.3,l+.1+o.head*.6,.13,.13,.12);
    if(o.ears)B.part('cone',b,s*.24,.62,l+.1,.12,.5,.1);
    if(o.stalks)B.bar(b,[s*.1,.3,l+.2],[s*.5,.9,l+.7],.04);
    sub(s*w*.6,.1,0,q=>{q.tri([0,0,l*.8],[s*o.wings,.2,.2],[0,0,-l*.7],a);q.tri([s*o.wings,.2,.2],[s*o.wings*.75,.05,-l*1.3],[0,0,-l*.7],b);if(kind==='moth')q.part('ball',e,s*o.wings*.55,.12,0,.25,.05,.25)})
   }
   if(o.tail)B.bar(b,[0,0,-l],[0,-.1,-l-1.1*o.tail],.07);
   g.userData.fly=o.fly
  }else if(o.ghost){
   // Something that kept the outline of a person, and nothing else.
   for(let i=0;i<7;i++){const y=.7+i*.62,r=.9-.09*i+.12*sin(i*2);B.part('round',i%2?a:b,.12*sin(i*1.7),y,.1*cos(i*2.1),r,.5,r*.8)}
   B.part('round',a,0,5.2,.05,.62,.78,.62);
   B.part('ball',e,0,5.1,.5,.4,.5,.2);
   if(o.veil){B.part('cone',a,0,5.4,-.1,1.1,2,1.1);B.part('cone',a,0,2,0,2,4,2)}
   for(const s of [-1,1])sub(s*.8,4.1,0,q=>{let p=[0,0,0];for(let i=1;i<6;i++){const v=[s*.1*i,-.6*i,.28*i];q.bar(i%2?a:b,p,v,.17-.02*i);p=v}});
   for(let i=0;i<6;i++)sub(sin(i*tau/6)*.7,.9,cos(i*tau/6)*.5,q=>{q.bar(b,[0,.4,0],[sin(i*tau/6)*.4,-.9,cos(i*tau/6)*.4],.09)});
   g.userData.drift=1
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
   for(let i=0;i<o.coils;i++){const r=.62-.05*i;sub(0,.6,-i*.8,q=>{q.part('round',i%2?a:b,0,0,0,r,r*.9,.62);if(!i){q.part('round',a,0,.35,.6,.6,.5,.75);for(const s of [-1,1])q.part('ball',e,s*.35,.6,1,.15,.15,.12);q.part('cone','#fff',0,.05,1.2,.08,.4,.08)}})}
   g.userData.coil=1
  }else if(o.blob){
   B.part('round',a,0,1,0,1.15,1,1.15);
   if(o.cap){B.part('cone',b,0,2.2,0,1.8,1.4,1.8);for(let i=0;i<5;i++)B.part('ball','#fff4dc',sin(i*1.26)*1,2.2,cos(i*1.26)*1,.2,.14,.2)}
   if(o.spikes)for(let i=0;i<18;i++){const u=i*2.4,h=1-i/10;const r=Math.sqrt(max(0,1-h*h));B.bar(b,[r*cos(u),1+h,r*sin(u)],[2*r*cos(u),1+2*h,2*r*sin(u)],.08)}
   for(const s of [-1,1])B.part('ball',e,s*.4,1.25,.95,.17,.24,.14);
   g.userData.hop=1
  }else if(o.bell){
   B.part('round',a,0,.5,0,1.3,.9,1.3);B.part('round',b,0,.2,0,1.05,.5,1.05);
   for(let i=0;i<7;i++)sub(sin(i*.9)*.8,0,cos(i*.9)*.8,q=>q.bar(i%2?a:b,[0,0,0],[0,-2.2,0],.07));
   g.userData.fly=o.fly
  }else if(o.orb){
   const m=new T.Mesh(new T.IcosahedronGeometry(.62,1),new T.MeshBasicMaterial({color:a}));g.add(m);
   const h=new T.Mesh(new T.IcosahedronGeometry(1.25,1),glow(b,.35));g.add(h);g.userData.fly=o.fly
  }else if(o.fin){
   B.tri([0,0,2],[0,5,-1],[0,0,-2],a);B.tri([.4,0,0],[0,5,-1],[0,0,-2],b);B.part('round',a,0,-1.4,0,1.7,1.6,5);
   B.tri([0,0,-6],[0,2.4,-7.6],[0,0,-7],b);
   for(const s of [-1,1])B.part('ball',o.c[2],s*1,-.5,3.7,.2,.2,.2)
  }else if(o.hump){
   const k=o.big?2:1;
   for(let i=0;i<o.hump;i++)sub(0,0,-i*7*k,q=>{const r=(2.4-.25*i)*k;q.part('round',i%2?a:b,0,0,0,r,r*1.5,r*1.6);q.part('cone',e,0,r*1.6,0,.3*k,1.8*k,.9*k)});
   sub(0,0,6*k,q=>{for(let j=0;j<9;j++){const u=j/8,z=-3.4+3.4*sin(u*2.6)+.6*u,r=(1.9-.75*u)*k;q.part('round',j%2?b:a,0,(-3+10.4*u)*k,z*k*.9,r,r*1.15,r);if(j)q.part('cone',e,0,(-3+10.4*u)*k+.3,(z*.9-1.6+.5*u)*k,.22*k,1.1*k,.7*k)}q.part('round',a,0,8.5*k,1.4*k,2*k,1.7*k,3*k);q.part('round',b,0,7.4*k,2.4*k,1.6*k,.7*k,2.6*k);
    for(const s of [-1,1]){q.part('ball',e,s*1.5*k,9.3*k,2.6*k,.5*k,.5*k,.4*k);q.part('cone',e,s*1.2*k,10.8*k,0,.4*k,2.4*k,.4*k);for(let j=0;j<4;j++)q.part('cone','#fff6e2',s*(1.2-.15*j)*k,7.7*k,(2.2+.7*j)*k,.17*k,.9*k,.17*k)}})
  }else if(o.arms){
   for(let i=0;i<o.arms;i++)sub(sin(i*tau/o.arms)*8,0,cos(i*tau/o.arms)*8,q=>{let p=[0,-3,0];for(let j=1;j<8;j++){const v=[1.6*sin(j*.7+i),j*2.3-3,1.6*cos(j*.7+i)*.6];q.bar(j%2?a:b,p,v,1.15-.12*j);q.part('ball',e,v[0]+.6,v[1],v[2],.3,.3,.3);p=v}});
   B.part('round',a,0,-1,0,5,4,5);for(const s of [-1,1])B.part('ball',e,s*2.4,2,3.4,.9,1.1,.6)
  }else if(o.whale){
   B.part('round',a,0,0,0,5,3.6,13);B.part('round',b,0,-1.4,2,4.4,2.6,10);sub(0,.4,-12,q=>{q.tri([0,0,0],[-6,1.4,-5],[0,.6,-3],a);q.tri([0,0,0],[6,1.4,-5],[0,.6,-3],a)});
   for(const s of [-1,1])B.part('ball','#111',s*4.4,.4,8,.35,.35,.35)
  }else if(o.maw){
   for(let i=0;i<5;i++){const r=26-i*5;const m=new T.Mesh(new T.RingGeometry(r-2.6,r,40,1,0,tau*.82),glow(i%2?e:'#6fd6ea',.35));m.rotation.x=-PI/2;m.position.y=.5-.1*i;g.add(m);moving.push(m)}
   const d=new T.Mesh(new T.CircleGeometry(8,30),new T.MeshBasicMaterial({color:b}));d.rotation.x=-PI/2;d.position.y=.35;g.add(d);g.userData.spin=1
  }
  if(B.p.length){const m=B.finish();g.add(m);g.userData.body=m}
  return {group:g,moving,o}
 }
};
