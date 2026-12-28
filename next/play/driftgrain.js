'use strict';

// The host supplies terrain and Balance. Only confirmed dry positions are put
// into the player state, so the transient dune never becomes an unsafe save.
function driftgrainEngine(env) {
 const stride = .25, gapLimit = 3.1, laneWidth = 3.05, crosswindStop = .67;
 const limits = {
  slip: {rank:1,cost:18,seconds:.54,reach:12,cooldown:.95},
  divide: {rank:1,cost:36,seconds:.98,reach:22,cooldown:1.65},
  meeting: {rank:3,cost:22,seconds:.67,cooldown:1.12},
  survey: {rank:3,cost:20,seconds:4.8,cooldown:1.25}
 };
 const D = {form:null,grit:null,survey:null,wake:[],cooldown:0};
 const dist = (a,b) => Math.hypot(a.x-b.x,a.z-b.z);
 const crosswind = (dx,dz) => {
  const wind = env.wind();
  return Math.abs(wind.x*dz-wind.z*dx);
 };
 const weather = (dx,dz) => env.damp()?'Wet sand will not flow.':crosswind(dx,dz)>=crosswindStop?'The crosswind scatters the sand.':null;
 const weak = (dx,dz) => !!weather(dx,dz);
 function refuse(message){env.notice?.(message);return false}
 function cost(move,wind) {return Math.ceil(limits[move].cost*(wind>=.32?1.25:1))}
 function charge(move,wind) {
  const balance = cost(move,wind);
  if(env.balance()<balance || !env.spend(balance))return refuse('You need more Balance.');
  const spec = limits[move];
  D.cooldown = spec.cooldown;
  return true;
 }
 function permitted(move) {
  if(!env.ready())return refuse('Driftgrain needs dry footing.');
  if(env.rank()<limits[move].rank)return refuse('This move opens at tide-high.');
  if(D.form || D.grit || D.survey || D.cooldown>0)return refuse('Wait for the sand to settle.');
  return true;
 }
 function section(form,progress) {
  const center = {x:form.origin.x+form.dx*progress,z:form.origin.z+form.dz*progress};
  if(form.mode==='slip')return {center,lanes:[{...center,side:0}]};
  // Leave a dry leader-length to fan out and gather back into one body.
  const spread = laneWidth*Math.min(1,progress/4,(form.reach-progress)/4);
  const lanes = [-1,1].map(side=>({x:center.x-form.dz*spread*side,z:center.z+form.dx*spread*side,side}));
  return {center,lanes};
 }
 function passRow(form,progress,lastDry) {
  const row = section(form,progress);
  const ground = [row.center,...row.lanes].map(q=>env.surface(q));
  for(const [i,kind] of ground.entries()){
   if(kind==='dry')lastDry[i]=progress;
   else if(kind!=='gap' || progress-lastDry[i]>gapLimit || progress>=form.reach)return null;
  }
  return {...row,dry:ground[0]==='dry'};
 }
 function dryReturn(form) {
  // Shorten at the first obstructed row, then check the new convergence.
  // A ridge must have room to fold back in before the captain reforms.
  while(form.reach>=3){
   const lastDry=form.mode==='divide'?[0,0,0]:[0,0];
   let progress=0;
   do{
    progress=Math.min(form.reach,progress+stride);
    if(!passRow(form,progress,lastDry))break;
    if(progress===form.reach)return true;
   }while(progress<form.reach);
   form.reach=Math.min(form.reach-stride,progress-stride,...lastDry);
  }
  return refuse('Too little room for the sand to re-form.');
 }
 D.cast = (mode='slip') => {
  if((mode!=='slip' && mode!=='divide') || !permitted(mode))return false;
  const origin = {...env.me()},a = env.bearing(),dx = Math.sin(a),dz = -Math.cos(a);
  const condition=weather(dx,dz);
  if(condition)return refuse(condition);
  const ground=env.surface(origin);
  if(ground!=='dry')return refuse(ground==='wet'?'Wet sand will not flow.':'Driftgrain needs dry footing.');
  const spec = limits[mode],wind = crosswind(dx,dz);
  const form = {mode,origin,dx,dz,at:origin,lanes:[],elapsed:0,distance:0,lastDry:[0,0,0],lastWake:-2,
   reach:(spec.reach+(mode==='divide' && env.rank()>=2?3:0))*(wind>=.32?.78:1),hit:new Set()};
  if(!dryReturn(form) || !charge(mode,wind))return false;
  D.form = form;
  env.tell?.(mode);
  return true;
 };
 D.meet = (foe,hit) => {
  if(!foe || !hit?.timed)return false;
  if(hit.heavy)return refuse('That blow is too heavy to catch.');
  if(!permitted('meeting'))return false;
  const from = env.me(),bearing = env.bearing(),dx = Math.sin(bearing),dz = -Math.cos(bearing);
  const condition=weather(dx,dz);
  if(condition)return refuse(condition);
  if(env.surface(from)!=='dry')return refuse('Driftgrain needs dry footing.');
  if(dist(from,foe)>5 || !env.visible(from,foe))return refuse('The blow is beyond the sand.');
  if(!charge('meeting',crosswind(dx,dz)))return false;
  const life = limits.meeting.seconds;
  D.grit = {foe,life};
  env.disturb(foe,'meeting',from,0);
  env.tell?.('meeting');
  return true;
 };
 D.pace = () => D.form ? 0 : D.grit ? .42 : 1;
 D.read = marks => {
  if(!permitted('survey'))return false;
  const from = env.me(),a = env.bearing(),dx = Math.sin(a),dz = -Math.cos(a);
  const condition=weather(dx,dz);
  if(condition)return refuse(condition);
  if(env.surface(from)!=='dry')return refuse('Driftgrain needs dry footing.');
  const found = marks.filter(q=>dist(from,q)<=24 && env.surface(q)==='dry' && env.visible(from,q));
  if(!found.length)return refuse('The sand shows no nearby sign.');
  if(!charge('survey',crosswind(dx,dz)))return false;
  D.survey = {from:{...from},dx,dz,marks:found.slice(0,8),life:limits.survey.seconds};
  env.tell?.('survey');
  return true;
 };
 D.reset = () => {D.form=D.grit=D.survey=null;D.wake.length=0;D.cooldown=0};
 D.tick = (dt,interrupted=false) => {
  if(!env.ready()){D.reset();return}
  if(!Number.isFinite(dt) || dt<=0)return;
  dt = Math.min(.1,dt);
  D.cooldown = Math.max(0,D.cooldown-dt);
  for(const mark of D.wake)mark.life-=dt;
  while(D.wake.length && D.wake[0].life<=0)D.wake.shift();
  if(D.grit && (interrupted || (D.grit.life-=dt)<=0 || env.damp()))D.grit=null;
  const S = D.survey;
  if(S && (interrupted || weak(S.dx,S.dz) || dist(S.from,env.me())>10 || (S.life-=dt)<=0))D.survey=null;
  const F = D.form;
  if(!F)return;
  const condition=weather(F.dx,F.dz);
  if(interrupted || condition){D.form=null;env.notice?.(condition||'The blow scatters the sand.');return}
  F.elapsed += dt;
  const next = F.reach*Math.min(1,F.elapsed/limits[F.mode].seconds);
  while(next-F.distance>1e-7){
   const progress = Math.min(next,F.distance+stride);
   const row = passRow(F,progress,F.lastDry);
   if(!row){D.form=null;env.notice?.('The sand re-forms at the obstruction.');return}
   const {center,lanes,dry} = row;
   F.at=center;F.lanes=lanes;F.distance=progress;
   if(dry)env.put(center);
   if(progress-F.lastWake>=1.4){
    F.lastWake=progress;
    for(const q of lanes){
     if(D.wake.length>=40)D.wake.shift();
     D.wake.push({...q,mode:F.mode,a:Math.atan2(F.dx,-F.dz)+Math.PI,life:2.2});
    }
   }
   // A wide stance is two hazards, with a refuge down its middle.
   if(F.mode==='divide' && dist(lanes[0],lanes[1])<3.8)continue;
   for(const foe of env.targets()){
    if(F.hit.has(foe))continue;
    const lane=lanes.find(q=>dist(q,foe)<(F.mode==='divide'?1.65:1.3) && env.visible(q,foe));
    if(lane){F.hit.add(foe);env.disturb(foe,F.mode,lane,lane.side)}
   }
  }
  if(next>=F.reach)D.form=null;
 };
 return D;
}

function driftgrainOrigin(P, eligible, survey=null) {
 const keeper = {name:'Ista Sandlow',role:'Quarry gauge keeper',look:{seed:776,coat:'#a7a286',hair:'#453d35',style:9}};
 const clues = [
  'The old flag says: Watch the dust before you enter the cut.',
  'The vane points into the wind. The notch in the flag points the other way.',
  'The grit gathers behind the vane, where the wind lets go.'
 ];
 let cachedIsland, points;
 const step = () => P.save.flags.driftgrainClues || 0;
 const ready = () => step()===4;
 function sites(b=P.land()) {
  if(b?.name!=='Sunspill' || P.cave)return null;
  if(cachedIsland===b)return points;
  const shore = P.shore(b),dry = (x,z) => islandAt(x,z)===b && !P.wade?.(x,z) && !vista.solid(x,z,1.25);
  for(let i=0;i<145;i++){
   const a = i*2.39996,r = 186+i*.62;
   const x = shore.x+Math.cos(a)*r,z = shore.y+Math.sin(a)*r;
   if(!dry(x,z))continue;
   const base = P.ground(x,z);
   const [first,second,third,gauge,guide,slot,cache] = [[-3,10],[1,2],[3,-6],[3,-12],[-2,-14],[7,-12],[13,-20]]
    .map(([dx,dz])=>({x:x+dx,z:z+dz}));
   const route = [first,second,third,gauge,guide,slot,cache];
   if(!route.every(q=>dry(q.x,q.z) && Math.abs(P.ground(q.x,q.z)-base)<2.4))continue;
   // Keep the existing tale's landmarks and search route clear.
   const talePlaces = ['hourglass','manor','falls','fossil','ruins'].map(name=>P.at(name,b));
   if(talePlaces.some(q=>Math.hypot(x-q.x,z-q.z)<74))continue;
   cachedIsland=b;
   points={flags:[first,second,third],gauge,guide,slot,cache};
   return points;
  }
  return null;
 }
 function note(text) {
  P.sound('find');P.ui.note(text,2300);
 }
 function speak() {
  if(ready()){
   P.ui.say(keeper,['The old survey cylinder lies beyond the intake. The old flags point to it; at tide-high the grain can show the buried line directly.','Leave the vane to the wind. The grit in the intake has been keeping its own counsel for years.']);
   return;
  }
  if(step()<3){
   P.ui.say(keeper,['There are three old quarry flags on the path. Read their notches in order and come back.']);
   return;
  }
  P.ui.say(keeper,['We used the vane to know when the cut was safe. The vane still turns, but the intake is always full. Where does the grit collect?'],null,[
   {say:'On the sheltered side.',then:()=>{
    if(step()!==3)return;
    P.save.flags.driftgrainClues=4;P.keep();note('Ista cleared the sheltered intake.');
   }},
   {say:'Facing into the wind.',then:()=>note('Read the last flag again. Watch where the wind lets go.')}
  ]);
 }
 function offer(pos,label,fn) {
  const d=P.far(pos.x,pos.z);
  if(d<5 && (!P.near || P.near.d>d))P.near={label,d,fn};
 }
 return {
  sites,
  point:b=>ready()?sites(b)?.slot:null,
  tick(){
   if(!P.on || P.roam || !eligible())return;
   const q=sites();if(!q)return;
   const i=step();
   if(i<clues.length)offer(q.flags[i],'Read quarry flag '+(i+1),()=>{
    if(step()!==i)return;
    P.save.flags.driftgrainClues=i+1;P.keep();note(clues[i]);
   });
   offer(q.guide,'Speak to Ista',speak);
   if(ready()&&survey&&!P.save.flags.driftgrainSurvey){
    if(survey.available())offer(q.gauge,'Read the buried survey',()=>{if(survey.read([q.cache]))note('The hidden line ends at a survey cylinder.')});
    offer(q.cache,'Uncover survey cylinder',()=>{
     if(P.save.flags.driftgrainSurvey)return;
     P.save.flags.driftgrainSurvey=1;P.coins(8);P.keep();note('Quarry survey recovered · +8.');
    });
   }
  },
  draw(list){
   if(!P.on || P.roam)return;
   const q=sites();if(!q || P.far(q.gauge.x,q.gauge.z)>180)return;
   list.push({id:'driftgrain-ista',kind:'person',...q.guide,...keeper,rot:.85},
    {id:'driftgrain-gauge',kind:'driftgrain-gauge',...q.gauge,rot:(P.helm?.windAt(q.gauge.x,q.gauge.z,P.time)||0)+Math.PI/2});
   q.flags.forEach((p,i)=>list.push({id:'driftgrain-flag-'+i,kind:'driftgrain-flag',...p,rot:.25+i*.23}));
   if(ready()&&!P.save.flags.driftgrainSurvey)list.push({id:'driftgrain-cache',kind:'driftgrain-vessel',...q.cache,size:.5});
  }
 };
}
