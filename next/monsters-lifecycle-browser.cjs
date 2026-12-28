const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const origin='http://127.0.0.1:'+(process.env.PORT||8765);
const saveKey='pirate-next.play.v1';

(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('console',m=>{if(/unknown actor|THREE.*(error|shader)/i.test(m.text()))errors.push(m.text())});
   await page.addInitScript(saveKey=>{
    requestAnimationFrame=()=>0;
    if(!localStorage.getItem(saveKey))localStorage.setItem(saveKey,JSON.stringify({v:1,name:'Ari',coins:80,hp:5,hull:6,chapter:99,flags:{over:1},shown:{wakes:1}}));
   },saveKey);
   async function open(){
    await page.goto(origin+'/?voyage=adventure&look='+look);
    await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&Play.monsters);
    await page.evaluate(()=>{
     const P=Play;let tm=20000;
     P.panel=P.talking=P.fading=false;$('tip').hidden=true;
     window.tickSea=n=>{for(let i=0;i<n;i++)P.tick(1/30,tm+=33.4)};
     window.shiftTo=(x,z)=>{P.put(x,z);P.ship.sync()};
     window.inWater=()=>{
      const b=P.isle('Petalwind'),x=b.x,z=b.y+b.h*1.25+2200;
      shiftTo(x,z);P.sea.clear();P.tale.leave();P.panel=P.talking=P.fading=false;
      if(P.land())throw Error('Sea fixture landed on an island');
      return {x,z};
     };
     window.clean=()=>{
      return {enemies:P.sea.list().length,arm:P.sea.list().filter(e=>e.owner).length,
       storm:P.sea.storm,swell:P.sea.swell||0,view:P.monsters.view,drag:P.sea.drag||0,
       still:P.busy(),land:P.land()?.name??null};
     };
     window.toShore=name=>{const q=P.shore(P.isle(name));shiftTo(q.x,q.y);P.panel=P.talking=P.fading=false;tickSea(1)};
    });
   }
   await open();
   const i=await page.evaluate(()=>{
    const P=Play,A=P.sea;
    const m=inWater();
    A.add('stormturtle',m.x+52,m.z-100);
    tickSea(48);
    const atSea=clean();
    shiftTo(m.x+1140,m.z+420);tickSea(1);
    const outOfRange=clean();
    toShore('Petalwind');
    return {atSea,outOfRange,land:clean()};
   });
   const realFall=await page.evaluate(async()=>{
    const P=Play,A=P.sea,m=inWater();
    A.add('arms',m.x+10,m.z-75);
    tickSea(115);
    const pre=clean(), before=P.save.falls;
    P.save.hull=.25;P.safe=0;A.hurt(3,'A direct hit.');
    const during={falls:P.save.falls-before,fading:P.fading};
    await new Promise(r=>setTimeout(r,660));
    return {pre,during,after:clean(),coins:P.save.coins,hull:P.save.hull};
   });
   await page.evaluate(()=>{
    const P=Play,m=inWater();
    P.sea.add('leviathan',m.x+50,m.z-150);tickSea(30);
    if(!P.sea.list().length||P.sea.storm<=0)throw Error('Reload fixture was not fighting');
    P.save.coins=123;P.save.hp=4;P.keep();
   });
   const stored=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),saveKey);
   await page.reload();
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.monsters);
   const reload=await page.evaluate(()=>{
    const P=Play;return {coins:P.save.coins,hp:P.save.hp,pos:P.save.pos,atSea:!P.land(),enemies:P.sea.list().length,storm:P.sea.storm,view:P.monsters.view};
   });

   await open();
   const quest=await page.evaluate(()=>{
    const P=Play,A=P.sea,name='Lantern Shell',b=P.isle(name),spec=P.tales[name];
    const slot=spec.steps.findIndex(s=>s.do==='sink'&&s.foe==='arms'),def=spec.steps[slot];
    P.save.tales[name]={i:slot,flags:{}};P.save.reached[name]=1;
    toShore(name);
    if(P.tale.now?.def?.boss!==def.boss)throw Error('Story did not start its original sink step');
    const point=P.at(def.at,b);
    shiftTo(point.x,point.z);tickSea(115);
    const first=A.list().find(e=>e.boss===def.boss);
    if(!first||first.mode!=='grip')throw Error('Story did not reach grip');
    const count=()=>A.list().filter(e=>e.owner===first).length;
    const spawned=count();
    first.hp-=2;
    toShore(name);
    const heldAtShore=count();
    shiftTo(point.x,point.z);tickSea(2);
    const resumed={total:A.list().filter(e=>e.boss===def.boss).length,phase:first.mode,hp:first.hp,arms:count()};
    toShore('Petalwind');
    const abandoned=A.list().some(e=>e===first||e.owner===first);
    const step=P.save.tales[name].i;
    toShore(name);
    shiftTo(point.x,point.z);
    P.save.gear.cannon=3;
    const before=P.save.sunk;
    let reachedBody=false;
    for(let i=0;i<2200&&P.save.tales[name].i===slot;i++){
     P.safe=2;
     tickSea(1);
     const target=A.list().find(e=>e.boss===def.boss);
     if(target?.mode==='up')reachedBody=true;
     if(i%5===0&&A.canFire())A.fire();
    }
    const finished={reachedBody,kills:P.save.sunk-before,step:P.save.tales[name].i,arms:A.list().filter(e=>e.owner?.boss===def.boss).length};
    return {name:def.boss,spawned,heldAtShore,resumed,abandoned,step,slot,finished};
   });
   console.log(look,JSON.stringify({storm:i,realFall,reload,quest,errors}));
   for(const [name,ok] of Object.entries({
    weather:i.atSea.storm>0&&i.outOfRange.enemies===0&&i.outOfRange.storm>0&&i.land.land==='Petalwind'&&i.land.storm===0&&i.land.swell===0&&i.land.view===1,
    defeat:realFall.pre.arm===4&&realFall.during.falls===1&&realFall.during.fading&&realFall.after.enemies===0&&realFall.after.view===1&&realFall.after.land==='Petalwind'&&realFall.hull>0,
    reload:stored.coins===123&&reload.atSea&&reload.coins===123&&reload.hp===4&&JSON.stringify(reload.pos)===JSON.stringify(stored.pos)&&reload.enemies===0&&reload.storm===0&&reload.view===1,
    story:quest.spawned===4&&quest.heldAtShore===quest.spawned&&quest.resumed.total===1&&quest.resumed.phase==='grip'&&quest.resumed.arms===quest.spawned&&!quest.abandoned&&quest.step===quest.slot&&quest.finished.reachedBody&&quest.finished.kills===1&&quest.finished.step===quest.slot+1&&!quest.finished.arms
   }))assert(ok,name+' '+look);
   assert.deepEqual(errors,[]);
   await page.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
