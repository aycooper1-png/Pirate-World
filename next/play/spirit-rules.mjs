// 098 — pure Spirit rules. No DOM, random, time, world or save I/O.
export const names=Object.freeze(['Asleep','Novice','Adept','Advanced','Master','Transcendent']);
export const sides=Object.freeze(['listen','hold','press']);
export const tier=n=>Math.max(0,Math.min(5,Math.floor(Number.isFinite(+n)?+n:0)));
const old=n=>[6,22,60].filter(x=>+n>=x).length;
export function migrate(save){
 let k=save.keel;
 if(!k||typeof k!=='object'||Array.isArray(k))k={};
 if(k.v!==2){
  const l=old(k.listen),h=old(k.hold),p=old(k.press),whole=l===3&&h===3&&p===3;
  k={v:2,listen:whole?5:[0,2,3,4][l],hold:whole?5:[0,2,3,4][h],press:whole?5:[0,1,3,5][p],
   ...(l===3&&!whole?{legacyForesee:true}:{})};
 }
 for(const s of sides)k[s]=tier(k[s]);
 delete k.carry;delete k.let;
 return save.keel=k;
}
export const grown=s=>s.strands>=15||(s.arc?.ch||0)>=3||s.chapter>90&&s.strands>=8;
export const late=s=>s.strands>=25||(s.arc?.ch||0)>=6||s.chapter>90&&s.strands>=15;
export function of(f){
 const explicit=f?.spiritTiers;
 if(explicit&&typeof explicit==='object')return Object.fromEntries(sides.map(k=>[k,tier(explicit[k])]));
 const id=String(f?.kind||'')+' '+String(f?.boss||f?.name||'');
 let n=0;
 if(/taxis|great captain|aurelian voss|the fifth great captain|the year|whole congregation/i.test(id))n=5;
 else if(/unlit|captain sorrel dace|captain voss|one who stayed|the ringer/i.test(id))n=4;
 else if(/bracken|commodore|warden|officer|sergeant|night inspector/i.test(id)||f?.rank>=2)n=3;
 else if(/stoop/i.test(id))n=1;
 else if(f?.boss)n=2;
 else if(f?.spirit===true)n=2;
 return {listen:n,hold:n,press:n===5?5:n>=3?n-1:0};
}
export const best=f=>Math.max(...sides.map(s=>of(f)[s]));
// Same tier cancels the exceptional effect; one higher gets it at an extra
// balance cost. A lower tier never pierces the stronger Spirit, but normal
// physical attacks are still governed by ordinary combat.
export const contest=(a,b)=>a>b?{wins:true,cost:b>0&&a-b===1?8:0}: {wins:false,cost:0};
export const heavy=i=>i===4;
export const reach=(d,i)=>d>=4&&heavy(i)?3:0;
export function iron(d,i,other=0,balance=100){
 const c=contest(d,other),eligible=d>=3||d>=2&&heavy(i);
 const cost=(d===3?4:0)+c.cost;
 return {on:eligible&&c.wins&&balance>=cost,cost:eligible&&c.wins&&balance>=cost?cost:0,bonus:d?1+[0,.08,.12,.16,.22,.30][d]:1,pierce:d===5&&eligible&&c.wins&&balance>=cost};
}
export function crown(d,f){
 if(!f||f.hp<=0||f.hidden||f.asleep||f.friendly||f.ally||f.neutral||f.state==='under'||f.fear>0)return 'none';
 const b=best(f),weak=!f.boss&&(f.max<=3||f.max<=6&&f.hp<=f.max*.6);
 if(d===1)return weak&&b===0?'hesitate':'none';
 if(d>=2&&d-b>=2&&weak)return 'drop';
 if(d>=4&&d>b)return 'falter';
 if(d>=4&&d===b)return 'clash';
 return 'none';
}
export const radius=d=>[0,16,27,48,56,60][tier(d)];
export const blockRest=d=>[Infinity,14,12,10,8,6][tier(d)];
export const defense=d=>[1,.9,.86,.82,.78,.74][tier(d)];
export const newFight=()=>({dodge:false,stand:false,strong:false,near:false,won:false,beaten:[],protect:false});
// Evidence is committed only after the fight ends, never on each repeated action.
export function rising(save,e){
 const k=migrate(save);
 if(!e.won||!save.hp||save.hp<=0)return null;
 const candidates=sides.filter(s=>{
  const n=k[s];if(n===5||s==='press'&&!grown(save))return false;
  switch(n){
   case 0:return s==='listen'?e.dodge:s==='hold'?e.stand:e.strong;
   case 1:return e.near;
   case 2:return e.beaten.some(f=>of(f)[s]>n);
   case 3:return e.protect||e.beaten.some(f=>f.boss||f.rank>=2||best(f)>=3);
   case 4:return grown(save)&&late(save)&&e.strong&&e.beaten.some(f=>best(f)>=5);
  }
 });
 // Prefer Sense's first two milestones, then spread growth rather than
 // granting every eligible side from the same victory.
 candidates.sort((a,b)=>(a==='listen'&&k[a]<2?-1:k[a])-(b==='listen'&&k[b]<2?-1:k[b]));
 const side=candidates[0];
 return side?{side,depth:k[side]+1}:null;
}
