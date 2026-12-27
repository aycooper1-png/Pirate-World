// CHROME=/path/to/chromium SHOTS=1 node cutlass-browser-test.cjs
// Serve next/ on port 8765. Check the real 3D blade and real touch controls.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const look of ['painted','real'].filter(v=>!process.env.LOOK||process.env.LOOK===v)){
   for(const [width,height] of [[844,390],[390,844]].filter(([w])=>!process.env.WIDTH||Number(process.env.WIDTH)===w)){
   const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   try{
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
    await p.addInitScript(()=>{
     window.requestAnimationFrame=()=>0;
     localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Cutlass test',coins:31,hp:5,hull:6,knots:['gull'],worn:[]}));
    });
    await p.goto('http://localhost:8765/?look='+look);
    await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);
    await p.evaluate(()=>{
     const P=Play,island=P.isle('Petalwind');
     P.tale.leave();P.tale.land=()=>{};P.panel=P.talking=false;
     const shore=P.shore(island);
     let spot;
     for(let i=0;i<220&&!spot;i++){
      const a=i*2.399,r=13+1.1*i,x=shore.x+Math.sin(a)*r,z=shore.y+Math.cos(a)*r;
      if(islandAt(x,z)!==island)continue;
      P.put(x,z);vista.landAt(player);
      if(vista.free(player.x,player.y)&&vista.free(player.x,player.y+6)&&
         islandAt(player.x,player.y+6)===island)spot=P.me()
     }
     if(!spot)throw Error('No clear combat fixture');
     window.cutlassHome=spot;
     window.ct=15000;
     window.combatFrames=n=>{for(let i=0;i<n;i++){P.talking=P.panel=false;frame(ct+=16.67)}};
     window.resetFoe=kind=>{
      P.put(spot.x,spot.z);P.foes=[];P.safe=0;P.cutlassBalance=100;P.cutlassCancel();
      P.spawn(kind,spot.x,spot.z+5.2,{hp:30,t:20,state:'rest',rot:Math.PI,born:1});
      dir=Math.PI/2;yaw=Math.PI;pitch=.23;eyes=false;
      combatFrames(2)
     };
     $('tip').hidden=true;
     resetFoe('cutter')
    });
    const hit=p.locator('#hit'), guard=p.locator('#roll');
    await hit.waitFor();await guard.waitFor();
    const a=await hit.boundingBox(),b=await guard.boundingBox();
    assert(a&&b&&a.width>=44&&a.height>=44&&b.width>=44&&b.height>=44);
    assert(a.x+a.width<=b.x||b.x+b.width<=a.x||a.y+a.height<=b.y||b.y+b.height<=a.y,'Strike and Guard overlap');
    const tap=async rect=>p.touchscreen.tap(rect.x+rect.width/2,rect.y+rect.height/2);
    await tap(a);
    await p.evaluate(()=>combatFrames(6));
    await tap(a);
    if(process.env.SHOTS==='all')await p.screenshot({path:'board/shots/027-'+look+'-'+width+'-cutter.jpg',quality:86});
    await p.evaluate(()=>combatFrames(9));
    const mid=await p.evaluate(()=>({pose:Play.cutlassPose()?.index,hp:Play.foes[0]?.hp}));
    assert(mid.hp<30,'Cutter should take a visible-edged hit');
    const seekCut=async index=>p.evaluate(wanted=>{
     for(let i=0;i<45&&Play.cutlassPose()?.index!==wanted;i++)combatFrames(1);
     const pose=Play.cutlassPose();
     if(pose?.index!==wanted)throw Error('Buffered cut '+wanted+' never started');
     const f=Play.foes[0];f.x=cutlassHome.x;f.z=cutlassHome.z+5.2;f.safe=0;
     Play.put(cutlassHome.x,cutlassHome.z);
    },index);
    await seekCut(1);
    await p.evaluate(()=>combatFrames(8));
    await tap(a);
    await seekCut(2);
    const beforeFinish=await p.evaluate(()=>Play.foes[0].hp);
    await p.evaluate(()=>combatFrames(24));
    assert(await p.evaluate(hp=>Play.foes[0].hp<hp&&Play.foes[0].recoil?.fall,beforeFinish),'Third cut should hit and knock down');
    await p.evaluate(()=>combatFrames(24));
    assert(await p.evaluate(()=>!Play.cutlassPose()));
    await p.evaluate(()=>resetFoe('duelist'));
    const cd=await p.context().newCDPSession(p);
    const left=b.x+b.width/2,top=b.y+b.height/2;
    await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:left,y:top}]});
    await p.evaluate(()=>combatFrames(13));
    assert(await p.evaluate(()=>{
     const P=Play,h=P.save.hp,f=P.foes[0];
     return P.cutlassGuard()&&P.hurt(1,'Duelist timing check',{from:f})===false&&P.save.hp===h&&f.open>=.68
    }));
    if(process.env.SHOTS==='all')await p.screenshot({path:'board/shots/027-'+look+'-'+width+'-duelist-guard.jpg',quality:86});
    await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    assert(await p.evaluate(()=>!Play.dodge&&!Play.cutlassGuard()));
    await tap(b);
    assert(await p.evaluate(()=>!!Play.dodge));
    await p.evaluate(()=>{Play.rollCancel();resetFoe('duelist')});
    const touchStrike=await hit.boundingBox();
    const strikePoint={x:touchStrike.x+touchStrike.width/2,y:touchStrike.y+touchStrike.height/2};
    const capture=async name=>{
     if(process.env.SHOTS)await p.screenshot({path:'board/shots/028-'+look+'-'+width+'-'+name+'.jpg',quality:86,timeout:120000})
    };
    await tap(touchStrike);
    await p.evaluate(()=>combatFrames(11));
    await capture('light-contact');
    await p.evaluate(()=>resetFoe('duelist'));
    await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[strikePoint]});
    await p.evaluate(()=>combatFrames(26));
    assert(await p.evaluate(()=>Play.foes[0].hp===30&&Play.cutlassProgress()===1&&Play.cutlassBalance===100));
    assert.equal(await hit.locator('span').textContent(),'Release');
    await capture('charged');
    await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    assert.equal(await p.evaluate(()=>Play.cutlassPose()?.index),4);
    const before=await p.evaluate(()=>Play.foes[0].hp);
    await p.evaluate(()=>combatFrames(13));
    await capture('heavy-contact');
    assert(await p.evaluate(hp=>Play.foes[0].hp<hp&&Play.foes[0].recoil?.fall,before),'Held heavy cut should land once and fell the duelist');
    await p.evaluate(()=>resetFoe('duelist'));
    await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[strikePoint]});
    await p.evaluate(()=>combatFrames(22));
    await cd.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
    await p.evaluate(()=>combatFrames(24));
    assert(await p.evaluate(()=>!Play.cutlassPose()&&Play.foes[0].hp===30));
    await p.keyboard.down('x');
    await p.evaluate(()=>combatFrames(21));
    await p.keyboard.up('x');
    assert.equal(await p.evaluate(()=>Play.cutlassPose()?.index),4);
    assert.deepEqual(errors,[]);
    assert(await p.evaluate(()=>Play.save.knots.includes('gull')&&!!vista&&!canvas.hidden&&canvas.getContext('webgl2')&&!canvas.getContext('webgl2').isContextLost()));
    console.log(look,width,height,'touch combo and heavy cut, canceled hold, keyboard hold, parry/roll, saved knot and WebGL pass');
   }finally{await p.close()}
   }
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
