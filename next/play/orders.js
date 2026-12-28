'use strict';
// 061 · Ten Marine ranks, a third measure beside Honour and Standing: Might, and an order board in every harbour.
// Might is what you have shown you can do. A new coat needs Might, and somebody who trusts you: the people or the office.
{
const P=Play,O=P.orders={},marine=()=>P.on&&!P.roam&&P.save.side==='marine',office=()=>P.save.assize!=='break';
P.ranks=['Recruit','Mate','Sergeant','Lieutenant','Captain','Commodore','Rear Admiral','Vice Admiral','Admiral','Fleet Admiral'];
// What each rank asks for: Might, and Honour and Standing together.
O.need=[[0,0],[3,1],[8,2],[15,4],[25,7],[40,10],[60,14],[85,18],[115,23],[150,30]];
const rank=()=>Math.max(0,Math.min(9,Math.trunc(Number(P.save.rank)||0))),trust=()=>(P.save.honour||0)+(P.save.standing||0);
// Saves from before the sergeants came: everybody from lieutenant up moves one place.
O.migrate=()=>{const s=P.save;if(s.side!=='marine'&&!s.past?.marine||s.ranks10)return;s.ranks10=1;if(s.rank>=2)s.rank++;if(s.past?.marine?.rank>=2)s.past.marine.rank++};
O.might=(n,why)=>{if(!marine()||!n)return;const s=P.save;s.might=Math.max(0,(s.might||0)+n);P.ui.note('Might ▲'+n+(why?' · '+why:''),2600)};
O.ready=()=>{const r=rank()+1;return marine()&&office()&&r<=9&&(P.save.might||0)>=O.need[r][0]&&trust()>=O.need[r][1]};
O.missing=()=>{const r=rank()+1;if(r>9)return 'There is no coat above yours.';const m=O.need[r][0]-(P.save.might||0),t=O.need[r][1]-trust();return m<=0&&t<=0?'A new coat is waiting for you at any order board.':P.ranks[r]+': '+[m>0?m+' more Might':'',t>0?t+' more Honour or Standing':''].filter(Boolean).join(' and ')};
const deed=P.deed,beasts=new Set((P.monsters?.list||[]).map(q=>q[0]));
P.deed=(what,o)=>{
 deed?.(what,o);if(!marine())return;
 const q=P.save.order,hit=q&&!q.done&&(what==='sink'&&(q.k==='sweep'&&['raider','ghost'].includes(o.kind)||q.k==='hunt'&&o.kind===q.foe)||what==='beat'&&q.k==='arrest'&&o.group==='order'&&o.boss);
 if(what==='sink'&&!hit)O.might(beasts.has(o.kind)?4:['raider','ghost'].includes(o.kind)?1:o.kind==='crown'?6:0,'for what you did out there');
 if(what==='beat'&&o.boss&&!hit)O.might(2,'for '+o.boss);
 if(hit){q.got=(q.got||0)+1;if(q.got>=q.n)finish(q);else P.ui.note(q.got+' of '+q.n,1800)}
};
// ---- The orders themselves
const harbours=()=>worlds.filter(b=>b.port&&b.culture&&b!==P.land()),pick=a=>a[Math.floor(Math.random()*a.length)];
const near=(k=6)=>{const m=P.me();return harbours().sort((a,b)=>P.far(a.x,a.y)-P.far(b.x,b.y)).slice(0,k)};
O.make=k=>{
 const r=rank(),pay=20+r*12;
 if(k==='sweep'){const n=Math.min(5,2+Math.floor(r/3));return {k,n,might:2+Math.floor(r/2),pay,title:'Clear the lane',text:n+' wreckers’ ships have been stopping boats around here. Sail out, and they will find you.',goal:'Wreckers on the lane: sail out and stop them'}}
 if(k==='patrol'){const a=near(5).sort(()=>Math.random()-.5).slice(0,3);if(a.length<3)return null;return {k,n:3,might:1+Math.floor(r/3),pay,isles:a.map(b=>b.name),title:'Show the flag',text:'Put in at '+a.map(b=>b.name).join(', ')+'. Go ashore, let them see the coat, ask if anything is wrong.',goal:'Put in at'}}
 if(k==='arrest'){const b=pick(near(7));if(!b)return null;return {k,n:1,might:3+Math.floor(r/2),pay:pay+15,isle:b.name,crew:Math.min(5,2+Math.floor(r/3)),title:'Bring them in',text:'A wrecking crew has settled into '+b.name+' as if they owned it. Their captain is with them. Bring them in alive.',goal:'Find the wreckers in '+b.name}}
 if(k==='hunt'){const all=(P.monsters?.list||[]).slice(0,r>=6?8:r>=4?5:3),[foe,name]=pick(all.length?all:[['serpent','Sea serpent']]);return {k,n:1,foe,might:6+(all.length>4?2:0),pay:pay+40,title:'Something in the deep',text:'“'+name+'”, it says, and a ship’s name with a line through it. It hunts far from land.',goal:name+': sail out into deep water'}}
};
O.offer=()=>{const r=rank(),day=P.save.orderDay||0;if(O.sheet?.r===r&&O.sheet.day===day&&O.sheet.at===P.land())return O.sheet.list;const list=['patrol','sweep',...(r>=1?['arrest']:[]),...(r>=3?['hunt']:[])].sort(()=>Math.random()-.5).slice(0,3).map(O.make).filter(Boolean);O.sheet={r,day,at:P.land(),list};return list};
const who={name:'The order board',role:'signed, stamped and rained on'};
O.read=()=>{
 const s=P.save,q=s.order;
 if(O.ready())return promote();
 if(q?.done)return report(q);
 if(q)return P.ui.say(who,['Yours is still up: *'+q.title+'*. '+q.text],null,[{say:'I’m on it.'},{say:'Give it back.',note:'Somebody else will have to. Standing falls.',then:()=>{s.order=null;s.orderDay=(s.orderDay||0)+1;P.foes=P.foes.filter(f=>f.group!=='order');P.regard(0,-1,'an order handed back');P.keep()}}]);
 P.ui.say(who,[office()?'“Might '+(s.might||0)+'. '+O.missing()+'”':'There’s no office behind it any more. People pin up what they need.'],null,[...O.offer().map(o=>({say:o.title,note:o.text+' · '+o.pay+' coins, Might '+o.might,then:()=>{s.order=o;P.sound('find');P.ui.note(o.title+'. It’s on your heading.',2600);P.keep()}})),{say:'Not today.'}])
};
function promote(){
 const r=rank()+1,n=P.ranks[r];P.promote(r);P.keep();
 const lines={2:'Four Marines answer to you now. One of them has already lost his cap.',3:'The command houses open to you from today.',4:'You may choose your ship, and your orders. Mostly.',5:'People stop talking when you come in. You will have to get used to it.',6:'Your own flag at the masthead. It is smaller than you had imagined.',7:'They give you a desk. You put your hat on it, and leave.',8:'A whole sea is yours to look after. It has not been told.',9:'There is nobody left to salute first.'};
 P.ui.say({name:'A parcel at the order board',role:'brown paper, your name on it'},['A coat. The bars have been counted twice.',n+'. '+(lines[r]||'Somebody has seen what you do.')])
}
// Every order ends with a decision of your own: the office reads the report, the people see what you did.
const ends={
 sweep:['The lane is clear. The boats you pulled out of it have no papers either.',[['Write down what happened.','The office likes a full report.',0,2],['Tow them home, and leave the papers out.','The harbour won’t forget it.',2,0]]],
 patrol:['Three harbours. In all three somebody asked for something that is not in your orders.',[['Pass it on, by the proper way.','It will arrive. Some time.',0,1],['Pay for it out of your own pocket.','15 coins.',2,0,15]]],
 arrest:['Their captain gives you his sword. Two of the crew are fourteen.',[['All of them. That was the order.','',-1,3],['The captain. The boys were never here.','You sign for it.',2,0]]],
 hunt:['It is over. The fishermen want its bones on the beach, the office wants them in a crate.',[['In a crate.','',0,2],['On the beach.','Children will climb on it.',2,0]]]};
function report(q){
 const [line,c]=ends[q.k],s=P.save;
 P.ui.say(who,[line],null,c.map(([say,note,h,t,cost])=>({say,note,then:()=>{s.order=null;s.orderDay=(s.orderDay||0)+1;s.orders=(s.orders||0)+1;P.coins(q.pay-(cost||0));s.might=(s.might||0)+q.might;P.regard(h,t,q.title);P.log('The order board',q.title+'. '+say);P.keep();P.ui.note('Might ▲'+q.might+' · +'+q.pay+' coins'+(O.ready()?' · a parcel is waiting at the board':''),4200)}})))
}
function finish(q){q.done=1;P.sound('win');P.ui.note('Done. Report at any order board.',3200);P.keep()}
// ---- Where the board stands, and the orders at work
let spot=null,wait=6;
const board=()=>{const b=P.land();if(!b?.port||!b.culture||P.cave||P.ship?.aboard||P.greenhorn?.())return null;if(spot?.b!==b)spot={b,p:P.at('port-13+34',b)};if(!spot.p)return null;P.settle(spot.p,b);return spot.p};
P.parts.push({tick(dt){
 if(!marine()||P.test||(P.save.arc?.ch||0)<1&&!P.save.rank)return;O.migrate();
 const p=board(),q=P.save.order,b=P.land();
 if(p&&P.far(p.x,p.z)<7&&!P.foes.length&&(!P.near||P.near.d>2))P.near={label:O.ready()?'Open the parcel':q?.done?'Hand in your report':'Read the orders',d:2,fn:O.read};
 if(!q||q.done)return;
 if(P.ship?.aboard&&!b&&!P.sea.list().length&&!P.cave){
  if(q.k==='sweep'||q.k==='hunt'&&climateAt(player.x,player.y).offshore>900){if((wait-=dt)<=0){wait=9;if(q.k==='sweep')P.sea.events.raider?.();else if(!P.sea.events[q.foe]?.()){const a=P.sea.ahead(380,.5);if(P.sea.open(a))P.sea.add(q.foe,a.x,a.z)}}}
 }
 if(q.k==='patrol'&&b&&!P.ship?.aboard&&q.isles.includes(b.name)){q.isles=q.isles.filter(n=>n!==b.name);q.got=(q.got||0)+1;P.sound('find');P.ui.note(b.name+' has seen the coat. '+(q.isles.length?q.isles.length+' to go.':''),2600);if(!q.isles.length)finish(q)}
 if(q.k==='arrest'&&b?.name===q.isle&&!P.ship?.aboard&&!P.cave&&!P.foes.length&&!P.busy()){
  const t=P.at('town',b),story=!!P.tale?.current?.step,close=t&&P.far(t.x,t.z)<(story?26:46);
  // A story that is under way here comes first: its people are left alone until you ask for the wreckers yourself.
  if(close&&story&&!q.focus&&(!P.near||P.near.d>4))P.near={label:'Call the wreckers out',d:4,fn(){q.focus=1;P.sound('tap')}};
  if(close&&(!story||q.focus)){q.focus=0;P.settle(t,b);let n=0;for(let i=0;i<=q.crew;i++)for(let k=0;k<12;k++){const a=i*1.9+k*.6,x=t.x+Math.sin(a)*(9+k),z=t.z+Math.cos(a)*(9+k);if(islandAt(x,z)!==b||!vista.free?.(x,z))continue;P.spawn(i?'wrecker':'duelist',x,z,{group:'order',...(i?{}:{boss:'The wreckers’ captain',epithet:'pays nobody, least of all his crew',hp:8+rank()*2})});n++;break}if(n)P.ui.note('“White coat! Up, up, all of you!”',2600)}
 }
 // Their heading, when no story asks for the place.
 if(!P.goal||P.goal.order){const to=q.k==='patrol'?P.isle(q.isles.slice().sort((x,y)=>P.far(P.isle(x).x,P.isle(x).y)-P.far(P.isle(y).x,P.isle(y).y))[0]):q.k==='arrest'?P.isle(q.isle):null,t=to&&(b===to?P.at('town',to):{x:to.x+(to.port?.x||0),z:to.y+(to.port?.shore||0)});
  P.goal={order:1,text:q.k==='patrol'?q.goal+' '+(to?.name||''):q.goal,count:q.n>1?(q.got||0)+' of '+q.n:'',x:t?.x??player.x,z:t?.z??player.y}}
},draw(l){if(!marine()||P.test||(P.save.arc?.ch||0)<1&&!P.save.rank)return;const p=board();if(p&&P.far(p.x,p.z)<220){l.push({id:'order-board',kind:'marine-order-board',x:p.x,z:p.z,size:1,rot:Math.PI});if(O.ready())l.push({id:'order-parcel',kind:'marine-order-parcel',x:p.x+3.4,z:p.z+1.2,size:1,rot:.4})}}});
}
