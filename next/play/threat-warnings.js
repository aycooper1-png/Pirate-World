'use strict';
// 073 · A warning at the edge of the picture for an actual, imminent attack.
// Coordinates and bearings use the game viewport (also when the phone is sideways).
{
 const runs={charge:[88,.75],pounce:[70,.42],swoop:[78,.42]};
 const finite=Number.isFinite,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),turn=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
 const rules=Object.freeze({limit:2,range:72,edge:26,windLead:.8,sameMark:52,clearance:26});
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
 // Convert physical client rectangles into the body's logical game coordinates.
 // Sideways is a clockwise 90 degree rotation about the body's top left.
 function logicalRect(rect,root,sideways){
  return sideways?{left:rect.top-root.top,right:rect.bottom-root.top,top:root.right-rect.right,bottom:root.right-rect.left}:
   {left:rect.left-root.left,right:rect.right-root.left,top:rect.top-root.top,bottom:rect.bottom-root.top}
 }
 function clearAt(x,y,rects,used){
  const r=rules.clearance;
  return rects.every(b=>x+r<=b.left||x-r>=b.right||y+r<=b.top||y-r>=b.bottom)&&
   used.every(b=>Math.hypot(x-b.x,y-b.y)>=rules.sameMark)
 }
 function place(p,w,h,rects=[],used=[]){
  if(!p||p.visible||!finite(p.x)||!finite(p.y)||!(w>150&&h>150))return null;
  const e=rules.edge;let x=p.x*w/2,y=-p.y*h/2;
  if(Math.hypot(x,y)<1)y=h/2;
  const side=Math.abs(x)/(w/2-e),vertical=Math.abs(y)/(h/2-e),scale=Math.max(side,vertical,.001);
  const px=clamp(w/2+x/scale,e,w-e),py=clamp(h/2+y/scale,e,h-e);
  const first=side>=vertical?(x<0?'left':'right'):(y<0?'top':'bottom');
  if(clearAt(px,py,rects,used))return {x:px,y:py,angle:Math.atan2(y,x),edge:first,anchorX:px,anchorY:py};
  const opts=[];
  function row(edge,span){
   const side=edge==='left'||edge==='right';
   const at=clamp(side?py:px,e,span-e);
   const add=q=>{
    const xx=side?(edge==='left'?e:w-e):q,yy=side?q:(edge==='top'?e:h-e);
    if(clearAt(xx,yy,rects,used))opts.push({x:xx,y:yy,edge,score:Math.hypot(xx-px,yy-py)+(edge===first?0:Math.min(w,h)*.12)})
   };
   add(at);
   // Include exact corner endpoints and both sides of every control, so even
   // narrow clear gaps can be chosen without a coarse sampling blind spot.
   add(e);add(span-e);
   for(const b of rects){add(clamp((side?b.top:b.left)-rules.clearance,e,span-e));add(clamp((side?b.bottom:b.right)+rules.clearance,e,span-e))}
   for(let q=e;q<=span-e;q+=12)add(q);
  }
  for(const edge of ['left','right','top','bottom'])row(edge,(edge==='left'||edge==='right')?h:w);
  opts.sort((a,b)=>a.score-b.score);
  if(!opts.length)return null;
  const best=opts[0];
  return {x:best.x,y:best.y,angle:Math.atan2(y,x),edge:best.edge,anchorX:px,anchorY:py}
 }
 function select(foes,m,project,w,h,blocked=()=>false,clearance=[]){
  const list=[];
  for(const f of foes||[]){
   const a=attack(f,m,blocked);if(!a)continue;
   const projection=project(f),p=place(projection,w,h);
   if(p)list.push({projection,...p,...a,id:f.id})
  }
  list.sort((a,b)=>a.time-b.time||a.d-b.d||String(a.id).localeCompare(String(b.id)));
  const out=[],rects=typeof clearance==='function'?(list.length?clearance():[]):clearance;
  for(const q of list){
   // Preserve one warning for essentially the same bearing, rather than
   // scattering a pack's marks around the HUD.
   if(out.some(p=>Math.hypot(q.anchorX-p.anchorX,q.anchorY-p.anchorY)<rules.sameMark))continue;
   const at=place(q.projection,w,h,rects,out);if(!at)continue;
   const {projection,...rest}=q;out.push({...rest,...at});if(out.length>=rules.limit)break
  }
  return out
 }
 function hudRects(doc){
  if(!doc?.querySelectorAll||!doc.body?.getBoundingClientRect)return [];
  const root=doc.body.getBoundingClientRect(),sideways=doc.body.classList.contains('sideways'),out=[];
  for(const el of doc.querySelectorAll('button,a[href],select,input,[role="button"],#pad')){
   if(el.hidden||el.closest?.('[hidden]')||!el.getClientRects?.().length)continue;
   const style=doc.defaultView?.getComputedStyle(el);
   if(style&&(style.visibility==='hidden'||style.visibility==='collapse'||style.display==='none'||Number(style.opacity)===0))continue;
   const r=el.getBoundingClientRect();
   if(r.width>0&&r.height>0)out.push(logicalRect(r,root,sideways));
  }
  return out
 }
 globalThis.pirateThreatWarnings={rules,attack,place,select,logicalRect,hudRects};
 if(typeof Play!=='undefined'){
  const P=Play,marks=[];
  function hide(){for(const m of marks)m.hidden=true;for(const f of P.foes||[]){f.edgeSince=f.edgeLast=undefined}}
  P.threatWarnings={hide,paint(project,w,h){
   if(!P.on&&!P.roam||P.busy?.()||!(P.land()||P.cave)||P.ride||P.ship?.trip||P.ship?.aboard&&!P.cave?.plan?.boarding){hide();return []}
   const me=P.me(),foes=P.senses&&!P.senses(2)?P.foes.filter(f=>f.fairWarning&&(f.state==='wind'||f.attack==='drain'&&f.sip>.65)):P.foes,items=select(foes,me,project,w,h,f=>!P.airy?.has(f.kind)&&P.wallBetween?.(me,f),()=>hudRects(document));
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
   // Report only marks we actually placed, including HUD collision clearance.
   const shown=new Set(items.map(q=>q.id));
   for(const f of P.foes){
    if(f.fairWarning&&(f.state==='wind'||f.attack==='drain'&&f.sip>.65)&&shown.has(f.id)&&Number.isFinite(P.time)){
     if(!Number.isFinite(f.edgeLast)||P.time-f.edgeLast>.13)f.edgeSince=P.time;
     f.edgeLast=P.time;
    }else f.edgeSince=f.edgeLast=undefined;
   }
   return items
  }}
 }
}
