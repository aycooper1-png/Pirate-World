const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),layout=require('./marine-hq-layout.js');
const sandbox={console,URLSearchParams,Path2D:class{lineTo(){}closePath(){}},assert,...layout};vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(__dirname+'/seas.js','utf8')+'\n'+
`const b=worlds[HQ.island];assert.equal(b.name,'Copperlight');assert(b.port);
const d=(u,v)=>coastDistance(b,HQ.x+u,HQ.shore+v*HQ.sign);
let dry=0,wet=0,landMin=Infinity,waterMax=-Infinity;
for(let u=-160;u<=160;u+=5)for(let v=-265;v<=-135;v+=5){const k=d(u,v);assert(k>50);landMin=Math.min(k,landMin);dry++}
for(let u=-160;u<=160;u+=5)for(let v=75;v<=300;v+=5){const k=d(u,v);assert(k<-30);waterMax=Math.max(k,waterMax);wet++}
for(let v=-295;v<=-176;v+=1){assert(d(0,v)>50);assert(!navySolid(0,v,.8))}
for(let u=-150;u<=150;u+=.5)assert(navySolid(u,278,0));
for(let v=-80;v<=278;v+=.5)for(const u of [-151,151])assert(navySolid(u,v,0));
assert(d(-151,-90)>0&&d(151,-90)>0);
for(const [u,v,w,len] of piers){for(const a of [-w/2,0,w/2]){assert(d(u+a,v-len/2)>0);assert(d(u+a,v+len/2)<-30)}}
assert(!navySolid(0,180,20));assert(!navySolid(0,320,20));
let sweeps=0;for(const r of [14,20,24,28])for(const u of [-5,0,5]){
 assert(hullPath({u,v:180},{u,v:340},r),'trapped captain can leave');
 assert(!hullPath({u,v:340},{u,v:180},r),'inward unauthorized gate stays closed');
 assert(!hullPath({u:105,v:180},{u:105,v:340},r),'cannot cross sea wall');
 assert(!hullPath({u:0,v:180},{u:175,v:180},r),'cannot cross breakwater');
 assert(!hullPath({u:81,v:175},{u:81,v:80},r),'cannot cross pier');
 assert(hullPath({u,v:295},{u,v:340},r),'stern can clear opening after centre crosses');
 sweeps+=6;
}
assert(keep[4]>Math.max(...towers.map(t=>t[3]))*2.5);
assert(d(keep[0],keep[1])>50);
assert(Math.hypot(HQ.x-b.port.x,HQ.shore-b.port.shore)>2300);
assert(b.sites.every(s=>Math.hypot(HQ.x-s.x,HQ.shore-s.z)>2300));
for(let u=-180;u<=180;u+=10)for(let v=-285;v<=320;v+=10){
 const X=b.x+HQ.x+u,Z=b.y+HQ.shore+v*HQ.sign;
 assert(!worlds.some(o=>o!==b&&Math.abs(X-o.x)<o.w*1.25&&Math.abs(Z-o.y)<o.h*1.25&&coastDistance(o,X-o.x,Z-o.y)>=0));
}
console.log({dry,wet,landMin,waterMax,closedGate:true,continuousSides:true,dryLandGate:true,existingPublicHarborPreserved:true,overlappingIsland:false,sweeps,landmarkHeight:keep[4]});
`,sandbox);
