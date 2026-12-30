'use strict';
// Pull the line on foot. Give ground in the direction of the gust before pulling again.
{
const P=Play,limit=(n,max)=>Math.max(0,Math.min(max,n));
const windLength=2.4,warningLength=.6,pullLength=12;// from where you take the string there is always room to finish the pull

const angleOffsets=[0,-.84,.84],heights=[14,10.6,7.2,3.8];
const offset=(q,x,z,d=1)=>({x:q.x+x*d,z:q.z+z*d});
function clearSite(p,b){
 for(const distance of [34,52,68,18])for(let i=0;i<12;i++){
  const a=i*Math.PI/6,q=offset(p,Math.sin(a),Math.cos(a),distance);
  const clear=[0,14,26,38].every(radius=>Array.from({length:radius?12:1},(_,n)=>{
   const turn=n*Math.PI/6,m=offset(q,Math.sin(turn),Math.cos(turn),radius);
   return islandAt(m.x,m.z)===b&&!vista.solid(m.x,m.z,2.8);
  }).every(Boolean));
  if(clear)return q;
 }
 return null;
}
P.steps.harpwind=(s,c)=>{
 const p=P.at(s.at,c.b),site=clearSite(p,c.b);
 if(!site)return P.steps.repeat({...s,n:5,length:6,prop:'lyre',verb:'Pluck'},c);
 const goal={text:s.text,...site},kiri=c.person('kiri');
 let phase='start',round=0,pull=0,give=0,clock=0,previous=null,airflow=null,hideKiri=null;
 const anchor={...site};
 let height=heights[0],radial={x:0,z:1};
 const aim=(text,q)=>{goal.text=text;goal.x=q.x;goal.z=q.z;goal.count=round+' of 3 gusts'};
 function stop(){
  if(hideKiri!==null)kiri.gone=hideKiri;
  hideKiri=null;phase='start';P.ui.meter(null);
 }
 function start(){
  if(P.busy()||phase!=='start'||P.far(site.x,site.z)>13)return;
  previous=P.me();round=0;pull=give=clock=0;phase='pull';height=heights[0];
  hideKiri=!!kiri.gone;kiri.gone=true;
  P.ui.note('Walk away to pull Kiri down. When the harp sounds, follow the wind arrow.',4200);
  P.sound('note',2);P.keep();
 }
 function wind(m){
  const angle=Math.atan2(-radial.x,-radial.z)+angleOffsets[round];
  airflow={x:Math.sin(angle),z:Math.cos(angle),origin:{...m}};
  phase='warn';give=0;clock=warningLength;
  P.sound('note',3+round*2);
 }
 function windGoal(){return offset(airflow.origin,airflow.x,airflow.z,13)}
 return {goal,beam:site,takesWind:()=>phase!=='start'||P.far(site.x,site.z)<48,holdsKiriLine:()=>phase!=='start',
  bot:()=>phase==='warn'?P.me():({x:goal.x,z:goal.z}),stop,tick(dt){
  const m=P.me(),d=Math.hypot(m.x-site.x,m.z-site.z);
  if(phase==='start'){
   aim('Take Kiri’s string',site);
   if(d<=13&&(!P.near||P.near.d>-2))P.near={label:'Take the string',fn:start,d:-2};
   return;
  }
  if(d>58){stop();this.beam=site;aim('Return to the harp',site);return}
  this.beam=null;
  const dx=m.x-previous.x,dz=m.z-previous.z;previous=m;
  if(phase==='pull'){
   if(d>.6)radial={x:(m.x-site.x)/d,z:(m.z-site.z)/d};
   if(d>38){aim('Walk back toward Kiri for slack',site);P.ui.meter('Line',pull/pullLength);return}
   pull=limit(pull+Math.min(6,dx*radial.x+dz*radial.z),pullLength);
   aim('Walk away to pull Kiri down',offset(site,radial.x,radial.z,34));
   P.ui.meter('Line',pull/pullLength);
   if(pull>=pullLength)wind(m);
  }else if(phase==='warn'){
   aim('Get ready to follow the wind',windGoal());
   if((clock-=dt)<=0){phase='gust';clock=windLength;airflow.origin=m;P.sound('wind')}
  }else if(phase==='gust'){
   give=limit(give+dx*airflow.x+dz*airflow.z,11);
   aim(give>=8?'Hold the slack':'Walk with the wind arrow',windGoal());
   P.ui.meter('Give line',give/8);
   if((clock-=dt)<=0){
    if(give>=8){
     P.sound('note',6);round++;
     if(round===3){stop();P.ui.note('Kiri is low enough to catch her string.',2300);c.next();return}
     pull=0;clock=.8;phase='slack';
    }else{
     P.shove(airflow.x*4.4,airflow.z*4.4);previous=P.me();
     P.ui.note('The gust caught the line. Pull again.',2200);
     pull=pullLength*.42;clock=.8;phase='slack';
    }
   }
  }else{
   aim('Walk back toward Kiri for slack',site);
   if((clock-=dt)<=0&&d<15){phase='pull';airflow=null;previous=m}
  }
  const wanted=heights[round]-(heights[round]-heights[round+1])*.8*pull/pullLength;
  height+=(wanted-height)*(1-Math.exp(-dt*6));
 },draw(l,t){
  if(phase==='start')return;
  const m=P.me(),gust=phase==='warn'||phase==='gust',lean=gust?Math.sin(t*4)*.65:Math.sin(t*1.9)*.42;
  const k=gust?offset(anchor,airflow.x,airflow.z,lean):offset(anchor,Math.sin(t*2),Math.cos(t*2),.37);
  const y=P.ground(k.x,k.z)+height;
  l.push({id:'harp-kiri',kind:'person',...k,y,look:kiri.look,size:.9,rot:Math.atan2(m.x-k.x,m.z-k.z)});
  const hand=offset(m,-Math.sin(dir),Math.cos(dir),.95),handY=P.ground(m.x,m.z)+3.05;
  const coil=u=>({x:hand.x+(k.x-hand.x)*u,z:hand.z+(k.z-hand.z)*u,y:handY+(y+2.7-handY)*u-Math.sin(Math.PI*u)*(phase==='slack'?1.4:.24)});
  for(let j=0;j<8;j++){
   const a=coil(j/8),b=coil((j+1)/8);
   l.push({id:'harp-string-'+j,kind:'line',...a,x2:b.x,z2:b.z,y2:b.y,size:.16,tint:'#ffe7ab'});
  }
  if(!gust){
   if(phase==='pull'&&goal.x!=null)l.push({id:'harp-pull-ring',kind:'mark',x:goal.x,z:goal.z,size:2.4,tint:'#ffe7ab',fill:.12});
   return;
  }
  const {x,z,origin}=airflow,arrow=offset(origin,-x,-z,6);
  l.push({id:'harp-wind-arrow',kind:'lane',...arrow,rot:Math.atan2(x,z),width:2.35,size:20,tint:'#fff0b0'});
  for(let i=-1;i<=1;i++)for(let j=0;j<7;j++){
   const at=(j+(t*(phase==='gust'?9:3.5))%1)*2.4,across=i*3.2;
   const a=offset(offset(arrow,z,-x,across),x,z,at);
   const b=offset(a,x,z,1.25);
   l.push({id:'harp-wind-'+i+'-'+j,kind:'line',...a,x2:b.x,z2:b.z,y:P.ground(a.x,a.z)+.9+i*.24,y2:P.ground(b.x,b.z)+1.18+i*.24,size:.28,tint:i?'#8de0e6':'#fff0b0'});
  }
 }};
};
}
