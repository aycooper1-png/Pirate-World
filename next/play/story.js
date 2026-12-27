'use strict';
// The Long Rope: who tied the seas together, who is cutting them loose, and were they right?
{
const P=Play,St=P.story={};
P.hides=name=>Object.values(P.tale.now?.spec.people||{}).some(p=>p.name===name)||Object.values(P.crew).some(c=>c.name===name&&P.save.crew.some(k=>P.crew[k]===c));
const vail={name:'Maren Vail',role:'Shearwater Company',look:{coat:'#e6ecea',hair:'#3a3f4a',style:3,seed:21,body:'human'}};
const nan={name:'Nan Harrow',role:'ropemaker',look:{coat:'#7a4a6a',hair:'#d9d4cf',style:5,seed:8,body:'human'}};
const sol={name:'Sol Vesper',role:'tide historian',look:{coat:'#2c5378',hair:'#b19b88',style:22,seed:34,body:'human'}};
const firstWord=()=>{P.save.leads['Smugglers Bell']='Nan Harrow, who left you the rope, lives there.'};
St.opening=()=>P.ui.say({name:'A letter, much folded'},[
 'Captain {name}. If this reached you, then so did the rope. It is a short end, but it is a good one. Do not sell it. They will ask you to.',
 'Everybody will tell you the Four Seas have always been where they are. They have not. Somebody tied them.',
 'Every island has a strand of that rope, and the strands are coming loose. Start with Petalwind, where you are standing. When you hold two or three, come and see me at Smugglers Bell. I owe you an explanation, and I am too old to write it down twice. — Nan Harrow'],
 ()=>{firstWord();P.keep();P.ui.note('Follow the golden needle at the top. Drag the left stick to walk.',5200)});
const C=St.chapters=[
{at:'Smugglers Bell',need:2,hint:'Nan Harrow is waiting at Smugglers Bell. She left you the rope.',people:{nan:{...nan,at:'town-20+14'},vail:{...vail,at:'town+24+26'}},steps:[
 {do:'talk',who:'nan',text:'Find Nan Harrow',lines:['There you are. Taller than I thought. Show me your hands. …Good. You’ll do.','I made rope for forty years, and one winter a woman brought me an end to mend. No hemp in it. No wire. I held it and I could hear the sea on the other side of the world.','She said: every island is a mooring, and I am the one who moored them. I laughed. Then she tied one small knot, and the harbour bell stopped in the middle of a stroke.']},
 {do:'talk',who:'nan',text:'Hear the rest',lines:['The Splicer, I call her. She never told me her name. She left that end with me and said somebody would come who already had the feel of it.','Why tie the world? She wouldn’t say. She only cried a little, and paid me double.','Now somebody’s cutting it. Strand by strand. And where it’s cut, the water goes…'],ask:[{say:'Goes what?',reply:['Slack. No waves. No echo. My sister’s boat came out of it last month, dry as a biscuit. My sister didn’t.']},{say:'Who is cutting it?',reply:['Turn round slowly, dear. White coat. She’s been standing there since you landed.']}]},
 {do:'talk',who:'vail',text:'Speak to the woman in white',lines:['Captain {name}. Maren Vail, Shearwater Company. I won’t insult you by pretending this is chance.','You are carrying a piece of something that does not belong to anyone. We collect it. We pay well. A strand in the keel, and a ship crosses a sea in a day. Think of the medicine that arrives in time.','You could sell me yours.'],ask:[{say:'It isn’t for sale.',flag:'refused',reply:['No. It never is, the first time. Do ask yourself who tied it, and whether anyone was asked. Good sailing, Captain. I mean that.']},{say:'What do you do with an island that drifts?',flag:'asked',reply:['We write to it. …That was a joke. Some of them wanted to go, you know. Nobody had ever thought to ask them that, either.']}]},
 {do:'fight',at:'shore',foe:'cutter',n:3,text:'Company cutters are at your boat',shout:'“Just the rope, please, Captain.”'},
 {do:'talk',who:'nan',text:'Go back to Nan',lines:['You fight like someone who was never taught. Keep that.','They keep a ledger, at Glass Harbor, in the Tide Palace. Everything they cut, weighed and written down. I would dearly like to know what the rope weighs.','Tie or loosen as you see fit out there. I’ve made rope all my life, and I still couldn’t tell you which is kinder.']}],
 after:'Nan wants to know what is in the Company’s ledger, at Glass Harbor.'},
{at:'Glass Harbor',need:5,hint:'The Company keeps its ledger in the Tide Palace at Glass Harbor.',people:{clerk:{name:'Tobin',role:'Company clerk',at:'town+30+10',look:{coat:'#dfe6e4',hair:'#8f4233',style:2,seed:4}}},steps:[
 {do:'talk',who:'clerk',text:'Find someone who talks',lines:['I’m not supposed to talk to people with ropes.','I’m also not supposed to have nightmares about a ledger, and yet. Guards walk the court in circles. They look where they’re going, never where they’ve been.','If you read it… tell me I added it up wrong.']},
 {do:'sneak',at:'capital',n:5,text:'Reach the ledger room. Stay out of the lanterns’ light',foe:'cutter',prop:'book',caught:'“Inspection!”'},
 {do:'tell',who:'The Company’s ledger',lines:['Four hundred and six strands, weighed on a very good scale. And beside each: a length. Not in fathoms. In hours.','At the foot of the last page, somebody has added it up. Three hundred and sixty-five days, five hours, and some minutes.','Under it, in small careful writing: “One year. Whose?”']},
 {do:'fight',at:'capital',foe:'duelist',boss:'The Night Inspector',epithet:'Shearwater Company',text:'He was behind the door',with:['cutter',2]},
 {do:'talk',who:'clerk',text:'Tell Tobin',lines:['So it does come to a year. I checked it eleven times.','The rope isn’t made of rope at all, then. It’s made of a year. Somebody took a year from somewhere and twisted it.','There’s an old song about it, up in the snow. The White Choir. My gran sang it. She always stopped before the third verse and said: that’s all there is. But there was a gap, you know? Like a tooth.']}],
 after:'The rope weighs one year. A song at The White Choir has a verse missing.'},
{at:'The White Choir',need:9,hint:'An old song at The White Choir has a missing verse.',people:{alder:{name:'Alder',role:'choir master',at:'harp+16+20',look:{coat:'#663550',hair:'#b8d8d4',style:10,seed:22,body:'giant'}}},steps:[
 {do:'talk',who:'alder',text:'Ask Alder about the third verse',lines:['Third verse? There is no third verse. We stop, we breathe for exactly nine bars, and we go on.','…Why do we do that? I have conducted this for thirty years. Nobody ever asked me why we breathe for nine bars.','Bring your rope. Play the two verses we have, and hold still in the gap. Let us hear what is not there.']},
 {do:'repeat',at:'harp',prop:'bell',n:5,length:6,text:'Play the two verses on the ice bells',verb:'Strike'},
 {do:'still',at:'harp',time:10,text:'Nine bars of silence',show:'slack',count:5,dist:40,shout:'The rope begins to hum by itself.',foe:'slack',moved:'They heard you. They came closer.'},
 {do:'tell',who:'The third verse',lines:['It is not sung. It is remembered: hundreds of voices, very quiet, all together, saying numbers.','No. Not numbers. Dates. Every day of a year. And after each day, a voice says: “Mine.”']},
 {do:'fight',at:'harp',foe:'slack',n:4,text:'They have followed the song out',shout:'They have your height. They have hands.'},
 {do:'talk',who:'alder',text:'Tell Alder what you heard',lines:['“Mine.” As if they were handing something over. Not as if it were taken.','I had a brother, Captain. I am almost certain. I remember laying two plates.','There is a man at Archive Bay who measures tides. He wrote to me once: had we, too, mislaid a year? I thought he was mad. Give him my apologies.']}],
 after:'Someone at Archive Bay has measured a missing year in the tides.'},
{at:'Archive Bay',need:14,hint:'Sol Vesper of Archive Bay found a missing year in the tide marks.',people:{sol:{...sol,at:'town+18+8'}},steps:[
 {do:'talk',who:'sol',text:'Find Sol Vesper',lines:['Tide marks! Every wall in this bay has them, one line a day. And here: look. A finger’s width of clean stone. Three hundred and sixty-five lines that nobody drew.','No flood. No drought. The sea simply has no memory of that year. And neither do we. My daughter is nine. I have ten of her birthday drawings.','The old stacks go down under the colonnade. The clay tablets are older than ink. If anyone wrote it down, it’s there. I’d go, but it’s… it’s rather quiet down there.']},
 {do:'below',at:'ruins',theme:'library',name:'The Old Stacks',dark:1,size:4,text:'Go down into the old stacks',label:'Go down',steps:[
  {do:'find',near:['b','c','d'],n:3,prop:'book',tint:'#8a5a3a',tint2:'#ffd257',text:'Find tablets from that year',each:['“…so it was put to the vote…”','“…every island, and every soul on it, one hand each…”','“…and it was agreed that nobody would remember agreeing.”'],trap:{foe:'shade',n:2,on:2}},
  {do:'fight',at:'end',foe:'shade',boss:'The Reader',epithet:'Moves only when unseen',text:'Someone is reading behind you',hp:16}]},
 {do:'talk',who:'sol',text:'Bring them to Sol',lines:['Put to the vote. Put to the vote! Nobody stole a year. We gave it. All of us. One year each, twisted into a rope, and then we asked to forget, because…','Because what? What do you want so badly that you’d pay a year for it, and so shameful, or so sad, that you’d pay to forget you wanted it?','And there’s this. If a year of everyone’s life is in that rope, then where it’s cut… the year comes out. Captain. The people in the Slack. I think they’re us.'],ask:[{say:'Us?',reply:['The us that lived that year. They went on without us, in there. They’ve had no weather and no birthdays. I should think they’d like to come home.']}]}],
 after:'The world voted to give up a year, and to forget it. In the Slack are the people of that year. The Sunken Choir went under it whole.'},
{at:'Sunken Choir',need:20,hint:'Sunken Choir once went under the Slack whole, and came back.',people:{child:{name:'A child',role:'pale as paper',at:'wild',kind:'slack',size:.6}},steps:[
 {do:'go',at:'wild',text:'Someone small is standing out there alone',rule:{say:'No sound carries here.',hush:1,fog:.004,dark:.5,dread:1,tone:'#b8c0c4'}},
 {do:'talk',who:'child',text:'Speak to it. Softly',lines:['Is it still Tuesday?','It’s been Tuesday for ever such a long time. Mama said stay by the wall till it’s Wednesday, and I stayed.','You have a warm face. We remember those.'],ask:[{say:'What’s your name?',reply:['I had half of one. The other half is out there with you. She’d be big now.']},{say:'What do you want?',reply:['Wednesday.']}]},
 {do:'follow',who:'child',to:['harp'],v:40,text:'Follow the child',talk:['They cut it here.','When they cut it we could hear you. All of you. Eating.','Don’t run. It makes the others hungry.'],foe:'slack'},
 {do:'below',at:'harp',theme:'slack',name:'The Drowned Aisle',dark:.6,size:4,text:'Go down where the singing comes from',steps:[
  {do:'order',at:'b',prop:'grave',names:['the stone marked Spring','the stone marked Winter','the stone marked Autumn','the stone marked Summer'],answer:[0,3,2,1],verb:'Touch',clue:'Put the year in order, from the first thaw',text:'Four stones, out of order',foe:'slack'},
  {do:'fight',at:'end',foe:'slack',boss:'The Whole Congregation',epithet:'Four hundred voices, one mouth',size:2.2,hp:26,ways:['drain','slam','drain'],call:['slack',2],text:'They are singing to you'}]},
 {do:'talk',who:'child',text:'The child is waiting',lines:['You put it in order. Nobody ever did. It was nice, for a minute. It was nearly Wednesday.','There’s a lady who comes and sits with us. She cries, so it’s wet, which is a change. She lives in the snow, at the crown. She said her name’s Ione, and it’s all her fault.']}],
 after:'The Splicer has a name: Ione. She lives in the snow, at Crown of Ice.'},
{at:'Crown of Ice',need:27,hint:'Ione, the Splicer, lives at Crown of Ice.',people:{ione:{name:'Ione Marrow',role:'the Splicer',at:'manor',look:{coat:'#4b5f86',hair:'#e9e4de',style:7,seed:15,body:'human'}}},steps:[
 {do:'defend',at:'manor',time:40,foe:'cutter',n:2,text:'The Company is at her door. Hold it',prop:'door',tint:'#bfe8ff',size:1.2,shout:'“Madam Marrow! We only want to talk!”'},
 {do:'talk',who:'ione',text:'Speak to the Splicer',lines:['They always want to talk. Come in, mind the step. You brought my rope end. So it was you Nan chose.','I was a harbour pilot. The seas were drifting. A finger’s width a year at first, then a mile. Islands sailed out over the edge of every chart, with the lamps still lit. You could stand on the beach and wave.','Mine was called Tamsin’s Rest. My little girl was on it. I was on the other side of a widening strait, with a boat that was one day too slow.']},
 {do:'talk',who:'ione',text:'Let her go on',lines:['So I learned to splice things that aren’t rope. And I went from island to island for ten years and asked: would you give a year, to keep each other?','They said yes. All of them. It was the only thing this world ever agreed on. And I tied it, and it held, and it was one island too short.','Mine. Of course mine. They all voted to forget, so they wouldn’t have to know that. I didn’t vote.'],ask:[{say:'I’m sorry.',reply:['Yes. Well. It keeps.']},{say:'You did it to save her, not them.',reply:['Both. It can be both. I’ve had a long time to look at it.']}]},
 {do:'give',who:'ione',coins:1,text:'She asks for one coin, for luck',poor:'Even a ropemaker has one coin.',kind:['Never mind. Owe it to me.']},
 {do:'talk',who:'ione',text:'Ask what happens now',lines:['The Company’s Miss Vail thinks if she cuts all of it, the seas drift free and the year goes back to those who gave it. She’s right.','I think if you tie all of it, nobody else ever stands on a beach and waves. I’m right, too. And the ones in the Slack stay in Tuesday for good.','Before you choose, go and look her in the eye. Vail. She has a flagship called the Even Keel, and a reason. People like her always have a reason. Off Cinder Relay.']}],
 after:'Ione tied the seas so that no one would lose anyone again. Maren Vail means to cut all of it. Her flagship lies off Cinder Relay.'},
{at:'Cinder Relay',need:34,hint:'Maren Vail’s flagship, the Even Keel, lies off Cinder Relay.',people:{vail:{...vail,at:'shore'}},steps:[
 {do:'sink',at:'sea',foe:'crown',boss:'The Even Keel',text:'Sail out to the Even Keel',shout:'“Captain {name}. I did hope it would be you.”'},
 {do:'talk',who:'vail',if:'supper-table',text:'Vail has come ashore, in a blue scarf',lines:['Don’t look at it. It’s *cold*.','…She’s written. She wants to know whether you’re eating.']},
 {do:'talk',who:'vail',text:'Vail has come ashore, alone',lines:['You’ve ruined my shoes. …Sit down, Captain. There’s nobody left to be formal for.','I was born during it. The year. Do you understand? There is no me before it. My mother remembers wanting a child and then having a one-year-old, and she could never quite look at me.','She’s in there. The one who held me first. I’ve seen her, at the edge of the Slack. She has my hands. I am going to cut every strand of it and let her out.'],ask:[{say:'And the islands that drift apart?',reply:['They’ll have ships. I’ll give them mine. It’s what I built them for.']},{say:'I understand.',flag:'kind',reply:['I rather think you do. How inconvenient.']}]},
 {do:'talk',who:'vail',text:'Hear her out',lines:['There’s one thing neither of us has: that year itself. What was said. What was promised. The far people at Mnemonic Key collect memories nobody wants. Theirs isn’t a guess.','Go and look. If you still want to tie it after that, I’ll stand on the other side and we’ll see. But look first.'],ask:[{say:'Come with me.',flag:'together',reply:['…No. I know what I’d ask them to show me. I’d never leave.']},{say:'I’ll look.',reply:['Good. Mind the shoes.']}]}],
 after:'Vail was born in the missing year. The Archive at Mnemonic Key may have kept it.'},
{at:'Mnemonic Key',need:42,hint:'The Archive at Mnemonic Key keeps memories nobody wanted. Perhaps the year is there.',people:{},steps:[
 {do:'answer',at:'center',prop:'shard',tint:'#b9a8ff',tint2:'#8affef',name:'The Archive',text:'Ask the Archive for the year',label:'Ask',lines:['WE HAVE IT. IT WAS LEFT WITH US, UNLABELLED, BY EVERYONE.','WE RELEASE A MEMORY ONLY TO ITS OWNER. ANSWER AS THE OWNER WOULD.'],q:'WHAT DID YOU SAY, WHEN THE DAY WAS CALLED?',options:['“Mine.”','“Hers.”','“Not mine.”'],right:0,yes:['CORRECT. COME IN, OWNER.'],no:['THAT IS WHAT A THIEF WOULD SAY.'],foe:'wisp'},
 {do:'below',at:'center',theme:'dream',name:'The Year',size:4,text:'Walk into the missing year',label:'Go in',steps:[
  {do:'find',near:['a','b','c','d'],n:4,prop:'lamp',tint:'#ffe9a0',text:'Four evenings of that year',each:['A quay, crowded. People laughing with their arms round strangers. They know they’ll forget. They’re making the most of it.','A choir in the snow, with every voice in it. The third verse is a joke about a goat.','A young woman in a white coat, no: a nurse. She holds a baby up to a window and says: look, Maren. Boats.','A pilot, Ione, very tired, with the two ends of a rope. She can’t hold both. She looks round for a pair of hands.']},
  {do:'go',at:'end',text:'Somebody is holding the other end',prop:'strand'},
  {do:'tell',who:'The Year',lines:['A child steps out of the crowd and takes the other end. Eight, maybe nine. Holds on while the whole world pulls. Doesn’t let go.','Ione says: you’re strong. What’s your name?','The child says yours.','“When it comes loose,” says Ione, “I’ll need those hands again. Shall I ask somebody to find you?” And you say…'],},
  {do:'fight',at:'end',foe:'shade',boss:'The One Who Stayed',epithet:'Has your face',look:{seed:7},ways:['rush','shy','charge'],hp:24,text:'You were in here all this time',size:1.25}]},
 {do:'tell',who:'{name}',lines:['You gave a year, too. The best one, by the look of it. You held the other end of the world when you were nine.','Nobody was robbed. Nobody was asked twice, either. And the ones who live in that year have never been asked at all.','So. Ask them.']}],
 after:'You held the other end of the rope when you were nine. Before the end, people should be asked again. First Light is where the vote was called.'},
{at:'First Light',need:50,hint:'The vote was called at First Light. It is time to call it again.',people:{nan:{...nan,at:'kites+10+30'},ione:{name:'Ione Marrow',role:'the Splicer',at:'kites-14+34',look:{coat:'#4b5f86',hair:'#e9e4de',style:7,seed:15}},vail:{...vail,at:'kites+30+18'},sol:{...sol,at:'kites-30+20'}},steps:[
 {do:'talk',who:'nan',text:'They have all come',lines:['I wrote to everyone. My wrist’s ruined. They came, look at that. Even her.','Ring the high bell and ask. It’s your voice they’ll know: you’ve been on their beaches.']},
 {do:'race',at:'center',gates:6,gap:60,time:40,prop:'beacon',text:'Light the calling fires along the ridge',shout:'Fire to fire, before the first goes out!'},
 {do:'talk',who:'vail',text:'Hear Maren Vail',lines:['Cut it. All of it. Let the year come home, and let the seas go where they like. We’re grown. We have ships.','I’ll say this for you, Captain. You’re the first person with a rope who ever asked.']},
 {do:'talk',who:'ione',if:'foundry',text:'Ione has heard about the bell',lines:['He made one for Tamsin’s Rest. Nan told me. With the rope still round it.','I’d thought I was the only one who’d ever written that name down.']},
 {do:'tell',if:'returned',who:'The two Lios',lines:['There’s a boat from Drift Crown, with two men in it who row in perfect time. One of them has brought a jar of honey.','“You said he’d be asked,” says one. The other one, very pale, puts up his hand, like a boy in school, and keeps it up.']},
 {do:'talk',who:'ione',text:'Hear Ione Marrow',lines:['Tie it. Once, properly, and I’ll sit with the ones inside until I’m one of them. Nobody else ever stands on a beach.','But I’ve been wrong by exactly one island before.']},
 {do:'talk',who:'sol',text:'Hear Sol Vesper',lines:['I’ve been reading about rope. Did you know a mooring with no give in it snaps in the first storm? You leave some. Sailors have a word for it.','They call it slack. We’ve been frightened of the wrong thing. It isn’t the slack that’s cruel. It’s that we put all of it in one place, and people in it.']},
 {do:'tell',who:'First Light',lines:['You ask. From every beach you ever walked on, an answer comes: lamps, up and down the dark. So many for holding on. So many for letting go. And a great many just blinking, slowly, which in harbour code means: you decide, we trust you, please be quick.','The Great Knot is inside the Rust Divide. The way in is under Crown of Wind.']}],
 after:'The islands have answered. The Great Knot lies under Crown of Wind.'},
{at:'Crown of Wind',need:58,hint:'The way to the Great Knot is under Crown of Wind.',people:{},steps:[
 {do:'below',at:'high',theme:'root',name:'Under the Divide',size:5,dark:.7,text:'Find the way down to the Great Knot',label:'Go down',steps:[
  {do:'fight',at:'b',foe:'slack',n:3,text:'They are awake'},
  {do:'turn',at:'c',n:3,prop:'gear',tint:'#c98a3a',text:'Three great pins hold the knot. Set each to its post'},
  {do:'fight',at:'d',foe:'golem',n:2,text:'The knot has keepers'},
  {do:'fight',at:'end',foe:'slack',boss:'The Year',epithet:'Three hundred and sixty-five days, five hours',size:2.6,hp:46,tint:'#f3ead2',tint2:'#c9b98f',eye:'#3a2f5a',ways:['slam','drain','charge','shoot'],call:['slack',2],text:'It has been waiting for you'},
  {do:'tell',who:'The Year',lines:['It stops. It isn’t beaten, it’s just stopped. It has everyone’s face, one after the other, and then it has yours, at nine.','“Is it Wednesday?” it says.']},
  {do:'use',at:'end',prop:'knot',tint:'#ffe08a',tint2:'#caa46a',size:1.6,text:'The Great Knot',label:'Put your hands on it'}]}],
 end(){St.finale()}}
];
// Scenes between the chapters. They have a place of their own in the save, so old voyages keep their count. from/to: chapters; need: strands.
const mother={name:'Edda Vail',role:'harbour nurse, retired',at:'town+48-12',look:{coat:'#8fa7a0',hair:'#cfcac2',style:9,seed:21,body:'human'}};
const B=St.between=[
{id:'supper',at:'Winter Post',from:4,to:6,need:17,hint:'Maren Vail has asked you to supper, at Winter Post. The card says: no cutters.',people:{vail:{...vail,at:'town+26+16',after:['I’ve eleven more of these to visit. I’d like to be back before it snows, and it always snows.']},edda:{...mother,after:['She never wears the scarf. I knit her one every year. I’ve seen her fold them.']}},steps:[
 {do:'talk',who:'vail',text:'Maren Vail has asked you to supper',lines:['You came. I had a bet with myself. No cutters tonight, no clerks. I’ve sent them off to be cold somewhere else.','I’d meant to do this properly, with a tablecloth. But there’s fever in the lower street, and the boat’s in with the medicine, so you’ll have to hold a box instead of a glass.','You wanted to know what a strand is *for*, Captain. Come on. Mind the ice.']},
 {do:'carry',from:'shore1',to:'town',care:'hit',prop:'jar',tint:'#d8e6ea',text:'Carry the medicine up from the boat. Don’t drop it',warn:'“That’s eleven people you’re holding. No, I’m not trying to frighten you. Well. A little.”',drop:'It’s only cracked. Vail doesn’t say a word. She hands you the next one.'},
 {do:'find',near:'town',n:3,spread:46,prop:'lamp',tint:'#ffe2a8',grab:'Knock',text:'Three doors with a rag tied to the handle',each:['A man takes the jar in both hands and says thank you to the *jar*.','Nobody answers. Vail goes in anyway. She’s in there for a while. When she comes out she’s rolled her sleeves down again, and she says, “Next.”','A girl of six, sitting on the step. “Are you the lady with the fast boat? My gran says you’re wicked.” Vail says: “Your gran’s quite right. Two spoons, before bed.”']},
 {do:'talk',who:'vail',text:'She’s sitting on an empty crate',lines:['This came from the Glass Belt. It’s six weeks, by an honest wind. It took a day and a half, because there’s a strand in my keel that I cut off a rock with nobody on it.','And somewhere an island moved a finger’s width. I know. I write it down. I write *all* of it down.','You’ve been thinking I don’t know what it costs.'],ask:[
  {say:'I did think that.',flag:'fair',reply:['Most people do. It’s easier for them, and it’s useful to me.','You’re the first one who’s said so with a box in their hands.']},
  {say:'It’s a good reason. It’s still theirs.',flag:'firm',reply:['Yes. That’s the part I can’t add up. Tobin can’t either, and he’s *excellent*.']}]},
 {do:'talk',who:'edda',text:'An old nurse has been watching the two of you',lines:['You’re the one with the rope. She’s talked about you. She doesn’t talk about people.','I’m her mother. I ought to say that straight, since she won’t. I’ve got her first tooth. I’ve got her first *shoe*. And before the shoe there’s nothing. One day I was a girl who’d have liked a baby, and the next there she was on my hip, a year old, and looking at me as if I’d changed.','She knew. Babies know. Somebody had held her the whole of that year, and it was me, and it *wasn’t*.','I love her. I’ve told her so. She always says “thank you”.'],ask:[
  {say:'Come and sit with us.',flag:'table',reply:['With… now? She won’t like it.','…I’ll fetch the scarf.']},
  {say:'I’ll tell her you said so.',flag:'told',reply:['Tell her it’s blue, this year.']}]},
 {do:'tell',who:'Supper',if:'table',lines:['Three people on crates, in the snow, eating soup from the jars’ lids. Nobody says anything that matters. Edda asks whether you’re warm enough. Vail says that she’s *always* like this.','When the lamp’s nearly out, Vail puts the scarf on. She does it as if it were a thing one does in cold weather, and looks at nobody.']},
 {do:'tell',who:'Supper',if:'told',lines:['You tell her it’s blue. Vail goes on stacking crates, all eleven, with the labels to the front.','“It’s always blue,” she says at last. And then, to the crates: “It’s a very *good* blue.”']}],
 after:'Maren Vail has a mother, who loves her and doesn’t remember her first year.'},
{id:'foundry',at:'Bellwater',from:5,to:8,need:23,hint:'The bells of Bellwater have begun to ring under the water, all by themselves.',people:{osk:{name:'Oskar Thole',role:'bell founder, the last',at:'town+22-16',look:{coat:'#5a3b2a',hair:'#8d8780',style:6,seed:511,body:'broad'},after:['I’ve started a new one. I’ve told nobody what I’m writing on it. You could guess.']}},steps:[
 {do:'talk',who:'osk',text:'The bell founder hasn’t slept',lines:['You hear it? No? Put your ear on the wall. …There. *That* one.','My grandfather’s foundry’s down there. It went under when the lagoon rose, moulds and all. And for a week now it’s been ringing. In *order*. Somebody’s counting.','I can cast a bell. I can’t swim. It’s a silly thing for a man to be, here.']},
 {do:'below',at:'town',theme:'reef',name:'The Drowned Foundry',dark:.6,size:5,text:'Go down to the drowned foundry',label:'Go down',out:'You come up. It’s so quiet that you can hear the ropes creak.',steps:[
  {do:'find',near:['b','c','d'],n:3,prop:'bell',tint:'#b98a4a',grab:'Rub the green off',text:'Read what was cast into the bells',each:['“For Petalwind. Given by all, one hand each.” There’s a hand pressed into the bronze. It’s *yours*-sized. It’s everyone’s-sized.','“For Tamsin’s Rest.” It’s finished. It’s polished. It was never sent. There’s still a rope round it, for lifting.','“To be rung when it comes loose, so that they know, and can be asked again.” So somebody *did* mean to ask again. They made a bell for it. And then forgot.']},
  {do:'turn',at:'c',n:3,prop:'gear',tint:'#c98a3a',text:'Free the great frame. Three pins, rusted in',verb:'Heave'},
  {do:'fight',at:'end',foe:'drowned',boss:'The Ringer',epithet:'Three hundred and sixty-four, three hundred and sixty-five, one',hp:20,ways:['slam','drain','slam'],text:'Somebody has been counting down here',shout:'It isn’t angry. It’s lost its place.'},
  {do:'repeat',at:'end',prop:'bell',n:4,length:5,text:'Help it finish the count',verb:'Ring'}]},
 {do:'talk',who:'osk',text:'Tell Oskar what’s written on them',lines:['“So that they can be asked again.” That’s my grandfather’s lettering. That’s his *R*. He could never do an R.','They meant to be decent about it, then. They just didn’t leave a note.','There’s one for an island I’ve never heard of. Tamsin’s Rest. It’s the best thing he ever made. What do I do with it?'],ask:[
  {say:'Hang it. Ring it at dusk, out to sea.',flag:'rung',note:'In case somebody’s listening, past the edge of the chart.',reply:['For an island that isn’t there.','…I’ll grease the bearing. It’ll want to carry.']},
  {say:'Keep it dry. Somebody will come for it.',flag:'kept',note:'Ione ought to see it with her own eyes.',reply:['Then I’ll put a cloth on it. And I’ll take the cloth off on Sundays, so it doesn’t think it’s been forgotten.']}]}],
 after:'They had meant to ask again. A bell was cast for it at Bellwater, and one for Tamsin’s Rest, that was never sent.'},
{id:'returned',at:'Drift Crown',from:6,to:8,need:31,hint:'Drift Crown was gone for a night, and has come back. Nobody there will say where from.',people:{lio:{name:'Lio Marsh',role:'fisherman, and also Lio Marsh',at:'town+22+16',look:{coat:'#4c6b7d',hair:'#5a4632',style:2,seed:541,body:'human'},after:['We take turns with the boat. I’m better at nets. I’m better at mornings.']},lia:{name:'The other Lio',role:'pale as paper',kind:'slack',at:'town+52-18',after:['It’s Thursday. I asked. It’s *Thursday*.']}},steps:[
 {do:'talk',who:'lio',text:'A fisherman is standing with his back to his own house',lines:['We went under. Friday night, the whole island, like a plate in a sink. It was quiet. And then we were up again, and it was still Friday night, and the kettle was still hot.','Only there’s one more of us than there was.','He’s in my chair. He’s got my *hands*. He knew where the good knife was. I’ve told people I’m airing the house.']},
 {do:'go',at:'town',text:'Go and look at who’s in the house',rule:{say:'The sound goes out, like a lamp.',hush:1,fog:.003,dark:.4,tone:'#b8c0c4'}},
 {do:'talk',who:'lia',text:'He’s sitting very straight, so as not to be any trouble',lines:['I haven’t touched anything. I only sat down. I’d been standing for thirty years.','I know that he had my life. I’m not cross about it. He’s done it quite well. I wouldn’t have married Anneke, I’d have been too shy.','I’d just like to see a morning. One, if it’s not in the way.']},
 {do:'defend',at:'town',prop:'lamp',tint:'#ffe9a0',time:36,foe:'slack',n:2,text:'The others have followed the light. Keep the lamp burning till it’s day',shout:'They don’t want to hurt anybody. They only want *in*.',lost:'It gutters, and comes back. Hold on. It’s nearly light.'},
 {do:'tell',who:'Morning',lines:['It comes up grey, and then not grey. The pale man goes out on the step in his socks. He looks at it the way people look at the sea when they’ve been told about it.','The other Lio comes and stands next to him. After a while he goes in, and comes out with two cups.']},
 {do:'talk',who:'lio',text:'Lio has a question',lines:['He takes it with *honey*. I’d forgotten I liked honey.','You’ve got the rope. You’ll know. If you tie it all up tight, does he go back?'],ask:[
  {say:'I think so. Yes.',flag:'honest',reply:['Right. …Right.','Then I’d want somebody to ask *him*. Would you do that? Before you do anything? Would you see that somebody asks?']},
  {say:'I don’t know yet. But he’ll be asked.',flag:'asked',reply:['That’s all right, then. That’s more than we got.','He says would you like a cup. He’s been wanting to say that to someone.']}]}],
 after:'On Drift Crown a man has come home to himself. Whatever you do with the rope, those inside ought to be asked.'}
];
const due=()=>{const s=P.save;return s.flags.ending||s.flags.over?null:B.find(c=>s.chapter>=c.from&&s.chapter<=c.to&&s.strands>=c.need&&!s.between?.[c.id]?.done)};
St.finale=()=>{
 const s=P.save,both=s.tied.length>=5&&s.loosed.length>=5;
 P.ui.say({name:'The Great Knot'},['Every strand you ever touched is in here. '+s.tied.length+' you tied. '+s.loosed.length+' you let go. You can feel both kinds, and they feel like the same hand.','What do you do, Captain {name}?'],null,[
  {say:'Tie it. For good.',note:'No one drifts away again. The year stays where it is.',then:()=>St.ending('tie')},
  {say:'Cut it. All of it.',note:'The year comes home. The seas go where they like.',then:()=>St.ending('cut')},
  {say:'Splice it. With slack in it.',note:both?'Let it stretch. It will cost you your own rope.':'You would need to have tied five islands and let five go, to know how both feel.',off:!both,then:()=>St.ending('splice')}])
};
St.ending=how=>{
 const s=P.save;s.flags.ending=how;P.sound('win');P.ui.flash('#fff3c0',.9);
 const text={
  tie:['You pull. Somewhere behind you Ione takes the other end, and this time there are two of you, and it reaches.','All round the world anchors stop dragging. A strait that had been widening for a hundred years changes its mind.','The Slack closes like an eye. Just before it does, a small voice says: “Oh. All right.” And Ione’s says: “Budge up. I’ll tell you about Wednesday.”','Nobody will ever stand on a beach and wave again. You are the only one who knows what it cost. You have always had good hands.'],
  cut:['It parts with a sound like a held breath let go. And then they come: out of the quiet water, blinking, up every beach in the world.','Some find a door they know, and somebody opens it who has their face, only older. There’s a great deal of standing about. Somebody puts a kettle on.','Maren Vail is on a beach with a woman who has her hands. Neither of them says anything at all.','By morning the horizon has moved. Islands lean out under their own sails. The charts are useless. Every captain in the Four Seas is grinning like a child.'],
  splice:['You take your own rope, all of it, every strand and every knot you learned, and lay it into the Great Knot, over and under. It isn’t one hard bight any more. It’s a hundred thousand small loose ones. It gives.','The year runs out along it like water into a dry field: a day here, an hour there. Everybody in the world stops, and remembers one evening. Just one. It’s a good one.','And out of the Slack they walk home, because there’s no Slack any more, only a bit of slack, everywhere, the way there ought to be. Islands will drift. A little. Then they’ll feel a tug, and come and see how you are.','Off the edge of the oldest chart, a lamp is moving closer. It’s an island. It has been trying to come back for years. Ione is already running down the beach.']}[how];
 if(how==='splice'){const k=s.worn[0]||s.knots[0];s.knots=k?[k]:[];s.worn=k?[k]:[];text.push(k?'One knot is still in your hand: the '+P.knots[k].name+'. You weren’t asked to give everything. You never were.':'Your hands feel light.')}
 endLog(how);P.keep();
 P.ui.say({name:how==='tie'?'Held':how==='cut'?'Adrift':'Slack'},text,()=>{P.ui.title('Captain '+(s.name||''),'The Long Rope');P.keep();setTimeout(()=>P.ui.note('There are still islands with a strand to settle. The sea is all yours.',5000),3200)})
};
const endLog=how=>P.log('The Great Knot',{tie:'You tied the world fast.',cut:'You cut the world loose.',splice:'You spliced the world, with some give in it.'}[how]);
// The Great Knot waits for its answer, however often the game is closed in front of it.
St.resume=()=>{if(P.save.chapter===C.length&&!P.save.flags.ending)St.finale()};
St.mend=()=>{
 const s=P.save;if(s.name&&!s.chapter&&!s.leads['Smugglers Bell'])firstWord();
 if(s.flags.ending&&s.log.length<150&&!s.log.some(l=>l.where==='The Great Knot'))endLog(s.flags.ending);
 const n=now(),old=C[s.chapter-1];if(n&&old&&!s.leads[n.at])s.leads[n.at]=n.hint;
 return rings()
};
const now=()=>C[P.save.chapter],said=()=>Object.assign({},...Object.entries(P.save.between||{}).map(([id,r])=>r.done?{[id]:1,...Object.fromEntries(Object.keys(r.flags||{}).map(f=>[id+'-'+f,1]))}:{}));
St.ready=()=>now()&&P.save.strands>=now().need;
St.land=(b,start)=>{
 const c=now(),m=due();
 if(m?.at===b.name){const all=P.save.between=P.save.between||{},rec=all[m.id]=all[m.id]||{i:0,flags:{}};
  return start({...m,end(){rec.done=1;P.save.heart=(P.save.heart||0)+1;P.log('The Long Rope',m.after);P.keep();P.ui.note(m.after,6000)}},rec)}
 if(!c||c.at!==b.name||P.save.strands<c.need)return;
 const rec=P.save.story=P.save.story?.ch===P.save.chapter?P.save.story:{ch:P.save.chapter,i:0,flags:said()};
 start({...c,end(){P.save.chapter++;P.save.story=null;P.log('The Long Rope',c.after||'');const n=now();if(n)P.save.leads[n.at]=n.hint;P.keep();if(c.after)P.ui.note(c.after,6000);c.end?.()}},rec)
};
St.summary=()=>{
 const c=now(),s=P.save,e=s.flags.ending;if(!c)return {tie:'You tied the Four Seas fast. It is very quiet, some nights.',cut:'You cut the rope. The seas go where they like, and so do you.',splice:'You spliced the rope with some give in it. The islands come and go. They always write.'}[e]||'';
 const prev=C[s.chapter-1],x=due();if(x)return (prev?prev.after+' ':'')+x.hint;return (prev?prev.after+' ':'')+(s.strands>=c.need?c.hint+' Your rope is long enough: go to '+c.at+'.':(prev?'':'Somebody left you a rope end. ')+'It needs '+(c.need-s.strands)+' more strand'+(c.need-s.strands===1?'':'s')+' to reach further. ')
};
// Where the needle points when the island you're on has nothing more to ask.
St.pointer=()=>{
 const s=P.save,go=(b,text)=>({text,x:b.x,z:landing(b)});
 if(P.time<(St.at||0)&&St.p)return St.p;St.at=P.time+1.5;
 let b=s.aim&&P.isle(s.aim);if(b&&P.done(s.aim)){s.aim=null;b=null}
 if(b)return St.p=go(b,'Steer for '+b.name);
 const c=now();const x=due();if(x)return St.p=go(P.isle(x.at),x.hint);if(c&&s.strands>=c.need)return St.p=go(P.isle(c.at),c.hint);
 const m=P.me(),score=w=>P.far(w.x,w.y)*(s.leads[w.name]?.6:1);
 b=worlds.filter(w=>w.culture&&P.tales[w.name]&&!P.done(w.name)).sort((u,v)=>score(u)-score(v))[0];
 return St.p=b?go(b,(s.leads[b.name]||s.reached[b.name]?'Next: '+b.name:'An island nobody told you about')):null
};
St.crewTalk=k=>{const c=P.save.chapter,out=P.crew[k].talk.slice();
 if(c>=4&&c<7)out.push({sol:'I keep thinking about the us in there. I hope they’re kinder than we are.',pip:'My bell sounds different near the Slack. Like it’s asking.',oru:'My mother sewed two of every kite, that year. She never knew who the other was for.'}[k]||'I had a dream it was Tuesday.');
 if(c>=7&&c<11)out.push({cass:'You were nine? I’d have let go.',della:'Everything needs a bit of give. Ask any lock gate.',bram:'I’ve a stack of letters with no address. All in my own hand.'}[k]||'Whatever you pick, Captain, I’ll haul on it.');return out};
// Every landing with Oru aboard brings word of somewhere else.
P.tale.after=b=>{if(P.has('oru'))P.sea.rumour();return rings()};
// The purse for all ten Rings, once. Returns what there is to tell about it.
function rings(){
 const all=worlds.filter(w=>/ Ring$/.test(w.name));if(P.save.flags.rings||!all.every(w=>P.done(w.name)))return [];
 P.save.flags.rings=1;P.coins(200);P.log('The Ten Rings','A whole day, from bread to starlight, went round by hand.');
 return ['Ten rings, ten hours. When the last strand’s settled, something goes round them, like a finger round the rim of a glass.','For one moment it’s dawn and noon and midnight all at once, and ten people who’ve never met look up, and *wave*.','There’s a purse on your deck. It’s got ten sorts of knot in the string.']
}
}
