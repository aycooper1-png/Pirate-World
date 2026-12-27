'use strict';
// Free roam shares combat with the voyage. The story, rewards and save stay asleep.
{
 const P=Play,option='pirate-next.roam.creatures';
 const W=P.wild={enabled:true};
 function clear(){
  P.foes=[];P.shots=[];P.sea.clear();
  P.push.x=P.push.z=P.swing=P.shake=P.wait=P.slow=0;
  P.calm=9;P.safe=3;
  $('hit').classList.remove('counter')
 }
 W.start=()=>{
  try{W.enabled=localStorage.getItem(option)!=='off'}catch{}
  const b=document.createElement('button');b.id='creatures';
  function label(){
   b.textContent='Creatures: '+(W.enabled?'on':'off');
   b.setAttribute('aria-pressed',String(W.enabled))
  }
  b.onclick=()=>{
   W.enabled=!W.enabled;
   try{localStorage.setItem(option,W.enabled?'on':'off')}catch{}
   if(!W.enabled)clear();
   label()
  };
  label();document.body.append(b)
 };
 W.washUp=()=>{
  if(P.fading)return;
  const home=P.land()||worlds.reduce((a,b)=>P.far(a.x,a.y)<P.far(b.x,b.y)?a:b);
  P.sound('fall');
  P.fade(()=>{
   clear();P.save.hp=P.hearts();P.save.hull=P.hullMax();
   P.ashore(home);save();P.ui.stats()
  },['You wash ashore at '+home.name+'. Nothing lost.'])
 };
}
