'use strict';
// 034 · The Marine's voyage: the first day, the first order, and the first night you'd rather not have had.
{
const P=Play,did=(k,h,s,why)=>()=>{P.remember(k);P.regard(h,s,why)};
const white={marine:true,marineRank:0,coat:'#eef2f4',hair:'#33262c',style:4,seed:12,body:'human'};
const ansel={name:'Ansel Rook',role:'your bunkmate, better at everything',look:{...white,seed:203,hair:'#d8a24a',style:2}};
const brandt={name:'Drillmaster Oona Brandt',role:'forty years, never raised her voice',look:{...white,seed:88,marineRank:3,hair:'#c9ced2',style:9,coat:'#dbe3e8',body:'broad'}};
P.arcs.marine=[
{at:'Moondrop',title:'First day',hint:'The academy of the Marines stands on Moondrop.',
 people:()=>({ansel:{...ansel,at:'port+0+50',after:['I’ve polished yours as well. The left one’s got a personality.']},brandt:{...brandt,at:'town+20+16',after:['You are standing on the grass, recruit.']}}),
 steps:[
 {do:'tell',who:'Moondrop',lines:['The coat is two sizes too big. They said you’d grow into it. They say it to everybody, and they looked at your shoes when they said it.','The gate has words over it, cut deep: WHO IS IT FOR? There’s no answer written anywhere. You’ve looked.']},
 {do:'talk',who:'ansel',text:'Somebody is waiting at the pier with two bags',lines:['You’re mine! I mean, bunk nine. I’m bunk ten. Ansel. I’ve made your bed, I hope that’s all right, I’d done mine and I was still going.','I’ve wanted this since I was six. I know all the knots. I know the *old* names of the knots.','There’s a run round the walls first thing. Don’t worry about it. I only did it four times yesterday.']},
 {do:'race',to:['town+0+82','town+105+82','town+105-124','town-105-124','town-105+82','town+0+82','town+0+17'],gap:275,rival:{...ansel.look},text:'Run round the academy walls, then back through the gate, with Ansel',time:20,shout:'“Go! Sorry! *Go!*”',late:'“You were nearly there! That was *very* nearly!” Again.'},
 {do:'repeat',at:'town',prop:'bell',n:4,length:5,text:'Learn the harbour bells: fire, fog, wreck, supper',verb:'Ring'},
 {do:'fight',at:'town',foe:'duelist',boss:'Drillmaster Brandt',epithet:'She has asked you to try and hit her',look:{...brandt.look,armed:1},hp:8,text:'Drillmaster Brandt would like a word, with swords',shout:'“In your own time, recruit.”'},
 {do:'talk',who:'brandt',text:'Report to the Drillmaster',lines:['That was untidy. I’ve seen tidy. Tidy gets people killed.','I’ve an order for you. It’s a small one. A shop on Coconut Cay has been robbed, a crate of fever bark. There’s a girl with a red scarf. Go and fetch her.','It’s signed and it’s stamped. Any questions?'],ask:[
  {say:'No, ma’am.',run:did('asked0',0,1,'the office likes a short answer'),reply:['Good. That’s what I said, too, on my first.','…Take a hat. It’s hot there.']},
  {say:'Who’s ill?',note:'Nobody steals fever bark to sell it on.',run:did('asked',1,0,'somebody noticed that you asked'),reply:['*Hm.*','It doesn’t say. It doesn’t say, and I noticed that it doesn’t, and I sent you. Take a hat.']}]}],
 after:'Your first order: a girl with a red scarf, on Coconut Cay.'},
{at:'Coconut Cay',title:'The first order',hint:'Your first order: fetch a girl with a red scarf from Coconut Cay.',
 people:()=>({varga:{name:'Emil Varga',role:'shopkeeper, robbed',at:'town+26+14',look:{coat:'#7b4a2a',hair:'#2b2320',style:1,seed:59,body:'broad'},after:['We’re closed.']},
  juna:{name:'Juna',role:'with a red scarf',at:'town+60-20',from:4,look:{coat:'#c62f3a',hair:'#1f1a1c',style:12,seed:167,body:'human'},after:['Gran’s sitting up. She’s complaining. It’s *wonderful*.']}}),
 steps:[
 {do:'talk',who:'varga',text:'Take down what the shopkeeper says',lines:['A crate! In broad daylight! Two hundred coins of bark, and it was the last on the island, and I’d a queue!','A red scarf. That’s all I saw. She runs like a cat. Write that. “Like a cat.”']},
 {do:'find',near:'town',n:3,spread:46,prop:'crate',tint:'#b98a52',tint2:'#ffd257',grab:'Look closer',text:'Look round the back of the shop',each:['An empty crate behind the shop. Somebody’s planed the lid smooth. Why would you plane a lid?','Another. They missed a corner on this one. You can still read the end of a word: *…RELIEF*.','And here’s one he hasn’t got to yet. It’s stencilled, large: MARINES OF THE FOUR SEAS. FEVER RELIEF. *NOT FOR SALE.*']},
 {do:'chase',at:'town',what:'person',look:{coat:'#c62f3a',hair:'#1f1a1c',style:12,seed:167,body:'human'},n:1,v:58,range:150,text:'A red scarf, over there! Catch her'},
 {do:'talk',who:'juna',text:'She’s stopped. She’s got her back to the crate',lines:['I can *read*, you know. It says it on the lid. “Not for sale.” So I didn’t buy it.','There’s eleven people in the net loft. My gran’s one. He wanted eighteen coins a cup.','You’ve got the coat on. So you’ll have to, I suppose. Can I take it to them first? I’ll come back. People say that, I know. I would, though.'],ask:[
  {say:'I have an order. You’re coming with me.',note:'Follow the order.',flag:'follow',run:did('follow',-1,2,'an order is an order'),reply:['…All right.','Only you carry the crate up. Somebody’s got to. It’s heavy, for me.']},
  {say:'I never found you.',note:'Bend it.',flag:'bend',run:did('bend',1,0,'nobody will write this down'),reply:['Didn’t you?','…*Oh.* No! No, you didn’t. I’m not even here. Will you take the other handle?']},
  {say:'Come with me. We’re going to arrest a shopkeeper.',note:'Refuse it, out loud.',flag:'refuse',run:did('refuse',2,-1,'the office will hear of it'),reply:['Can you *do* that?']}]},
 {do:'fight',if:'refuse',at:'town',foe:'brute',n:2,text:'The shopkeeper has two nephews',shout:'“Uncle says we’re *closed*!”'},
 {do:'talk',if:'refuse',who:'varga',text:'Read him the lid of his own crate',lines:['It’s a *grey area*!','…It fell off a boat. Several boats. Look, I kept them dry, didn’t I? I’ve costs!'],ask:[{say:'Eleven cups. Carry them up yourself. Then we’ll talk about the boat.',reply:['Me? There’s stairs!']},{say:'“Not for sale.” Read it to me. Louder.',reply:['Not. For. *Sale.*','The queue’s heard that. That was my whole queue.']}]},
 {do:'carry',from:'town',to:'nautilus',prop:'crate',tint:'#b98a52',care:'hit',foe:'cutter',grab:'Take the crate',warn:'It smells of bitter oranges. Don’t get into any trouble on the way.',drop:'It’s split. Back to the shop, there’s one more.',text:'Carry the fever bark up to the net loft',unless:'refuse'},
 {do:'talk',who:'juna',text:'See how they are',lines:['Gran’s had hers. She says it’s vile, so it’s the real stuff.']},
 {do:'tell',if:'follow',who:'Coconut Cay',lines:['She did come back. She’s sitting in the boat with her hands folded, before you’ve even got the rope off.','Nobody on the quay says anything. They don’t say it all the way out to the point.']}],
 after:'Go back to Moondrop, and report.'},
{at:'Moondrop',title:'What you put in the report',hint:'Drillmaster Brandt is waiting for your report on Moondrop.',
 people:f=>({ansel:{...ansel,at:'port-6+30',after:['Bunk nine. You talk in your sleep. It’s all right. It’s mostly sums.']},brandt:{...brandt,at:'town+20+16',after:['Who is it for, recruit? No, don’t tell *me*.']},juna:{name:'Juna',role:'with a red scarf',at:'town+40+22',gone:!f.follow,look:{coat:'#c62f3a',hair:'#1f1a1c',style:12,seed:167,body:'human'},after:['They’ve given me a desk. I’m to read lids. *All* the lids.']}}),
 steps:[
 {do:'talk',if:'follow',who:'brandt',text:'Report',lines:['So that’s her. That’s a child with a scarf on.','You did what was written. I’ve no complaint of you. I want you to notice how that feels, because it doesn’t go away, and it isn’t meant to.','I’ll see to her. We’re short of people who read what’s on the lid.']},
 {do:'talk',if:'bend',who:'brandt',text:'Report',lines:['“Not found.” That’s two words. You were gone a day and a half.','There’s bark on your sleeve, recruit.','…File it. I’ve a drawer for those. It’s the only one that locks.']},
 {do:'talk',if:'refuse',who:'brandt',text:'Report',lines:['You were sent for a girl, and you’ve brought me a shopkeeper. He’s been shouting “grey area” at my sentry for an hour.','The Commodore’s office would like to know who changed the order. I told them the order had a hole in it, and somebody fell through and landed on their feet.','They won’t love you for it. I thought you should hear that from somebody who isn’t cross.']},
 {do:'talk',who:'ansel',text:'The wreck bell! Ansel is running',lines:['That’s wreck! Three, pause, three! I *knew* they’d ring it one day!','Fishing boats, out on the bar, three of them. I’ve got the boat. I’ve got two ropes. Come *on*, nine!']},
 {do:'sail',to:['sea1','sea3','sea5'],prop:'boat',tint:'#a4683a',text:'Three boats out on the bar. Get to them',each:['“There’s two more! Leave the nets! *Leave* the nets!”','An old man hands you a dog, then a lamp, and then, after some thought, himself.','The last one. A boy, and he’s been bailing with a hat.']},
 {do:'sink',at:'sea2',foe:'raider',n:2,text:'Wreckers! They put out the light on the bar',shout:'“Oh, look. It’s *children*.”'},
 {do:'talk',who:'ansel',text:'Ansel is on the pier, wet through',lines:['They’ve put my name down. For the whole thing. The clerk asked who’d had the ropes, and I had the ropes. I said. I *said* it was you that went back for the third.','They’d already done it in ink.'],ask:[
  {say:'Then it’s yours. You had two ropes.',note:'Let it be.',run:did('gave',1,0,'he’ll never forget it'),reply:['Nine. That’s… I don’t…','I’m going to be so *good* at this. I’m going to be good enough for both.']},
  {say:'Go in and tell them again.',note:'It ought to be right.',run:did('claimed',0,1,'the ink is corrected'),reply:['Yes. Yes! It ought to be right. It’s a *record*.','I’ll come with you. I’ll bring the ink.']}]},
 {do:'talk',who:'brandt',text:'One more thing before lights out',lines:['Mate. That’s you, as of the bell. The coat still doesn’t fit.','And this came. It’s from high up, and I don’t care for it. Lieutenant Hale’s cutter was found burnt to the rail, with a chain on the wheel and nobody on the chain.','They want whoever it was. They want them *quietly*. It’s signed, and it’s stamped. And again it doesn’t say why.','You’ll go in the morning. Take a hat.']}],
 end(){P.promote(1)},after:'You are a mate now. Somebody got out of a burning ship, and the Marines want them, quietly.'}
];
}
