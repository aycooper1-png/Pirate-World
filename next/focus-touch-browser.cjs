const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME,
    args: ['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  try {
    for (const [look,width,height] of [['painted',844,390],['real',390,844]]) {
      const p = await browser.newPage({ viewport:{width,height},isMobile:true,hasTouch:true });
      const errors = [];
      p.on('pageerror',e=>errors.push(e.message));
      await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
      await p.goto(`http://127.0.0.1:${process.env.PORT || 8765}/?test&look=${look}`);
      await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista);
      await p.evaluate(()=>{
        const P=Play,b=P.isle('Test Island'),s=b.sites.find(o=>o.kind==='castle');
        let t=24000;
        P.fade=f=>f();
        window.F=(n=1)=>{for(let i=0;i<n;i++){t+=33.4;step(1/30,t);P.tick(1/30,t)}};
        window.seed=id=>{
          P.testing.take(id);P.focus.release();P.foes=[];P.shots=[];P.tale.leave();
          P.panel=P.talking=false;$('tip').hidden=true;P.safe=99;P.save.hp=P.hearts();
          P.put(b.x+s.x,b.y+s.z+117);vista.landAt(player);
          yaw=0;pitch=.25;dir=-Math.PI/2;held.clear();F(45);
          P.cutlassBalance=100;P.near=null;
          window.a=P.spawn('duelist',P.me().x-5,P.me().z-17,{hp:60,state:'rest',t:99,born:1});
          window.boss=P.spawn('cutter',P.me().x+5,P.me().z-20,{hp:60,state:'rest',t:99,born:1});
          F(2);
        };
        seed('emberwake');
      });
      const cdp = await p.context().newCDPSession(p);
      const box = async id=>{
        const r=await p.locator('#'+id).boundingBox();assert(r,id);
        assert(r.x>=0&&r.y>=0&&r.x+r.width<=width&&r.y+r.height<=height,id+' outside the screen');
        return {x:r.x+r.width/2,y:r.y+r.height/2,id:1};
      };
      let t0=0;
      const send = async (type,pt,delayMs)=>{
        if(type==='touchStart')t0=Date.now()/1000;
        return cdp.send('Input.dispatchTouchEvent',{type,timestamp:delayMs===undefined?Date.now()/1000:t0+delayMs/1000,touchPoints:pt?[pt]:[]});
      };
      const tap=async id=>{const q=await box(id);await send('touchStart',q);await send('touchEnd');};
      const lock=()=>p.evaluate(()=>Play.focus.lock?.id??null);
      await tap('lock');
      const initial=await lock();assert(initial,'tap lock');
      await tap('lock');
      const next=await lock();assert(next&&next!==initial,'cycle lock');
      const q=await box('lock');await send('touchStart',q);await p.waitForTimeout(435);
      await p.evaluate(()=>F(1));await send('touchEnd');assert.equal(await lock(),null,'hold lock clear');
      await p.evaluate(()=>seed('emberwake'));
      const action=await box('copper-action');
      await send('touchStart',action);
      const moved={...action,x:action.x+55<width?action.x+55:action.x-55};
      // Model a 58 ms finger movement whose event reaches a busy browser late.
      await p.waitForTimeout(480);
      await send('touchMove',moved,58);
      const quickDrag=await p.evaluate(()=>({kind:Play.focus.manual?.shape[0],quick:Play.focus.quick()}));
      assert.equal(quickDrag.kind,'line',look+' immediate drag '+JSON.stringify(quickDrag));
      await send('touchMove',action);
      await p.waitForFunction(()=>Play.focus.off(),{},{timeout:4000,polling:50}); // a move can arrive a frame later
      await send('touchEnd');
      const canceled=await p.evaluate(()=>({balance:Play.cutlassBalance,manual:Play.focus.manual}));
      assert.deepEqual(canceled,{balance:100,manual:null});
      await send('touchStart',action);await send('touchMove',moved);
      assert(await p.evaluate(()=>Boolean(Play.focus.manual)));
      await send('touchCancel');
      const system=await p.evaluate(()=>({balance:Play.cutlassBalance,manual:Play.focus.manual}));
      assert.deepEqual(system,{balance:100,manual:null});
      await tap('lock');
      const target=await lock();assert(target);
      await tap('copper-action');
      const spent=100-await p.evaluate(()=>Play.cutlassBalance);
      assert(spent>0&&spent<40,'one tap debited balance once');
      await p.evaluate(()=>F(60));
      const hit=await p.evaluate(target=>({balance:Play.cutlassBalance,hp:Play.foes.find(f=>f.id===target)?.hp}),target);
      assert(hit.hp<60,'locked cast connected '+JSON.stringify(hit));
      assert.deepEqual(errors,[]);
      console.log(look,JSON.stringify({initial,next,canceled,system,spent,hit,errors}));
      await p.close();
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
