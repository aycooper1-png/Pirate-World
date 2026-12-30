'use strict';
// 098 · What Spirit lets you see. The rules are in keel.js; here is only what is on the screen:
// tier 1 of Spirit Sense gives the small map, tier 2 the red marks where a blow will land and the arrows at the edge.
{
const P=Play,NAMES=['Asleep','Novice','Adept','Advanced','Master','Transcendent'];
const tier=k=>P.keel?.depth?.(k)||0,name=n=>P.keel?.names?.[n]||NAMES[n];
P.senses=n=>tier('listen')>=n;
// ---- The page in the log
const what={
 listen:['Spirit Sense','A last-second dodge can wake it.',['Your small map shows who is close.','Red marks show where a blow will land, and who strikes next.','You feel people behind walls.','You feel the whole island, and time slows when you dodge.','For a moment you see what happens next.']],
 hold:['Warrior’s Spirit','It wakes when you take a blow and stay standing.',['You are harder to hurt, and hit a little harder.','Your heavy cut breaks guards, and hits people made of fire, sand or smoke.','Every cut, for as long as your balance lasts.','Your whole body, always. Heavy cuts reach further.','Your blows land inside the armour.']],
 press:['King’s Spirit','',['The weak hesitate when you guard and stand still.','The weak drop where they stand.','A whole deck of them drops.','Even the strong falter.','It is in your blade.']]};
if(P.keel)P.keel.page=()=>{
 const rows=Object.entries(what).filter(([k])=>tier(k)||k!=='press').map(([k,[title,wakes,gives]])=>{const n=tier(k);return '<p><b>'+title+'</b><span class="spirit-steps" aria-hidden="true">'+gives.map((_,i)=>'<i'+(i<n?' class="on"':'')+'></i>').join('')+'</span>'+(n?n+' · '+name(n):'asleep')+'<br><span class="dim">'+(n?gives.slice(0,n).join(' '):wakes)+'</span></p>'});
 return '<h4>Spirit</h4>'+rows.join('')+(P.keel.whole?.()?'<p>You are <b>Whole</b>. An island without a strand could have one of yours.</p>':'')
};
// ---- The light on blade and arms: stronger with each tier; a master carries it through the whole fight.
if(P.keel?.shine){const shine=P.keel.shine;P.keel.shine=()=>{const n=tier('hold');return n?Math.min(1.25,Math.max(shine()*(.5+.15*n),n>3&&P.fighting?.()?.22:0)):shine()}}
// ---- The small map
const box=document.createElement('canvas');box.id='sense';box.width=box.height=208;box.hidden=true;box.setAttribute('aria-hidden','true');document.body.append(box);
const c=box.getContext('2d'),R=104,reach=[0,62,82,125,0,0],shapes=new WeakMap();let next=0,shown=0;
const outline=b=>{if(!shapes.has(b)){shapes.set(b,b.path instanceof Path2D?b.path:null)}return shapes.get(b)};
// How far away the furthest point of the coast is, with a small margin.
const shore=b=>{const x=player.x-b.x,z=player.y-b.y;let far=0;for(const [px,pz] of b.points||[])far=Math.max(far,Math.hypot(px-x,pz-z));return far*1.04||Math.hypot(x,z)+Math.hypot(b.w||0,b.h||0)*1.5};
P.senseMap={
 // who is on it now: [kind, x, z] seen from the captain
 dots(){
  const n=tier('listen'),m=P.me(),b=P.land(),far=n>3?Infinity:reach[n],out=[];if(!n)return out;
  const near=p=>P.far(p.x,p.z)<=far&&(n>2||!P.wallBetween?.(m,p));
  for(const f of new Set([...P.foes,...(P.giants||[]).map(q=>q()).filter(Boolean)]))if(f.hp>0&&f.state!=='under'&&!f.hidden&&near(f))out.push([f.boss?'boss':f.wind>0&&n>1?'strikes':'foe',f.x,f.z]);
  const seen=new Set();for(const t of [P.tale?.now,P.tale?.past,P.tale?.side])for(const p of Object.values(t?.people||{}))if(!p.gone&&Number.isFinite(p.x)&&!seen.has(p.name)&&near(p)){seen.add(p.name);out.push(['friend',p.x,p.z])}
  return out
 },
 // A master feels the whole island: all of it when it's quiet, and close by when it isn't.
 range(){const n=tier('listen'),b=P.cave?null:P.land();return n<4?reach[n]:!b||P.fighting?.()||P.calm<4?125:Math.max(125,shore(b))}
};
// Walls and houses, looked up a few at a time and remembered: cells of four steps.
const CELL=4;let walls=new Map(),where=null;
function houses(m,far){
 const at=P.cave?'cave':P.land()?.name;if(at!==where){where=at;walls=new Map()}let left=260;const g=Math.min(24,Math.ceil(far/CELL)),X=Math.round(m.x/CELL),Z=Math.round(m.z/CELL);
 c.fillStyle='#6b4d33';
 for(let r=0;r<=g;r++)for(let i=-r;i<=r;i++)for(const [a,b] of r===0?[[0,0]]:Math.abs(i)===r?[[i,-r],[i,r]]:[[i,-r],[i,r],[-r,i],[r,i]]){
  const x=X+a,z=Z+b,key=x+','+z;let w=walls.get(key);if(w===undefined){if(left--<=0)return;w=!!(P.cave?P.cave.solid(x*CELL,z*CELL):vista?.walled?.(x*CELL,z*CELL,1));walls.set(key,w)}
  if(w)c.fillRect((x-.55)*CELL,(z-.55)*CELL,CELL*1.1,CELL*1.1)}
 if(walls.size>9000)walls=new Map()
}
function paint(){
 const m=P.me(),b=P.cave?null:P.land(),want=P.senseMap.range(),far=shown=shown?shown*Math.pow(want/shown,.55):want,k=R/far;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,208,208);
 c.save();c.beginPath();c.arc(R,R,R-1,0,7);c.clip();c.fillStyle=P.cave?'#3a332c':'#2b7f95';c.fillRect(0,0,208,208);
 c.translate(R,R);c.rotate(-yaw);c.scale(k,k);c.translate(-m.x,-m.z);
 const land=b&&outline(b);if(land){c.save();c.translate(b.x,b.y);c.fillStyle='#e8d59c';c.lineWidth=16;c.strokeStyle='#f3e7bd';c.lineJoin='round';c.stroke(land);c.fill(land);c.fillStyle='#7da35c';c.globalAlpha=.75;c.save();c.scale(.9,.9);c.fill(land);c.restore();c.restore();
  if(P.senses(4))for(const s of b.sites||[]){const x=b.x+s.x,z=b.y+s.z;c.save();c.translate(x,z);c.rotate(yaw);const q=5/k;c.beginPath();c.moveTo(-q,q*.8);c.lineTo(-q,-q*.2);c.lineTo(0,-q);c.lineTo(q,-q*.2);c.lineTo(q,q*.8);c.fillStyle='#fff3c4';c.fill();c.restore()}}
 houses(m,far);
 for(const [kind,x,z] of P.senseMap.dots()){const r=(kind==='boss'?9:kind==='strikes'?8:6)/k;c.beginPath();c.arc(x,z,r,0,7);c.fillStyle=kind==='friend'?'#9fdcff':kind==='strikes'?'#fff0c0':'#ff4a35';c.fill();c.lineWidth=2/k;c.strokeStyle=kind==='strikes'?'#ff2a18':'#1b2430';c.stroke()}
 c.restore();c.save();c.translate(R,R);c.fillStyle='#fff';c.strokeStyle='#1b2430';c.lineWidth=2.5;c.beginPath();c.moveTo(0,-11);c.lineTo(8,8);c.lineTo(0,4);c.lineTo(-8,8);c.closePath();c.fill();c.stroke();c.restore();
 const a=-yaw,x=R+Math.sin(a)*(R-13),y=R-Math.cos(a)*(R-13);c.font='bold 19px Georgia';c.textAlign='center';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='#fff6da';c.strokeText('N',x,y);c.fillStyle='#8a2416';c.fillText('N',x,y)
}
P.parts.push({combat:true,draw(){
 const show=P.on&&!P.busy()&&!!(P.land()||P.cave)&&(!P.ship?.aboard||!!P.cave?.plan?.boarding)&&!P.ride&&!P.ship?.trip&&P.senses(1);
 if(box.hidden===show)box.hidden=!show;if(!show||performance.now()<next)return;next=performance.now()+90;paint()
}})
}
