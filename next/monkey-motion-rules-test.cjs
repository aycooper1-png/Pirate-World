const assert=require('node:assert/strict');const {installMotionAttribution}=require('./monkey-motion-rules.cjs');installMotionAttribution();const from={x:100,z:300},to={x:123.119,z:300};const a={from,to,elapsed:.233333,moved:true,hops:1,count:3,reach:24,target:true,targetSize:1};
assert(monkeyDuskHop(a,from,to));assert(monkeyDuskFrame([{from,to}],from,to));
for(const bad of [{moved:false},{elapsed:.20},{elapsed:.26},{hops:3},{reach:100},{count:5},{target:false},{to:{x:130,z:300}},{from:{x:110,z:300}},{to:{x:NaN,z:300}}])assert(!monkeyDuskHop({...a,...bad},from,to),JSON.stringify(bad));
assert(!monkeyDuskHop(a,from,{x:120,z:300}));assert(!monkeyDuskHop(a,{x:95,z:300},to));assert(!monkeyDuskFrame([],from,to));assert(!monkeyDuskFrame([{from,to},{from,to}],from,to));assert(!monkeyDuskFrame([{from,to}],from,{x:127,z:300}));assert(!monkeyDuskFrame([{from,to}],{x:97,z:300},to));
assert(monkeyDuskHop({...a,hops:0,count:1,reach:18,target:false,to:{x:111.16,z:300}},from,{x:111.16,z:300}));
console.log('Duskpool exact hop attribution and 16 adversarial frame/route exclusions PASS');
