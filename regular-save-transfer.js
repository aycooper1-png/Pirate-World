'use strict';
// Runs before either regular entry point reads a story. The trial is read-only;
// only an explicit Yes creates a regular copy, and existing keys are never replaced.
(()=>{
 const regular='pirate-world.',trial='pirate-next.',marker=regular+'trial-copy-offered.v1';
 const slots=['play.v1','play.pirate.v1','play.marine.v1'];
 const read=(key)=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
 const named=s=>s?.v===1&&typeof s.name==='string'&&s.name.trim().length>0;
 try{
  const q=new URLSearchParams(location.search);
  if(q.has('test')||q.has('island')||q.has('roam')||localStorage.getItem(marker))return;
  if(slots.some(k=>named(read(regular+k))))return;
  const available=slots.filter(k=>localStorage.getItem(regular+k)===null&&named(read(trial+k)));
  if(!available.length)return;
  const names=available.map(k=>k==='play.v1'?'Adventure':k.includes('.pirate.')?'Pirate':'Marine');
  if(!confirm('You have a saved trial voyage ('+names.join(', ')+'). Copy it to the regular game? Your original trial save will stay unchanged.')){
   localStorage.setItem(marker,'declined');return;
  }
  for(const k of available){
   // Recheck in case another tab has saved since the offer opened.
   if(localStorage.getItem(regular+k)!==null)continue;
   const raw=localStorage.getItem(trial+k);
   if(!named(read(trial+k)))continue;
   localStorage.setItem(regular+k,raw);
   const appearance=k.replace(/^play/,'captain'),a=localStorage.getItem(trial+appearance);
   if(a!==null&&localStorage.getItem(regular+appearance)===null)localStorage.setItem(regular+appearance,a);
  }
  localStorage.setItem(marker,'accepted');
 }catch{} // Storage disabled/full is not a reason to prevent the game opening.
})();
