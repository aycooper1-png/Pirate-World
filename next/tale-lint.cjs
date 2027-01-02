global.T={};global.tale=(n,s)=>T[n]=s;const fs=require('fs');for(const f of fs.readdirSync('tales'))if(f.endsWith('.js'))eval(fs.readFileSync('tales/'+f,'utf8'));
const vm=require('vm');global.Path2D=class{moveTo(){}lineTo(){}closePath(){}quadraticCurveTo(){}bezierCurveTo(){}addPath(){}arc(){}ellipse(){}};vm.runInThisContext(fs.readFileSync('seas.js','utf8')+';globalThis.W1=worlds');
const names=new Set(W1.filter(b=>b.culture).map(b=>b.name));let n=0;
for(const [k,t] of Object.entries(T)){if(!names.has(k))console.log('NO ISLAND',k);const b=W1.find(b=>b.name===k);const kinds=new Set(b.sites.map(s=>s.kind));if(kinds.has('capital')&&['Petalwind','Copperlight','Glass Harbor','Marigold Court','Gale Abbey'].includes(k))kinds.add('palace');
 const walk=(o,p)=>{if(typeof o==='string'){n+=o.split(' ').length;let q=0;for(const c of o){if(c==='“')q++;if(c==='”'&&--q<0){console.log(k,'quote closes before it opens:',o.slice(0,60));break}}if(o.length>300)console.log(k,'long',o.length,o.slice(0,50));if(/['"]/.test(o)&&!/^#/.test(o))console.log(k,'straight quote',o.slice(0,60))}else if(o&&typeof o==='object')for(const q in o)walk(o[q],p+'.'+q)};walk(t,'');
 const at=(s,where)=>{const m=/^([a-z]+?)\d*([+-].*)?$/.exec(s||'');if(m&&!['shore','sea','wild','high'].includes(m[1])&&!kinds.has(m[1]))console.log(k,'has no',m[1],where)};
 const st=(l,cave)=>{for(const s of l){if(!cave)for(const q of ['at','from','to','near','of','posts'])if(s.do!=='hour')[].concat(s[q]||[]).forEach(a=>at(a,s.do));if(s.who&&s.do!=='tell'&&!t.people?.[s.who])console.log(k,'who?',s.who);if(s.steps)st(s.steps,1)}};if(t.opening)st([t.opening]);st(t.steps);
 for(const p of Object.values(t.people||{}))at(p.at,'person');at(t.strand?.at,'strand');
 for(const [l] of [].concat(t.lead?[t.lead].flat(Array.isArray(t.lead[0])?1:0):[]))if(!names.has(l))console.log(k,'lead?',l);
 for(const q of ['tie','loose'])if(!t.trace?.[q]||!t.strand?.[q])console.log(k,'missing',q)}
console.log(Object.keys(T).length+' tales, '+n+' words; missing: '+[...names].filter(x=>!T[x]).length);
