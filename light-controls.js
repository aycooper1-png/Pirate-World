// 039 instrumentation: opt-in comparisons, no new render passes. Only switches
// for existing effects are supported here; more are added when their shaders land.
export const LIGHT_FEATURES=['ao','bloom','shadows','roughness','wetness','softao','steady','transmission'];
const MATTER=['roughness','wetness'];
export function lightSelection(query=''){
 const q=new URLSearchParams(query),alt=q.get('effects'),legacy=q.get('light');
 // The existing scenic links use light=night/sunset (and daylight as default).
 const raw=alt!==null?alt:['night','sunset','day','noon','dawn','morning'].includes(legacy?.trim().toLowerCase())?null:legacy;
 if(raw===null||!raw.trim())return {explicit:false,enabled:[],unavailable:[]};
 const names=[...new Set(raw.toLowerCase().split(',').map(s=>s.trim()).filter(Boolean))];
 if(names.includes('all'))return {explicit:true,enabled:[...LIGHT_FEATURES],unavailable:names.filter(n=>!['all','none','base',...LIGHT_FEATURES].includes(n))};
 return {explicit:true,base:names.includes('base'),enabled:LIGHT_FEATURES.filter(n=>names.includes(n)),unavailable:names.filter(n=>!['none','base',...LIGHT_FEATURES].includes(n))};
}
export function lightState(selection,mode,real){
 // Default rich presets now use reviewed material terms and 039c light.
 // Explicit lists still isolate exactly the requested effects; Lite keeps old costs.
 const normal=!selection.explicit||selection.base,rich=mode!=='lite',requested=n=>selection.enabled.includes(n);
 return Object.fromEntries(LIGHT_FEATURES.map(n=>[n,
   MATTER.includes(n)||n==='softao'?real&&(requested(n)||normal&&rich):
   n==='steady'||n==='transmission'||n==='shadows'?requested(n)||normal&&rich:
   requested(n)||normal&&(!real||rich)]));
}
export function createLightControls(query='',real=false){
 const selection=lightSelection(query),ao={value:1},bloom={value:1},roughness={value:0},wetness={value:0},rain={value:0},detail={value:1};
 const softao={value:0},transmission={value:0};
 const compiled=real&&(!selection.explicit||selection.base||MATTER.some(n=>selection.enabled.includes(n)));
 let state;
 const setMode=mode=>{state=lightState(selection,mode,real);ao.value=+state.ao;bloom.value=+state.bloom;roughness.value=+state.roughness;softao.value=+state.softao;transmission.value=+state.transmission;wetness.value=+state.wetness;detail.value=mode==='lite'?0:1;return state};
 setMode('balanced');
 return {selection,ao,bloom,roughness,wetness,rain,detail,softao,transmission,compiled,setMode,get state(){return state}};
}
export class FrameStats{
 constructor(cap=120){this.cap=cap;this.values=new Float64Array(cap);this.reset()}
 reset(){this.count=0;this.cursor=0;this.previous=null}
 record(now){
  if(!Number.isFinite(now))return;
  const last=this.previous;this.previous=now;
  if(last===null)return;
  const dt=now-last;
  if(dt<=0||dt>2000){this.reset();this.previous=now;return}
  this.values[this.cursor]=dt;this.cursor=(this.cursor+1)%this.cap;this.count=Math.min(this.count+1,this.cap);
 }
 summary(){
  if(!this.count)return {count:0,median:null,worst:null};
  const sorted=Array.from(this.values.subarray(0,this.count)).sort((a,b)=>a-b),m=this.count>>1;
  return {count:this.count,median:this.count%2?sorted[m]:(sorted[m-1]+sorted[m])/2,worst:sorted[this.count-1]}
 }
}
// The frame interval includes the browser's CPU/GPU pacing, not a GPU timer.
// Drawing counters are Three's most recent scene+post render, not unique mesh triangles.
export function createSpeedMeter(query,renderer,real,controls,mode){
 if(!new URLSearchParams(query).has('speed'))return null;
 const stats=new FrameStats(),el=document.createElement('div');
 el.id='speed-meter';el.setAttribute('aria-label','Graphics performance diagnostic');
 const style=document.createElement('style');
 style.textContent='#speed-meter{display:none;position:absolute;left:var(--edge,10px);top:calc(var(--top,12px) + 90px);z-index:5;pointer-events:none;white-space:pre-line;overflow-wrap:anywhere;color:#f7f9ff;background:#10212dba;border:1px solid #9ab4c3;border-radius:7px;padding:4px 6px;text-align:left;font:10px/1.25 ui-monospace,monospace;max-width:min(45vw,316px)}body.vista:not(.atlas):not(.talking) #speed-meter{display:block}';
 document.head.append(style);document.body.append(el);
 let lastUpdate=-Infinity,priorMode='',priorSize='';
 const reset=()=>{stats.reset();lastUpdate=-Infinity};
 document.addEventListener('visibilitychange',reset);
 const observer=new MutationObserver(reset);
 observer.observe(document.body,{attributes:true,attributeFilter:['class']});
 return {
  sample(now){
   const active=mode(),size=renderer.domElement.width+'×'+renderer.domElement.height;
   if(active!==priorMode||size!==priorSize){reset();priorMode=active;priorSize=size}
   stats.record(now);
   if(now-lastUpdate<500)return;
   lastUpdate=now;
   // Sit below live health, Balance and tale meter; none of the bottom touch
   // controls can be overlapped, even in the shortest phone orientation.
   const live=['heart','balance','meter'].map(id=>document.getElementById(id)).filter(h=>h&&!h.hidden&&h.getClientRects().length);
   const bottom=Math.max(0,...live.map(h=>h.getBoundingClientRect().bottom));
   if(bottom>0)el.style.top=(Math.ceil(bottom)+6)+'px';
   const {count,median,worst}=stats.summary(),fmt=x=>x===null?'—':x.toFixed(1);
   const {triangles,calls}=renderer.info.render,st=controls.state;
   el.textContent=(real?'Realistic':'Painted')+' · '+active+' · '+size+'\n'+
    'Frame '+fmt(median)+' ms med · '+fmt(worst)+' worst ('+count+')\n'+
    triangles.toLocaleString('en-US')+' tris · '+calls+' draws\n'+
    LIGHT_FEATURES.map(n=>n+' '+(st[n]?'on':'off')).join(' · ')+
    (controls.selection.unavailable.length?'\nNot wired: '+controls.selection.unavailable.join(', '):'');
  },
  reset,stats
 }
}

