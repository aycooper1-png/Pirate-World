'use strict';

{
const SITE = 'Glass Harbor';
const IVORY = '#fff8df';
const EDGE = ['#ffbf99', '#b3e4ff', '#c4f3dc'];
const FAN_ICON = '<path d="M3 17h6L21 5M9 17l12 2M3 17l7-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
const KICK_ICON = '<path d="M6 4l6 5 4-1-2 5-6 6M14 13l6 2M3 8h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
const offset = (p, a, d) => ({x:p.x + Math.sin(a)*d, z:p.z - Math.cos(a)*d});
const distance = (a, b) => Math.hypot(a.x-b.x, a.z-b.z);

(globalThis.strayPowers ??= []).push({
 id:'daylace',
 about:{
  name:'Daylace', site:SITE, tint:IVORY, rim:'#bd9eea', prop:'daylace-prism', word:'light', air:true,
  label:'Lace', cost:15, icon:FAN_ICON, ranks:'Tide-high — Double Exposure',
  how:'Lace: fan two beams or hold to cross a lit street. Kick: tap repeatedly in the air to fly, or hold for light rain. Darkness, fog and cover weaken you.',
  buttons:[
   {label:'Lace', cost:15, icon:FAN_ICON, how:'tap for a two-lane beam, hold for a ribbon run'},
   {label:'Kick', cost:12, icon:KICK_ICON, how:'tap to kick and chain in the air, hold for light rain'}
  ]
 },
 make(k){
  const {P} = k;
  const light = globalThis.strayElement(k, {tint:IVORY, name:'Daylace', weak:/fog|dark|shadow|ink|slack/i});
  light.why = 'In darkness, fog or cover, Daylace can be hit.';
  const ground = p => P.walkHeight(p.x,p.z);
  const me = () => {const p = P.me(); return {...p, y:P.air.on ? P.air.y : ground(p)}};
  const rays = [],splashes=[];
  const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  let glintAt=-Infinity;
  let serial=0, move=null, rain=null, pose=null, charge=null, roll=null, parted=null, chain=0, cooldown=0;

  function skyWeak(){
   const land=P.land();
   return !!P.cave || Math.cos(P.clock(P.time*1000,land)/360000*2*Math.PI)<.04 ||
    (P.rule?.dark||0)>.25 || (P.rule?.fog||0)>.007 || /fog|mist|ash/.test(land?.weather||'');
  }
  function covered(p, a){
   const roof=vista.roofAt?.(p.x,p.z)?.y;
   if(Number.isFinite(roof) && roof>(p.y??ground(p))+2) return true;
   return [1.25,2.6].some(d=>{
    const q=offset(p,a,d);
    return vista.walled?.(q.x,q.z,.26);
   });
  }
  const weak = (p=me(), a=k.bearing()) => skyWeak() || covered(p,a);
  light.solid = () => weak();
  const direction = () => light.way();
  function face(a){dir=a-Math.PI/2;P.facing=P.time+.6}
  function gesture(name,a,time){
   P.cutlassCancel?.();face(a);
   const peak=(name==='fan'||name==='kick')&&P.time-glintAt>=.345&&!reduced?.matches;
   if(peak)glintAt=P.time;
   pose={name,t:0,time,peak};
  }
  function puff(p,n=16,color=IVORY){vista.stage.burst(p.x,p.y,p.z,n,color,10,6,.55)}
  function ribbon(a,b,{life=.46,width=.72,color=EDGE[0],bend=0,rain=false}={}){
   if(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<.18)return;
   rays.push({a,b,id:++serial,t:0,life,width,color,bend,rain});
   if(rays.length>42)rays.shift();
  }
  function clearAt(p,y){
   if(!vista.solid(p.x,p.z,.45))return true;
   const roof=vista.roofAt?.(p.x,p.z)?.y;
   return Number.isFinite(roof) && y>roof+.7;
  }
  function trace(start,a,reach,drop=0){
   let end=start;
   for(let d=.6;d<=reach;d+=.6){
    const p=offset(start,a,d); p.y=start.y-drop*d/reach;
    if(islandAt(p.x,p.z)!==P.land() || P.watch?.crosses(end,p) ||
       p.y<P.ground(p.x,p.z)+.15 || !clearAt(p,p.y))break;
    end=p;
   }
   return end;
  }
  function hitLane(start,end,width,seen,damage){
   const dx=end.x-start.x,dz=end.z-start.z,length=dx*dx+dz*dz;
   if(length<.1)return;
   for(const f of k.targets()){
    if(seen.has(f))continue;
    const t=((f.x-start.x)*dx+(f.z-start.z)*dz)/length;
    if(t<0||t>1)continue;
    const size=f.size||1, fy=P.ground(f.x,f.z)+(f.lift||0);
    const y=start.y+(end.y-start.y)*t;
    if(Math.hypot(f.x-start.x-dx*t,f.z-start.z-dz*t)>width+size*.7 ||
       y<fy-.5 || y>fy+size*5.4 || !clearAt(f,Math.max(fy+1,y)))continue;
    seen.add(f);light.hit(f,damage,start.x,start.z);
   }
  }
  function fan(){
   let a=k.bearing();const m=me(),dim=weak(m,a);
   if(!light.pay(15))return false;
   // The two lanes open like a fan. One enemy ahead: they close in on them. Two side by side: a lane for each.
   const turnTo=f=>P.turn(a,Math.atan2(f.x-m.x,m.z-f.z)),near=k.ahead(34+2*k.rank(),.36).slice(0,3).map(turnTo).sort((u,v)=>u-v);
   let spread=.145;
   if(!P.focus?.casting?.manual&&near.length>1&&near.at(-1)-near[0]>.12){a+=(near[0]+near.at(-1))/2;spread=Math.min(.2,(near.at(-1)-near[0])/2)}
   else if(near.some(q=>Math.abs(q)<.075))spread=Math.min(.145,1.3/Math.max(4,distance(m,k.ahead(34+2*k.rank(),.075)[0]||m)));
   gesture('fan',a,.45);
   const start={...offset(m,a,.65),y:m.y+3.35},seen=new Set();
   for(const [i,side] of [-1,1].entries()){
    // From the air the lanes run down to the one who is meant.
    const reach=dim?15:32+2*k.rank(),low=P.air.on?k.ahead(34+2*k.rank(),.5)[0]:null,drop=low?(start.y-P.ground(low.x,low.z)-2.2*(low.size||1))*reach/Math.max(5,distance(m,low)):Math.max(0,m.y-P.ground(m.x,m.z))*.75;
    const end=trace(start,a+side*(low?Math.min(spread,1.3/Math.max(4,distance(m,low))):spread),low?Math.min(reach,distance(m,low)+4):reach,low?drop*Math.min(reach,distance(m,low)+4)/reach:drop);
    ribbon(start,end,{color:EDGE[i],width:dim?1.10:2.65,life:.63,bend:side*.65});
    hitLane(start,end,dim?1.1:2.15,seen,dim?3.6:6.2);
    puff(end,8,EDGE[i]);
    splashes.push({id:++serial,p:end,t:0,tint:EDGE[i],spot:true});
   }
   practice(start,a);
   puff(start,14);P.sound('crack');cooldown=.18;
   return true;
  }
  function groundPass(a,b){
   return k.pass(a,b)&& !P.wade?.(b.x,b.z) && !P.watch?.crosses(a,b) &&
    P.bodies().every(([x,z,r])=>Math.hypot(x-b.x,z-b.z)>r+.85) && !covered(b,move?.a??k.bearing());
  }
  function street(){
   const m=me(),a=direction();
   // No street up here: the ribbon goes down instead, and you with it.
   if(P.air.on){if(!light.pay(24))return false;gesture('street',a,.55);puff({...m,y:m.y+1},18);return P.air.dive4?.({damage:7,radius:8,tint:IVORY,range:50})||false}
   if(weak(m,a) || !groundPass(m,offset(m,a,1.25))){
    P.ui.note('Find a clear, lit street for the ribbon.',1400);
    return false;
   }
   if(!light.pay(24))return false;
   gesture('street',a,.55);
   P.push.x=P.push.z=0;
   move={name:'street',a,start:m,last:m,time:.34,t:0,seen:new Set()};
   P.sound('evade');puff({...m,y:m.y+1},18);
   return true;
  }
  function kick(){
   const m=me(),a=direction(),dim=weak(m,a);
   const speed=dim?42:86+Math.min(chain,4)*5;
   // The common air controller sweeps against buildings and the shore. A locked
   // watch gate can be an invisible rule as well, so check its initial path here.
   const gate=trace({...m,y:m.y+2},a,5);
   if(distance(m,gate)<1.8 || !light.pay(dim?16:12))return false;
   chain=P.air.on?chain+1:0;
   gesture('kick',a,.30);
   P.air.go({a,speed,lift:dim?8:13+Math.min(chain,4)*2,time:dim?.14:.23,hold:dim?15:29,
    allow:(x,z,X,Z)=>!P.watch?.crosses({x,z},{x:X,z:Z})});
   move={name:'kick',a,start:m,last:m,time:dim?.14:.23,t:0,seen:new Set()};
   P.sound('jump');puff({...m,y:m.y+1.3},19,EDGE[1]);
   cooldown=.12;
   return true;
  }
  function aimRain(m,a){
   const point=P.focus?.point?.(), near = point?null:k.ahead(47,.18)[0];
   const reach=point?Math.max(7,distance(m,point)):near?distance(m,near):Math.max(10,Math.min(33,29-pitch*16));
   const end=trace({...m,y:m.y+4},a,reach,3);
   if(distance(m,end)<6)return null;
   return end;
  }
  function shower(){
   if(rain)return false;
   const a=k.bearing(),m=me(),dim=weak(m,a),end=aimRain(m,a);
   if(!end){P.ui.note('Aim at a clear patch of ground.',1050);return false}
   if(!light.pay(32))return false;
   gesture('rain',a,.75);
   rain={at:end,t:0,r:dim?4.4:7.4,dim,beat:0,hit:new Set(),id:++serial,land:P.land()};
   P.sound('charge');
   return true;
  }
  function impact(r){
   const beat=r.beat++;
   const a=beat*2.39996;
   for(let i=0;i<6;i++){
    const p=offset(r.at,a+i*Math.PI/3,r.r*(.21+i*.12));p.y=P.ground(p.x,p.z)+.25;
    if(islandAt(p.x,p.z)!==r.land||!clearAt(p,p.y+1)||P.watch?.crosses(r.at,p))continue;
    ribbon({...offset(p,a+i,3.5),y:p.y+9+i*1.7},p,{color:EDGE[i%3],life:.44,width:.78+i*.085,bend:.65,rain:true});
    puff(p,6,EDGE[i%3]);
    splashes.push({id:++serial,p,t:0,tint:EDGE[i%3]});
   }
   for(const f of light.near(r.at.x,r.at.z,r.r)){
    if(r.hit.has(f) || !k.clear(r.at,f) || !clearAt(f,P.ground(f.x,f.z)+2))continue;
    r.hit.add(f);light.hit(f,r.dim?4.8:9.1,r.at.x,r.at.z,2);
   }
   P.sound(beat?'tap':'crack');
   P.shake=Math.max(P.shake,beat?.1:.48);
  }

  // A glasswright on the approach to Glass Harbor. Cache only successful surveys
  // so late-loaded district collision never leaves the errand unreachable.
  let grounds=null;
  function sites(b=P.land()){
   if(b?.name!==SITE)return null;
   if(grounds)return grounds;
   const shore=P.shore(b), heading=Math.atan2(b.x-shore.x,shore.y-b.y);
   const seed=P.seed('daylace-glasswright')();
   for(const r of [63,78,97,125,157])for(let i=0;i<22;i++){
    const a=heading+(i-10.5+seed)*.15, at=offset({x:shore.x,z:shore.y},a,r);
    const source=offset(at,a+Math.PI,7), lens=offset(at,a,10), keeper=offset(source,a+Math.PI/2,5);
    const dry=p=>islandAt(p.x,p.z)===b&&!P.wade?.(p.x,p.z)&&vista.strayFit(p.x,p.z,2)&&
     !P.bodies().some(([x,z,w])=>Math.hypot(x-p.x,z-p.z)<w+2)&&
     !b.sites?.some(s=>Math.hypot(p.x-b.x-s.x,p.z-b.y-s.z)<14);
    if(![keeper,source,lens,at].every(dry))continue;
    if(Math.abs(ground(lens)-ground(source))>2.6)continue;
    if(covered(source,a)||distance(source,trace({...source,y:ground(source)+3.35},a,19))<17)continue;
    grounds={keeper,source,lens,at};
    return grounds;
   }
   return null;
  }
  P.daylaceSites=sites;
  const progress=()=>P.save.flags.daylaceGlass||0;
  function point(b){return progress()===2?sites(b)?.at:null}
  function advance(n,message){
   P.save.flags.daylaceGlass=n;P.keep();P.sound('find');P.ui.note(message,3300);
  }
  function offer(q,label,fn){
   const d=P.far(q.x,q.z);
   if(d>=5.8||P.near&&P.near.d<=d)return;
   P.near={label,d,fn(){if(k.eligible()&&P.far(q.x,q.z)<5.8)fn()}};
  }
  function practice(start,a){
   const plot=sites();
   if(!plot||progress()!==2||!k.owned()||distance(start,plot.source)>5||skyWeak())return;
   const d=distance(start,plot.lens);
   const aim=Math.atan2(plot.lens.x-start.x,start.z-plot.lens.z);
   if(Math.abs(P.turn(a,aim))>.26 || distance(start,trace(start,aim,d+.7))<d-1.6)return;
   P.save.stray.uses=Math.max(P.save.stray.uses,7);
   advance(3,'The harbour lens catches both colours. Daylace is yours to keep.');
   P.log?.('Daylace · The glasswright’s lens','One beam to see the coast. One beam to find the way home.');
  }
  P.parts.push({
   tick(){
    if(!k.eligible()||P.test)return;
    const wearing=P.save.stray?.id;
    if(wearing&&wearing!=='daylace'||progress()>=3)return;
    const s=sites();if(!s)return;
    if(!wearing&&progress()===0)offer(s.keeper,'Speak to glasswright Seli',()=>{
     if(progress()===0)advance(1,'Set the brass reflector on the ivory stand. Its first light is yours.');
    });
    if(!wearing&&progress()===1)offer(s.source,'Set the glass reflector',()=>{
     if(progress()===1)advance(2,'The loose light has settled by the stand. Take it, then fan its beams at the far lens in daylight.');
    });
   },
   draw(list){
    if(P.test||P.cave||P.ship?.trip||P.ship?.aboard||progress()>=3)return;
    if(P.save.stray?.id && !k.owned())return;
    const s=sites();if(!s)return;
    list.push({id:'daylace-seli',kind:'person',...s.keeper,size:1,tint:'#476985',talk:true});
    list.push({id:'daylace-stand',kind:'daylace-prism',...s.source,lift:1.25,size:1.1,tint:'#dcab68'});
    list.push({id:'daylace-lens',kind:'daylace-prism',...s.lens,lift:2.1,size:1.8,tint:'#a2cdff'});
    const focus=progress()===0?s.keeper:progress()===1||k.owned()?s.source:s.at;
    list.push({id:'daylace-errand-light',kind:'beam',...focus,tint:IVORY});
    if(k.owned())list.push({id:'daylace-lens-light',kind:'beam',...s.lens,tint:EDGE[1]});
   }
  });

  let double=null;
  light.passCue=f=>{
   const m=me(),a=f?Math.atan2(f.x-m.x,m.z-f.z):k.bearing();
   parted={m,a,t:0};
   if(!double)double={m,a,t:.17,id:++serial};
   puff({...m,y:m.y+3.7},19,IVORY);
  };
  function reset(){
   move=rain=pose=charge=double=roll=parted=null;
   rays.length=splashes.length=0;chain=cooldown=0;glintAt=-Infinity;light.tick(1);
  }
  return {
   point, reset,
   busy:()=>move?.name==='street',
   cast(big,which){
    charge=null;
    if(!k.ready()||cooldown>0||move?.name==='street')return false;
    return which?(big?shower():kick()):(big?street():fan());
   },
   hold(sec,which){charge=sec>.2?{sec,which}:null},
   let(){charge=null},
   blow:light.blow,
   meet(f){
    if(!f||f.spirit||f.boss||f.copperCounter||weak()||!light.pay(8))return false;
    const m=me(),a=Math.atan2(f.x-m.x,m.z-f.z);
    double={m,a,t:0,id:++serial};
    gesture('double',a,.46);
    P.safe=Math.max(P.safe,.38);
    if(f.hp>0){f.open=Math.max(f.open||0,.5);f.wind=0;f.state='rest';f.t=Math.max(f.t||0,.5)}
    puff({...m,y:m.y+3},24);P.sound('counter');
    P.ui.note('Meeting · Double Exposure',1300);
    return true;
   },
   tick(dt){
    light.tick(dt);
    if(parted&&(parted.t+=dt)>.45)parted=null;
    for(let i=splashes.length-1;i>=0;i--)if((splashes[i].t+=dt)>.58)splashes.splice(i,1);
    if(P.dodge&&!roll&&!weak()){
     const m=me();
     roll={start:m,last:m,id:P.dodge};
     puff({...m,y:m.y+.65},9,EDGE[0]);
    }
    if(roll){
     if(P.dodge===roll.id)roll.last=me();
     else{
      const {start,last}=roll;
      ribbon({...start,y:start.y+.4},{...last,y:last.y+.8},{width:.6,bend:.77,color:EDGE[0],life:.46});
      puff({...last,y:last.y+.5},11,EDGE[1]);roll=null;
     }
    }
    if(!P.air.on)chain=0;
    cooldown=Math.max(0,cooldown-dt);
    if(pose&&(pose.t+=dt)>=pose.time)pose=null;
    if(double&&(double.t+=dt)>.46)double=null;
    for(let i=rays.length-1;i>=0;i--)if((rays[i].t+=dt)>=rays[i].life)rays.splice(i,1);
    if(rain){
     if(P.land()!==rain.land || P.cave){rain=null}
     else{
      rain.t+=dt;
      while(rain.beat<6&&rain.t>=.29+rain.beat*.17)impact(rain);
      if(rain.t>1.28)rain=null;
     }
    }
    if(!move)return;
    const s=move;s.t+=dt;
    if(s.name==='street'){
     let remaining=dt*72;
     while(remaining>0){
      const d=Math.min(.55,remaining),p=offset(s.last,s.a,d);
      if(!groundPass(s.last,p)){s.t=s.time;break}
      const h={...p,y:ground(p)};
      P.put(p.x,p.z);
      hitLane({...s.last,y:s.last.y+2}, {...h,y:h.y+2},2.2,s.seen,4.5);
      s.last=h;remaining-=d;
     }
     walking=false;
    }else{
     const now=me();
     hitLane({...s.last,y:s.last.y+1.7},{...now,y:now.y+1.7},2.65,s.seen,7.3);
     // Too high to kick: the light drops from the foot onto whoever you pass over.
     if(P.air.on&&P.air.h>5)for(const f of light.near(now.x,now.z,8))if(!s.seen.has(f)){s.seen.add(f);const g={x:f.x,z:f.z,y:P.ground(f.x,f.z)+2};ribbon(now,g,{color:EDGE[1],width:1.1,life:.4});puff(g,8,EDGE[1]);light.hit(f,5,now.x,now.z)}
     s.last=now;
    }
    if(s.t>=s.time||s.name==='kick'&&!P.air.on){
     const m=s.last;
     ribbon({...s.start,y:s.start.y+1.2},{...m,y:m.y+2.2},{color:EDGE[1],width:1.58,life:.99,bend:1.4});
     puff({...m,y:m.y+1.2},16,EDGE[1]);move=null;
    }
   },
   pose(){
    if(parted&&parted.t<.17)return {hide:true,stow:true};
    if(move?.name==='street'||roll&&P.dodge?.t>.075&&P.dodge.t<.33)return {hide:true,stow:true};
    if(charge?.which===1)return {stow:true,tilt:-.10,arms:[[-1.72,0,-.5],[-2.65,0,.12]],legs:[-.23,.2]};
    if(charge)return {stow:true,tilt:.13,arms:[[-.8,0,-.49],[-.8,0,.49]],legs:[-.38,.29]};
    if(!pose)return P.air.on?{stow:true,tilt:.46,arms:[[-.83,0,-.6],[-.83,0,.6]],legs:[-.42,.35]}:light.poseBlow();
    const k=pose.t/pose.time;
    if(pose.name==='kick')return {stow:true,tilt:-.48+.72*k,roll:.35*(1-k),arms:[[-1.62,0,-.73],[.52,0,.74]],legs:[-2.11+1.69*k,1.08-.75*k]};
    if(pose.name==='rain')return {stow:true,tilt:-.12+.33*k,arms:[[-2.72+k*1.45,0,-.46],[-2.86+k*1.6,0,.50]],legs:[-.24,.21]};
    if(pose.name==='double')return {stow:true,roll:.26*Math.sin(Math.PI*k),arms:[[-.8,0,-.86],[-.8,0,.86]]};
    return {stow:true,tilt:.17,arms:[[-1.59+k*.8,0,-.35],[-1.51+k*.81,0,.34]],legs:[-.32,.24]};
   },
   draw(list){
    const drawRibbon=(id,a,b,width,color,bend,fade,rain=false)=>list.push({id,kind:'daylace-ribbon',...a,x2:b.x,y2:b.y,z2:b.z,width,tint:color,bend,fade,rain});
    for(const r of rays)drawRibbon('daylace-ribbon-'+r.id,r.a,r.b,r.width,r.color,r.bend,1-(r.t/r.life)**1.75,r.rain);
    const m=me();
    for(const s of splashes){
     list.push({id:'daylace-splash-'+s.id,kind:'daylace-splash',...s.p,age:s.t,fade:1-s.t/.58,tint:s.tint});
     if(s.spot&&s.t<.34)list.push({id:'daylace-end-light-'+s.id,kind:'daylace-flare',...s.p,
      size:.72,spot:true,tint:s.tint,fade:1-s.t/.34});
    }
    if(parted){
     const age=parted.t,fade=1-age/.45;
     const face=offset(m,parted.a,.3);
     list.push({id:'daylace-parting-body',kind:'daylace-image',...face,y:m.y,rot:Math.PI-parted.a,tint:IVORY,fade});
     for(let i=0;i<4;i++){
      const a=parted.a+i*Math.PI*.5,p=offset(m,a,1.1+age*8.7);
      drawRibbon('daylace-part-'+i,{...m,y:m.y+2.5+i*.51},{...p,y:m.y+1.8+i*.63},
       .68,EDGE[i%3],.66,fade);
     }
    }
    if(move){
     const s=move;
     drawRibbon('daylace-live',{...s.start,y:s.start.y+1.6},{...m,y:m.y+2.9},s.name==='kick'?1.73:2.16,EDGE[s.name==='kick'?1:2],1.2,1);
     list.push({id:'daylace-body-glint',kind:'daylace-flare',...m,y:m.y+2.3,size:s.name==='street'?1.4:.88,fade:.93,tint:EDGE[1]});
    }
    if(roll){
     const {start}=roll;
     drawRibbon('daylace-roll',{...start,y:start.y+.5},{...m,y:m.y+.9},.81,EDGE[0],.75,.91);
     list.push({id:'daylace-roll-glint',kind:'daylace-flare',...m,y:m.y+.9,size:.66,fade:.85,tint:EDGE[0]});
    }
    if(pose?.name==='kick'&&pose.t<.13){
     const foot=offset(m,dir+Math.PI/2,1.65);
     list.push({id:'daylace-foot-flash',kind:'daylace-flare',...foot,y:m.y+1.1,size:.92,fade:(1-pose.t/.13)*(pose.peak?1:.36),tint:IVORY});
    }
    if(pose?.name==='fan'&&pose.t<.12){
     list.push({id:'daylace-fan-flash',kind:'daylace-flare',...offset(m,dir+Math.PI/2,1),y:m.y+3.35,size:.57,fade:(1-pose.t/.12)*(pose.peak?1:.36),tint:EDGE[0]});
    }
    if(charge?.which===1)list.push({id:'daylace-gather',kind:'daylace-flare',...m,y:m.y+5.3,size:Math.min(1.55,.35+charge.sec*.62),fade:.9,tint:EDGE[2]});
    if(rain){
     list.push({id:'daylace-rain-mark',kind:'mark',x:rain.at.x,z:rain.at.z,size:rain.r,tint:'#d7b8ef',fill:.18+.22*Math.min(1,rain.t/.35)});
     if(rain.beat)list.push({id:'daylace-rain-wake',kind:'sp-wave',x:rain.at.x,z:rain.at.z,ring:rain.r*Math.min(1.1,.5+rain.t*.6),tint:EDGE[2],tint2:IVORY,high:.6,fade:Math.max(0,1-rain.t/1.28)});
    }
    if(double)for(const side of [-1,1]){
     const p=offset(double.m,double.a+Math.PI*side/2,1.1+double.t*6);
     list.push({id:'daylace-image-'+side,kind:'daylace-image',...p,y:double.m.y,rot:Math.PI-double.a,
      tint:EDGE[side===1?1:0],fade:1-double.t/.46});
    }
   }
  };
 }
});
}
