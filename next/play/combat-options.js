'use strict';
// 073 · Device preferences are independent of all voyage and character saves.
{
 const P=Play,key='pirate-next.combat-options.v1';
 const defaults={left:false,lock:true,calm:!!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches,vibration:false,far:false};
 const values={...defaults};
 try{const s=JSON.parse(localStorage.getItem(key));for(const k of Object.keys(defaults))if(typeof s?.[k]==='boolean')values[k]=s[k]}catch{}
 const supported=typeof navigator.vibrate==='function';
 const O=P.combatOptions={supported,get left(){return values.left},get lock(){return values.lock},get calm(){return values.calm},get vibration(){return supported&&values.vibration},get far(){return values.far}};
 let lastPulse=-Infinity,dialog,entries={};
 function pulse(ms){
  if(!O.vibration||document.hidden||P.busy()||performance.now()-lastPulse<135)return;
  lastPulse=performance.now();try{navigator.vibrate(ms)}catch{}
 }
 const sound=P.sound;P.sound=function(n,...args){
  sound?.call(this,n,...args);
  if(n==='hurt')pulse(38);else if(n==='counter')pulse(26);
 };
 function apply(){
  document.body.classList.toggle('combat-left',O.left);
  document.body.classList.toggle('combat-calm',O.calm);
  document.body.classList.toggle('combat-unlocked',!O.lock);
  if(!O.lock)P.focus?.release();
  if(O.calm&&P.focus){P.focus.frame=null;P.focus.back=0}
  for(const k in entries)entries[k].setAttribute('aria-pressed',String(k==='vibration'?O.vibration:values[k]));
 }
 function set(k,value){
  if(!Object.hasOwn(defaults,k)||typeof value!=='boolean'||k==='vibration'&&!supported)return;
  values[k]=value;apply();
  try{localStorage.setItem(key,JSON.stringify(values))}catch{}
  if(k==='vibration'&&!value&&supported)try{navigator.vibrate(0)}catch{}
 }
 apply();
 // Keep the game's own manual aim/soft attack targeting even when persistent lock is off.
 const next=P.focus.next;P.focus.next=()=>O.lock?next():null;
 const begin=P.begin;P.begin=()=>{
  begin();if(!P.on||dialog)return;
  const b=document.createElement('button');b.id='combat-options';b.type='button';b.title='Combat settings';b.setAttribute('aria-label','Combat settings');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M10 2h4l1 3 3 2 3-1 2 4-2 2v2l2 2-2 4-3-1-3 2-1 3h-4l-1-3-3-2-3 1-2-4 2-2v-2l-2-2 2-4 3 1 3-2Z" transform="translate(.6 -.8) scale(.95)"/></svg>';
  document.querySelector('nav').append(b);
  dialog=document.createElement('dialog');dialog.className='log combat-options-dialog';dialog.id='combat-options-dialog';dialog.setAttribute('aria-labelledby','combat-options-title');
  dialog.innerHTML='<header><h2 id="combat-options-title">Combat settings</h2><button class="x" id="combat-options-close" type="button" aria-label="Close settings">✕</button></header>';
  for(const [k,label,note] of [
   ['left','Left-handed controls','Move the stick to the right, attacks and guard to the left.'],
   ['lock','Target lock','Turn off persistent lock; attacks and aimed powers still work.'],
   ['calm','Calmer camera','No lock auto-turn, threat pullback or impact shake.'],
   ['far','Far camera','Use the earlier, wider third-person view.'],
   ['vibration','Vibration',supported?'Short pulses on a parry or when you are hurt.':'Not supported by this browser.']]){
   const row=document.createElement('div');row.className='row';const desc=document.createElement('div');
   const name=document.createElement('b');name.textContent=label;name.id='combat-opt-'+k+'-label';
   const about=document.createElement('small');about.textContent=note;about.id='combat-opt-'+k+'-note';desc.append(name,about);
   const toggle=document.createElement('button');toggle.type='button';toggle.id='combat-opt-'+k;toggle.className='combat-toggle';toggle.setAttribute('aria-labelledby',name.id);toggle.setAttribute('aria-describedby',about.id);toggle.disabled=k==='vibration'&&!supported;
   toggle.onclick=()=>set(k,!values[k]);entries[k]=toggle;row.append(desc,toggle);dialog.append(row)
  }
  document.body.append(dialog);apply();
  // The normal panel pause keeps enemies, movement and strike inputs still while changing preferences.
  b.onclick=()=>{if(P.busy())return;stop();held.clear();P.focus?.lift();P.cutlassCancel?.();P.panel=true;dialog.showModal()};
  const close=()=>{if(dialog.open)dialog.close();if(P.panel){P.panel=false;stop();held.clear();b.focus()}};
  dialog.querySelector('#combat-options-close').onclick=close;
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
  addEventListener('keydown',e=>{if(dialog.open&&e.key!=='Escape'&&e.key!=='Tab'&&!(e.target?.matches('button')&&(e.key===' '||e.key==='Enter'))){e.stopImmediatePropagation();e.preventDefault()}},true);
 };
}
