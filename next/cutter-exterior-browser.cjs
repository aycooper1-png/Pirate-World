const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {mkdirSync}=require('node:fs');
const {join}=require('node:path');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  if(process.env.SHOTS)mkdirSync(process.env.SHOTS,{recursive:true});
  for(const look of ['painted','real']){
   const p=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
   await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',hp:5,hull:6,coins:30}))});
   await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look);
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista?.shipyardPreview);
   await p.evaluate(()=>{
    const sheet=document.createElement('div');sheet.style.cssText='position:fixed;inset:0;z-index:99999;background:#173d46;display:grid;place-items:center';
    const canvas=document.createElement('canvas');canvas.id='cutter-exterior';canvas.style.cssText='width:1440px;height:900px';
    sheet.append(canvas);document.body.append(sheet);
    const art=vista.shipyardPreview(canvas);
    window.cutterAngle=a=>art.show({key:0},a,Play.save);
   });
   const hashes=[];
   for(const [name,angle] of [['broadside',Math.PI/2],['bow',.92],['stern',2.54]]){
    const value=await p.evaluate(angle=>{
     cutterAngle(angle);
     const c=document.querySelector('#cutter-exterior'),gl=c.getContext('webgl2'),row=new Uint8Array(c.width*4),colors=new Set();let checksum=0;
     for(let y=100;y<c.height;y+=29){gl.readPixels(0,y,c.width,1,gl.RGBA,gl.UNSIGNED_BYTE,row);for(let i=0;i<row.length;i+=28){const v=row[i]*65536+row[i+1]*256+row[i+2];colors.add(v);checksum=(checksum*31+v)|0}}
     return {width:c.width,height:c.height,colors:colors.size,checksum};
    },angle);
    assert(value.width>=1200&&value.height===900&&value.colors>20,JSON.stringify(value));
    hashes.push(value.checksum);
    if(process.env.SHOTS)await p.locator('#cutter-exterior').screenshot({path:join(process.env.SHOTS,`${look}-${name}.png`)});
    console.log(look,name,value);
   }
   assert.equal(new Set(hashes).size,3,'the three views show different sides');
   const exterior=await p.evaluate(()=>{
    const P=Play,S=P.ship;
    document.querySelector('#cutter-exterior').parentElement.remove();
    P.ashore(P.isle('Petalwind'));S.sync();
    if(!S.gangway)throw new Error('No moored cutter to view');
    // Most of this view is water. The camera is placed 150 world units away,
    // which is 60 m at the cutter's agreed scale.
    const angle=S.course-.8,distance=150;
    P.put(S.x+Math.cos(angle)*distance,S.y+Math.sin(angle)*distance);
    const b=P.land(),height=b?P.ground(player.x,player.y)+5.5:9;
    yaw=Math.atan2(S.x-player.x,player.y-S.y);pitch=.28-Math.atan2(30-height,distance);
    for(let i=0;i<5;i++)vista(15000+i*34,b,yaw,pitch,true);
    const boat=vista.stage.group.parent.children.find(o=>o.userData.helm);
    return {visible:boat.visible,metres:Math.round(Math.hypot(player.x-S.x,player.y-S.y)*.4)};
   });
   assert.deepEqual(exterior,{visible:true,metres:60});
   if(process.env.SHOTS){
    await p.addStyleTag({content:'body > :not(#vista){visibility:hidden!important}'});
    await p.locator('#vista').screenshot({path:join(process.env.SHOTS,`${look}-waterside.png`)});
   }
   assert.deepEqual(errors,[]);
   await p.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
