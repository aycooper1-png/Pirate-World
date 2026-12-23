// Run in this checkout with the game served locally on port 8765.
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:980,height:610}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>{window.requestAnimationFrame=fn=>window.draw=fn;let n=394;Math.random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)});
  await p.goto('http://127.0.0.1:8765/');
  for(const [id,site,seconds] of [[0,'wildlife',1],[4,'wildlife',2],[41,'wildlife',2],[10,'wildlife',2],[24,'wildlife',2],[54,'wildlife',1],[0,'people',2],[11,'people',6],[24,'people',4],[0,'people',180],[37,'visitor',2],[37,'visitor',42]]){
   if(process.argv[2]&&site!==process.argv[2]&&String(seconds)!==process.argv[2])continue;
   const name=await p.evaluate(([id,site,seconds])=>{
    if(!vista)throw Error('WebGL lost');
    const b=worlds[id],s=townView(b),t=seconds*1000;
    if(site==='wildlife'){
     findFlyer(b,false);player.y-=10;player.x+=3.4;pitch=-.024;yaw=-.16
    }else if(site==='people'){
     player.x=b.x+s.x+3.8;player.y=b.y+s.z+49.5;yaw=-.27;pitch=.53;eyes=true
    }else{
     const o=vista.visitors.list.find(o=>o.id===id),pose=vista.visitors.meet(o,seconds,true);
     player.x=pose.x;player.y=pose.y;yaw=pose.yaw;pitch=pose.pitch;eyes=true
    }
    $('tip').hidden=true;draw(t);
    return b.name+' '+$('region').textContent
   },[id,site,seconds]);
   await p.locator('#vista').screenshot({path:'fieldnotes/'+site+id+'-'+seconds+'.jpg',quality:88});
   if(errors.length)throw Error(errors.join('\\n'));console.log(name)
  }
 }finally{await browser.close()}
})()
