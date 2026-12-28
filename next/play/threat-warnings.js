'use strict';
// 073 · A warning at the edge of the picture for an actual, imminent attack.
// Coordinates and bearings use the game viewport (also when the phone is sideways).
{
 const runs={charge:[88,.75],pounce:[70,.42],swoop:[78,.42]};
 const finite=Number.isFinite,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),turn=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
 const rules=Object.freeze({limit:2,range:72,edge:26,windLead:.8,sameMark:48});
 function attack(f,m,blocked){
  if(!f||!(f.hp>0)||f.hidden||f.asleep||f.fear>0||f.dodged||f.lowstarFloat||f.leap||f.recoil?.fall||!finite(f.x)||!finite(f.z))return null;
  const dx=m.x-f.x,dz=m.z-f.z,d=Math.hypot(dx,dz),ai=f.attack||f.ai,k=f.k||{},s=f.size||1,to=Math.atan2(dx,dz);
  if(!(d<=rules.range))return null;
  const dir=finite(f.rot)?f.rot:to,diff=Math.abs(turn(dir,to)),run=runs[ai],radius=4+s*1.6;
  // No warning for a spent attack, a charge already past you, or a wall-shielded blow.
  if(f.state==='dash'){
   if(!run||!finite(f.dash)||!(f.t>0))return null;
   const along=dx*Math.sin(f.dash)+dz*Math.cos(f.dash),across=Math.abs(dx*Math.cos(f.dash)-dz*Math.sin(f.dash));
   if(along<0||along>Math.max(0,f.v||run[0])*f.t+radius||across>radius||blocked(f))return null;
   return {time:Math.max(0,along-radius)/(f.v||run[0]),kind:'rush',d};
  }
  if(ai==='drain'){
   if(!(f.sip>.65)||d>=9||blocked(f))return null;
   return {time:Math.max(0,1.7-f.sip),kind:'strike',d}
  }
  if(f.state!=='wind'||!(f.wind>0&&f.wind<1)||!(f.w>0)||!finite(f.w))return null;
  const t=(1-f.wind)*f.w;
  if(t>rules.windLead)return null;
  if(run){
   // After .72 the charge bearing no longer follows the player.
   const along=dx*Math.sin(dir)+dz*Math.cos(dir),across=Math.abs(dx*Math.cos(dir)-dz*Math.sin(dir));
   if(d>run[0]*run[1]+radius||f.wind>=.72&&(along<0||across>radius)||blocked(f))return null;
   return {time:t+Math.max(0,d-radius)/run[0],kind:'rush',d};
  }
  if(ai==='shoot'){
   if(d>Math.min(rules.range,(k.r||34)*1.3+3)||f.wind>=.72&&diff>(f.boss?.42:.20)||blocked(f))return null;
   return {time:t+d/38,kind:'shot',d};
  }
  const reach=ai==='slam'?Math.min(21,(k.r||14)*s*.85+2):ai==='burst'?12:(k.ai==='shoot'?8:k.r||8)+s*1.2+.6;
  if(d>reach+2.5||blocked(f)||f.wind>=.72&&!['slam','burst'].includes(ai)&&diff>1.25)return null;
  return {time:t,kind:'strike',d};
 }
 // Projection is normalized camera x/y (up-positive). A fully visible enemy
 // gets no duplicate warning; a behind-camera foe has a signed, rearward direction.
 function place(p,w,h){
  if(!p||p.visible||!finite(p.x)||!finite(p.y)||!(w>150&&h>150))return null;
  let x=p.x*w/2,y=-p.y*h/2;
  if(Math.hypot(x,y)<1)y=h/2;
  const dx=x,dy=y,side=Math.abs(x)/(w/2-rules.edge),vertical=Math.abs(y)/(h/2-26),edge=side>=vertical?'side':'vertical';
  const top=Math.min(102,h*.29),bottom=h-Math.min(94,h*.27);
  let px,py;
  if(edge==='side'){
   px=w/2+Math.sign(x)*(w/2-rules.edge);
   py=clamp(h/2+y/Math.max(side,.001),top,bottom)
  }else{
   px=clamp(w/2+x/Math.max(vertical,.001),w*.29,w*.71);
   py=y<0?top:bottom
  }
  return {x:px,y:py,angle:Math.atan2(dy,dx),edge}
 }
 function select(foes,m,project,w,h,blocked=()=>false){
  const list=[];
  for(const f of foes||[]){
   const a=attack(f,m,blocked);if(!a)continue;
   const p=place(project(f),w,h);if(p)list.push({...p,...a,id:f.id})
  }
  list.sort((a,b)=>a.time-b.time||a.d-b.d||String(a.id).localeCompare(String(b.id)));
  const out=[];
  for(const q of list){if(out.every(p=>Math.hypot(q.x-p.x,q.y-p.y)>=rules.sameMark))out.push(q);if(out.length>=rules.limit)break}
  return out
 }
 globalThis.pirateThreatWarnings={rules,attack,place,select};
 if(typeof Play!=='undefined'){
  const P=Play,marks=[];
  function hide(){for(const m of marks)m.hidden=true}
  P.threatWarnings={hide,paint(project,w,h){
   if(!P.on||P.busy?.()||!(P.land()||P.cave)||P.ride||P.ship?.trip||P.ship?.aboard&&!P.cave?.plan?.boarding){hide();return []}
   const me=P.me(),items=select(P.foes,me,project,w,h,f=>!P.airy?.has(f.kind)&&P.wallBetween?.(me,f));
   while(marks.length<items.length){
    const e=document.createElement('div');e.className='threat-warning';e.setAttribute('aria-hidden','true');
    e.innerHTML='<span class="threat-arrow"><svg viewBox="0 0 32 32" focusable="false"><path d="M7 5 27 16 7 27 12 16Z"/><path class="threat-stroke" d="M12 16h8"/></svg></span><b>!</b>';
    document.body.append(e);marks.push(e)
   }
   for(let i=0;i<marks.length;i++){
    const el=marks[i],q=items[i];el.hidden=!q;if(!q)continue;
    el.style.left=q.x+'px';el.style.top=q.y+'px';el.style.setProperty('--threat-angle',q.angle+'rad');
    el.classList.toggle('urgent',q.time<.28);el.dataset.kind=q.kind;
   }
   return items
  }}
 }
}
