'use strict';
// Everything on the screen that belongs to the adventure: hearts, aim, talking, log book.
{
const P=Play,el=(tag,id,html='',parent=document.body)=>{const e=document.createElement(tag);if(id)e.id=id;e.innerHTML=html;parent.append(e);return e};
const U=P.ui={};
const keyboardClick=e=>!e.detail&&!e.pointerType;
const em=t=>P.named(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]).replace(/\*(.+?)\*/g,'<i>$1</i>');
P.titled=(title)=>{
 const name=(P.save.name||'').trim().replace(/^(?:(?:recruit|cadet|mate|sergeant|lieutenant|captain|commodore|(?:rear |vice |fleet )?admiral)(?:\s+|$))+/i,'');
 return name?title+' '+name:title;
};
P.named=t=>t.replace(/(?:\b(Captain|Recruit|Cadet|Mate|Sergeant|Lieutenant|Commodore|(?:Rear |Vice |Fleet )?Admiral)\s+)?\{name\}/gi,(_,title)=>title?P.titled(title):P.save.name||'Captain');
U.start=()=>{
 // Both ways of playing can be reached from the chart.
 const m=el('button','mode',P.on?'Free roam':'Start the voyage');m.title=P.on?'Look around the whole world without the adventure':'Play the adventure';
 m.style.cssText='display:none;position:absolute;right:var(--edge);top:calc(var(--top) + 152px);font-size:14px;min-height:38px;padding:0 12px';
 const css=el('style','','.atlas #mode{display:flex!important}');
 m.onclick=()=>P.setMode(P.on?'roam':'voyage');

 el('div','heart').hidden=false;
 const balance=el('div','cutlass-balance','<i></i>');balance.hidden=true;balance.setAttribute('aria-hidden','true');
 const aim=el('button','aim','<svg viewBox="0 0 24 24"><path id="needle" d="M12 2L18 20 12 16 6 20Z" fill="#ffd257" stroke="#5b3510"/></svg><span></span>');aim.hidden=true;aim.onclick=()=>U.log('now');
 const hit=el('button','hit','<svg viewBox="0 0 24 24"><path d="M4 20L8 16M6 14L10 18M8 16L20 3Q21 8 11 17"/></svg><span>Strike</span>');hit.setAttribute('aria-label','Strike');
 const attackOrAnchor=()=>P.helm?.anchorable()&&(P.helm.anchor||!P.sea.canFire())?P.helm.toggleAnchor():P.strike();
 let strikeInput=null;
 function beginStrike(input){
  if(strikeInput!==null)return false;
  if(!P.land()||!P.cutlassPress){attackOrAnchor();return false}
  if(!P.cutlassPress())return false;
  strikeInput=input;return true
 }
 function endStrike(input,cancel=false){
  if(strikeInput===null||strikeInput!==input)return;
  strikeInput=null;P.cutlassRelease(cancel)
 }
 hit.onpointerdown=e=>{
  if(e.button!==0)return;
  e.preventDefault();
  if(beginStrike(e.pointerId))hit.setPointerCapture(e.pointerId)
 };
 hit.onpointerup=e=>endStrike(e.pointerId);
 hit.onpointercancel=hit.onlostpointercapture=e=>endStrike(e.pointerId,true);
 hit.onclick=e=>{if(keyboardClick(e))attackOrAnchor()};
 const roll=el('button','roll','<svg viewBox="0 0 24 24"><path d="M12 2l8 4v6c0 4-4 8-8 10-4-2-8-6-8-10V6l8-4Z"/></svg><span>Guard</span>');
 roll.setAttribute('aria-label','Guard or roll');roll.title='Hold to guard. Tap to roll (R).';
 let guardPointer=null;
 roll.onpointerdown=e=>{
  e.preventDefault();if(P.air?.on){P.strayRoll?.();return}
  if(guardPointer===null&&P.cutlassGuardDown?.()){guardPointer=e.pointerId;roll.setPointerCapture(e.pointerId)}
 };
 function releaseGuard(e,cancel){
  if(guardPointer!==e.pointerId)return;
  guardPointer=null;P.cutlassGuardUp?.(cancel)
 }
 roll.onpointerup=e=>releaseGuard(e,false);
 roll.onpointercancel=roll.onlostpointercapture=e=>releaseGuard(e,true);
 roll.onclick=e=>{if(keyboardClick(e)&&e.target.closest('#roll'))P.requestMotion?P.requestMotion('roll'):P.rollStart()};
 const act=el('button','act');act.hidden=true;act.onpointerdown=e=>{e.preventDefault();P.act()};act.onclick=e=>{if(keyboardClick(e))P.act()};
 if(P.on){const b=el('button','logb','Log',document.querySelector('nav'));document.querySelector('nav').prepend(b);b.onclick=()=>U.log('now')}
 el('div','tone');el('div','dusk');el('div','wash');el('div','note');
 el('div','bar','<span></span><div><i></i></div>').hidden=true;el('div','meter','<span></span><div><i></i></div>').hidden=true;
 const s=el('div','say','<h3></h3><p></p><div id="choices"></div><em>tap ▸</em>');s.hidden=true;s.onclick=e=>{if(!e.target.closest('button'))U.next()};
 for(const id of ['tone','dusk','wash'])document.body.insertBefore($(id),$('location'));
 el('div','fade','<p></p>');const d=el('dialog','log');d.className='log';d.addEventListener('close',()=>{P.panel=false;stop()});
 addEventListener('keydown',e=>{
  if(e.repeat||e.target.tagName==='INPUT')return;
  if(P.talking&&(e.code==='Space'||e.key==='Enter')){e.preventDefault();U.next();return}
  if(P.busy()||atlas)return;
  if(e.key.toLowerCase()==='r'){e.preventDefault();P.cutlassGuardDown?.()}
  if(e.code==='KeyX'||e.code==='KeyJ')beginStrike(e.code);
  if((e.key==='Enter'&&!e.target?.closest?.('button'))||e.key==='c')P.act();if(P.on&&e.key==='l')U.log('now')
 });
 addEventListener('keyup',e=>{if(e.key.toLowerCase()==='r')P.cutlassGuardUp?.();endStrike(e.code)});
 const cancelStrike=()=>endStrike(strikeInput,true);
 addEventListener('blur',cancelStrike);
 addEventListener('pagehide',cancelStrike);
 document.addEventListener('visibilitychange',cancelStrike);
 U.stats()
};
U.stats=()=>{
 const h=$('heart');if(!h)return;const s=P.save,at=!P.land();
 const n=Math.max(0,s.hp),full='♥'.repeat(Math.floor(n))+(n%1?'♡':''),gone=Math.max(0,P.hearts()-Math.ceil(n));
 h.innerHTML=at?'<i style="color:#8fd8ff">'+'▰'.repeat(Math.max(0,Math.ceil(s.hull)))+'<span style="opacity:.3">'+'▰'.repeat(Math.max(0,P.hullMax()-Math.ceil(s.hull)))+'</span></i><b>'+s.coins+' ◉</b>':'<i>'+full+'<span style="opacity:.3">'+'♥'.repeat(gone)+'</span></i><b>'+s.coins+' ◉</b>'
};
U.flash=(c,o=.4)=>{const w=$('wash');w.style.transition='none';w.style.background=c;w.style.opacity=o;requestAnimationFrame(()=>requestAnimationFrame(()=>{w.style.transition='opacity .6s';w.style.opacity=0}))};
// A hint waits until nobody is talking and the tailor is closed. One that has only just come up steps aside for a conversation and comes back after it.
let noteT,noteNow=null,later=null;let titled=-1e9;const taken=()=>P.talking||!!$('tailor')?.open||performance.now()-titled<2500;
const aside=()=>{const q=noteNow;if(q&&performance.now()-q.at<1400)later=q;noteNow=null;clearTimeout(noteT);$('note')?.classList.remove('on')};
const freed=()=>setTimeout(()=>{if(!later||taken())return;const q=later;later=null;if(q.land===P.land())U.note(q.t,q.ms,q.sighting)},260);addEventListener('close',freed,true);
U.note=(t,ms,sighting=false)=>{const n=$('note');if(!n)return;ms=ms||2200+t.length*42;const q={t,ms,sighting,land:P.land(),at:performance.now()};if(taken()){later=q;return}noteNow=q;n.classList.toggle('sighting',sighting);n.innerHTML=em(t);n.classList.add('on');clearTimeout(noteT);noteT=setTimeout(()=>{n.classList.remove('on');noteNow=null},ms)};
U.title=(small,big)=>{aside();titled=performance.now();setTimeout(()=>freed(),2320);const post=$('postcard');post.replaceChildren();const l=document.createElement('small');l.innerHTML=em(small);const w=document.createElement('span');w.innerHTML=em(big);post.append(l,...w.childNodes);post.classList.remove('arrive');void post.offsetWidth;post.classList.add('arrive')};
// ---- Talking. lines: ['text' or [who,'text']]; options: [{say,then,note,off}]
let queue=[],after,options,name0;
U.say=(who,lines,then,opts)=>{
 if(P.talking){const old=after;after=()=>{old?.();U.say(who,lines,then,opts)};return}
 name0=who;queue=lines.slice();after=then;options=opts;aside();P.talking=true;stop();document.body.classList.add('talking');$('say').hidden=false;$('tip').hidden=true;U.next(true)
};
let shownAt=0;
U.next=first=>{
 if(!P.talking||(!first&&performance.now()-shownAt<220))return;shownAt=performance.now();
 const box=$('choices');if(box.childElementCount&&!queue.length)return;
 if(queue.length){
  let l=queue.shift(),who=name0;if(Array.isArray(l))[who,l]=l;
  const [n,role]=typeof who==='string'?[who,'']:[who?.name||'',who?.role||''];
  const h=$('say').querySelector('h3');h.textContent=n;if(role){const s=document.createElement('span');s.textContent=role;h.append(s)}
  $('say').querySelector('p').innerHTML=em(l);P.sound('blip');P.speaker=n;
  box.replaceChildren();
  if(!queue.length&&options){
   $('note').classList.remove('on');// a passing note never lies over an answer
   for(const o of options){
    const b=document.createElement('button');b.innerHTML=em(o.say);if(o.note){const s=document.createElement('small');s.innerHTML=em(o.note);b.append(s)}
    if(o.off)b.disabled=true;
    b.onclick=e=>{e.stopPropagation();if(performance.now()-shownAt<350)return;P.sound('tap');close();o.then?.()};box.append(b)
   }
  }
  $('say').querySelector('em').hidden=!queue.length&&!!options
 }else{const f=after;close();f?.()}
};
function close(){P.talking=false;document.body.classList.remove('talking');$('say').hidden=true;$('choices').replaceChildren();options=after=null;P.speaker=null;freed()}
U.bar=(name,part)=>{const b=$('bar');b.hidden=name==null;if(name!=null){b.firstChild.textContent=name;b.querySelector('i').style.width=100*Math.max(0,part)+'%'}};
U.meter=(name,part)=>{const b=$('meter');b.hidden=name==null;if(name!=null){b.firstChild.textContent=name;b.querySelector('i').style.width=100*Math.min(1,part)+'%'}};
U.tone=(color,dark)=>{const t=$('tone');if(U.toneIs===color+dark)return;U.toneIs=color+dark;t.style.background=color||'transparent';t.style.opacity=color?1:0;$('dusk').style.opacity=dark||0};
// Colour drains out of the world near the Slack, and wherever something is badly wrong.
U.drain=k=>{k=Math.round(k*20)/20;if(U.drained===k)return;U.drained=k;canvas.style.filter=k?'saturate('+(1-.85*k)+') brightness('+(1-.2*k)+') contrast('+(1-.12*k)+')':''};
// 'Here' means arrival, not merely being near a small land interaction radius.
// Preserve the existing sea scale; finding, talking and using still own their actual radii.
U.goalDistance=(d,onFoot)=>d<(onFoot?5:14)?'here':onFoot?Math.round(d/2.2)+' steps':(d/2200).toFixed(1)+' leagues';
let hudAt=0;
U.tick=()=>{
 U.drain(P.land()?(P.rule?.drain??(P.rule?.dread?.45:P.cave?.dread?.5:0)):P.sea.slack*.95+P.sea.storm*.05);
 const ship=P.ship,step=P.tale.current?.step;
 let g=P.cave?.plan?.boarding?P.goal:P.cave?.ownShip?{text:"Explore the hold · exit in the captain’s cabin"}:P.ship?.deck?.climb?{text:"Climbing the mast"}:P.ship?.deck?.level==='lookout'?{text:"Walk the lookout · the ladder is aft"}:P.ship?.moor?{text:"The wheel to sail · the plank astern to go ashore"}:P.ship?.deck?{text:"Walk the deck · wheel aft, hatch below, lookout above"}:P.goal;
 // Change the next bearing, never the tale's actual objective.
 if(ship&&!ship.trip&&!P.cave&&g){
  const land=P.land(),target=g.x==null?null:P.footAt(g.x,g.z);
  if(land&&ship.gangway&&(step?.sea||target&&target!==land)){
   g={text:'Your ship',x:ship.gangway.x,z:ship.gangway.y}
  }else if(ship.aboard&&!step?.sea&&target&&P.near?.label==='Drop anchor'){
   const here=climateAt(player.x,player.y).coast;
   if(here===target)g={text:'Drop anchor'}
  }
 }
 const aim=$('aim');
 const a=$('act'),show=P.near&&!P.busy();a.hidden=!show;if(show&&a.textContent!==P.near.label)a.textContent=P.near.label;
 const balance=$('cutlass-balance');
 balance.hidden=P.busy()||!P.land()||(P.cutlassBalance>=99.95&&P.time>(P.cutlassBalanceUntil||0));
 if(!balance.hidden)balance.firstChild.style.transform='scaleX('+((P.cutlassBalance||0)/100)+')';
 $('roll').classList.toggle('guarding',!!P.cutlassGuard?.());
 if(P.time<hudAt)return;hudAt=P.time+.08;
 aim.hidden=!g;
 if(g){
  const s=aim.querySelector('span'),d=g.x!=null?P.far(g.x,g.z):0;
  const far=g.x==null?'':U.goalDistance(d,!!(P.land()||P.cave));
  const text=g.text+'|'+(g.count||'')+'|'+far;
  if(s.dataset.t!==text){s.dataset.t=text;s.innerHTML=em(g.text);const k=document.createElement('small');k.textContent=[g.count,far].filter(Boolean).join(' · ');s.append(k)}
  const n=aim.querySelector('svg');n.style.opacity=g.x==null?.25:1;if(g.x!=null){const m=P.me();n.style.transform='rotate('+(Math.atan2(g.x-m.x,-(g.z-m.z))-yaw)+'rad)'}
 }
 const atSea=!P.land();
 const roll=$('roll'),ready=P.rollReady()||P.rollCanTap?.();
 roll.hidden=!!(P.knockPerch||P.knockFlight)||P.busy()||atSea||P.ship?.trip||P.ship?.aboard&&!P.cave?.plan?.boarding||!!P.ride;
 roll.classList.toggle('resting',!ready);roll.setAttribute('aria-disabled',String(!ready&&!P.cutlassGuard?.()));
 const anchor=atSea&&P.helm?.anchorable()&&(P.helm.anchor||!P.sea.canFire());
 const hit=$('hit'),charge=atSea?0:P.cutlassProgress?.()||0;
 const action=anchor?(P.helm.anchor?'Lift anchor':'Anchor'):atSea?'Fire':P.haganFight?.metalHot()?'Fists':charge===1?'Release':'Strike';
 hit.hidden=!!(P.knockPerch||P.knockFlight)||P.busy()||(atSea&&P.on&&!anchor&&!P.sea.canFire());hit.lastChild.textContent=action;
 hit.classList.toggle('heavy-ready',charge===1);
 hit.style.setProperty('--charge',Math.round(charge*100)+'%');
 hit.setAttribute('aria-label',atSea||charge===1||P.haganFight?.metalHot()?action:'Strike. Hold for a heavy cut.');
 hit.title=atSea?action:'Tap to strike. Hold, then release for a heavy cut.';
 hit.querySelector('path').setAttribute('d',anchor?'M12 5v15M7 9h10M4 14c1 4 3 6 8 7 5-1 7-3 8-7M12 5a2 2 0 1 0 0-4 2 2 0 0 0 0 4':atSea?'M3 14L15 7L18 12L7 18ZM19 6l2-2M20 9h3M17 4V1M6 20a2 2 0 1 0 .1 0':'M4 20L8 16M6 14L10 18M8 16L20 3Q21 8 11 17');
 if(U.was!==atSea){U.was=atSea;U.stats()}
 if(P.cave){$('place').textContent=P.cave.name||'Below';$('region').textContent=P.cave.interior&&P.cave.level!=='deck'?({quay:'Your ship',bridge:'Between the ships',command:'Visiting ship · Quarterdeck',commandStairs:'Visiting ship · Quarterdeck'}[P.cave.level]||(P.cave.interior.open?'Fishing boat':'Visiting ship · Below deck')):P.cave.plan?.visitorHold?'Visiting ship · Below deck':P.cave.plan?.visitor?'Visiting ship · On deck':P.cave.plan?.boarding?'Enemy ship · On deck':P.cave.b.name+' · Below'}
};
U.open=(html,wide)=>{const d=$('log');d.innerHTML=html;P.panel=true;stop();if(!d.open)d.showModal();d.scrollTop=0;return d};
U.close=()=>{const d=$('log');if(d?.open)d.close()};
}
