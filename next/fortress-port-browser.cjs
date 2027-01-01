const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const port=process.env.PORT||8765;

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(q=>!process.env.LOOK||q[0]===process.env.LOOK)){
   const phone=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
   phone.on('pageerror',e=>errors.push(e.message));
   phone.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
   if(process.env.DEBUG)phone.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.error('BROWSER',m.text())});
   await phone.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(sessionStorage.greyglassSeed)return;
    sessionStorage.greyglassSeed=1;
    localStorage.setItem('pirate-next.play.marine.v1',JSON.stringify({v:1,side:'marine',name:'Rin',rank:3,ranks10:1,arc:{ch:1,i:0,flags:{}},flags:{},shown:{helm:1,stray:1}}));
   });
   const open=async()=>{
    await phone.goto('http://127.0.0.1:'+port+'/?voyage=marine&look='+look,{waitUntil:'commit',timeout:90000});
    await phone.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&Play.watches?.some(w=>w.id==='greyglass'),undefined,{polling:25,timeout:90000});
    await phone.evaluate(async()=>{
     const {fortressLayout: L}=await import('/fortress-port.js');
     const P=Play,b=P.isle(L.island),s=b.fortressPort;let time=23500;
     P.tale.leave();P.tale.land=()=>{};P.talking=P.panel=false;P.foes=[];P.safe=999;
     for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;
     $('tip').hidden=true;
     window.PF={
      L,b,s,
      p:(u,v)=>[b.x+s.x+u,b.y+s.z+v*s.sign],
      loc:()=>[player.x-b.x-s.x,(player.y-b.y-s.z)*s.sign],
      walk(n,render=false){for(let i=0;i<n;i++){
       time+=33.4;P.safe=999;step(1/30,time);P.tick(1/30,time);
      }if(render)frame(time+=34)},
      eye(a,p=.15,first=false){yaw=a;pitch=p;eyes=first;frame(time+=34)},
      at(u,v,aboard=false){
       P.ashore(b);const [x,z]=this.p(u,v);P.put(x,z);vista.landAt(player);
       if(aboard){P.ship.deck=null;P.ship.aboard=true;P.ship.course=Math.PI/2;P.ship.speed=0}
       P.ship.sync();this.walk(2,true);
      },
      free(u,v){const [x,z]=this.p(u,v);return islandAt(x,z)===b&&!vista.solid(x,z,1)}
     };
    });
   };
   await open();
   const shot=async name=>{if(process.env.SHOTS)await phone.screenshot({path:process.env.SHOTS+'/'+look+'-'+name+'.png',timeout:90000})};
   const initial=await phone.evaluate(()=>{
    PF.at(0,377,true);PF.eye(Math.PI,.08,true);
    const {L}=PF,solid=(u,v)=>vista.solid(...PF.p(u,v),1);
    const foot=(u,v)=>Play.footAt(...PF.p(u,v))?.name;
    return {offshore:Play.ship.aboard&&!Play.land(),dock:foot(0,177),water:foot(0,210)??null,
     doors:L.doors.map(d=>PF.free(d.u,d.v+2)),box:PF.free(L.box.u,L.box.v+4),
     gates:L.gates.map(g=>[PF.free(g.u,g.v),solid(g.w+4,g.v)]),
     paths:L.posts.map(p=>p.path.every((a,i)=>{
      const b=p.path[(i+1)%p.path.length];
      return Array.from({length:17},(_,j)=>PF.free(a[0]+(b[0]-a[0])*j/16,a[1]+(b[1]-a[1])*j/16)).every(Boolean)
     }))};
   });
   console.log(look,'survey',JSON.stringify(initial));
   assert.deepEqual(initial,{offshore:true,dock:'Bosun',water:null,doors:[true,true],box:true,gates:[[true,true],[true,true]],paths:[true,true,true,true,true]});
   await shot('water');
   await phone.evaluate(()=>{PF.at(0,268,true);Play.ship.course=-PF.s.sign*Math.PI/2;Play.helm.release();Play.helm.setSail(0);PF.eye(Math.PI,0,true)});
   const helm=await phone.evaluate(()=>({active:Play.helmTouch.active(),pad:getComputedStyle($('pad')).display}));
   assert(helm.active&&helm.pad==='none','at sea the walking stick must be replaced by the helm: '+JSON.stringify(helm));
   const cdp=await phone.context().newCDPSession(phone);
   const drag=async run=>{
    const pad=await phone.locator('#pad').boundingBox();assert(pad,'walking stick must return when moored/ashore');
    const cx=pad.x+pad.width/2,cy=pad.y+pad.height/2;
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:cx,y:cy}]});
    const move=height>width?{x:cx+pad.width*.44,y:cy}:{x:cx,y:cy-pad.height*.44};
    await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[move]});
    try{return await run()}finally{await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}
   };
   // The wheel owns steering while at sea. The trim slider opens the canvas;
   // the old pad is not a sailing input. Set a straight approach fixture, then
   // exercise the real mobile trim from fully furled to full canvas.
   const trim=await phone.locator('#helm-trim').boundingBox();assert(trim,'ship trim visible');
   const c={x:trim.x+trim.width/2,y:trim.y+trim.height/2},logical=height>width?trim.width:trim.height;
   const offset=Math.max(0,(logical-54)*.48),point=height>width?{x:c.x+offset,y:c.y,id:4}:{x:c.x,y:c.y-offset,id:4};
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   const sail=await phone.evaluate(()=>{
    const before=PF.loc(),power=Play.helm.sail;
    for(let n=0;n<300&&PF.loc()[1]>208;n++)PF.walk(1);
    PF.walk(0,true);
    return {before,after:PF.loc(),power,aboard:Play.ship.aboard,label:Play.near?.label};
   });
   assert(sail.power>1.8&&sail.before[1]-sail.after[1]>45&&sail.aboard,JSON.stringify(sail));
   console.log(look,'sail',JSON.stringify(sail));
   assert.equal(sail.label,'Drop anchor');
   const act=await phone.locator('#act').boundingBox();
   assert(act);await phone.touchscreen.tap(act.x+act.width/2,act.y+act.height/2);
   assert(await phone.evaluate(()=>!!Play.ship.moor),'new quay did not accept the anchor');
   await phone.evaluate(()=>PF.walk(64,true));
   const landing=await drag(()=>phone.evaluate(()=>{
    const s=Play.ship,{g}=s.moor;
    yaw=Math.atan2(g.x-s.x,s.y-g.y);priorInput=null;
    for(let n=0;n<165&&(s.aboard||s.trip);n++)PF.walk(1);
    PF.walk(0,true);
    return {aboard:s.aboard,trip:!!s.trip,land:Play.land()?.name,loc:PF.loc()};
   }));
   assert(landing.land==='Bosun'&&!landing.aboard&&!landing.trip&&landing.loc[1]>120,JSON.stringify(landing));
   const gate=await drag(()=>phone.evaluate(()=>{
    yaw=Math.PI;priorInput=null;
    for(let n=0;n<195&&PF.loc()[1]>27;n++)PF.walk(1);
    return {loc:PF.loc(),power:Math.hypot(dx,dy)};
   }));
   assert(gate.power>.8&&gate.loc[1]<30&&Math.abs(gate.loc[0])<2,JSON.stringify(gate));
   await phone.evaluate(()=>{PF.eye(Math.PI,.24,false);$('note').classList.remove('on')});
   await shot('court');
   // The ground court crosses the bridge projection. Never accept a
   // completed horizontal route that silently vaulted onto the upper deck.
   for(const sign of [-1,1]){
    await phone.evaluate(sign=>PF.at(0,sign*-24),sign);
    const under=await drag(()=>phone.evaluate(sign=>{
     const start=PF.loc(),base=vista.walkHeight(player.x,player.y);
     let peak=base,raised=false;
     yaw=sign<0?Math.PI:0;priorInput=null;
     for(let n=0;n<115&&PF.loc()[1]*sign<22;n++){
      PF.walk(1);peak=Math.max(peak,vista.walkHeight(player.x,player.y));raised||=!!player.fortressDeck||jumpHeight()>1;
     }
     return {start,end:PF.loc(),base,peak,raised};
    },sign));
    assert(under.end[1]*sign>=22&&under.peak-under.base<3&&!under.raised,JSON.stringify(under));
    console.log(look,'walk under bridge',sign,JSON.stringify(under));
   }
   const roll=await phone.evaluate(()=>{
    PF.at(0,1);
    const floor=vista.height(player.x,player.y);
    const started=Play.rollStart(0,false,[0,-PF.s.sign]);
    let peak=floor,deck=false;
    for(let n=0;n<21;n++){
     PF.walk(1);peak=Math.max(peak,vista.walkHeight(player.x,player.y));deck||=player.fortressDeck;
    }
    return {started,loc:PF.loc(),height:peak-floor,deck};
   });
   assert(roll.started&&roll.loc[1]<-10&&roll.height<2&&!roll.deck,JSON.stringify(roll));
   console.log(look,'roll below the bridge',JSON.stringify(roll));

   // Both descents use the albatross ability and its normal landing logic.
   // The controlled heights isolate the crossing from the long flight to Bosun.
   for(const above of [false,true]){
    await phone.evaluate(()=>{
     PF.at(0,-7);
     Play.save.stray={id:'cloudkeel',rank:3,uses:0};
     PF.walk(4,true);
    });
    const wings=await phone.locator('#copper-action').boundingBox();
    assert(wings,'Wings button is visible');
    const point={x:wings.x+wings.width/2,y:wings.y+wings.height/2};
    const start=Date.now()/1000;
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point],timestamp:start});
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[],timestamp:start+.6});
    const landing=await phone.evaluate(above=>{
     const [x,z]=PF.p(0,-7),ground=Play.ground(x,z),deck=vista.flightDeck(x,z);
     const air=Play.air;
     const launched=air.on&&Play.cloudkeel.form===2;
     air.y=(above?deck:ground)+6;
     air.v=-15;air.dive=true;
     let steps=0;
     for(;steps<180&&air.on;steps++)air.advance(1/30,[0,0]);
     const result={launched,steps,deck:player.fortressDeck,height:vista.walkHeight(x,z)-ground,loc:PF.loc(),guardGround:Play.ground(x,z)-ground};
     Play.save.stray=null;
     return result;
    },above);
    assert(landing.launched&&landing.steps<180&&landing.deck===above&&landing.guardGround===0&&Math.abs(landing.loc[0])<1&&Math.abs(landing.loc[1]+7)<1&&Math.abs(landing.height-(above?145:0))<.01,JSON.stringify(landing));
    console.log(look,above?'albatross lands on deck':'albatross lands under deck',JSON.stringify(landing));
   }
   await phone.evaluate(()=>Play.keep());
   await open();
   const deckReload=await phone.evaluate(()=>({loc:PF.loc(),deck:!!player.fortressDeck,height:vista.walkHeight(player.x,player.y)}));
   assert(Math.abs(deckReload.loc[0])<1&&Math.abs(deckReload.loc[1]+7)<1&&deckReload.deck&&deckReload.height>150,JSON.stringify(deckReload));
   await phone.evaluate(()=>{
    PF.at(0,-7);
    Play.keep();
   });
   await open();
   const groundReload=await phone.evaluate(()=>({loc:PF.loc(),deck:!!player.fortressDeck,height:vista.walkHeight(player.x,player.y)}));
   assert(Math.abs(groundReload.loc[0])<1&&Math.abs(groundReload.loc[1]+7)<1&&!groundReload.deck&&groundReload.height<12,JSON.stringify(groundReload));
   await phone.evaluate(()=>PF.at(0,27));
   const ascent=await drag(()=>phone.evaluate(()=>{
    const out=[];
    for(const [u,v,up=0] of [...PF.L.approach,...PF.L.path.slice(1)]){
     let n=0;
     for(;n<182;n++){
      const [x,z]=PF.loc(),du=u-x,dv=(v-z)*PF.s.sign;
      if(Math.hypot(du,dv)<3)break;
      yaw=Math.atan2(du,-dv);priorInput=null;PF.walk(1);
     }
     const at=PF.loc(),probe=[[-2,0],[0,2],[0,4],[0,5],[-2,1],[0,0]].map(([u,v])=>{
      const to=PF.p(at[0]+u,at[1]+v);
      return [u,v,vista.walkHeight(...to),vista.height(...to),!!player.fortressDeck,vista.blocked(...to),vista.solid(...to,1),vista.fortHit(...to,1),islandAt(...to)?.name];
     });
     out.push({target:[u,v],at,lift:vista.walkHeight(player.x,player.y),up,n,...(n===182?{probe}:{})});
    }
    return out;
   }));
   console.log(look,'road',JSON.stringify(ascent));
   assert(ascent.every(({target,at,n,lift,up})=>n<182&&Math.hypot(target[0]-at[0],target[1]-at[1])<3.2&&Math.abs(lift-up-7)<1.5));
   const checked=await phone.evaluate(()=>{
    const {u,v}=PF.L.reveal;
    const [x,z]=PF.p(u,v);Play.put(x,z);
    const height=vista.walkHeight(x,z);
    const edge=vista.blocked(...PF.p(u,v+13));
    PF.eye(-.47,.91,true);$('note').classList.remove('on');Play.keep();
    return {height,edge};
   });
   assert(checked.height>125&&checked.edge,JSON.stringify(checked));
   await shot('road-reveal');
   await open();
   const restored=await phone.evaluate(()=>({where:PF.loc(),height:vista.walkHeight(player.x,player.y),island:Play.land()?.name}));
   assert(restored.island==='Bosun'&&restored.height>125&&Math.hypot(restored.where[0]-93,restored.where[1]-34)<4,JSON.stringify(restored));
   assert.deepEqual(errors,[]);
   console.log('PASS',look,'sailing, mooring, gangplank, watch plots, both gates, cliff road, edge and reload');
   await phone.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
