// Nobody walks through walls, trees, people, animals or enemies, and nobody gets stuck. next/ served on 8765.
const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,n,i='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+i)};
for(const look of ['painted','real']){const p=await b.newPage({viewport:{width:844,height:390}});p.on('pageerror',e=>say(false,'page error',e.message));
 await p.addInitScript(()=>{window.raf=requestAnimationFrame;window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:20,hp:5,hull:6}))});
 await p.goto('http://localhost:8765/?look='+look);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);if(new URL(p.url()).searchParams.get('look')!==look||!await p.evaluate(()=>!!vista)){say(false,look+': this look does not start',p.url());await p.close();continue}
 const r=await p.evaluate(()=>{const out={};let T=2e4;Play.fade=m=>m();Play.tale.land=()=>{};
  const tick=(yw,push=1)=>{Play.talking=Play.panel=false;Play.safe=9;if(push){yaw=yw;priorInput=null;dx=0;dy=-1}else dx=dy=0;T+=33.4;step(1/30,T);Play.tick(1/30,T)};
  let slow=0,cells=0,first=0;const deep=[],stuck=[],trees=[0,0];
  for(const n of ['Petalwind','Ravenport','Copperlight','Wolfsnow','Oasis Gate','Green Cathedral','Marigold Court','Sand Viper']){const w=Play.isle(n);
   Play.ashore(w);const s=w.sites.find(s=>s.kind==='town')||w.sites[0];player.x=w.x+s.x;player.y=w.y+s.z;const t0=performance.now();vista.landAt(player);first=Math.max(first,performance.now()-t0);
   // Walk 24 ways from the square and look for a moment inside something.
   for(let k=0;k<24;k++){player.x=w.x+s.x+Math.sin(k)*12;player.y=w.y+s.z+Math.cos(k)*12;vista.landAt(player);const o={...player};let inside=0,far=0,still=0;
    for(let i=0;i<260;i++){const q={...player};if(i%40===0)vista.landAt({x:player.x,y:player.y});const t=performance.now();tick(k*Math.PI/12);slow=Math.max(slow,performance.now()-t);if(!Play.vault&&vista.solid(player.x,player.y,.55))inside++;if(Math.hypot(player.x-q.x,player.y-q.y)<.02&&!Play.vault)still++}
    if(inside>2)deep.push(n+' '+k+':'+inside);if(still>60){// Pushing at a wall is no trap. Being unable to walk away is.
     let free=0;for(let a=0;a<8&&!free;a++){const q={...player};for(let i=0;i<30;i++)tick(k*Math.PI/12+Math.PI+a*.785);if(Math.hypot(player.x-q.x,player.y-q.y)>12)free=1}if(!free)stuck.push(n+' '+k)}}
  }
  out.first=first;out.slow=slow;out.deep=deep;out.stuck=stuck;
  // People and animals.
  const w=Play.isle('Petalwind');Play.ashore(w);let met=0,through=0;const who=out.who=[];const s=w.sites.find(s=>s.kind==='town');
  for(let k=0;k<16;k++){player.x=w.x+s.x+4;player.y=w.y+s.z+4;try{vista(T,w,yaw,pitch,false)}catch{}
   const l=vista.bodies().filter(([x,z])=>Math.hypot(x-player.x,z-player.y)<60);const t=l[k%Math.max(1,l.length)];if(!t)continue;player.x=t[0]+9*Math.cos(k);player.y=t[1]+9*Math.sin(k);if(vista.solid(player.x,player.y,1.2))continue;met++;let near=9;const from=[player.x-t[0],player.y-t[1]];let past=0;
   for(let i=0;i<60;i++){tick(Math.atan2(t[0]-player.x,-(t[1]-player.y)));const d=Math.hypot(player.x-t[0],player.y-t[1]);near=Math.min(near,d-t[2]);if(d<t[2]*.5)past++}if(past){through++;who.push([k,t.map(v=>+v.toFixed(1)),near.toFixed(2),past,vista.solid(t[0],t[1],.8)])}}
  out.met=met;out.through=through;
  // An enemy.
  Play.ashore(w);const f=Play.spawn('boar',player.x+14,player.y);f.ai='none';let near=99;for(let i=0;i<60;i++){f.t=9;f.state='rest';tick(Math.atan2(f.x-player.x,-(f.z-player.y)));near=Math.min(near,Math.hypot(player.x-f.x,player.y-f.z))}out.foe=near;Play.foes=[];
  // Charges, shots and crowds against real walls: from open ground on one side to open ground on the other.
  const c=out.wall={walls:0,charged:0,inside:0,shots:0,shotThrough:0,crowd:0};
  for(const n of ['Ravenport','Copperlight','Marigold Court']){const w=Play.isle(n);Play.ashore(w);const s=w.sites.find(s=>s.kind==='town')||w.sites[0];player.x=w.x+s.x;player.y=w.y+s.z;vista.landAt(player);let got=0;
   for(let k=0;k<4000&&got<8;k++){const a=k*2.4,r=6+k*.012,x=w.x+s.x+Math.sin(a)*r,z=w.y+s.z+Math.cos(a)*r,u=Math.sin(k*1.7),v=Math.cos(k*1.7),A=[x-u*7,z-v*7],B=[x+u*7,z+v*7];
    let mid=0;for(let q=-3;q<=3;q+=.2)if(vista.solid(x+u*q,z+v*q,.05,2))mid++;
    if(!mid||vista.solid(...A,1.6)||vista.solid(...B,1.6)||islandAt(...A)!==w||islandAt(...B)!==w)continue;got++;c.walls++;
    const along=(p)=>(p.x-x)*u+(p.z-z)*v;player.x=B[0]+u*30;player.y=B[1]+v*30;Play.foes=[];Play.shots=[];
    const f=Play.spawn('boar',...A);f.x=A[0];f.z=A[1];f.state='dash';f.dash=f.rot=Math.atan2(u,v);f.v=60;f.t=.5;
    for(let i=0;i<14&&f.state==='dash';i++){tick(0,0);if(vista.solid(f.x,f.z,.5))c.inside++}if(along(f)>4)c.charged++;
    Play.foes=[];for(const speed of [12,38,120])for(const way of [1,-1]){const [P0,P1]=way>0?[A,B]:[B,A];player.x=x+v*60;player.y=z-u*60;Play.shot(...P0,...P1,{v:speed,t:9});const q=Play.shots.at(-1);c.shots++;for(let i=0;i<60&&q.t>0&&Math.abs(along(q))<7.5;i++)tick(0,0);if(along(q)*way>5&&q.t>0)c.shotThrough++;Play.shots=[]}
    // The captain pushed at the wall by gusts and by a crowd, in one great jolt.
    // One jolt must end where the same way in half steps ends, and no half step may touch the wall itself.
    // Both ways take steps of exactly the same length: a hair more, and one step becomes two, which slides round a corner on the other side.
    if(!vista.solid(A[0]+u*3,A[1]+v*3,1))for(const jolt of [2,8,14]){const from=()=>{player.x=A[0]+u*3;player.y=A[1]+v*3};c.jolts=(c.jolts||0)+1;
     from();for(let i=0;i<jolt*2;i++){Play.shove(u*.49995,v*.49995);if(vista.solid(player.x,player.y,.3))c.joltIn=(c.joltIn||0)+1}const e={...player};from();Play.shove(u*jolt*.9999,v*jolt*.9999);if(Math.hypot(e.x-player.x,e.y-player.y)>.6)c.joltThrough=(c.joltThrough||0)+1}
    // Two of them squeezed against the wall by a third.
    const g=[0,1,2].map(i=>{const e=Play.spawn('boar',...A);e.x=A[0]-u*i*1.5;e.z=A[1]-v*i*1.5;return e});player.x=B[0]+u*3;player.y=B[1]+v*3;for(let i=0;i<60;i++){for(const e of g){e.t=9;if(e.state!=='come')e.state='come'}tick(0,0);for(const e of g)if(vista.solid(e.x,e.z,.5))c.crowd++}Play.foes=[]}
  }
  return out});
 const c=r.wall;say(!c.joltThrough&&!c.joltIn,look+': no push takes the captain through a wall',(c.joltThrough||0)+' of '+c.jolts);say(c.walls>9&&!c.charged&&!c.inside,look+': a charge ends at a wall',JSON.stringify(c));say(!c.shotThrough,look+': no shot goes through a wall',c.shotThrough+' of '+c.shots);say(!c.crowd,look+': a crowd is not pushed into a wall',c.crowd);
 say(!r.deep.length,look+': no walking inside walls or trees',r.deep.length+' of 192 '+r.deep.slice(0,6).join(', '));
 say(!r.stuck.length,look+': from every wall you can walk away again',r.stuck.length+' '+r.stuck.slice(0,6).join(', '));
 say(r.met>4&&!r.through,look+': people and animals are solid',r.through+' of '+r.met+' walked through '+JSON.stringify(r.who));say(r.foe>1.4,look+': enemies are solid',r.foe.toFixed(1));
 say(r.first<600,look+': reading a town',Math.round(r.first)+' ms');console.log('     slowest step '+Math.round(r.slow)+' ms');await p.close()}
console.log(bad?bad+' to do':'The world is solid');await b.close();process.exit(bad?1:0)
})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
