// Next on localhost:8765. Measure river access without cutting off the search on large islands.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',reached:{Petalwind:1}}))});
  await p.goto('http://localhost:8765/?look='+look);
  if(look==='painted'&&!process.env.FAST){
   const reach=await p.evaluate(()=>{
    const report={islands:0,targets:0,late:[],cut:[],channels:0};
    for(const w of worlds.filter(w=>w.culture)){
     Play.ashore(w);Play.ship.sync();
     const g=Play.ship.gangway,t=JSON.stringify(Play.tales[w.name]||{}),names=new Set();
     for(const m of t.matchAll(/"(?:at|from|to)":"([a-z]+\d*)/g))names.add(m[1]);
     for(const m of t.matchAll(/"(?:near|to)":\[([^\]]*)\]/g))for(const k of m[1].matchAll(/"([a-z]+\d*)/g))names.add(k[1]);
     const c=20,mx=Math.ceil(w.w*1.25/c)+3,my=Math.ceil(w.h*1.25/c)+3,stride=mx*2+1;
     const key=(x,y)=>mx+Math.round((x-w.x)/c)+stride*(my+Math.round((y-w.y)/c));
     const seen=new Int32Array(stride*(my*2+1)),queue=new Int32Array(seen.length);
     queue[0]=key(g.x,g.y);seen[queue[0]]=1;
     const steps=[1,-1,stride,-stride];let end=1;
     for(let n=0;n<end;n++)for(const d of steps){
      const i=queue[n]+d;if(seen[i])continue;
      const x=(i%stride-mx)*c,z=(Math.floor(i/stride)-my)*c;
      seen[i]=-1;
      if(Math.abs(x)>=w.w*1.25||Math.abs(z)>=w.h*1.25)continue;
      if(coastDistance(w,x,z)>=0||quay(w,x,z)||Play.wade?.(w.x+x,w.y+z)){
       seen[i]=n+1;queue[end++]=i
      }
     }
     report.islands++;if(w.channels.length)report.channels++;
     for(const n of names){
      if(/^sea|^[a-e]$|^end$|^here$/.test(n))continue;
      let o;try{o=Play.at(n,w)}catch{continue}
      if(!o||!isFinite(o.x)||islandAt(o.x,o.z)!==w)continue;
      report.targets++;
      let first=Infinity;
      for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){
       const v=seen[key(o.x,o.z)+a+b*stride];if(v>0)first=Math.min(first,v)
      }
      if(first>90000)report[first===Infinity?'cut':'late'].push([w.name,n,w.channels.length,first])
     }
    }
    return report
   });
   console.log(JSON.stringify(reach));assert.deepEqual(reach.cut,[])
  }
  const out=await p.evaluate(()=>{
   let time=20000;frame(time);Play.ui.close();Play.panel=Play.talking=false;
   const s=Play.ship,stuck=[],speeds=[];
   for(const w of worlds.filter(w=>w.culture).slice(0,20)){
    Play.ashore(w);s.sync();const g=s.gangway;
    const a=Math.atan2(g.y-s.y,g.x-s.x);
    player.x=s.x;player.y=s.y;s.sync();s.course=a;s.speed=140;s.scrape=0;
    const start={...player};let min=Infinity;
    for(let n=0;n<90;n++){
     s.sail(1/30,Math.cos(a),Math.sin(a),time+=33.33);
     min=Math.min(min,s.speed);if(Play.land())throw Error('ran aground at '+w.name)
    }
    speeds.push(min);if(Math.hypot(player.x-start.x,player.y-start.y)<55)stuck.push([w.name,Math.round(Math.hypot(player.x-start.x,player.y-start.y))])
   }
   const w=worlds.find(w=>w.channels.length&&w.culture),r=w.channels[0],z=r.z+r.sign*w.h*.37,x=riverX(w,r,z);
   Play.ashore(w);player.x=w.x+x-r.width-12;player.y=w.y+z;
   s.sync();const start=player.x;
   let wet=0;
   for(let i=0;i<900&&player.x<start+2*r.width+24;i++){
    yaw=Math.PI/2;priorInput=null;dy=-1;step(1/30,time+=33.33);
    if(!islandAt(player.x,player.y)){
     wet++;if(s.aboard)throw Error('unexpected boarding');
     if(wet===Math.round(.43*r.width)){
      pitch=.26;frame(time);$('postcard').style.display='none';$('tip').hidden=true
     }
    }
   }
   return {stuck,minimum:Math.min(...speeds),walk:w.name,wet,crossed:player.x>start+2*r.width+15&&!s.aboard&&islandAt(player.x,player.y)===w}
  });
  console.log(look,out);
  if(process.env.SHOTS)await p.screenshot({path:'board/shots/022-'+look+'-wade.jpg',quality:89});
  assert.deepEqual(errors,[]);assert.deepEqual(out.stuck,[]);assert(out.wet>0&&out.crossed);await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
