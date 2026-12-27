'use strict';
// Flight travels a tested dry route. Its bank is visual; it cannot be steered
// through a wall once the takeoff route is chosen.
function cloudkeelEngine(env){
 const A={form:0,flight:null,peck:0,cooldown:0};
 A.price=big=>big?[12,23,32][A.form]:[5,9,0][A.form];
 A.reset=(land=true)=>{
  if(land&&A.flight)env.land(A.flight.safe);
  A.flight=null;A.form=0;A.cooldown=A.peck=0;
 };
 A.tap=()=>{
  const next=(A.form+1)%3,cost=A.price(false);
  if(A.flight||!env.ready()||env.balance()<cost||next===2&&!env.space())return false;
  env.spend(cost);A.form=next;env.change(next);return true
 };
 function start(mode){
  const cost=mode==='bank'?20:A.price(true),a=env.bearing()+(mode==='bank'?Math.PI*.38:0);
  if(A.flight||A.cooldown>0||!env.ready()||env.balance()<cost)return false;
  if(A.form===2&&mode!=='bank'&&(env.wind(a)<.35||env.wet()))return false;
  const duration=mode==='bank'?.55:[.62,1.08,1.44][A.form];
  const reach=mode==='bank'?8:[9,21,env.rank()>=2?38:31][A.form],peak=mode==='bank'?2.2:[4.2,6.8,16.5][A.form];
  const from=env.me(),ground=env.height(from),land=env.landHere();
  let safe=null;
  for(let j=1;j<=Math.ceil(reach/.55);j++){
   const d=Math.min(j*.55,reach),u=d/reach;
   const q={x:from.x+Math.sin(a)*d,z:from.z-Math.cos(a)*d};
   if(!env.pass(q,land)||!env.clearAbove(q,ground+peak*4*u*(1-u)+.7))break;
   if(env.fit(q,land))safe=q
  }
  if(!safe||Math.hypot(safe.x-from.x,safe.z-from.z)<(mode==='bank'?3:A.form===2?13:5))return false;
  A.flight={mode,a,from,safe:from,land,to:safe,ground,peak,duration,t:0,h:0,last:from,hit:false};
  A.cooldown=duration+1;env.spend(cost);env.start(mode,A.form);return true
 }
 A.launch=()=>start('lift');
 A.meeting=()=>A.form>0&&start('bank');
 A.strike=()=>{
  if(A.form!==2||A.peck>0||env.balance()<8||!A.flight&&!env.ready())return false;
  if(A.flight&&A.flight.t<A.flight.duration*.49)return false;
  env.spend(8);A.peck=.65;env.hit(env.me(),A.flight?'dive':'beak');return true
 };
 A.tick=dt=>{
  A.peck=Math.max(0,A.peck-dt);A.cooldown=Math.max(0,A.cooldown-dt);
  const f=A.flight;if(!f)return;
  if(!env.flyReady()){A.reset();return}
  f.t=Math.min(f.t+dt,f.duration);
  const u=f.t/f.duration,x=f.from.x+(f.to.x-f.from.x)*u,z=f.from.z+(f.to.z-f.from.z)*u,q={x,z};
  if(!env.pass(q,f.land)){A.reset();return}
  if(env.fit(q,f.land))f.last=q;
  const target=f.ground+(env.height(f.to)-f.ground)*u+f.peak*4*u*(1-u);
  if(!env.clearAbove(q,target+.65)){A.reset();return}
  f.h=Math.max(0,target-env.height(q));env.put(q);
  if(u===1){const to=env.fit(f.to,f.land)?f.to:f.last;A.flight=null;env.land(to)}
 };
 return A
}
function cloudkeelOrigin(P,owned,eligible){
 const guide={name:'Orla Reed',role:'Springtide’s cliff mailkeeper',look:{seed:388,coat:'#59776d',hair:'#c98859',style:6,body:'human',female:true}};
 let points=null;
 const save=()=>P.save.flags.cloudkeelCliff||0;
 const regatta=()=>P.tale.current?.def?.do==='regatta'||P.helm?.regatta;
 const near=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 function find(b,q,radii,filter=()=>true){
  for(const r of radii)for(let i=0;i<32;i++){
   const a=i*2.399963,p={x:q.x+Math.sin(a)*r,z:q.z+Math.cos(a)*r};
   if(islandAt(p.x,p.z)!==b||!filter(p)||vista.solid(p.x,p.z,2.8))continue;
   if([[2,0],[-2,0],[0,-2],[0,2]].every(([x,z])=>islandAt(p.x+x,p.z+z)===b&&Math.abs(P.ground(p.x+x,p.z+z)-P.ground(p.x,p.z))<1.5))return p
  }
 }
 function sites(b=P.land()){
  if(b?.name!=='Springtide'||P.cave||regatta())return null;
  if(points)return points;
  const s=P.shore(b),shore={x:s.x,z:s.y},top=P.at('high',b),start=P.at('town',b);
  const keeper=find(b,start,[28,41,55],p=>near(p,shore)>110);
  if(!keeper)return null;
  const end=find(b,top,[25,42,53,65,88],p=>near(p,keeper)>95&&near(p,shore)>210);
  if(!end)return null;
  const tag=find(b,{x:(keeper.x+end.x)*.5,z:(keeper.z+end.z)*.5},[3,14,26,35]);
  if(tag)points={keeper,tag,end};
  return points
 }
 function offer(q,label,fn){
  const d=P.far(q.x,q.z);
  if(d<9&&eligible()&&(!P.near||P.near.d>d))P.near={label,d,fn};
 }
 function mark(n){P.save.flags.cloudkeelCliff=n;P.keep()}
 function mail(){
  if(!save())P.ui.say(guide,['One letter, a torn strap and a bird who won’t go up while I am here.','Take the uphill path. Look for the copper tie, then walk the last steps gently.'],null,[{say:'Follow the letter trail.',then:()=>mark(1)},{say:'Wait here.'}]);
  else P.ui.say(guide,[save()===1?'The first copper tag is halfway to the vaned post.':'The albatross waited for you. I think it knew the hand on the envelope.'])
 }
 return {sites,point:b=>save()>=3?sites(b)?.end:null,tick(){
  const q=sites();if(!q||!P.on||P.roam)return;
  offer(q.keeper,'Speak to Orla',mail);
  if(save()===1)offer(q.tag,'Read the copper tag',()=>{mark(2);P.sound('find');P.ui.note('Head uphill to the resting albatross.',2200)});
  if(save()===2&&!walking)offer(q.end,'Approach the resting albatross',()=>{mark(3);P.sound('find');P.ui.note('A copper-feather case rests beneath its mailsack.',2200)});
  if(save()===3&&owned())offer(q.end,'Leave the letter at the vaned post',()=>{
   if(save()!==3)return;mark(4);P.coins(8);P.log('Springtide','You delivered Orla’s cliff letter.');P.keep();P.sound('win')
  })
 },draw(list){
  const q=sites();if(!q||!P.on||P.roam)return;
  if(P.far(q.keeper.x,q.keeper.z)<160)list.push({id:'cloudkeel-orla',kind:'person',...q.keeper,look:guide.look,rot:.3});
  if(save()===1&&P.far(q.tag.x,q.tag.z)<380)list.push({id:'cloudkeel-tag',kind:'letter',...q.tag,tint:'#b16c43',size:1.3},
   {id:'cloudkeel-tag-beam',kind:'beam',...q.tag,tint:'#d1a073'});
  if(save()>=2&&P.far(q.end.x,q.end.z)<325)list.push({id:'cloudkeel-windpost',kind:'gear',...q.end,tint:'#9b7c53',size:1.8},
   {id:'cloudkeel-mailbird',kind:'cloudbird',x:q.end.x+3,z:q.end.z-1,rot:.81,size:.58});
 }};
}
