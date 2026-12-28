'use strict';
// 050 · Four things you can do with an island's strand, and what the island is like for ever after.
// tie: orderly. untie: wild. loose (let go): some of each, as it was. destroy: the beasts turn first, and two days later the people.
{
const P=Play,lists={tie:'tied',untie:'untied',loose:'loosed',destroy:'destroyed'},turning=720;// seconds of play; a day is 360
const X=P.strands={
 lists,word:{tie:'Tied fast',untie:'Untied',loose:'Let go',destroy:'Destroyed'},
 mark:{tie:'⚓ ',untie:'❦ ',loose:'≈ ',destroy:'✕ '},colour:{tie:'#ffd257',untie:'#7fdc6a',loose:'#8ff0e4',destroy:'#c0304a'},
 how:n=>P.save.tales[n]?.done?P.save.tales[n].choice||'tie':null,
 // Two days after a strand is destroyed the people go the way the animals went.
 turned:n=>{const r=P.save.tales[n];return r?.choice==='destroy'&&P.save.secs-(r.at??0)>=turning}
};
const cold=b=>['snow','ice'].includes(b?.weather),dry=b=>['dust','ash'].includes(b?.weather);
const pick=(b,a,s)=>a[Math.floor(P.seed(b.name+s)()*a.length)%a.length];
const wildest=b=>cold(b)?pick(b,['hound','stag'],'wild'):dry(b)?pick(b,['lizard','snake'],'wild'):pick(b,['boar','stag','cat','bull'],'wild');
const horror=b=>cold(b)?pick(b,['hound','bull'],'torn'):dry(b)?pick(b,['lizard','worm'],'torn'):pick(b,['boar','cat','hound','spider'],'torn');
X.beast=(b,how=X.how(b.name))=>how==='untie'?{foe:wildest(b),o:{size:1.2}}:{foe:horror(b),o:{size:1.55,hp:7,tint:'#2a1c28',tint2:'#8a1f38',eye:'#ff3a4a',scary:1,torn:1}};
// What is true on the island from now on. Tied islands keep the rule they always had.
X.rule=(b,spec,rec)=>{
 const how=rec?.done?rec.choice:null;
 if(how==='untie')return {...(spec.rule?.keep?spec.rule:{}),say:'Untied. Everything that grows here grows as it likes, and whatever lives here isn’t shy of you.',after:'untie'};
 if(how==='destroy')return {say:X.turned(b.name)?'The strand is destroyed. The animals turned first. Now the people.':'The strand is destroyed. Something is wrong with the animals.',dark:.3,fog:.0009,fogColor:'#4a3440',dread:1,after:'destroy'};
 return how==='loose'&&!spec.rule?.keep?null:spec.rule
};
const said={
 untie:['It came undone in your fingers, turn by turn. The wind changed before you had finished.','Everything here that was ever kept in rows has stopped keeping to them.'],
 destroy:['It didn’t break. It screamed, and then it was ash, and your hand was black to the wrist.','Every dog on {isle} started barking at once. Then every one of them stopped.']
};
const trace={untie:n=>'Green over the doorsteps. '+n+' has gone wild, and it seems to like it.',destroy:n=>X.turned(n)?'They watch you from the windows. They all turn their heads at the same time.':'No birds. Something large has been at the gates of '+n+'.'};
X.trace=(name,spec,how)=>trace[how]?.(name)||spec?.trace?.[how]||'';
X.said=(name,spec,how)=>said[how]?.map(l=>l.replace('{isle}',name))||[].concat(spec.strand?.[how]||(how==='tie'?name+' holds.':name+' breathes out.'));
const folk={
 untie:['There’s a tree in my kitchen. It was a *chair*, on Monday.','The fields won’t stay fields. We eat better, mind you. We just have to catch it.','I’ve stopped locking the goats in. They’ve started letting *me* in.'],
 destroy:['Don’t go out after the lamps. The dog came back. It isn’t the dog.','What did you do? No. Don’t tell me. Just say you can put it back.','My hands are cold. They’ve been cold since. Are yours?'],
 turned:['We’re all quite well. We’re all quite well. We’re all quite well.','You have a nice face. We’ve been talking about it.','It doesn’t hurt. You could stay. It *doesn’t hurt*.']
};
X.lines=(p,b,rec)=>{
 const how=rec.choice,l=how==='destroy'?X.turned(b.name)?folk.turned:folk.destroy:folk.untie;
 if(how!=='untie'&&how!=='destroy')return p[how]||p.after||p.idle;
 return p[how]||[l[Math.floor(P.seed(p.name+how)()*l.length)%l.length]]
};
// The choices themselves. Destroying is asked twice: nothing brings a strand back.
X.ask=(b,spec,settle)=>{
 const k=spec.strand||{},who={name:'The strand of '+b.name},n=b.name;
 const ask=()=>P.ui.say(who,[k.q||'What do you do with it?'],null,[
  {say:k.tieSay||'Tie it fast',note:k.tieNote||n+' stays where it is. Orderly, and quiet.',then:()=>settle('tie')},
  {say:'Untie it',note:'Nature gets '+n+' back. It will run wild.',then:()=>settle('untie')},
  {say:k.looseSay||'Let it go',note:k.looseNote||n+' may drift. Some of each.',then:()=>settle('loose')},
  {say:'Destroy it',note:'Three times the coins. Nobody knows what happens to the island.',then:()=>P.ui.say(who,['It pulls away from you, a little, as if it knew.','A strand that’s been destroyed is gone. Nothing you do later brings it back.'],null,[{say:'Destroy it',then:()=>settle('destroy')},{say:'No. Not that',then:ask}])},
  {say:'Not yet'}]);
 ask()
};
// What grows there now: flowering green on an untied island, black stalks on a destroyed one. The same ones in the same places.
let plants=[],cell='';
function sow(b,how){
 const m=P.me(),g=17,i0=Math.floor((m.x-b.x)/g),j0=Math.floor((m.z-b.y)/g),k=b.name+how+i0+','+j0;if(k===cell)return;cell=k;plants=[];
 for(let i=i0-3;i<=i0+3;i++)for(let j=j0-3;j<=j0+3;j++){
  const s=P.seed(b.id+how+i+','+j);if(s()>(how==='untie'?.62:.36))continue;
  const x=b.x+(i+s())*g,z=b.y+(j+s())*g;if(islandAt(x,z)!==b||!(vista.free?.(x,z)??true))continue;
  plants.push({id:'sown'+i+','+j,kind:how==='untie'?'briar':'blight',x,z,rot:s()*6.28,size:.8+s()*.9,tint:['#ff8fb0','#ffd257','#f6f0ff'][Math.floor(s()*3)],tint2:'#fff3b0'})
 }
}
// Who walks about there now.
let t=14,on='';
P.parts.push({tick(dt){
 const b=P.land(),how=b&&!P.cave&&!P.roam?X.how(b.name):null;
 if(on!==(b?.name||'')){on=b?.name||'';t=14}
 if(how!=='untie'&&how!=='destroy'){plants=[];cell='';return}
 sow(b,how);if(P.busy()||P.tale.calm)return;
 const c=P.tale.current;if(c&&c.def&&['fight','defend','race','sneak','chase','follow','carry'].includes(c.def.do))return;
 t-=dt;if(t>0)return;
 const mine=P.foes.filter(f=>f.group==='strand').length,most=P.greenhorn?.()?1:how==='destroy'?3:2;
 t=how==='destroy'?20:38;if(mine>=most||P.foes.length>3)return;
 const m=P.me(),u=yaw+(Math.random()-.5)*2.2,x=m.x+Math.sin(u)*56,z=m.z-Math.cos(u)*56;if(islandAt(x,z)!==b)return;
 if(how==='destroy'&&X.turned(b.name)&&Math.random()<.55)
  P.spawn('wrecker',x,z,{group:'strand',scary:1,twisted:1,hp:5,look:{coat:'#3a3440',hair:'#a9a2ad',body:b.alien?undefined:vista.folk?.(b),armed:false}});
 else{const q=X.beast(b,how);P.spawn(q.foe,x,z,{group:'strand',...q.o})}
 if(!P.save.shown['strand-'+how]){P.save.shown['strand-'+how]=1;P.ui.note(how==='untie'?'The wild things here have stopped being afraid.':'That was an animal, once.',3600)}
},draw(l){if(!P.cave)for(const q of plants)l.push(q)}});
}
