import assert from 'node:assert/strict';
import * as U from './play/unlit-rules.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++},yes=x=>{assert.ok(x);n++};
const config={lamps:'abcdef'.split('').map(id=>({id,page:'night-'+id,occupants:['resident-'+id]})),links:[['a','b'],['b','c'],['b','d'],['c','e'],['d','f'],['e','f']],start:'a',initialDark:['b']};
for (const hz of [20,30,60,120]){
 const s=U.startUnlit(config);eq(U.darkRoads(s),['b']);eq(s.lost,['night-a','night-b']);eq(U.unlitHidden(s),['resident-a','resident-b']);eq(U.strikeUnlit(s,5).hit,false);eq(U.relightUnlit(s,'a'),false);
 eq(U.walkUnlit(s,'c'),false);yes(U.walkUnlit(s,'b'));eq(U.walkUnlit(s,'b'),false);
 for(let i=0;i<hz*2;i++){U.tickUnlit(s,1/hz);yes(Number.isFinite(U.unlitCue(s).phase))}eq(s.at,'b');
 yes(U.drinkUnlit(s,'c'));U.tickUnlit(s,1.19);yes(s.lit.includes('c'));eq(U.tickUnlit(s,.01),[{type:'drunk',id:'c',page:'night-c',hidden:['resident-c']}]);eq(s.lost.length,3);
 eq(U.unlitHidden(s),['resident-a','resident-b','resident-c']);yes(U.relightUnlit(s,'c'));eq(U.unlitHidden(s),['resident-a','resident-b']);yes(U.drinkUnlit(s,'c'));U.tickUnlit(s,2);eq(s.lost.length,3);
 yes(U.relightUnlit(s,'c'));yes(U.relightUnlit(s,'b'));eq(U.unlitCue(s).kind,'caught');eq(U.drinkUnlit(s,'d'),false);eq(U.walkUnlit(s,'a'),false);
 eq(U.strikeUnlit(s,1),{hit:true,broken:false});const re=JSON.parse(JSON.stringify(s));eq(U.strikeUnlit(re,2),{hit:true,broken:true,restore:['night-a','night-b','night-c']});eq(re.lit.length,6);eq(re.lost,[]);eq(U.unlitHidden(re),[]);eq(U.strikeUnlit(re,3).hit,false);
}
let s=U.startUnlit(config);yes(U.walkUnlit(s,'b'));yes(U.relightUnlit(s,'b'));eq(U.tickUnlit(s,10),[]);eq(s.at,'a');eq(U.unlitCue(s).kind,'caught');
eq(U.startUnlit({...config,initialDark:['a','b','c','d','e','f']}),null);
eq(U.startUnlit({...config,links:[['a','b'],['c','d'],['e','f']]}),null);
eq(U.startUnlit({...config,links:[['a','x']]}),null);
s=U.startUnlit({...config,initialDark:['b','c','d','e']});yes(U.walkUnlit(s,'b'));U.tickUnlit(s,2);yes(U.walkUnlit(s,'c'));U.tickUnlit(s,2);yes(U.walkUnlit(s,'e'));U.tickUnlit(s,2);eq(U.drinkUnlit(s,'f'),false);eq(s.lit,['f']);
// Relighting an occupied lamp while two dark exits remain forces retreat, rather than an instant win.
s=U.startUnlit({...config,start:'b',initialDark:['a','d']});yes(U.relightUnlit(s,'b'));eq(s.at,'a');eq(U.unlitCue(s).kind,'caught');
s=U.startUnlit({...config,start:'b',initialDark:['a','c','e']});yes(U.relightUnlit(s,'b'));eq(s.at,'a');
eq(U.startUnlit({...config,lamps:config.lamps.map(l=>({...l,occupants:['duplicate']}))}),null);
console.log(n+' graph assertions; dark-only route, neighbor flame, mid-walk cancellation, no softlock, log restoration, terminal restore/reload');
