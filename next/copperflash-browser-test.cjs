// Run on localhost:8765; actual WebGL, touch, all four view combinations. Not run in environments without Chromium.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{for(const look of ['painted','real'])for(const [width,height] of [[844,390],[390,844]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>{localStorage.setItem('pirate-next.play.v1','{"v":1,"name":"SAVED CAPTAIN","coins":97}');window.requestAnimationFrame=()=>0});
  await p.goto('http://localhost:8765/?copperflash&look='+look);
  await p.evaluate(()=>{window.pt=1000;frame(pt);$('tip').hidden=true});
  const button=p.locator('#copper-action');await button.waitFor();const r=await button.boundingBox();assert(r&&r.width>=44&&r.height>=44);
  assert.equal(await p.evaluate(()=>Play.copperflash.marks.length),3);
  const before=await p.evaluate(()=>[Play.me(),Play.foes.length,localStorage.getItem('pirate-next.play.v1')]);
  await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);
  assert(await p.evaluate(()=>Play.copperflash.active&&Play.copperflash.energy<100));
  await p.evaluate(()=>frame(pt+=30));
  assert(await p.evaluate(()=>vista.copperVisual?.heroCharged&&vista.copperVisual.segments>=50&&vista.copperVisual.flash>0));
  if(process.env.SHOTS)await p.screenshot({path:'board/shots/038-'+look+'-'+width+'-arc.jpg',quality:87});
  await p.evaluate(()=>{for(let j=0;j<80;j++)frame(pt+=50)});
  assert(await p.evaluate(()=>!Play.copperflash.active&&!vista.copperVisual.heroCharged&&vista.copperVisual.segments===0));
  assert.equal(await p.evaluate(()=>localStorage.getItem('pirate-next.play.v1')),before[2]);
  await p.evaluate(()=>{Play.copperflash.energy=100;Play.copperflash.cooldown=0});
  const c=await p.context().newCDPSession(p);const point={x:r.x+r.width/2,y:r.y+r.height/2};
  await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});await p.waitForTimeout(510);await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  assert(await p.evaluate(()=>Play.copperflash.active&&Play.copperflash.large));
  const hp = await p.evaluate(() => {
    const hp = Play.save.hp, f = Play.foes.find(foe => foe.copperCounter);
    if (!f || Play.hurt(1, 'Counter', {from:f}) !== false ||
        Play.hurt(1, 'Crowd splash', {air:1}) !== false || Play.save.hp !== hp) throw Error('Circuit took damage');
    return hp;
  });
  const moments = [0, 2, 4, 8, 12, 17];
  const captures = [];
  let prior = 0;
  for (const moment of moments) {
    await p.evaluate(count => { for (let j=0;j<count;j++) frame(pt+=50); }, moment - prior);
    if (moment) {
      assert(await p.evaluate(() => vista.copperVisual?.segments > 0));
      if (moment === 12) {
        const circuit = await p.evaluate(() => [vista.copperVisual.trail, Play.save.hp]);
        assert(circuit[0] >= 2, 'at least two completed links remain visible');
        assert.equal(circuit[1], hp, 'no splash damage through 600ms of the circuit');
      }
    }
    if (process.env.SHOTS) captures.push((await p.screenshot({type:'jpeg',quality:84})).toString('base64'));
    prior = moment;
  }
  assert(await p.evaluate(() => !Play.copperflash.protected()));
  if (process.env.SHOTS) {
    const strip = await p.context().newPage();
    await strip.setViewportSize({width:width*6,height:height+26});
    await strip.setContent('<html><body style="display:flex;margin:0;background:#102728;color:white;font:14px system-ui">'+
      captures.map((src,i)=>'<div style="width:'+width+'px">'+moments[i]*50+' ms<img alt="" style="display:block" width="'+width+
        '" height="'+height+'" src="data:image/jpeg;base64,'+src+'"></div>').join('')+'</body></html>');
    await strip.screenshot({path:'board/shots/038-'+look+'-'+width+'-circuit-six.jpg',quality:89});
    await strip.close();
  }
  await p.evaluate(()=>{for(let j=0;j<22;j++)frame(pt+=50);Play.keep()});
  assert.equal(await p.evaluate(()=>localStorage.getItem('pirate-next.play.v1')),before[2]);assert.deepEqual(errors,[]);
  await p.close();console.log(look,width,height,'tap/hold, saved voyage unchanged, no console errors');
 }}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
