#!/usr/bin/env node
// 108 · reproducible control metrics for the joined head.
// Run from next/ after serving it, for example:
//   CHROME=/path/to/chromium node control-metrics.cjs
// The script records measurements; it never calls GitHub and never edits a save.
const {chromium}=require('playwright');

const root=process.env.PW_URL||'http://localhost:8765/';
const chrome=process.env.CHROME;
if(!chrome) throw new Error('Set CHROME to a runnable Chromium executable.');
const looks=[['painted',844,390],['painted',390,844],['real',844,390],['real',390,844]];
const wait=ms=>new Promise(r=>setTimeout(r,ms));

(async()=>{
  const browser=await chromium.launch({executablePath:chrome,args:['--no-sandbox','--enable-unsafe-swiftshader']});
  const out=[];
  try{
    for(const [look,width,height] of looks){
      const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.addInitScript(()=>{
        localStorage.setItem('pirate-next.play.v1',JSON.stringify({
          v:1,name:'Metrics',strands:20,reached:{Petalwind:1},
          tales:{Petalwind:{i:3,flags:{}}}
        }));
      });
      await page.goto(root+'?look='+look,{waitUntil:'load'});
      const row=await page.evaluate(()=>{
        frame(12000);
        Play.ui.close(); Play.panel=false; Play.talking=false;
        yaw=0; pitch=.215; eyes=true;
        const P=Play, advance=(n=1)=>{
          for(let i=0;i<n;i++){const t=12000+i*20;step(.02,t);P.tick(.02,t)}
        };
        const clear=()=>{P.cutlassCancel?.();P.clearFoes?.();P.wait=0;P.dodge=null;P.safe=0};
        const foe=(x,z)=>P.spawn('puppet',x,z,{born:2,hp:8,rot:0,size:1.1,state:'wind',wind:.7,w:.7});
        const poseKey=()=>{const q=P.cutlassPose?.();return q?String(q.index)+':'+String(q.phase):''};
        const cut=(x,z)=>{
          clear(); const f=foe(player.x+x,player.y+z);
          P.cutlassPress?.(); let first=null;
          for(let i=0;i<80;i++){advance();if(first===null&&poseKey())first=(i+1)*20}
          P.cutlassRelease?.(); advance(30);
          return {damage:8-f.hp,firstReactionMs:first,foeHp:f.hp};
        };
        const controls=[...document.querySelectorAll('button')].filter(b=>!b.hidden).map(b=>({
          id:b.id,label:b.getAttribute('aria-label')||b.textContent.trim()
        }));
        const start=performance.now(), accepted=!!P.cutlassPress?.();
        let first=null;
        for(let i=0;i<80;i++){advance();if(first===null&&poseKey())first=performance.now()-start}
        const during=[];
        for(let i=0;i<12;i++)during.push(!!P.cutlassPress?.());
        P.cutlassRelease?.();
        let recoveryMs=null;
        for(let i=0;i<120;i++){advance();if(recoveryMs===null&&!P.cutlassActive?.()&&!P.dodge&&!P.wait)recoveryMs=(i+1)*20}
        const overlap=[];
        const visible=[...document.querySelectorAll('button')].filter(b=>!b.hidden&&b.getBoundingClientRect().width);
        for(let i=0;i<visible.length;i++)for(let j=i+1;j<visible.length;j++){
          const a=visible[i].getBoundingClientRect(),b=visible[j].getBoundingClientRect();
          if(a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)
            overlap.push([visible[i].id,visible[j].id]);
        }
        return {
          controls,pressAccepted:accepted,firstReactionMs:first,
          lostPresses:during.filter(v=>!v).length,
          recoveryMs,front:cut(0,-5),side:cut(5,-5),rear:cut(0,5),
          visibleButtonOverlaps:overlap,
          camera:'visual evidence required'
        };
      });
      out.push({look,width,height,...row,pageErrors:errors});
      await page.close();
    }
  }finally{await browser.close()}
  console.log(JSON.stringify(out,null,2));
})().catch(e=>{console.error(e.stack||e);process.exitCode=1});
