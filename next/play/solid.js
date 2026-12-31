'use strict';
// Bodies. Nobody walks through anybody: people, animals and enemies are pushed apart softly, and nobody is ever held fast.
{
const P=Play;
// Small things of a tale that stand on the ground, and how thick they are. What you walk into to pick up is not here.
const thing={well:2.6,cart:2.6,table:2,barrel:1.2,jar:1,statue:1.7,sign:.6,post:.6,lamp:.6,beacon:1.4,anvil:1.2,bell:1.2,lever:.6,mirror:1,gear:1.2,fire:1.4,stone:1.3,harp:1.4,lyre:1.2,chest:1.2};
const size=f=>f.k?.man?1.1:Math.min(5,.9+f.size*1.05);
P.bodies=()=>{
 const l=vista?.bodies?.()||[],now=P.tale?.now;
 if(now)for(const p of Object.values(now.people))if(!p.gone&&!(p.from&&now.rec.i<p.from)&&!(p.till&&now.rec.i>=p.till))l.push([p.x,p.z,p.kind==='person'?1.1:1.5*(p.size||1)]);
 for(const [kind,x,z,s] of P.things||[])if(thing[kind])l.push([x,z,thing[kind]*(s||1)]);
 return l
};
P.parts.push({combat:true,tick(dt){
 if(P.knockPerch||P.knockFlight||P.cave||!P.land()||P.vault||P.ship?.trip||P.ship?.aboard)return;
 const me=P.crownback?.radius()||1.15,list=P.bodies();for(let turn=0;turn<2;turn++){const m=P.me();let x=0,z=0;
 const push=(u,v,r)=>{
  let dx=m.x-u,dz=m.z-v,d=Math.hypot(dx,dz);if(d>=r)return;
  if(d<.01){dx=Math.cos(dir+1.57);dz=Math.sin(dir+1.57);d=1}
  // Walking straight at somebody, you slip past on the side you lean to.
  const ax=Math.cos(dir),az=Math.sin(dir),side=dx*-az+dz*ax>=0?1:-1,head=walking?Math.max(0,-(dx*ax+dz*az)/d):0,k=r-d;
  x+=dx/d*k+side*-az*k*head*.9;z+=dz/d*k+side*ax*k*head*.9
 };
 for(const [u,v,r] of list)if(Math.abs(u-m.x)<12+me&&Math.abs(v-m.z)<12+me)push(u,v,r+me);
 for(const f of P.foes)if(!f.overhead&&/* somebody leaping over you doesn't push */f.state!=='under'&&!P.airy.has(f.kind)&&f.state!=='dash'&&jumpHeight()<3){
  // The arch crab has two load-bearing columns, not an invisible solid disc.
  if(f.kind==='archcrab'){const k=f.size,rot=f.rot||0,c=Math.cos(rot),s=Math.sin(rot),z=Math.max(-1.15,Math.min(2.1,((m.x-f.x)*s+(m.z-f.z)*c)/k));for(const side of [-1,1])push(f.x+k*(side*2.85*c+z*s),f.z+k*(-side*2.85*s+z*c),k*.85+me)}
  else push(f.x,f.z,size(f)+me)
 }
 const l=Math.hypot(x,z),most=170*dt;
 if(l<.001)break;const k=Math.min(1,most/l);P.shove(x*k,z*k)}
 // Enemies give way to each other, to walls and to the people who live here.
 for(const f of P.foes){
  if(f.state==='under'||P.airy.has(f.kind))continue;const r=size(f);
  for(const o of P.foes)if(o!==f&&o.state!=='under'&&!P.airy.has(o.kind)){const dx=f.x-o.x,dz=f.z-o.z,d=Math.hypot(dx,dz)||1,k=r+size(o)-d;if(k>0)P.move(f,dx/d*k*.3,dz/d*k*.3)}
  for(const [u,v,q] of list){const dx=f.x-u,dz=f.z-v,d=Math.hypot(dx,dz)||1,k=r*.7+q-d;if(k>0)P.move(f,dx/d*k*.6,dz/d*k*.6)}
 }
}});
}
