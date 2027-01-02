'use strict';
// Crew, ship, harbours, and the log book that keeps them.
{
const P=Play;
P.crew={
 oru:{name:'Oru',role:'kite mender',from:'Petalwind',does:'Her kites see far: every new island brings word of another.',talk:['I tied a kite to the bow. It says hello before we do.','You steer. I’ll worry. We each do what we’re good at.','If the string goes slack, I start sewing. If the sea goes slack, I start praying.']},
 bram:{name:'Bram Tern',role:'sky courier',from:'Halcyon Rise',does:'He takes one blow in five for you.',talk:['Never lost a letter. Lost two hats and a great-uncle.','I’m not in the way. I’m in front.','The trick to being brave is being late to notice.']},
 linden:{name:'Linden',role:'seed keeper',from:'Green Cathedral',does:'Your wounds close sooner.',talk:['Eat the leaf. Don’t ask which leaf.','I planted a pine in the bilge. It likes it there.','Everything that’s broken is only halfway to something.']},
 sanna:{name:'Sanna',role:'tracker',from:'Wolfsnow',does:'She warns you: enemies take longer to strike.',talk:['Left foot heavy, right foot light. That’s a liar walking.','The sea has no tracks. It bothers me.','You breathe loud. Keep it up. It means you’re here.']},
 cass:{name:'Cass Ravel',role:'duelist, retired',from:'Ravenport',does:'She corrects your grip: you strike harder.',talk:['Elbow. Elbow! …Better.','I retired after my last duel. So did he.','A sword is a question. Try to ask it politely.']},
 maro:{name:'Maro',role:'shell carver',from:'The Singing Reef',does:'He knows what floats: more coins from the sea.',talk:['That barrel’s singing flat. Something inside.','My sister could hear a storm in a cowrie.','Nothing’s lost at sea. It’s only waiting to be interesting.']},
 veya:{name:'Veya',role:'volcano scout',from:'Firebell',does:'Heat, cold and bad air take longer to reach you.',talk:['It’s not hot until your shadow sweats.','I’ve been burned four times. By mountains, twice.','Cold is just a fire that hasn’t met me.']},
 della:{name:'Della',role:'lock engineer',from:'Iron Locks',does:'She keeps the hull in one piece.',talk:['Who hit my ship? No, don’t tell me. Point.','Water always wins. The job is to make it take ages.','I put a valve in your cabin. Don’t turn it.']},
 pip:{name:'Pip Ember',role:'bell founder',from:'Lockheart',does:'The Slack flinches from his bell: shorter, and thinner.',talk:['First bell I made sounded terrible. Everyone came running. So it worked.','Ring it when it’s too quiet. Especially then.','Bronze remembers being hit. That’s all a bell is.']},
 sol:{name:'Sol Vesper',role:'tide historian',from:'Archive Bay',does:'He reads the currents: the ship is a little faster.',talk:['The tide keeps better books than we do.','I had a birthday that year. I’m nearly sure of it.','Write it down. Then write down that you wrote it down.']}
};
const gear={
 hull:{name:'Hull',of:'More planks: two more hits.',cost:[60,130,260,420]},sail:{name:'Sails',of:'Finer cloth: a faster ship.',cost:[50,120,240,400]},
 cannon:{name:'Cannon',of:'Harder shots, quicker loading. The third is a second gun.',cost:[70,150,300]},blade:{name:'Blade',of:'Every blow counts for more.',cost:[60,140,280,450]},
 heart:{name:'Good boots, thick coat',of:'One more heart.',cost:[80,170,300,460,620]}
};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]).replace(/\*([^*]+)\*/g,'<i>$1</i>');
const all=()=>worlds.filter(b=>b.culture);
P.pages={
 now(){
  const s=P.save,g=P.goal,c=P.tale.now,st=P.story;let h=P.poster?.(esc)||'';
  if(c&&!P.land()===false){h+='<h2>'+esc(c.b.name)+'</h2>'+(c.spec.rule?.say?'<p><i>'+esc(c.spec.rule.say)+'</i></p>':'')+(c.rec.done?'<p class="dim">'+({tie:'You tied it fast.',untie:'You untied it.',destroy:'You destroyed it.'}[c.rec.choice]||'You let it go.')+' '+esc(P.strands.trace(c.b.name,c.spec,c.rec.choice))+'</p>':g?'<p>'+esc(g.text)+(g.count?' <span class="dim">('+esc(g.count)+')</span>':'')+'</p>':'')}
  else if(g)h+='<h2>On the water</h2><p>'+esc(g.text)+'</p>';
  if(st&&st.summary())h+='<h4>'+(st.title?.()||'The Long Rope')+'</h4><p>'+esc(st.summary())+'</p>';
  const leads=Object.entries(s.leads).filter(([n])=>!P.done(n)&&!s.reached[n]);
  if(leads.length)h+='<h4>Places you heard of</h4>'+leads.slice(-9).reverse().map(([n,w])=>'<div class="row"><div><b>'+esc(n)+'</b><small>'+esc(P.sea.bearing(P.isle(n)))+' of here, '+(P.far(P.isle(n).x,P.isle(n).y)/2200).toFixed(1)+' leagues. '+esc(w)+'</small></div><button data-aim="'+esc(n)+'">'+(s.aim===n?'Steering':'Steer')+'</button></div>').join('');
  h+='<h4>Lately</h4>'+(s.log.length?s.log.slice(0,14).map(l=>'<p><b>'+esc(l.where)+'</b> <span class="dim">day '+l.day+'</span><br>'+esc(l.text)+'</p>').join(''):'<p class="dim">Nothing yet. The pages smell of salt.</p>');return h
 },
 world(){const s=P.save,l=all(),done=l.filter(b=>P.done(b.name)),by={};for(const b of l){const r=regionAt(b.x,b.y);(by[r]=by[r]||[]).push(b)}
  return '<h2>'+done.length+' of '+l.length+' islands</h2><p class="dim">Tied fast: '+s.tied.length+' · Untied: '+s.untied.length+' · Let go: '+s.loosed.length+(s.destroyed.length?' · Destroyed: '+s.destroyed.length:'')+' · Reached: '+Object.keys(s.reached).length+'</p>'+Object.entries(by).map(([r,bs])=>'<h4>'+esc(r)+' · '+bs.filter(b=>P.done(b.name)).length+' of '+bs.length+'</h4><p>'+bs.map(b=>P.done(b.name)?'<b>'+P.strands.mark[P.strands.how(b.name)]+esc(b.name)+'</b>':s.reached[b.name]?esc(b.name):'<span class="dim">'+(s.leads[b.name]?esc(b.name)+'?':'· · ·')+'</span>').join(', ')+'</p>').join('')},
 rope(){const s=P.save,stray=P.strayStatus?.();return '<h2>Your power</h2>'+(s.stray?.id&&stray?'<p>'+esc(stray)+'</p>':'<p>You carry no power yet. Each lies somewhere on the islands, and somebody there knows about it. One power is all a captain can hold, for as long as nobody beats them.</p>'+(stray?'<p class="dim">'+esc(stray)+'</p>':''))+'<h2>'+s.strands+' strands</h2><p class="dim">The rope of this voyage: a strand from every island you settle.</p>'},
 crew(){const s=P.save;return '<h2>'+(s.crew.length?s.crew.length+' aboard':'Only you, so far')+'</h2>'+(s.crew.length?s.crew.map(k=>{const c=P.crew[k];return '<div class="row"><div><b>'+c.name+'</b><small>'+c.role+', from '+c.from+'. '+c.does+'</small></div><button data-talk="'+k+'">Talk</button></div>'}).join(''):'<p class="dim">Ten people on ten islands would come along, if you gave them a reason.</p>')},
 ship(){return '<h2>Your ship</h2><p class="dim">Any harbour can do the work.'+(atPort()?'':' You are not in one now.')+'</p><button class="wide" data-tab="arms">Open the armory</button>'+shop()},
 arms(){return armory()},
 you(){const s=P.save;return '<h2>'+esc(s.name||'Captain')+'</h2><p class="dim">Day '+(1+Math.floor(s.secs/360))+' · '+s.coins+' coins · '+(s.flags.kills||0)+' beaten · '+s.sunk+' sunk · washed ashore '+s.falls+(s.falls===1?' time':' times')+'</p>'+(document.getElementById('fitHero')?'<button class="wide" data-look>Change how you look</button>':'')+(P.keel?.page?.()||'')+'<h4>Name</h4><input id="cname" maxlength="18" value="'+esc(s.name)+'"><button class="wide" data-mute>'+(s.mute?'Turn sound on':'Turn sound off')+'</button>'+(P.maySwitch?.()?'<button class="wide" data-coat>'+(P.maySwitch()==='pirate'?'Hand back the coat':'Answer the Marines’ letter')+'</button>':'')+'<button class="wide" data-doors>Another voyage: Adventure, Pirate, Marine</button><button class="wide" data-roam>Free roam: look around without the adventure</button><button class="wide" data-new>Start the voyage over</button>'}
};
const atPort=()=>{const b=islandAt(player.x,player.y);return b?.culture&&!P.cave&&((b.port&&Math.hypot(player.x-b.x-b.port.x,player.y-b.y-b.port.z)<190)||(!b.port&&P.far(b.x,b.y)<400))};
const weaponPort=()=>atPort()||!!P.hqWatch?.armoryAccess();
const shop=()=>Object.entries(gear).map(([k,o])=>{const l=P.save.gear[k],c=o.cost[l];return '<div class="row"><div><b>'+o.name+' '+'●'.repeat(l)+'○'.repeat(o.cost.length-l)+'</b><small>'+o.of+'</small></div>'+(c==null?'<span class="dim">Finest there is</span>':'<button data-buy="'+k+'"'+(atPort()&&P.save.coins>=c?'':' disabled')+'>'+c+' ◉</button>')+'</div>'}).join('');
const armory=()=>{const catalog=P.weaponCatalog?.();if(!catalog||!Object.keys(catalog).length)return '';return '<h2>Weapons</h2><p class="dim">Buy at harbour; swap while safe on dry land. Blade upgrades improve every weapon.</p>'+Object.entries(catalog).map(([id,w])=>{const owned=P.weaponOwned(id),equipped=P.weaponId()===id,can=P.weaponSafe();return '<div class="row"><div><b>'+esc(w.name)+(equipped?' · Equipped':'')+'</b><small>'+esc(w.description)+'</small></div>'+(equipped?'<span class="dim">In hand</span>':owned?'<button data-equip="'+id+'"'+(can?'':' disabled')+'>Equip</button>':'<button data-armory="'+id+'"'+(can&&weaponPort()&&P.save.coins>=w.price?'':' disabled')+'>'+w.price+' ◉</button>')+'</div>'}).join('')};
const tabs={now:'Now',world:'Islands',rope:'Power',crew:'Crew',ship:'Ship',arms:'Arms',you:'You'};
P.ui.log=tab=>{
 if(P.talking||P.fading)return;$('logb').classList.remove('new');
 const d=P.ui.open('<header>'+Object.entries(tabs).map(([k,n])=>'<button data-tab="'+k+'" aria-pressed="'+(k===tab)+'">'+n+'</button>').join('')+'<button class="x" data-x aria-label="Close">✕</button></header><section>'+P.pages[tab]()+'</section>');
 d.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;const q=b.dataset;P.sound('tap');
  if('x' in q)return P.ui.close();if(q.tab)return P.ui.log(q.tab);
  if(q.aim){P.save.aim=P.save.aim===q.aim?null:q.aim;P.keep();return P.ui.log('now')}
  if(q.equip){P.equipWeapon?.(q.equip);return P.ui.log('arms')}
  if(q.armory){P.buyWeapon?.(q.armory,weaponPort());return P.ui.log('arms')}
  if(q.buy){const c=gear[q.buy].cost[P.save.gear[q.buy]];if(P.save.coins<c)return;P.coins(-c);P.save.gear[q.buy]++;if(q.buy==='hull')P.save.hull=P.hullMax();if(q.buy==='heart')P.save.hp=P.hearts();P.sound('win');P.ui.stats();P.keep();return P.ui.log('ship')}
  if(q.talk){P.ui.close();const c=P.crew[q.talk];return P.ui.say(c,[P.pick(P.story?.crewTalk?.(q.talk)||c.talk)])}
  if('mute' in q){P.mute(!P.save.mute);return P.ui.log('you')}if('look' in q){P.ui.close();return $('fitHero').click()}if('roam' in q)return P.setMode('roam');if('doors' in q)return P.ui.doors();if('coat' in q){P.ui.close();P.panel=false;return P.switchSides()}if(q.door)return P.chooseVoyage(q.door);
  if('new' in q){if(b.dataset.sure)return P.restart();b.dataset.sure=1;b.textContent='Everything is lost. Tap again to do it.'}
 };
 const i=$('cname');if(i)i.onchange=()=>{const n=i.value.trim();if(n)P.rename(n);else i.value=P.save.name}
};
P.ui.captain=first=>{
 // GPT's fitting room asks for the name and the look in one go; without it, just the name.
 const fit=$('fitHero'),box=$('tailor');
 if(fit&&box){
  P.panel=true;fit.click();box.querySelector('.cancel').textContent='As I am';box.querySelector('.save').textContent='Set out';
  box.addEventListener('close',()=>{P.rename(box.querySelector('#seaName').value.trim()||'Captain');box.querySelector('.cancel').textContent='Cancel';box.querySelector('.save').textContent='Save';P.panel=false;P.sound('strand');P.story.opening()},{once:true});return
 }
 const d=P.ui.open('<h2>Who is the captain?</h2><p>You have a small boat, twenty coins, and an arm’s length of old rope that somebody left you. It hums a little when the wind drops.</p><input id="cname" maxlength="18" placeholder="Your name" autocomplete="off"><button class="wide" id="cgo">Set out</button>');
 d.oncancel=e=>e.preventDefault();
 $('cgo').onclick=()=>{P.save.name=$('cname').value.trim()||'Captain';d.oncancel=null;P.ui.close();P.keep();P.sound('strand');P.story.opening()}
};
// ---- In a harbour
P.parts.push({tick(dt){
 if(P.save.strands&&atPort()&&P.foes.length===0&&(!P.near||P.near.d>2)){const b=islandAt(player.x,player.y);if(b.port&&P.far(b.x+b.port.x,b.y+b.port.z)<60)P.near={label:'Harbour',d:3,fn:()=>P.ui.log('ship')}}
}});
// What you know of each island, drawn over the chart, and where the needle points.
P.chartMarks=()=>{
 const s=P.save,g=P.goal,seenAt=new Set(),aim=s.aim||P.story?.ready?.()&&P.story.chapters[s.chapter]?.at;
 for(const {b,u,v} of marks){
  if(!b.culture||seenAt.has(b.id)||u<4||v<62||u>width-4||v>height-46)continue;seenAt.add(b.id);
  const done=P.done(b.name);
  if(done){c.beginPath();c.arc(u,v,7,0,TAU);c.lineWidth=3;c.strokeStyle=P.strands.colour[P.strands.how(b.name)];c.stroke();c.lineWidth=1;c.strokeStyle='#1c2430';c.stroke()}
  else if(s.reached[b.name]){oval(u,v,5,5,'#1c2430');oval(u,v,3.6,3.6,'#fffbe8')}
  else if(s.leads[b.name]){c.font='bold 15px Georgia';c.textAlign='center';c.textBaseline='middle';c.lineWidth=3.5;c.strokeStyle='#1c2430';c.strokeText('?',u,v);c.fillStyle='#ffd257';c.fillText('?',u,v)}
  if(b.name===aim){c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?6:14;c.lineTo(u+r*Math.cos(a),v-20+r*Math.sin(a))}c.closePath();c.fillStyle='#ff5a3a';c.fill();c.lineWidth=1.5;c.strokeStyle='#fff3cf';c.stroke()}
 }
 c.textAlign='left';c.textBaseline='alphabetic'
};
}

