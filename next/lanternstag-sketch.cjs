const assert = require('node:assert/strict');
const fs = require('node:fs');
const {chromium} = require('playwright');

async function tap(page, name) {
  const box = await page.getByRole('button',{name,exact:true}).boundingBox();
  assert(box, name);
  await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
}

(async ()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try{
    for(const [label,width,height] of [['landscape',844,390],['portrait',390,844]]){
      const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
      const errors=[];
      p.on('pageerror', e=>errors.push(e.message));
      p.on('console', e=>{if(e.type()==='error'&&/WebGLProgram|shader error/i.test(e.text()))errors.push(e.text())});
      await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/lanternstag-sketch.html');
      await p.waitForFunction(()=>window.lanternstagStudy?.info().ready>4);
      const capture=async name=>{
        if(!process.env.SHOTS)return;
        fs.mkdirSync(process.env.SHOTS,{recursive:true});
        const cdp=await p.context().newCDPSession(p);
        const shot=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:85,fromSurface:true});
        fs.writeFileSync(process.env.SHOTS+'/lanternstag-'+label+'-'+name+'.jpg',Buffer.from(shot.data,'base64'));
        await cdp.detach();
      };
      const read=()=>p.evaluate(()=>lanternstagStudy.info());
      assert.deepEqual((await read()).visible,[true,true,true]);
      await capture('compare');
      for(const [index,name] of ['Human','Hybrid','Whole elk'].entries()){
        await tap(p,name);
        await p.waitForFunction(i=>lanternstagStudy.info().visible.every((value,k)=>value===(k===i)),index);
      }
      const [human,hybrid,elk]=await p.evaluate(()=>lanternstagStudy.bounds());
      assert(human.height>3 && human.height<4);
      assert(hybrid.height>human.height+.65&&elk.height>hybrid.height+1.1);
      assert(elk.width>hybrid.width+.6);
      await capture('elk');
      await tap(p,'Stride');
      assert((await read()).stride);
      await tap(p,'Stride');
      assert(!(await read()).stride);
      await tap(p,'Antler catch');
      assert((await read()).catching);
      await p.waitForFunction(()=>!lanternstagStudy.info().catching);
      assert.deepEqual(errors,[]);
      console.log('PASS',label,{heights:[human,hybrid,elk].map(m=>+m.height.toFixed(2)),elkWidth:+elk.width.toFixed(2)});
      await p.close();
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
