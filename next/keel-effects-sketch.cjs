// CHROME=/path/to/chromium SHOTS=/tmp/keel-shots node keel-effects-sketch.cjs
// Serve next/ on PORT (default 8765). These stills are visual mockups, not live Keel logic.
const {chromium}=require('playwright');
const {mkdirSync}=require('node:fs');
const {join}=require('node:path');
const out=process.env.SHOTS||'/tmp/keel-shots';
const port=process.env.PORT||8765;
mkdirSync(out,{recursive:true});

async function sketch(){
 const browser=await chromium.launch({executablePath:process.env.CHROME,
  args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   try{
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.addInitScript(()=>{
     window.requestAnimationFrame=()=>0;
     localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:31,hp:5,hull:6}));
    });
    await page.goto('http://localhost:'+port+'/?voyage=adventure&look='+look,{timeout:90000});
    await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);
    await page.evaluate(()=>{
     const P=Play,island=P.isle('Petalwind'),start=P.shore(island);
     P.fade=move=>move();
     P.tale.leave();P.tale.land=()=>{};P.ashore(island);
     document.querySelectorAll('dialog[open]').forEach(dialog=>dialog.close());
     P.talking=P.panel=P.fading=false;
     document.body.classList.remove('talking','panel');
     $('tip').hidden=true;
     if(P.wild)P.wild.enabled=false;
     const ground=(x,z)=>P.ground(x,z);
     let spot;
     for(let i=0;i<260&&!spot;i++){
      const angle=i*2.399,radius=55+i*.88;
      const x=start.x+Math.sin(angle)*radius,z=start.y+Math.cos(angle)*radius;
      if(islandAt(x,z)!==island)continue;
      P.put(x,z);vista.landAt(player);
      const m=P.me();
      if(vista.free(m.x,m.z)&&vista.free(m.x+4.5,m.z-10)&&islandAt(m.x,m.z-10)===island
        &&Math.abs(ground(m.x,m.z)-ground(m.x,m.z-10))<2)spot=m;
     }
     if(!spot)throw Error('No clear Keel sketch position');
     P.foes=[];P.safe=60;P.hour=12;
     yaw=0;pitch=.30;eyes=false;zoom=1;
     const foe=P.spawn('duelist',spot.x+4.5,spot.z-9,{hp:20,born:1,state:'rest',t:30,rot:Math.PI});
     window.keelSketch=(effect)=>{
      const lines=[];
      function line(id,x,z,y,toX,toZ,toY,tint,size){
       lines.push({id:'sketch-'+id,kind:'line',x,z,y,x2:toX,z2:toZ,y2:toY,tint,size});
      }
      const tip=ground(foe.x,foe.z),heel=ground(spot.x,spot.z);
      if(effect==='listening'){
       for(const side of [-1,1]){
        const x=foe.x+side*2.45,z=foe.z-.9;
        line('in-'+side,x,z,tip+2.2,x,z,tip+4.2,'#d9ffff',.48);
        line('out-'+side,x,z,tip+4.2,x-side*.68,z,tip+4.2,'#9ce9f4',.43);
       }
      }
      if(effect==='holding'){
       for(let i=0;i<5;i++){
        let x=spot.x,z=spot.z;
        for(let j=0;j<4;j++){
         const a=i*Math.PI*.4+(j%2?.24:-.24),r=(j+1)*1.45;
         const u=spot.x+Math.cos(a)*r,v=spot.z+Math.sin(a)*r;
         line('crack-'+i+'-'+j,x,z,ground(x,z)+.18,u,v,ground(u,v)+.18,'#3c2e26',.53);
         line('rim-'+i+'-'+j,x+.18,z,ground(x+.18,z)+.20,u+.18,v,ground(u+.18,v)+.20,'#dbc296',.22);
         x=u;z=v;
        }
       }
      }
      if(effect==='pressing'){
       for(let i=0;i<19;i++){
        const a=(i/19)*Math.PI*2;
        const rad=4.5+(i%3)*.7,x=spot.x+Math.sin(a)*rad,z=spot.z+Math.cos(a)*rad;
        line('air-'+i,x,z,heel+.68+(i%4)*.24,x+Math.sin(a)*1.55,
         z+Math.cos(a)*1.55,heel+1.08+(i%4)*.24,i%3===0?'#b7c9c0':'#e6f0da',.40);
       }
      }
      if(window.keelSketchPart)P.parts.pop();
      window.keelSketchPart={draw(list){list.push(...lines)}};
      P.parts.push(window.keelSketchPart);
      frame(20400);
      const expected=effect==='listening'?4:effect==='holding'?40:19;
      if(lines.length!==expected)throw Error('Incomplete stage sketch');
     };
    });
    for(const effect of ['listening','holding','pressing']){
     await page.evaluate(effect=>window.keelSketch(effect),effect);
     const image=join(out,'033b-'+look+'-'+width+'-'+effect+'.jpg');
     await page.screenshot({path:image,quality:82,timeout:90000});
     console.log(look,width,height,effect,image);
    }
    if(errors.length)throw Error(errors.join('\n'));
   }finally{await page.close();}
  }
 }finally{await browser.close();}
}

sketch().catch(error=>{console.error(error);process.exitCode=1;});
