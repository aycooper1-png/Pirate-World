// 095 · A shared, bounded lazy cache for sculpt bodies and their tinted skins.
// Each lease pins its body and skin until the owner goes away, including pending loads.
// If the budget is occupied by live/pending entries, keep the procedural fallback.
export const MiB=1024*1024;
export const SCULPT_PHONE_LIMITS=Object.freeze({bodies:10,skins:16,bytes:96*MiB});
// Conservative estimates: decoded RGBA for source colour, normal, optional mask;
// uploaded RGBA + mipmaps for colour and normal; model buffers and their derived
// piece/fit buffers (CPU+GPU); tint canvas and uploaded mip chain for each skin.
export function sculptEstimate({width=1024,height=width,points=16000,corners=54000,worn=true}={}){
 for(const x of [width,height,points,corners])if(!Number.isSafeInteger(x)||x<=0)throw Error('bad sculpt estimate');
 const pixels=width*height;
 return {bodyBytes:Math.ceil(pixels*(4*(worn?3:2)+2*4*4/3)+64*points+8*corners),
  skinBytes:Math.ceil((worn?pixels*(4+4*4/3):0)+16384)};
}
export class SculptBudget{
 constructor(limits=SCULPT_PHONE_LIMITS){
  this.limits={...limits};for(const k of ['bodies','skins','bytes'])if(!Number.isSafeInteger(this.limits[k])||this.limits[k]<=0)throw Error('bad limit');
  this.bodies=new Map();this.skins=new Map();this.clock=0;this.bytes=0;
 }
 stats(){return {bodies:this.bodies.size,skins:this.skins.size,bytes:this.bytes,active:[...this.skins.values()].reduce((n,s)=>n+s.refs,0),pending:[...this.skins.values()].filter(s=>s.pending).length}}
 // Oldest unused first. Never dispose a shared resource while any lease,
 // including an in-flight request, can still reference it.
 dropSkin(s){
  if(s.pending||s.refs)return false;
  this.skins.delete(s.key);s.body.skins.delete(s);this.bytes-=s.bytes;
  if(s.value!=null)s.dispose(s.value);return true;
 }
 dropBody(b){
  if(b.pending||[...b.skins].some(s=>s.pending||s.refs))return false;
  for(const s of [...b.skins])this.dropSkin(s);
  this.bodies.delete(b.key);this.bytes-=b.bytes;if(b.value!=null)b.dispose(b.value);return true;
 }
 admit(body,skin,bodyBytes,skinBytes){
  const needBody=body?0:1,needSkin=skin?0:1,needBytes=(body?0:bodyBytes)+(skin?0:skinBytes),L=this.limits;
  if(needBytes>L.bytes)return false;
  while(this.bodies.size+needBody>L.bodies||this.skins.size+needSkin>L.skins||this.bytes+needBytes>L.bytes){
   const idleBody=[...this.bodies.values()].filter(b=>b!==body&&!b.pending&&[...b.skins].every(s=>!s.pending&&!s.refs)).sort((a,b)=>a.used-b.used)[0];
   const idleSkin=[...this.skins.values()].filter(s=>s!==skin&&!s.pending&&!s.refs).sort((a,b)=>a.used-b.used)[0];
   if(this.bodies.size+needBody>L.bodies){if(!idleBody)return false;this.dropBody(idleBody)}
   else if(idleSkin)this.dropSkin(idleSkin);
   else if(idleBody)this.dropBody(idleBody);
   else return false;
  }
  return true;
 }
 // Keys must include asset version/base and all appearance fields respectively.
 // All callers for one key share the same loader/disposer; disposeSkin must not
 // dispose textures owned by body; disposeBody clears derived fit/cut caches too.
 acquire({bodyKey,skinKey,bodyBytes,skinBytes,loadBody,loadSkin,disposeBody,disposeSkin}){
  if(!Number.isSafeInteger(bodyBytes)||bodyBytes<=0||!Number.isSafeInteger(skinBytes)||skinBytes<=0)throw Error('bad asset cost');
  const key=JSON.stringify([bodyKey,skinKey]);let b=this.bodies.get(bodyKey),s=this.skins.get(key);
  if(!this.admit(b,s,bodyBytes,skinBytes))return null;
  if(!b){
   b={key:bodyKey,bytes:bodyBytes,used:++this.clock,pending:true,skins:new Set(),value:null,dispose:disposeBody};
   this.bodies.set(bodyKey,b);this.bytes+=bodyBytes;
   b.ready=Promise.resolve().then(loadBody).then(v=>{if(v==null)throw Error('body missing');b.value=v;return v}).finally(()=>{b.pending=false;b.used=++this.clock});
  }
  if(!s){
   s={key,body:b,bytes:skinBytes,used:++this.clock,refs:0,pending:true,value:null,dispose:disposeSkin};
   this.skins.set(key,s);b.skins.add(s);this.bytes+=skinBytes;
   const entry=s,owner=b;
   s.ready=b.ready.then(loadSkin).then(v=>{if(v==null)throw Error('skin missing');entry.value=v;return v}).catch(()=>null).finally(()=>{
    entry.pending=false;entry.used=owner.used=++this.clock;
    if(entry.value==null&&!entry.refs)this.dropSkin(entry);
    if(owner.value==null&&!owner.pending&&!owner.skins.size)this.dropBody(owner);
   });
  }
  s.refs++;s.used=b.used=++this.clock;let released=false;
  const release=()=>{
   if(released)return;released=true;s.refs--;s.used=b.used=++this.clock;
   if(!s.pending&&s.value==null&&!s.refs)this.dropSkin(s);
   if(!b.pending&&b.value==null&&!b.skins.size)this.dropBody(b);
  };
  return {ready:s.ready.then(v=>{if(v==null){release();return null}return released?null:{body:b.value,skin:v}}),release};
 }
 // Low-memory signal: drop unused entries, retaining ones on screen/in transit.
 trim(){for(const s of [...this.skins.values()])this.dropSkin(s);for(const b of [...this.bodies.values()])this.dropBody(b);return this.stats()}
}
