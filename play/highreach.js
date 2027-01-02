'use strict';

function highreachEngine(env) {
 const radius=5.2, entry=22, drain=7, minimumStand=entry+1, leapCost=26;
 const H={giant:false,action:null,anchor:0,rest:0};
 let last=null, stride=0, fraction=0;
 function refuse(line){env.note(line);return false}
 function shrink(line){
  H.giant=false;H.action=null;H.anchor=0;H.rest=.34;last=null;stride=0;fraction=0;
  if(line)env.note(line);
 }
 H.reset=()=>{shrink();H.rest=0};
 H.growthClear=point=>env.fit(point,radius);
 H.cost=big=>big?(H.giant?0:entry):H.giant?15:9;
 H.pace=()=>H.action?(H.action.mode==='shoulder'?.4:0):H.giant?.69:H.anchor?.56:1;
 H.clear=(x,z)=>{
  if(!H.giant)return true;
  const p=env.me(),n=Math.max(1,Math.ceil(Math.hypot(x-p.x,z-p.z)/.45));
  for(let i=1;i<=n;i++)if(!env.fit({x:p.x+(x-p.x)*i/n,z:p.z+(z-p.z)*i/n},radius))return false;
  return true;
 };
 H.hold=()=>{
  if(H.giant){shrink('Back to your own height.');return true}
  if(!env.ready()||H.action||H.rest>0)return false;
  const p=env.me();
  if(!H.growthClear(p))return refuse('Too little room to grow here.');
  if(env.balance()<minimumStand||!env.spend(entry))return refuse('You need more Balance to grow.');
  H.giant=true;last=p;env.enter?.();env.note('Highreach · watch your footing.');
  return true;
 };
 H.leapHeight=()=>H.action?.mode==='leap'?H.action.height:0;
 H.leap=angle=>{
  if(!H.giant||!env.ready()||H.action||H.rest>0||!env.put)return false;
  const start=env.me(),dx=Math.sin(angle),dz=-Math.cos(angle),reach=env.rank()>1?23:18;
  let prev=start,clear=0;
  for(let d=.45;d<=reach;d+=.45){
   const q={x:start.x+dx*d,z:start.z+dz*d};
   if(!env.fit(q,radius)||!env.leapGround(prev,q))break;
   prev=q;clear=d;
  }
  // Leave breathing space beyond the checked landing and do not leap off ledges.
  const distance=clear-.9;
  if(distance<6)return refuse('The giant needs an open lane to leap.');
  if(!env.spend(leapCost))return refuse('A giant leap needs 26 Balance.');
  H.action={mode:'leap',angle,start,dx,dz,distance,covered:0,elapsed:0,duration:1.16,height:0};
  env.leapStart?.();return true;
 };
 function advanceLeap(a,dt){
  a.elapsed=Math.min(a.duration,a.elapsed+dt);
  const t=a.elapsed/a.duration;
  const covered=a.distance*t;
  let p=env.me();
  while(a.covered<covered){
   const d=Math.min(covered,a.covered+.45),q={x:a.start.x+a.dx*d,z:a.start.z+a.dz*d};
   if(!env.fit(q,radius)||!env.leapGround(p,q)){
    // An obstruction added midair shortens the horizontal leap. The giant
    // still lands on the last safe footing, over the remainder of the arc.
    a.distance=a.covered;break;
   }
   env.put(q);p=q;a.covered=d;
  }
  a.height=8.8*4*t*(1-t);
  if(t===1){H.action=null;H.rest=.28;last=p;stride=0;env.step?.(p)}
 }
 H.attack=()=>{
  if(!env.ready()||H.action||H.rest>0)return false;
  const mode=H.giant?'sweep':'shoulder';
  if(!env.spend(H.cost(false)))return refuse('You need more Balance to strike.');
  H.action={mode,angle:env.bearing(),origin:env.me(),elapsed:0,hit:false,
   contact:H.giant?.35:.19,duration:H.giant?.93:.57};
  return true;
 };
 H.meeting=(heavy=false)=>{
  if(!env.ready()||env.rank()<3||heavy||H.anchor>0||!env.spend(14))return false;
  H.anchor=.49;env.note('Heel Anchor · you hold your ground.');return true;
 };
 H.tick=dt=>{
  if(!env.ready()){H.reset();return}
  if(!Number.isFinite(dt)||dt<=0)return;
  dt=Math.min(dt,.1);H.rest=Math.max(0,H.rest-dt);H.anchor=Math.max(0,H.anchor-dt);
  if(H.giant){
   const p=env.me();
   if(!env.fit(p,radius)){shrink('You return to your own height.');return}
   if(H.action?.mode==='leap'){advanceLeap(H.action,dt);return}
   fraction+=dt*drain;
   const due=Math.floor(fraction+1e-8);
   if(due>0){if(!env.spend(due)){shrink('Your Balance gives way.');return}fraction-=due}
   stride+=Math.hypot(p.x-last.x,p.z-last.z);last=p;
   if(stride>=5.5){stride%=5.5;env.step?.(p)}
  }
  const action=H.action;if(!action)return;
  action.elapsed+=dt;
  if(action.elapsed>=action.contact&&!action.hit){
   action.hit=true;
   const p=env.me(),wide=action.mode==='sweep',range=wide?13:6.3;
   const x=Math.sin(action.angle),z=-Math.cos(action.angle);
   for(const foe of env.targets()){
    const dx=foe.x-p.x,dz=foe.z-p.z,d=Math.hypot(dx,dz);
    if(d<=range && d>.03 && (dx*x+dz*z)/d>(wide?.34:.69) && env.clear(p,foe))env.strike(foe,p,wide);
   }
   if(wide)env.step?.(p);
  }
  if(action.elapsed>=action.duration){H.action=null;H.rest=.15}
 };
 return H;
}

function highreachOrigin(P, eligible, giant) {
 const foreman={name:'Ilen',role:'Salvage surveyor',look:{coat:'#ab724d',hair:'#3e372b',style:9,seed:161}};
 let island,points;
 function sites(b=P.land()) {
  if(b?.name!=='Giantfoot'||P.cave)return null;
  if(b===island)return points;
  const home=P.shore(b),story=['town','cave','ruins','grove'].map(label=>P.at(label,b));
  for(let i=0;i<200;i++){
   const a=i*2.39996,r=205+i*.7,x=home.x+Math.cos(a)*r,z=home.y+Math.sin(a)*r;
   if(story.some(q=>Math.hypot(q.x-x,q.z-z)<56))continue;
   const [guide,first,second,ring,cargo]=[[0,0],[-8,5],[9,5],[2,-9],[13,-8]].map(([dx,dz])=>({x:x+dx,z:z+dz}));
   const h=P.ground(x,z);
   if(![guide,first,second,ring,cargo].every(q=>islandAt(q.x,q.z)===b&&!P.wade(q.x,q.z)&&
     !vista.blocked(q.x,q.z)&&!vista.solid(q.x,q.z,1.35)&&Math.abs(P.ground(q.x,q.z)-h)<3))continue;
   island=b;points={guide,first,second,ring,cargo};return points;
  }
  return null;
 }
 const step=()=>P.save.flags.highreachHoist||0;
 function save(value,line){P.save.flags.highreachHoist=value;P.keep();P.sound('find');P.ui.note(line,2000)}
 function offer(pos,label,fn){
  const d=P.far(pos.x,pos.z);
  if(d<6&&(!P.near||P.near.d>d))P.near={d,label,fn};
 }
 function talk(){
  if(step())return P.ui.say(foreman,[step()===3?'The bronze ring was keeping the old measure. Thank you for getting it out.':'Release the brake before you use the winding lever.']);
  P.ui.say(foreman,['The salvage hoist has jammed halfway up the bank. The brake is on the lower side. Release it and wind from the other lever. I will keep an eye on the load.'],null,[
   {say:'I will look at the hoist.',then:()=>{if(!step())save(1,'The salvage hoist waits below the ridge.')}},
   {say:'Another time.'}
  ]);
 }
 function cargo(){
  if(P.save.flags.highreachCargo)return;
  P.save.flags.highreachCargo=giant()?'lift':'winch';P.coins(8);P.keep();P.sound('find');
  P.ui.note(giant()?'The block rides on your shoulder. Cargo cleared · +8.':'The repaired winch rolls the stone clear · +8.',2300);
 }
 return {
  sites,
  point:b=>step()===3?sites(b)?.ring:null,
  tick(){
   const q=sites();if(!q||!eligible())return;
   offer(q.guide,'Speak to Ilen',talk);
   if(step()===1)offer(q.first,'Release the hoist brake',()=>save(2,'The brake is clear. Use the other lever.'));
   if(step()===2)offer(q.second,'Wind the salvage hoist',()=>save(3,'A bronze measuring ring dropped by the hoist.'));
   if(step()===3&&!P.save.flags.highreachCargo)offer(q.cargo,giant()?'Lift the stone block':'Use the cargo winch',cargo);
  },
  draw(list){
   const q=sites();if(!q||!P.on||P.roam||P.far(q.guide.x,q.guide.z)>180)return;
   list.push({id:'highreach-ilen',kind:'person',...q.guide,...foreman,rot:.3},
    {id:'highreach-brake',kind:'post',...q.first,tint:'#845f3a'},
    {id:'highreach-lever',kind:'post',...q.second,tint:'#aa8247'});
   if(!P.save.flags.highreachCargo)list.push({id:'highreach-stone',kind:'stone',...q.cargo,tint:'#8a7460',size:2.7});
  }
 };
}
