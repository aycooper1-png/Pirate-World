'use strict';
// 034h · What your ending looks like from the street. After each voyage's last choice every town holds something of it:
// people who weren't there, or who no longer wear what they wore, and one thing standing in the square.
{
const P=Play,plain=(coat,hair,style,seed,body)=>({coat,hair,style,seed,body:body||'human'}),white={marine:true,marineRank:0,coat:'#eef2f4',hair:'#33262c',style:4,seed:12,body:'human'};
const state=P.aftermath=()=>{const s=P.save,k=s.side||'adventure';return k==='marine'?s.assize&&'marine-'+s.assize:k==='pirate'?s.hoard&&'pirate-'+s.hoard:s.flags?.ending&&'rope-'+s.flags.ending};
// who: pairs that stand together; one pair for each island. Every line is spoken by the first of the two.
const A={
 'rope-tie':{prop:{kind:'mast',tint:'#c9a469',size:1.1},who:[
  [{name:'A harbour hand',look:plain('#5d6b4a','#3a2a20',2,601)},null,['Hasn’t moved a finger’s width since you did it. I check every morning. I’ve started bringing a chair.','You can build a *wall* now. You can plant a pear tree. You couldn’t, before. Not and mean it.']],
  [{name:'A woman with a lamp',look:plain('#6a4a72','#cfc8bd',9,607)},null,['I still light it. There’s nobody to light it for; nobody’s adrift. It’s for the ones who stayed inside, I think. I couldn’t tell you why I think so.','I had a dream it was Tuesday. It’s funny. I woke up and I’d been crying, and I’d no idea who for.']],
  [{name:'An old couple',look:plain('#7a5a3a','#d8d2c6',6,613)},{look:plain('#4a6a7a','#c9c2b6',5,617)},['Forty years she’s wanted to move the bed to the other wall. She said, what’s the use, we’ll only drift. It’s on the other wall now.','It’s very quiet. We’re not complaining. It’s a *good* quiet. Mostly.']]]},
 'rope-cut':{prop:{kind:'boat',tint:'#c98a5a',size:1},who:[
  [{name:'A man with a bundle',look:plain('#c9cdca','#b9b8b2',3,621)},{look:plain('#8a5a3a','#5a4632',3,621)},['We’ve got the same handwriting. He pays the bills and I sign them. It saves such a lot of time.','He’s got the scar and I haven’t. I ask him about it. He makes it a bit bigger each time.']],
  [{name:'A pilot, grinning',look:plain('#2f6a7a','#8f4233',2,627)},null,['There’s an island off the point that wasn’t there on *Wednesday*! Nobody’s got a chart that’s worth the paper! I’ve never been so happy!','My sister’s town has gone round the headland. I waved. She waved. She’s going to write when she knows where she is.']],
  [{name:'A girl, pale, with a sunburnt nose',look:plain('#dfe3e0','#c9c6be',12,631)},{look:plain('#a4553a','#5a3a2a',9,633)},['It’s *hot*. Did you know it was hot? She says it’s been doing this the whole time.','I’m having all my birthdays. One a week. She’s run out of candles, so we’re using the same one.']]]},
 'rope-splice':{prop:{kind:'strand',tint:'#ffe08a',size:1.2},who:[
  [{name:'A ferryman',look:plain('#3f6a5a','#6a4a34',2,641)},null,['She drifts out in the week and she’s back by Sunday. You feel a little tug, about supper time. Like somebody’s got hold of your sleeve.','I asked the island next door how they were. First time in my life. You don’t, do you, when it’s nailed there.']],
  [{name:'Two sisters, one paler',look:plain('#b05a4a','#3a2a24',12,647)},{look:plain('#d9d4cf','#b8b2aa',12,647)},['She remembers the evening I learned to whistle. I’d *lost* that. She’d been keeping it.','We only disagree about soup.']],
  [{name:'A boy on a barrel',look:plain('#d9a441','#2a1d1a',1,653)},null,['I got one evening. *Everybody* got one. Mine’s got a dog in it. We haven’t got a dog. We’re getting one.','Gran got hers while she was cutting bread. She just stood there. Then she cut everybody a really big slice.']]]},
 'marine-defend':{prop:{kind:'bell',tint:'#d9b96a',size:1},who:[
  [{name:'A recruit on watch',look:{...white,seed:661,style:1}},{look:{...white,seed:663,style:7,hair:'#8f4233'}},['They read us the order, Captain, and then there was a bit of quiet. And then somebody said, “Who’s it for?” And they *told* us!','I’ve polished the bell. It wasn’t an order. I just thought it’d like it.']],
  [{name:'A fishwife',look:plain('#8a5a3a','#6a5a50',5,667)},null,['Same coats. Same boots. But one of them carried my basket up the steps, and he looked as if he’d thought of it himself.','I’m keeping an eye on them. I always have. It’s only that I don’t mind it so much, now.']]]},
 'marine-change':{prop:{kind:'letter',tint:'#efdcae',size:1.3},who:[
  [{name:'A lieutenant with a pencil',look:{...white,seed:671,marineRank:2,hair:'#6a4a34',style:2}},null,['“Because it’s Thursday” isn’t a reason, is it? No. I thought not. I’ve been here since *lunch*.','I sent one back to the Commodore. I put “why?” on it. He sent me a pie.']],
  [{name:'A shopkeeper, reading a wall',look:plain('#4a6a5a','#3a2f2a',1,677)},null,['They’ve got to put it on the *wall* now. With the reason. I come out after breakfast and have a read. Some of them are quite moving.','This one says: “No lamps in the powder store, because of Harold.” I think about Harold a good deal.']]]},
 'marine-break':{prop:{kind:'lamp',tint:'#ffd98a',size:1.4},who:[
  [{name:'The harbour watch',look:plain('#a45a4a','#3a2a24',2,681)},{look:plain('#5a7a6a','#c9b98a',9,683)},['It’s my turn with the lamp till ten, and then it’s the baker. The baker *sings*.','We had a thief on Monday. We didn’t know what one does. We asked him to supper. He’s on the list for Friday.']],
  [{name:'A big man, sewing',look:plain('#7a8a92','#6a4a34',1,687,'broad')},null,['Twenty years in the coat. It makes very good curtains. There’s enough over for a tablecloth.','I still wake up at the bell. There’s no bell. So I get up and look at the sea for a bit. Nobody’s told me to. It’s different.']]]},
 'pirate-back':{prop:{kind:'jar',tint:'#d9b96a',size:1.2},who:[
  [{name:'A woman with a queue number',look:plain('#6a5a7a','#8a7a6a',5,691)},null,['It’s my uncle’s hat. He lent it in the spring of… well, before *me*. They say you’re on “D”. I’m “T”. I’ve brought a sandwich.','I don’t even want it, much. I just want to see it come up the road.']],
  [{name:'A boy with one skate',look:plain('#4a7a9a','#d8a24a',2,697)},null,['Is it you with the list? Have you got to skates? It’s all right if you haven’t.','Mum says you’re a wanted criminal. She’s knitting you something.']]]},
 'pirate-kept':{prop:{kind:'barrel',tint:'#6a5a4a',size:1},who:[
  [{name:'A man, taking his hat off',look:plain('#5a5a62','#3a3a3a',1,701)},null,['Captain. Yes, Captain. Best table, Captain. …No, there’s no charge. There’s never any charge, is there?','They say it’s all in one room. They say you go in there at night and read the labels.']],
  [{name:'A child behind a barrel',look:plain('#8a4a3a','#2a1d1a',12,709)},null,['Have you got my nana’s ring? She says you have. She says it’s all right, though. She doesn’t *look* like it’s all right.']]]},
 'pirate-shut':{prop:{kind:'stone',tint:'#a9b2a8',size:.9},who:[
  [{name:'A treasure hunter, with a map',look:plain('#a4763a','#6a4632',3,719)},null,['It’s out there! Somebody *found* it, you know, and shut the door again! Who’d do that? I’ve got to meet them. I’ve got so many questions.','North by east, it says. Or it’s a gravy stain. I set off on Tuesday!']],
  [{name:'An old sailor',look:plain('#3f5a6a','#d8d2c6',6,727)},null,['They say that somebody stood in front of the whole of it and went home for supper. I’d like to shake that hand. I’d count my fingers, after.','Every young fool on this coast has got a boat and a map again. Best summer we’ve had in years.']]]}
};
let was=null,seen=[];
const near=(p,d)=>P.far(p.x,p.z)<d;
// The town you're in, not only the first one.
const town=b=>b.sites.map((q,i)=>({q,i})).filter(o=>o.q.kind==='town').map((o,i)=>({n:i+1,d:P.far(b.x+o.q.x,b.y+o.q.z)})).sort((p,q)=>p.d-q.d)[0]||{n:1,d:P.far(b.x,b.y)};
function stage(b,k,n){
 const a=A[k],r=P.seed(b.name+'after'+(n>1?n:'')),i=(Math.floor(P.seed(b.name+'who')()*a.who.length)+n-1)%a.who.length,[one,two,lines]=a.who[i],u=r()*6.28,D=30+r()*12;
 const put=(x,z)=>{const p={...P.at('town'+(n>1?n:'')+(x<0?'':'+')+Math.round(x)+(z<0?'':'+')+Math.round(z),b)};P.settle(p,b);return p};
 const p=put(Math.sin(u)*D,Math.cos(u)*D),out=[{...one,...p,kind:'person',lines,n:0,talks:1}];
 if(two)out.push({...two,...put(Math.sin(u)*D+4.5,Math.cos(u)*D+2),kind:'person',name:one.name});
 out.push({...a.prop,...put(Math.sin(u)*D-5,Math.cos(u)*D+4)});return out
}
P.parts.push({tick(){
 const b=P.land(),k=state(),t=b?.culture&&k&&!P.cave?town(b):null,key=t?b.name+k+t.n:null;
 if(key!==was){if(key){if(t.d>260){seen=[];was=null;return}was=key;seen=stage(b,k,t.n)}else{was=null;seen=[]}}
 if(!key||P.near&&P.near.d<=3||P.busy()||!P.idleTalkSafe())return;
 const p=seen[0];if(p&&near(p,10))P.near={label:'Talk to '+p.name.replace(/^(A|An|The) /,m=>m.toLowerCase()),d:3,fn:()=>P.ui.say({name:p.name},[p.lines[p.n++%p.lines.length]])}
},draw(list){
 if(P.cave)return;const m=P.me();
 seen.forEach((p,i)=>{if(!near(p,220))return;if(p.kind==='person')p.rot=near(p,30)?Math.atan2(m.x-p.x,m.z-p.z):p.rot||0;list.push({id:'after'+i+was,kind:p.kind,look:p.look,tint:p.tint,x:p.x,z:p.z,rot:p.rot||0,size:p.size||1,talk:P.speaker===p.name&&!i})})
}});
}
