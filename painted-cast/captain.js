// Painted and Realistic heroes call this; Realistic brings its own skin and hair tones. The chart pauses world rendering while fitting.
import {Scene,OrthographicCamera,WebGLRenderer,HemisphereLight,DirectionalLight} from 'three';
import {colors,faces,labels,fitTones,normalizeCaptain,captainChoices} from './captain-profile.mjs';
// Fit the captain for the save slot, not its current allegiance. Keep the
// Adventure's original appearance key and give the other voyages their own.
const door=(()=>{
 const valid=['adventure','pirate','marine'],q=typeof location==='undefined'?null:new URLSearchParams(location.search).get('voyage');
 if(typeof location!=='undefined'&&new URLSearchParams(location.search).has('test'))return 'test';
 if(valid.includes(q))return q;
 try{const k=localStorage.getItem('pirate-world.voyage');if(valid.includes(k))return k;
  for(const v of valid){let s;try{s=JSON.parse(localStorage.getItem('pirate-world.play'+(v==='adventure'?'':'.'+v)+'.v1'))}catch{}if(s?.v===1&&s.name)return v}
 }catch{}
 return 'adventure'
})(),key='pirate-world.captain'+(door==='adventure'?'':'.'+door)+'.v1';
function load(){
 let s;try{s=JSON.parse(localStorage.getItem(key))}catch{}
 return normalizeCaptain(s)
}
// Lets a captain go with every shape he can take. Each thing once; what all shapes of a kind share (userData.keep) stays,
// and a body from Blender that is still on its way finds him gone.
export function dispose(actor){
 actor.group.removeFromParent();const own=new Set(),maps=new Set(),skin=m=>{if(!m||m.userData.keep)return;own.add(m);if(m.map)maps.add(m.map)};
 for(const s of actor.group.userData.forms||[]){s.gone=true;s.lease?.release();s.lease=null;skin(s.skinWas)}
 actor.group.traverse(m=>{if(!m.isMesh)return;if(m.skeleton)own.add(m.skeleton);if(!m.geometry.userData.keep)own.add(m.geometry);for(const q of [m.material].flat())skin(q)});
 for(const q of [...maps,...own])q.dispose()
}
export function fitCaptain(make,own){
 const tones=fitTones(own);
 const regalia=()=>{
  if(typeof location!=='undefined'&&new URLSearchParams(location.search).has('roam'))return -1;
  if(typeof Play!=='undefined'&&Play.mode==='roam')return -1;
  if(typeof Play!=='undefined'&&Play.on&&Play.save?.side)return Play.save.side==='marine'&&Play.save.assize!=='break'?Math.max(0,Math.min(9,Math.trunc(Number(Play.save.rank)||0))):-1;
  try{const save=JSON.parse(localStorage.getItem('pirate-world.play'+(door==='adventure'?'':'.'+door)+'.v1'));return (save?.side||door)==='marine'&&save?.assize!=='break'?Math.max(0,Math.min(9,Math.trunc(Number(save?.rank)||0))):-1}catch{return door==='marine'?0:-1}
 };
 const build=(p,rank=regalia())=>{
  const choices=captainChoices(p,own,rank);
  const a=make(choices);a.group.userData.marineRank=rank;return a
 };
 let saved=load();
 const hero=build(saved);
 if(typeof document==='undefined'||!document.getElementById('chart')||document.getElementById('fitHero'))return hero;
 const style=document.createElement('style');
 style.textContent=`
 #fitHero{display:none;position:absolute;left:var(--edge);top:calc(var(--top) + 150px);min-height:42px;font-size:15px;padding:0 15px}
 .atlas.vista #fitHero{display:flex}
 #tailor{padding:10px;border:2px solid #dab36b;border-radius:17px;background:#102e40;color:#ffefce;width:min(740px,95vw);max-height:96dvh;touch-action:pan-y;overflow:auto}
 #tailor[open]{display:grid;grid-template-columns:31% 1fr;gap:12px}
 #tailor::backdrop{background:#041425be}
 .sideways #tailor{position:fixed;inset:50% auto auto 50%;margin:0;transform:translate(-50%,-50%) rotate(90deg);width:min(740px,95dvh);max-width:95dvh;max-height:96vw}
 #tailor section{display:grid;gap:5px;align-content:center;min-width:0}
 #tailor select{flex:1;min-width:0;min-height:42px;font:16px Georgia;padding:6px;border-radius:7px;background:#fff1cd;color:#143043}
 #tailor .swatches{display:flex;overflow-x:auto;gap:5px;flex:1;min-width:0;scrollbar-width:thin;touch-action:pan-x}
 #tailor .swatches button{min-width:35px;min-height:38px;flex:1 0 35px}
 #tailor .details{display:grid;grid-template-columns:1fr 1fr;gap:8px}
 #tailor .details .row{min-width:0}
 #tailor .details label{width:42px;flex-basis:42px}
 #tailor .portrait{min-height:240px}
 #tailor .row[hidden]{display:none}
 #tailor .row{display:flex;align-items:center;gap:5px}
 #tailor label,#tailor .label{width:65px;flex:0 0 65px;font-size:15px}
 #tailor input{width:0;flex:1;min-width:0;font:16px Georgia;padding:8px;border-radius:7px;background:#fff1cd;color:#143043;user-select:text;-webkit-user-select:text}
 #tailor button{min-height:42px;min-width:0;flex:1;font-size:15px}
 #tailor button[aria-pressed=true]{color:white;box-shadow:inset 0 0 0 2px #041829,0 0 0 1px #ffe8a8}
 #tailor [data-k=face] button{line-height:1.06;padding:2px 9px;white-space:normal}
 #tailor [data-k=face] button[aria-pressed=true]{background:#ffdf94;color:#142e40}
 #tailor button.tone{border:1px solid #967d59;box-shadow:none;border-radius:50%;text-shadow:0 1px 3px black}
 #tailor button.tone[aria-pressed=true]{border:3px solid #ffdf94;box-shadow:inset 0 0 0 2px #102e40}
 #tailor .portrait{position:relative;overflow:hidden;border-radius:10px;background:radial-gradient(ellipse at 48% 40%,#ffdd98,#46808a 58%,#14364a);border:1px solid #b7965e}
 #tailor canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
 #tailor .portrait button{position:absolute;bottom:7px;left:9px;padding:0 14px}
 #tailor strong{font:small-caps bold 22px Georgia;letter-spacing:1px}
 #tailor .save{background:#ffe4a6;color:#122a3e}
 #tailor [role=alert]:empty{display:none}
 @media(max-height:345px),(orientation:portrait) and (max-width:345px){#tailor section{gap:2px}#tailor button{min-height:37px}}
 `;
 const open=document.createElement('button'),box=document.createElement('dialog');
 open.id='fitHero';open.textContent='Captain';box.id='tailor';box.setAttribute('aria-label','Create your captain');
 box.innerHTML=`<div class="portrait"><button>Full view</button></div><section>
 <strong>Your captain</strong><div class="row"><label for="seaName">Name</label><input id="seaName" placeholder="Captain" maxlength="18" autocomplete="off" enterkeyhint="done"></div>
 <div class="row" data-k="face"><span class="label">Face</span></div>
 <div class="row" data-k="skin"><span class="label">Skin</span></div>
 <div class="row" data-k="hair"><span class="label">Hair</span></div>
 <div class="row" data-k="coat"><span class="label">Coat</span></div>
 <div class="details"><div class="row" data-k="headwear"><label for="captainHeadwear">Hat</label><select id="captainHeadwear"></select></div>
 <div class="row" data-k="iris"><label for="captainIris">Eyes</label><select id="captainIris"></select></div></div>
 <div role="alert"></div><div class="row"><button class="cancel">Cancel</button><button class="save">Save</button></div></section>`;
 document.head.append(style);document.body.append(open,box);
 const name=box.querySelector('input'),warning=box.querySelector('[role=alert]'),zoom=box.querySelector('.portrait button');
 const rows=box.querySelectorAll('[data-k]');
 let draft,preview,renderer,full;
 const scene=new Scene(),light=new DirectionalLight(0xffeac9,2);
 light.position.set(4,7,6);scene.add(light,new HemisphereLight(0xffffff,0xcad9ff,1.85));
 // A genuine head-and-shoulders rendering of the fitted actor, not a generic
 // icon. Cache once for each fit, then dispose the temporary GL context.
 let likenessKey='',likeness='';
 globalThis.pirateCaptainLikeness=()=>{
  const sig=[saved.skin,saved.hair,saved.face,saved.coat,saved.headwear,saved.iris,!!saved.none,regalia()].join('/');
  if(likenessKey===sig)return likeness;
  if(renderer)return '';
  let r,a;
  try{
   a=build(saved);scene.add(a.group);a.group.rotation.y=-.18;
   const cam=new OrthographicCamera(-1.7,1.7,2.0,-2.0,.1,40);cam.position.set(0,5.34,14);
   r=new WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(224,264,false);r.setClearColor(0xe6ca91,1);
   r.render(scene,cam);likeness=r.domElement.toDataURL('image/jpeg',.86);likenessKey=sig;return likeness
  }catch{return ''}
  finally{if(a)dispose(a);if(r){r.dispose();r.forceContextLoss()}}
 };

 // Rank/allegiance can change without changing the underlying identity or saved wardrobe.
 function uniformChanged(){
  const rank=regalia();if(hero.group.userData.marineRank===rank)return;
  const parent=hero.group.parent,a=build(saved,rank);a.group.position.copy(hero.group.position);a.group.quaternion.copy(hero.group.quaternion);a.group.visible=hero.group.visible;
  dispose(hero);Object.assign(hero,a);parent?.add(hero.group);
 }
 addEventListener('pirate-regalia',uniformChanged);
 function draw(){
  if(!renderer)return;
  const h=full?4.1:2.03,y=full?3.72:5.34,w=h*.8;
  const cam=new OrthographicCamera(-w,w,h,-h,.1,40);
  cam.position.set(0,y,14);preview.group.rotation.y=full?-.47:-.18;
  renderer.render(scene,cam)
 }
 function refresh(){
  for(const row of rows)row.querySelectorAll('button').forEach((b,i)=>{
   const active=draft[row.dataset.k]===i;
   b.setAttribute('aria-pressed',String(active));if(b.className==='tone')b.textContent=active?'✓':''
  });
  for(const select of box.querySelectorAll('select'))select.value=String(draft[select.closest('[data-k]').dataset.k]);
  const rank=regalia();for(const k of ['coat','headwear'])box.querySelector('[data-k='+k+']').hidden=rank>=0;
  box.querySelector('.details').style.gridTemplateColumns=rank>=0?'1fr':'';
  if(preview)dispose(preview);
  preview=build(draft);scene.add(preview.group);draw()
 }
 for(const row of rows){
  const k=row.dataset.k;
  const select=row.querySelector('select');
  if(select){
   labels[k].forEach((label,i)=>select.add(new Option(label,String(i))));
   select.onchange=()=>{draft[k]=Number(select.value);refresh()};continue
  }
  let target=row;
  if(k!=='face'){target=document.createElement('div');target.className='swatches';row.append(target)}
  (labels[k]||['A','B','C']).forEach((label,i)=>{
   const b=document.createElement('button');
   if(k==='face'){
    // The visible caption also supplies the accessible name. Keep the
    // original face IDs for existing selectors and saved indices.
    const caption=document.createElement('span');
    caption.id='captainFace'+label;caption.textContent=faces[i];
    b.append(caption);b.setAttribute('aria-labelledby',caption.id)
   }
   else{b.className='tone';b.style.background=tones[k][i];b.title=label}
   b.setAttribute('aria-label',k+' '+label);
   b.onclick=()=>{draft[k]=i;refresh()};target.append(b)
  })
 }
 function caption(){open.textContent=saved.name?'Captain · '+saved.name.slice(0,10):'Captain'}
 caption();
 // The voyage's log can change the name too. A captain nobody has dressed yet stays undressed.
 addEventListener('captain-name',e=>{saved.name=e.detail;caption();try{if(localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(saved))}catch{}});
 function releasePreview(){
  if(preview){dispose(preview);preview=null}
  if(renderer){renderer.domElement.remove();renderer.dispose();renderer.forceContextLoss();renderer=null}
 }
 open.onclick=()=>{
  releasePreview();
  draft={...saved};name.value=saved.name;warning.textContent='';full=false;zoom.textContent='Full view';
  box.showModal();zoom.focus();
  try{
   renderer=new WebGLRenderer({alpha:true,antialias:true});renderer.setSize(400,500,false);
   zoom.before(renderer.domElement)
  }catch{warning.textContent='Preview unavailable. You can still save.'}
  refresh();
  for(const strip of box.querySelectorAll('.swatches')){
   const b=strip.querySelector('[aria-pressed=true]');if(b)strip.scrollLeft=Math.max(0,b.offsetLeft-strip.offsetLeft-strip.clientWidth/2+b.clientWidth/2)
  }
 };
 zoom.onclick=()=>{full=!full;zoom.textContent=full?'Portrait':'Full view';draw()};
 box.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&e.target===name)name.blur()};
 box.querySelector('.cancel').onclick=()=>box.close();
 box.querySelector('.save').onclick=()=>{
  draft.name=name.value.trim()||saved.name||'Captain';
  try{localStorage.setItem(key,JSON.stringify(draft))}catch{warning.textContent='Could not save. Check browser storage.';return}
  const parent=hero.group.parent;
  preview.group.position.copy(hero.group.position);preview.group.rotation.copy(hero.group.rotation);
  preview.group.visible=hero.group.visible;
  dispose(hero);Object.assign(hero,preview);parent?.add(hero.group);
  preview=null;saved=draft;caption();name.value=saved.name;dispatchEvent(new CustomEvent('captain-saved',{detail:saved.name}));box.close()
 };
 box.onclose=()=>{if(!box.open)releasePreview()};
 return hero
}
