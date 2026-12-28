import assert from 'node:assert/strict';
import {changeBeat,changeDuration} from './play/crownback-change-art.mjs';
assert(changeDuration<=1);
for(const [a,b] of [[0,1],[1,0],[1,2],[2,1]]){
 let prev=null;
 for(let i=0;i<=100;i++){
  const s=changeBeat(i/100,a,b);
  for(const key of ['p','u','core','shoulders','arms','haunch','face','gather','crest','dust'])assert(s[key]>=0&&s[key]<=1&&Number.isFinite(s[key]));
  if(prev)assert(a<b?s.core>=prev.core-1e-9:s.core<=prev.core+1e-9);
  prev=s;
 }
 assert.equal(changeBeat(0,a,b).dust,0);assert.equal(changeBeat(1,a,b).dust,0);
}
const peak=changeBeat(.55,0,1);assert(peak.core>peak.shoulders&&peak.shoulders>peak.arms&&peak.arms>peak.face);
assert.throws(()=>changeBeat(.5,0,2));console.log('404 finite, monotonic transformation timing samples; staged growth and terminal dust checks pass');
