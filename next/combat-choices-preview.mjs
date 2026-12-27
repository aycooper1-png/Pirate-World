import {WEAPONS,STYLES,weapon,duration,phase,canReach,Controls,WeaponFlow,AttackSlots,chooseMove,threat,resolveIncoming,hitPoise,ROLL_COST} from './combat-choices.mjs';
const $=id=>document.getElementById(id),el=$('arena'),ctx=el.getContext('2d'),scale=10,W=84,H=48;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
for(const [k,v] of Object.entries(WEAPONS))$('weapon').add(new Option(v.name,k));
for(const [k,v] of Object.entries(STYLES))$('style').add(new Option(v.name,k));
const controls=new Controls(),flow=new WeaponFlow(),slots=new AttackSlots(),keys=new Map();
let hero,foes,roll,jump,clock=0,done=false,last=performance.now(),facing=0,flash=0,previous;
function say(s){if(previous!==s){$('event').textContent=s;previous=s}}
function reset(){
 controls.cancel();flow.set($('weapon').value);keys.clear();slots.retain([]);clock=0;done=false;roll=null;jump=0;flash=0;facing=0;hero={x:24,y:24,hp:5,brace:6};
 const s=STYLES[$('style').value]||STYLES.cutter,n=Number($('count').value);
 foes=Array.from({length:n},(_,i)=>({id:i+1,x:51+i*3,y:24+(i%2?11:-11)*(i!==0),s,hp:6+s.tier*2,max:6+s.tier*2,poise:s.poise,turn:0,wait:.65+i*.4,move:null,t:0,open:0,hit:false,facing:Math.PI}));
 say('Approach the opponent.');$('hint').textContent=weapon(flow.k).weakness+' · '+s.stance+'.'
}
$('reset').onclick=reset;$('weapon').onchange=$('style').onchange=$('count').onchange=reset;
function vector(){let x=0,y=0;for(const k of keys.values()){x+=+(k==='right')-+(k==='left');y+=+(k==='down')-+(k==='up')}const l=Math.hypot(x,y);return l?[x/l,y/l]:[0,0]}
function action(s){
 if(done)return;
 if(s==='roll'&&!roll&&!jump&&!flow.move){if(hero.brace<ROLL_COST){say('Not enough brace');return}hero.brace-=ROLL_COST;let [x,y]=vector();if(!x&&!y){x=-Math.cos(facing);y=-Math.sin(facing)}roll={x,y,t:0};say('Roll');return}
 if((s==='strike'||s==='heavy')&&!roll&&!controls.guarding){const price=flow.next(s).cost*.06;if(hero.brace<price){say('Not enough brace');return}if(flow.start(s))hero.brace-=price;return}
 if(s==='jump'&&!roll&&!jump){jump=.68;say('Jump')}
}
function bindButton(id,key){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();if(controls.down(key)){b.setPointerCapture(e.pointerId);b.classList.add('active')}});b.addEventListener('pointerup',e=>{e.preventDefault();b.classList.remove('active');const a=controls.up(key);if(a)action(a)});b.addEventListener('pointercancel',()=>{b.classList.remove('active');controls.cancel()});b.addEventListener('lostpointercapture',()=>{b.classList.remove('active')})}
bindButton('strike','strike');bindButton('guard','guard');$('jump').addEventListener('pointerdown',e=>{e.preventDefault();action('jump')});
for(const b of document.querySelectorAll('[data-m]')){b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.set('p'+e.pointerId,b.dataset.m);b.classList.add('active')});for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,e=>{keys.delete('p'+e.pointerId);b.classList.remove('active')})}
const dirs={w:'up',a:'left',s:'down',d:'right',ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
window.addEventListener('keydown',e=>{if(document.activeElement?.tagName==='SELECT')return;if(dirs[e.key]){e.preventDefault();keys.set(e.code,dirs[e.key])}if(e.repeat)return;if(e.key==='j'||e.key==='k'){e.preventDefault();controls.down(e.key==='j'?'strike':'guard')}if(e.code==='Space'){e.preventDefault();action('jump')}});
window.addEventListener('keyup',e=>{keys.delete(e.code);if(e.key==='j'||e.key==='k'){const a=controls.up(e.key==='j'?'strike':'guard');if(a)action(a)}});
function cancelInputs(){keys.clear();controls.cancel();for(const b of document.querySelectorAll('button.active'))b.classList.remove('active')}
window.addEventListener('blur',cancelInputs);document.addEventListener('visibilitychange',()=>{cancelInputs();last=performance.now()});
function keep(p){p.x=cl(p.x,3,W-3);p.y=cl(p.y,3,H-3)}
function step(dt){
 if(done||document.hidden)return;clock+=dt;controls.step(dt);flash=Math.max(0,flash-dt);jump=Math.max(0,jump-dt);
 const live=foes.filter(f=>f.hp>0),closest=live.slice().sort((a,b)=>dist(a,hero)-dist(b,hero))[0];slots.retain(live.map(f=>f.id));
 if(!closest){done=true;say('Practice won.');return}
 const [x,y]=vector();
 if(roll){const old=roll.t;roll.t=Math.min(.44,roll.t+dt);const smooth=u=>u*u*(3-2*u),d=16*(smooth(roll.t/.44)-smooth(old/.44));hero.x+=roll.x*d;hero.y+=roll.y*d;if(roll.t>=.44)roll=null}
 else{const speed=controls.guarding?6:flow.move?5:18;hero.x+=x*speed*dt;hero.y+=y*speed*dt}
 keep(hero);facing=angle(hero,closest);
 if(!controls.guarding&&!flow.move&&!roll)hero.brace=Math.min(6,hero.brace+dt*1.6);
 for(const ev of flow.step(dt)){if(ev.type!=='contact')continue;let hit=false;
  for(const f of live){if(!canReach(ev.move,dist(hero,f),wrap(angle(hero,f)-facing)))continue;hit=true;
   f.hp=Math.max(0,f.hp-ev.move.damage*(f.open>0?1.3:1));const p=hitPoise(f.poise,f.s.poise,ev.move,f.open>0);f.poise=p.poise;
   if(p.broken){f.open=p.open;f.move=null;f.wait=1.1;slots.release(f.id);say('Poise broken · opening')}
   else say(ev.move.name+' connects');if(f.hp<=0)slots.release(f.id)
  }if(!hit)say(ev.move.name+' missed')
 }
 for(const f of live){
  if(f.hp<=0)continue;f.wait=Math.max(0,f.wait-dt);
  if(f.open>0){f.open-=dt;if(f.open<=0)f.poise=f.s.poise;continue}
  if(f.move){
   f.t+=dt;
   if(!f.hit&&f.t>=f.move.wind){f.hit=true;slots.release(f.id);const d=dist(f,hero),a=wrap(angle(f,hero)-f.facing);
    if(d<=f.move.reach&&Math.abs(a)<=f.move.arc){
     const o=resolveIncoming({move:f.move,controls,weaponId:flow.k,angle:wrap(angle(hero,f)-facing),dodging:!!roll&&roll.t>=.09&&roll.t<.34,jumping:jump>.10,brace:hero.brace});
     hero.hp=Math.max(0,hero.hp-o.damage);hero.brace=o.brace;flash=o.damage>0?.16:0;say(o.type==='parry'?'Parried · opening':o.type==='evade'?'Evaded':o.type==='block'?'Blocked':o.type==='break'?'Guard broken':'Hit: '+f.move.name);
     if(o.type==='parry'){f.open=1.35;f.move=null;f.wait=1.0;f.turn++;continue}
    }else {f.missed=true;say(f.move.name+' missed')}
   }
   if(f.move&&f.t>=f.move.wind+.12+f.move.rest){f.move=null;f.wait=.3;f.turn++}
   continue
  }
  const m=threat(chooseMove(f.s,f.turn,f.hp/f.max,dist(hero,f),f.missed),f.s.tier),d=dist(f,hero),a=angle(f,hero);
  if(!f.wait&&d<=m.reach*.96&&slots.request(f.id)){f.move=m;f.facing=a;f.t=0;f.hit=false;f.missed=false;say(f.s.taunt);continue}
  if(d>m.reach*.96)slots.release(f.id);
  if(d>m.reach*.72){f.x+=Math.cos(a)*dt*10;f.y+=Math.sin(a)*dt*10;f.facing=a}else if(slots.owner!==f.id){f.x+=Math.cos(a+Math.PI/2)*dt*2;f.y+=Math.sin(a+Math.PI/2)*dt*2}
  for(const g of live)if(g!==f&&dist(f,g)<4){const b=angle(g,f);f.x+=Math.cos(b)*dt*4;f.y+=Math.sin(b)*dt*4}keep(f)
 }
 if(hero.hp<=0){done=true;cancelInputs();say('Practice lost. Restart to try again.')}
}
function circle(x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
function fan(p,m,a,color){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.arc(p.x,p.y,m.reach,a-m.arc,a+m.arc);ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=color.replace('0.24','0.95');ctx.lineWidth=.13;ctx.stroke()}
function draw(){
 ctx.setTransform(scale,0,0,scale,0,0);ctx.fillStyle='#514739';ctx.fillRect(0,0,W,H);
 for(let y=0;y<H;y+=4){ctx.fillStyle=y%8===0?'#635648':'#584c3e';ctx.fillRect(0,y,W,3.92);ctx.strokeStyle='#352c28';ctx.lineWidth=.07;for(let x=(y%8?10:0);x<W;x+=20){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+4);ctx.stroke()}}
 ctx.strokeStyle='#afa17d';ctx.lineWidth=.16;ctx.strokeRect(1.5,1.5,W-3,H-3);
 for(const f of foes)if(f.hp>0&&f.move){
  const m=f.move,p=cl(f.t/m.wind,0,1),c=m.kind==='air'?'rgba(249,198,97,0.24)':m.kind==='heavy'?'rgba(245,113,98,0.24)':'rgba(241,226,189,0.24)';
  if(m.kind==='air'&&m.arc>2){circle(f.x,f.y,m.reach,c);ctx.strokeStyle='#f4cf83';ctx.lineWidth=.3;ctx.beginPath();ctx.arc(f.x,f.y,m.reach*p,0,Math.PI*2);ctx.stroke()}
  else fan(f,m,f.facing,c);
  ctx.strokeStyle=m.kind==='air'?'#f1d18b':'#f7ad8f';ctx.lineWidth=.45;ctx.beginPath();ctx.arc(f.x,f.y,3.0,-Math.PI/2,-Math.PI/2+Math.PI*2*p);ctx.stroke()
 }
 if(flow.move){const m=flow.move,ph=phase(m,flow.t);fan(hero,m,facing,ph==='contact'?'rgba(157,239,218,0.35)':'rgba(157,239,218,0.24)');if(m.near>0){ctx.strokeStyle='#cbb884';ctx.lineWidth=.1;ctx.beginPath();ctx.arc(hero.x,hero.y,m.near,0,Math.PI*2);ctx.stroke()}}
 for(const f of foes)if(f.hp>0){circle(f.x+.2,f.y+.4,1.55,'#322d2b');circle(f.x,f.y,1.4,f.open>0?'#edd48b':'#bf6951');ctx.strokeStyle='#f7debd';ctx.lineWidth=.24;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x+2.4*Math.cos(f.facing),f.y+2.4*Math.sin(f.facing));ctx.stroke();ctx.fillStyle='#ffe4c5';ctx.font='1.15px system-ui';ctx.textAlign='center';ctx.fillText(f.move?f.move.tell:f.open>0?'OPEN':'',f.x,f.y-3.6)}
 circle(hero.x+.25,hero.y+.4,1.6,'#27282a');circle(hero.x,hero.y-(jump>0?.65*Math.sin(jump/.68*Math.PI):0),1.45,roll?'#a7e6e0':'#73c9b1');ctx.strokeStyle=controls.parrying?'#ffffff':controls.guarding?'#afd5ff':'#e7fae0';ctx.lineWidth=controls.guarding?.65:.24;ctx.beginPath();ctx.arc(hero.x,hero.y,2.05,facing-1.1,facing+1.1);ctx.stroke();
 if(flash){ctx.fillStyle='rgba(230,85,68,'+(flash*.6)+')';ctx.fillRect(0,0,W,H)}
 const f=foes.filter(f=>f.hp>0).sort((a,b)=>dist(a,hero)-dist(b,hero))[0];
 $('hp').textContent=hero.hp.toFixed(1)+'/5';$('health').style.width=(100*hero.hp/5)+'%';$('brace').style.width=(100*hero.brace/6)+'%';
 $('enemyhp').textContent=f?f.hp.toFixed(1)+'/'+f.max:'0';$('enemyhealth').style.width=(f?100*f.hp/f.max:0)+'%';$('poise').style.width=(f?100*f.poise/f.s.poise:0)+'%';
}
function frame(now){const dt=cl((now-last)/1000,0,.05);last=now;step(dt);draw();requestAnimationFrame(frame)}
reset();requestAnimationFrame(frame);
