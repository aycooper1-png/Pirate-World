'use strict';
{
const P=Play;
const parts=[
 ['hull','Hull','Coastal cutter','Trade hull',44,'A fuller waist below the working deck, with room for cargo.'],
 ['sails','Sails','Cream gaff','Twin teal sails',28,'Teal canvas and a second sail on the foremast.'],
 ['cannons','Cannons','Bronze guns','Plated battery',34,'Heavier barrels and red plating at the gun ports.'],
 ['rudder','Rudder','Straight rudder','Fan rudder',21,'A broad timber blade reinforced with brass.'],
 ['figurehead','Figurehead','Carved flying fish','Brass lantern',15,'A caged lantern at the end of the bowsprit.'],
 ['colours','Colours','Cedar and ink','Wine and cream',0,'Wine-red planks and a pale rail.'],
 ['flag','Flag','Voyage colours','Chevron',0,'Ivory chevrons on a red pennant.']
];
const all=(1<<parts.length)-1;
const data=()=>{
 const old=P.save.shipRefit;
 const owned=(Number.isInteger(old?.owned)?old.owned:0)&all;
 const fitted=(Number.isInteger(old?.fitted)?old.fitted:0)&owned;
 return {owned,fitted}
};
function fit(key=data().fitted){
 return Object.fromEntries([['key',key],...parts.map(([id],i)=>[id,!!(key&(1<<i))])])
}
function port(){
 const s=P.ship;if(!P.on||!s||s.trip||P.cave||P.fading||P.talking||P.falling||P.foes.length)return null;
 if(s.aboard){
  const m=s.moor;if(!m||m.t<1||!s.deck||s.deck.climb||s.deck.level)return null;
  const b=islandAt(m.g.x,m.g.y);return b?.port?b:null
 }
 const b=P.footAt(player.x,player.y),g=s.gangway;
 if(!b?.port||s.island!==b||!g||P.footAt(g.x,g.y)!==b)return null;
 const p=b.port,dock=Math.hypot(player.x-b.x-p.x,player.y-b.y-p.z);
 return dock<160||Math.hypot(player.x-g.x,player.y-g.y)<32?b:null
}
const price=(key,owned)=>parts.reduce((sum,part,i)=>sum+((key&~owned)&(1<<i)?part[4]:0),0);
P.shipyard={fit,key:()=>data().fitted};
function openYard(){
 const here=port();if(!here||!vista?.shipyardPreview)return;
 let {fitted,owned}=data(),pending=fitted,compare=false,angle=1.18,selected=0,message='';
 const d=P.ui.open(`
  <header><strong>Shipyard</strong><span id="yard-port"></span><button class="x" id="yard-close" aria-label="Close shipyard">✕</button></header>
  <section class="yard-grid">
   <div class="yard-view">
    <canvas id="yard-model" aria-label="Three-dimensional ship preview"></canvas>
    <div class="yard-view-controls"><button id="yard-turn">Turn ship</button><button id="yard-compare">Compare current</button></div>
   </div>
   <div class="yard-fit">
    <div class="yard-parts" role="group" aria-label="Ship parts"></div>
    <div class="yard-options"></div>
    <p id="yard-message" role="status"></p>
    <div class="yard-totals"><span>Wallet <b id="yard-wallet"></b></span><span>Cost <b id="yard-cost"></b></span><span>After fitting <b id="yard-left"></b></span></div>
    <div class="yard-actions"><button id="yard-reset">Reset preview</button><button id="yard-fit">Fit changes</button></div>
   </div>
  </section>`);
 d.classList.add('shipyard');
 d.onclick=null;
 d.querySelector('#yard-port').textContent=here.name;
 const el=id=>d.querySelector('#yard-'+id);let model=el('model');
 let view;
 try{view=vista.shipyardPreview(model);model=view.canvas}catch{
  el('message').textContent='The 3D preview could not open. Close the yard and try again.';
  el('fit').disabled=el('reset').disabled=el('turn').disabled=el('compare').disabled=true;
  el('close').onclick=()=>P.ui.close();
  d.addEventListener('close',()=>d.classList.remove('shipyard'),{once:true});return
 }
 let drag=null;
 const render=()=>view.show(fit(compare?fitted:pending),angle,P.save);
 const options=d.querySelector('.yard-options'),nav=d.querySelector('.yard-parts');
 function update(){
  const cost=price(pending,owned),wallet=P.save.coins,piece=parts[selected],bit=1<<selected;
  el('wallet').textContent=wallet;el('cost').textContent=cost;el('left').textContent=wallet>=cost?wallet-cost:'—';
  el('fit').disabled=pending===fitted||cost>wallet;el('reset').disabled=pending===fitted;
  el('compare').textContent=compare?'Show preview':'Compare current';
  el('compare').setAttribute('aria-pressed',String(compare));
  el('message').textContent=message||(wallet>=cost?piece[5]:'Your wallet cannot cover these changes.');
  for(const [i,b] of [...nav.children].entries())b.setAttribute('aria-pressed',String(i===selected));
  for(const [i,b] of [...options.children].entries())b.setAttribute('aria-pressed',String(!!(pending&bit)===!!i));
  render()
 }
 function button(label,action){
  const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=action;return b
 }
 function choose(i){
  selected=i;
  const bit=1<<i,piece=parts[i];
  options.replaceChildren(...[false,true].map(alternate=>{
   const b=button(piece[alternate?3:2],()=>{pending=alternate?pending|bit:pending&~bit;compare=false;message='';update()});
   const small=document.createElement('small');small.textContent=alternate?(owned&bit?'Owned':piece[4]?piece[4]+' coins':'Included'):'Included';b.append(small);return b
  }));update()
 }
 nav.replaceChildren(...parts.map((part,i)=>button(part[1],()=>choose(i))));
 el('close').onclick=()=>P.ui.close();el('turn').onclick=()=>{angle+=.75;render()};
 el('compare').onclick=()=>{compare=!compare;update()};
 el('reset').onclick=()=>{pending=fitted;compare=false;message='Preview reset.';update()};
 el('fit').onclick=()=>{
  const now=data(),bill=price(pending,now.owned);
  if(port()!==here||pending===now.fitted||bill>P.save.coins){message='This fit is no longer available.';update();return}
  owned=now.owned|pending;fitted=pending;compare=false;
  P.save.shipRefit={owned,fitted};P.coins(-bill);P.keep();P.sound('win');
  message='Fitted at '+here.name+'.';choose(selected)
 };
 model.onpointerdown=e=>{drag=e.clientX;model.setPointerCapture(e.pointerId)};
 model.onpointermove=e=>{if(drag!==null){angle+=(e.clientX-drag)*.012;drag=e.clientX;render()}};
 model.onlostpointercapture=()=>{drag=null};
 const resize=new ResizeObserver(render);resize.observe(model);
 d.addEventListener('close',()=>{resize.disconnect();view.close();d.classList.remove('shipyard')},{once:true});
 choose(0)
}
// Keep the existing armoury and hull/sail upgrade page and link the refit
// yard from there when other harbour interactions occupy the shore prompt.
const shipPage=P.pages.ship;
P.pages.ship=()=>shipPage()+(port()?'<button class="wide" data-shipyard>Open shipyard</button>':'');
document.addEventListener('click',e=>{
 if(e.target.closest('[data-shipyard]'))openYard()
});
// Last of all, when every other part has had its say: whatever else can be done here comes first.
// A new player has a story to begin, no coins and often no ship: the yard waits until the first island is finished.
const settled=()=>P.test||P.roam||P.save.strands>0||Object.values(P.save.tales||{}).some(t=>t?.done);
// The physical gangway has no button now, but its boarding mouth (and the walk-up approach) still takes priority over the yard.
const atPier=b=>{if(P.ship.aboard)return true;const g=P.ship.gangway,p=b.port,d=Math.hypot(player.x-g.x,player.y-g.y);return d>5.5&&(d<20||Math.hypot(player.x-b.x-p.x,player.y-b.y-p.z)<30)};
addEventListener('load',()=>P.parts.push({tick(){
 let b;if(!P.busy()&&(!P.near||P.near.label==='Harbour')&&(b=port())&&settled()&&atPier(b))P.near={label:'Shipyard',d:9,fn:openYard}
}}));
}
