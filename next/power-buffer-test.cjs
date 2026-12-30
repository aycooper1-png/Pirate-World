// 110 · source-level actual released-power queue functions; no DOM or GPU assumed.
// node next/power-buffer-test.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||__dirname+'/play/copperflash.js','utf8');
const chunk=(a,b)=>{const x=src.indexOf(a),y=src.indexOf(b,x);assert(x>=0&&y>x);return src.slice(x,y)};
const C=vm.createContext({performance:{now:()=>5000},console});
vm.runInContext(`
let owner={id:'mock'}, land={}, available=true, airCapable=false, jumpTime=0, yaw=0, which=0, atlas=false, book={open:false}, player={x:0,y:0};
const calls=[], P={on:true,save:{hp:10},time:10,land:()=>land,busy:()=>!!P.panel,focus:{manual:null,quick:()=>false,off:()=>false,lift(){this.manual=null},aimed(id,slot,big,fn){const aim=this.manual?.turn;fn();calls.at(-1).aim=aim}}};
const islandAt=()=>land,state=()=>owner,anyOwned=()=>available,C={};
const extra=()=>null;
const actionReady=()=>available&&!P.dodge&&(!jumpTime||airCapable)&&!P.busy()&&!atlas;
const cast=(big,slot,held)=>{calls.push({big,slot,held});return true};
`+chunk(' let button,heldId=',' function point(')+chunk(' const powerRoom=',' // The finger slides')+
`
const press=(slot=0,duration=60,id=7)=>{if(!beginPower(id,slot,5000))return false;release(id,5000+duration);return true};
const test=(f)=>{reset();calls.length=0;P.dodge=false;P.air=null;P.panel=false;P.ship=null;P.save.hp=10;P.time=10;atlas=false;jumpTime=0;airCapable=false;owner={id:'mock'};land={};available=true;yaw=0;f()};
globalThis.suite={test,press,beginPower,release,advancePower,inputReady,reset,calls,P,setJump:v=>jumpTime=v,setAir:v=>airCapable=v,owner:()=>owner,replaceOwner:()=>owner={id:'mock'},changeLand:()=>land={},atlas:v=>atlas=v,setYaw:v=>yaw=v,pending:()=>pendingPower};
`,C);
const s=C.suite;let n=0;
function t(name,fn){s.test(()=>fn(s));n++;console.log('ok '+name)}
t('ground tap immediate',s=>{assert(s.press());assert.equal(s.calls.length,1);assert.equal(s.calls[0].big,false)});
t('roll visible, queue, release exactly once',s=>{s.P.dodge=true;assert(s.inputReady(0));s.press();assert(s.pending());assert.equal(s.calls.length,0);s.advancePower();s.P.dodge=false;s.advancePower();s.advancePower();assert.equal(s.calls.length,1)});
t('ordinary jump preserves hold duration and slot',s=>{s.setJump(1);assert(s.inputReady(1));s.press(1,710);s.setJump(0);s.advancePower();assert.equal(s.calls[0].slot,1);assert.equal(s.calls[0].big,true);assert.equal(s.calls[0].held,.71)});
t('air-capable jump fires immediately',s=>{s.setJump(1);s.setAir(true);s.press(2);assert.equal(s.calls.length,1);assert.equal(s.pending(),null)});
t('second released gesture replaces the first',s=>{s.P.dodge=true;s.press(0);s.press(2,700);s.P.dodge=false;s.advancePower();assert.equal(s.calls.length,1);assert.equal(s.calls[0].slot,2)});
t('new press cancels old queue even before release',s=>{s.P.dodge=true;s.press();assert(s.beginPower(8,1,5000));s.P.dodge=false;s.advancePower();assert.equal(s.calls.length,0);s.release(8,5070);assert.equal(s.calls.length,1)});
t('expiry never casts later',s=>{s.P.dodge=true;s.press();s.P.time+=1.06;s.P.dodge=false;s.advancePower();assert.equal(s.calls.length,0);assert.equal(s.pending(),null)});
for(const [name,change] of [['save replacement',s=>s.replaceOwner()],['island transition',s=>s.changeLand()],['modal',s=>s.P.panel=true],['defeat',s=>s.P.save.hp=0],['atlas',s=>s.atlas(true)],['blur/reset',s=>s.reset()],['ship',s=>s.P.ship={aboard:true}]])t(name+' cancels queued gesture',s=>{s.P.dodge=true;s.press();change(s);s.P.dodge=false;s.advancePower();assert.equal(s.calls.length,0);assert.equal(s.pending(),null)});
t('manual aim remains world-relative across camera turning',s=>{s.P.dodge=true;s.beginPower(7,1,5000);s.P.focus.manual={turn:.45,far:.5};s.release(7,5080);s.setYaw(.2);s.P.dodge=false;s.advancePower();assert(Math.abs(s.calls[0].aim-.25)<1e-9);assert.equal(s.P.focus.manual,null)});
console.log(n+' source queue checks passed');
