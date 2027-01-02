'use strict';
// 034 · Three voyages in one world. The Adventure has the Long Rope (story.js); a Pirate has a name and a price on it.
// Each voyage has a save of its own. Here: the pirate's story, what counts as daring, and the doors between the voyages.
{
const P=Play,St=P.story,rope={...St},side=()=>P.save.side||'adventure',mine=()=>side()!=='adventure';
const F={};// the burning ship, further down
const A=()=>P.save.arc=P.save.arc||{ch:0,i:0,flags:{}};
// ---- A price on your head
const steps=[100,250,500,1000,2000,4000,8000];
P.fame=(n,why)=>{
 if(side()!=='pirate'||!n)return;const s=P.save,was=s.bounty||0;s.bounty=Math.max(0,was+n);
 const up=steps.find(k=>was<k&&s.bounty>=k);P.sound(up?'win':'coin');
 P.ui.note((up?'New posters: ':'On your head: ')+s.bounty+' coins'+(why?' · '+why:''),up?4200:2600);
 if(up)P.log('The poster','They print you again. '+s.bounty+' coins now'+(why?', '+why:'')+'.');
};
// Daring counts. Whom you hurt doesn't: ordinary people are worth nothing, and nobody pays for wild things.
// A Marine has two names that count: what the people think, and what the office thinks. They seldom rise together.
const ranks=['Recruit','Mate','Sergeant','Lieutenant','Captain','Commodore','Rear Admiral','Vice Admiral','Admiral','Fleet Admiral'],dots=n=>(n<0?'▽'.repeat(Math.min(6,-n)):'●'.repeat(Math.min(6,n))+(n>6?' '+n:''))||'○';
P.regard=(honour,standing,why)=>{
 if(side()!=='marine')return;const s=P.save;s.honour=(s.honour||0)+honour;s.standing=(s.standing||0)+standing;
 const say=(n,k)=>k?n+(k>0?' ▲':' ▽'):'';P.sound(honour+standing>=0?'find':'no');
 P.ui.note([say('Honour',honour),say('Standing',standing)].filter(Boolean).join('  ·  ')+(why?' · '+why:''),3600)
};
P.remember=k=>{const a=A();a.saved={...a.saved,[k]:1};a.flags[k]=1};
P.promote=n=>{P.orders?.migrate();P.save.rank=Math.max(P.save.rank||0,n);dispatchEvent(new Event('pirate-regalia'));P.sound('win');P.log('The coat','You are a '+ranks[P.save.rank].toLowerCase()+' now.')};
P.deed=(what,o)=>{
 if(side()==='marine'){if(what==='sink'&&['raider','ghost','crown'].includes(o.kind))P.regard(1,1,'for the sea lane you cleared');if(what==='tale')P.regard(1,0,'they’ll remember it at '+o.name);return}
 if(side()!=='pirate')return;
 if(what==='sink')P.fame({cutter:40,raider:15,ghost:30,crown:400,leviathan:300,arms:80,serpent:60}[o.kind]||0,o.kind==='cutter'?'for a cutter that went down':'for what you did out there');
 if(what==='beat'&&o.boss)P.fame(60,'for '+o.boss);
 if(what==='tale'){P.save.heart=(P.save.heart||0)+1;P.fame(25,'for meddling at '+o.name)}
};
P.poster=esc=>{
 const s=P.save,portrait=()=>{const url=globalThis.pirateCaptainLikeness?.();return url?'<img class="likeness" alt="Portrait of your fitted captain" src="'+url+'">':'<div class="likeness missing">Portrait not available</div>'};
 if(side()==='marine'){
  const off=s.assize==='break',rank=ranks[Math.max(0,Math.min(ranks.length-1,Math.trunc(Number(s.rank)||0)))];
  return '<div class="service"><div class="notice-heading"><small>'+(off?'HARBOUR WATCH OF THE FOUR SEAS':'MARINES OF THE FOUR SEAS')+'</small></div>'+portrait()+'<div class="notice-details"><h2>'+esc(off?s.name||'Captain':P.titled(rank))+'</h2><p>Honour <b>'+dots(s.honour||0)+'</b><br>Standing <b>'+dots(s.standing||0)+'</b><br>Might <b>'+(s.might||0)+'</b></p><small>'+(off?'':esc(P.orders?.missing?.()||'')+'<br>')+'Honour is what the people think. '+(off?'There’s no office any more. There’s a drawer.':'Standing is what the office thinks.')+'</small></div></div>';
 }
 if(side()!=='pirate')return '';
 const n=Math.max(0,Math.floor(Number(s.bounty)||0)),flag=s.colours?globalThis.pirateFlagLikeness?.(s.colours):'';
 return '<div class="poster"><div class="notice-heading"><small>FOUR SEAS · NOTICE OF PRICE</small><strong class="wanted">WANTED</strong></div>'+portrait()+'<div class="notice-details"><h2>'+esc(s.name||'Captain')+'</h2>'+(s.epithet?'<i>'+esc(s.epithet)+'</i>':'')+'<p class="reward">'+n.toLocaleString('en-US')+' <small>COINS</small></p>'+(s.colours?'<div class="flagline">'+(flag?'<img class="flagmark" alt="" src="'+flag+'">':'')+'<span>'+esc(s.colours)+'</span></div>':'')+'</div></div>'
};
P.ui.doors=()=>{
 const has=k=>{try{return JSON.parse(localStorage.getItem(playKeys[k]))}catch{return null}};
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
 const row=(k,name,text)=>{const v=has(k),here=(P.door||side())===k;return '<button class="voyage-door '+k+'" data-door="'+k+'"'+(here?' disabled':'')+'><span><b>'+name+'</b><small>'+text+'</small></span><span class="door-continue">'+(here?'Current voyage':v?.name?'Continue '+esc(v.name):'Begin')+'</span></button>'};
 const d=P.ui.open('<h2>Choose your voyage</h2><p class="dim">Each has its own captain and save.</p><div class="voyage-doors">'+row('pirate','Pirate','A black flag · seek the Unpaid Hoard')+row('marine','Marine','A uniform coat · decide what justice means')+row('adventure','Adventure','A rope end · discover the Four Seas')+'</div><button class="wide" data-x>Stay here</button>');
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;P.sound('tap');if('x' in b.dataset)return P.ui.close();if(b.dataset.door)P.chooseVoyage(b.dataset.door)}
};
// ---- The pirate's first hour
const marine={coat:'#e4e9ec',hair:'#33262c',style:4,seed:12,armed:1,body:'human'};
const kind=()=>P.save.heart=(P.save.heart||0)+1,hard=()=>P.save.heart=(P.save.heart||0)-1;
const call=(name)=>()=>{P.save.epithet=name},fly=what=>()=>{P.save.colours=what};
const pirate=[
{sea:1},
{at:'Lark Quay',title:'What the sea left',hint:'You were washed up at Lark Quay.',
 people:f=>({tess:{name:'Tess Wren',role:'sign painter',at:'town+24+12',look:{coat:'#c9582f',hair:'#2a1d1a',style:7,seed:64,body:'human'},after:['Hold still when they paint you. It’s only polite.']},
  odile:{name:'Odile Crane',role:'ship’s cook, until tonight',at:'port+10+60',gone:!f.people,look:{coat:'#5a6f3c',hair:'#8c8f94',style:3,seed:91,body:'broad'},after:['Eat something. You’re wanted. You’ll need the strength.']},
  hale:{name:'Corin Hale',role:'lieutenant of Marines',at:'port-10+50',gone:!f.officer,till:4,look:{...marine,seed:31,hair:'#b58a4a',armed:0,restPose:'hale'}}}),
 steps:[
 {do:'tell',who:'Lark Quay',lines:['Sand. Gulls. One gull in particular, standing on your chest, thinking it over.','You’ve still got the iron on one wrist, with a yard of chain, and nobody on the other end.']},
 {do:'talk',who:'odile',if:'people',text:'Somebody is making breakfast',lines:['There you are. I counted three of us out of the water, and you’re the one who went back. Sit.','They had me down as “accomplice”. I cooked. That was the whole of it. I cooked for the wrong table.','I don’t say thank you well. So: eggs.'],ask:[{say:'Come with me.',reply:['On what? We burned the last one.','…Find a ship, and I’ll find a pan.']},{say:'Go home, Odile.',reply:['I would. It’s on the other side of the people who arrested me.','Go on. I’ll be about. I’m hard to lose, I’m always the one with the smoke.']}]},
 {do:'talk',who:'hale',if:'officer',text:'The lieutenant is lying where you left him',lines:['You. I’m obliged to… to arrest you. I’d want the use of my legs for it.','You turned a burning ship round for me. I had you in irons an hour before that. I’ve been lying here trying to get it to add up.'],ask:[
  {say:'It doesn’t have to add up.',note:'Leave him your water.',flag:'spared',run:kind,reply:['No. I suppose I’ll have to put that in the report. They’ll hate it.','Captain. They’re searching the town. Lanterns, four of them. They don’t look behind them. I’ve told them and told them.']},
  {say:'Your coat, Lieutenant.',note:'A white coat walks past anybody.',flag:'coat',run:hard,reply:['You’re robbing me.','…It’s a good coat. Mind the left cuff.']}]},
 {do:'sneak',unless:'coat',at:'town',n:4,foe:'cutter',look:marine,text:'Get into town. Stay out of the lanterns’ light',caught:'“Chain! That one’s got a *chain* on!”'},
 {do:'go',if:'coat',at:'town',text:'Walk into town like you own the coat'},
 {do:'talk',who:'tess',text:'A woman with a chisel is watching your wrist',lines:['Hand on the block. Look at the sea. Don’t look at the—','*Clang.*','There. That’s for the chain, and you owe me nothing, because I’m about to be paid for you. Garrison’s ordered a poster. Forty by sixty, two colours. You’re my biggest job since the eel festival.','They gave me a face, that’s easy. And thirty coins. Thirty! I’d be ashamed to hang it. And a line for underneath, only they left that blank. What do they call you?'],ask:[
  {say:'“Still Here.”',note:'As it’s scratched inside a certain wheel.',run:call('“Still Here”'),reply:['Oh, I like that. That’ll annoy them every single morning.']},
  {say:'“The Match.”',note:'It was a very large fire.',run:call('“The Match”'),reply:['Was it you, the fire? …Don’t tell me. I’ll paint it so it looks like you.']},
  {say:'“Nobody’s Prisoner.”',run:call('“Nobody’s Prisoner”'),reply:['Long. I’ll have to go small on the Nobody.']}]},
 {do:'find',near:'town',n:5,spread:34,prop:'sign',tint:'#efdcae',tint2:'#7a5a2c',grab:'Paste it up',text:'Put your own posters up, before the thirty-coin ones dry',lines:['Between us? Whoever puts it up first decides what it says. I’ve five here. I may have made a slip of the brush with the number.'],who:'tess',each:['“A hundred? For *that*?”','“Hundred and fifty. It says so. It’s printed.”','A small girl looks at the poster, and at you, and at the poster.','“Two hundred! And I sold them a *fish*!”','Somebody has already drawn a moustache on you. It’s fame, or it’s near it.'],trap:{on:4,n:2,foe:'cutter'}},
 {do:'fight',at:'town',foe:'duelist',boss:'Sergeant Amory Pike',epithet:'Paid by the arrest',look:{...marine,seed:77,coat:'#cfd8de',style:1},with:['cutter',2],hp:9,text:'A sergeant is reading your poster aloud',shout:'“Two hundred! Lads, that’s a *roof*.”'},
 {do:'talk',who:'tess',text:'Go back to Tess',lines:['You bent him. He’ll keep the bend, too, it suits him.','Your ship. The one you burned. She never went down, did you know? Black to the rail, and sat there like a duck. They’ve towed her to the pound on Coconut Cay.','Take my uncle’s boat. He won’t mind. He’s got four, and he only ever sits in the one.']}],
 fame:140,why:'on the good paper',after:'Your burnt ship is in the pound at Coconut Cay.'},
{at:'Coconut Cay',title:'The pound',hint:'Your burnt ship is in the pound at Coconut Cay.',
 people:()=>({oke:{name:'Ferris Oke',role:'keeper of the pound',at:'port+0+60',look:{coat:'#3f6b73',hair:'#e8e2d4',style:11,seed:45,body:'human'},after:['She’s signed for. I don’t know by whom. I looked away, it’s a thing I do.']}}),
 steps:[
 {do:'talk',who:'oke',text:'Find the keeper of the pound',lines:['One hull, burnt. One wheel, not burnt, which I’ve written down as peculiar. Forty coins a day, and it’s been a day.','Are you the owner? Only I have to ask, and then I have to write what you say.'],ask:[
  {say:'I’ll pay for her.',note:'Forty coins.',flag:'pay',reply:['Will you? People mostly shout.']},
  {say:'I’m the owner.',note:'He’ll want to hear it proved.',flag:'prove',reply:['Then you’ll know a thing about her that’s not in my book.']},
  {say:'What ship?',note:'Come back when he’s looking elsewhere.',flag:'take',reply:['Quite right. What ship. …The guards change over at the lamp, if a person wanted to know that. I can’t think why they would.']}]},
 {do:'give',who:'oke',coins:40,if:'pay',text:'Forty coins for one day',poor:'Wild things and floating crates pay.',kind:['No? Then tell me something about her, and we’ll say you paid.']},
 {do:'answer',who:'oke',if:'prove',text:'Prove she’s yours',lines:['It’s an easy one. I found it when I was wiping the soot off.'],q:'What’s scratched on the inside of her wheel?',options:['A row of days, crossed out','Still here','The name of a girl'],right:1,yes:['…Yes. That’s it. I don’t know who wrote it. I’ve been saying it to myself since, going up the stairs.'],no:['No. Have a walk, and think of the night you held it.']},
 {do:'sneak',if:'take',at:'port',n:4,foe:'cutter',look:marine,text:'Get past the guards, down to the pier',caught:'“The pound’s *closed*!”'},
 {do:'talk',who:'oke',text:'She can’t sail under nothing',lines:['There’s one more line in the form. “Colours.” I can’t let a ship go with that empty, it’d be on my conscience.','I’ve paint. I’ve black cloth. I’m not saying why I have black cloth.'],ask:[
  {say:'A lit match, crossed with a key.',run:fly('a lit match and a key'),reply:['That’s two sorts of trouble. Lovely.']},
  {say:'A gull, standing on a chest.',run:fly('a gull on a chest'),reply:['…Is that a joke? It’s got a joke’s feet. I’ll do it properly.']},
  {say:'One broken link of a chain.',run:fly('one broken link'),reply:['They’ll know that one from a long way off. I expect that’s the idea.']}]},
 {do:'sink',at:'sea2',foe:'cutter',n:2,text:'Two cutters are waiting outside. Take her out',shout:'“That’s the burnt one. That’s the *burnt* one! How is it—”'},
 {do:'tell',who:'The Still Here',lines:['She’s black, she smells of smoke, and she pulls a little to the left. When the wind takes her, you feel it come up through the wheel into your hands: she’s laughing.','You’ve a ship. She’s got a name already. Somebody scratched it there before you, in the dark, with a nail.']}],
 fame:160,why:'for a ship they’d already written off',after:'You have a ship, the *Still Here*. Somebody on Halcyon Rise has sent a card. It says: “Tea?”'},
{at:'Halcyon Rise',title:'Tea with Hester Quill',hint:'Somebody on Halcyon Rise has sent you a card. It says: “Tea?”',
 people:()=>({quill:{name:'Hester Quill',role:'one of the five great captains',at:'manor',look:{coat:'#3b2a52',hair:'#f0ece4',style:15,seed:118,body:'reach'},after:['You’ve jam on your collar, dear. Leave it. It takes the edge off.']}}),
 steps:[
 {do:'talk',who:'quill',text:'Go to tea',lines:['Sit, sit. You’re the match, or the gull, or whatever it is. I’ve read you. The brushwork’s good.','I’m Hester Quill. There are five of us with our names in the big type. I’ve sunk nobody. I’ve never had to. I simply never lose a bargain, and in the end people *give* me the ship.','I have something you’d like. A page. Out of the book of everything the sea ever took and never gave back: the Unpaid Hoard. Yes, it’s real. No, I haven’t found it. I’ve one page, and so has each of the others, and we don’t speak.','Shall we bargain? One rule. Whoever moves first has lost.']},
 {do:'still',at:'manor',time:11,text:'Don’t move. Whatever she says',shout:'“More tea? …There’s a wasp on your ear, dear.”',moved:'“Ah. There. Never mind. Again?”'},
 {do:'tell',who:'Hester Quill',lines:['Her cup has stopped, halfway. It’s been stopped for some time. Something in the room lets go.','“Well,” she says. “*Well.* Forty-one years.”','And then, quite kindly: “Mr. Loss. They won. See how much.”']},
 {do:'fight',at:'manor',foe:'duelist',boss:'Mr. Loss',epithet:'He settles her accounts',hp:13,look:{coat:'#20242c',hair:'#7d8288',style:1,seed:140,armed:1,body:'reach'},ways:['dash','slam'],text:'The bookkeeper has put down his pen',shout:'“Nothing personal, Captain. It’s an audit.”'},
 {do:'talk',who:'quill',text:'Collect what you won',lines:['He’ll want a lie-down. Here. The page. I had it framed, and then I couldn’t stand it looking at me.','It’s a list. You’ll see. Every line’s a thing, and a place, and a day. And there’s a space at the end of each, where you’d write “returned”. Nobody ever has.'],ask:[
  {say:'What do you want for it?',note:'Nobody gives a page away.',flag:'owes',reply:['I want to be asked, one day, by somebody I can’t outwait: “Hester, what did *you* never give back?” You’ll know when. Now off with you.']},
  {say:'I took something from a burning ship. A letter.',note:'From the paymaster’s chest.',need:'chest',flag:'letter',run:()=>P.coins(80),reply:['The paymaster’s seal. So the Marines have a page as well! Oh, you *have* been worth the cake.','Eighty coins, for the look on my face. Go on, take it. I shan’t offer twice.']}]},
 {do:'tell',who:'The first page',lines:['“One bell, from Bellwater. Borrowed, for a wedding.”','“The word for *home*, in the old speech of Greenhook.”','“A boy’s left shoe.”','It goes on. In the margin, in a hand that isn’t Hester’s, somebody has written: *Begin with the small ones.*']}],
 fame:250,why:'because Hester Quill blinked',after:'You hold the first page of the Unpaid Hoard. Merrily Vane has another. She’s at Springtide, and she’s never been overtaken.'},
{at:'Springtide',title:'Nobody passes Merrily Vane',hint:'Merrily Vane, second of the five, is at Springtide. She’s never been overtaken.',
 people:()=>({vane:{name:'Merrily Vane',role:'one of the five great captains',at:'port+0-50',look:{coat:'#e0a020',hair:'#7a2f1d',style:19,seed:231,body:'slender'},after:['Again? *Again.* Go on. Again!']},
  pell:{name:'Old Pell',role:'her sailmaker',at:'port+18-90',look:{coat:'#4c5a66',hair:'#d5d8da',style:5,seed:74,body:'human'},after:['She’s sleeping in, today. Eleven years, I’ve never known her sleep in.']}}),
 steps:[
 {do:'talk',who:'vane',text:'A woman is sitting on a bollard, timing the gulls',lines:['Eleven seconds, pier to pole. That one’s a slacker. You’re the new poster! You’re *late*. I thought you’d come yesterday.','I know what you want. It’s in my left boot. I run on it, for luck. You’ll have it if you get round the island before me. Nobody has. Isn’t that dull? I think that’s so *dull*.','No guns. No Fast Sail. Just the wind, and whoever it likes.']},
 {do:'talk',who:'pell',text:'Her sailmaker has been trying to catch your eye',lines:['A word, before you go losing. Watch the flag, Captain. When she’s side-on to the wind, she flies, and so will you. Dead into it, let the sail down to half and wait.','And the big sail comes down by itself if you ask too much of it in a hard turn. It’s not broke. It’s got more sense than you.','I’d like her to lose, just the once. She hasn’t slept a whole night since she was nineteen. She thinks something’s behind her.'],ask:[
  {say:'What’s behind her?',reply:['A boat, once. Her brother’s. She looked back to wave, and there was only the water.','So she doesn’t look back. You’d best be in *front*, if you want her to see you.']},
  {say:'I don’t throw races, and I don’t fix them.',reply:['No. That’s why I’m telling you how to win it.']}]},
 {do:'regatta',gates:6,ship:'raider',text:'Once round Springtide, against Merrily Vane',shout:'“Three. Two. Oh, who can *wait* for one—”',go:'“*GO!*”',touch:'“Mind my paint! No, *don’t* mind it!”',fast:'“That’s cheating! I’d know, I invented it!”',late:'She’s in, with her feet up, and she looks disappointed. “Again? *Please* say again.”',
  says:['“You’re quite good! You’re quite *good*!”','A gull tries to keep up with the two of you, and thinks better of it.','She’s stopped shouting. She’s looking straight ahead, very hard.','“Don’t you dare slow down. Don’t you *dare*.”']},
 {do:'talk',who:'vane',text:'She’s come in after you. She hasn’t said a word',lines:['I saw your stern.','I’ve never seen a stern. I didn’t know what I’d do. I thought I’d mind.','It was just somebody, in front, where I could *see* them. All the way home.','Here. It’s a bit damp. It’s been in a boot.'],ask:[
  {say:'Sail with somebody, some time. Side by side.',run:kind,reply:['*Slowly?*','…I could try it for an afternoon.']},
  {say:'Same time next year?',run:kind,reply:['*Tomorrow.* Next year. Tomorrow *and* next year.']}]},
 {do:'tell',who:'The second page',lines:['“One boat, the *Second Merrily*, off Springtide. With a boy in it.” The ink’s run there. It’s run more than once.','“Eleven gulls’ eggs, for a cake.”','“The tune the lamplighters had, on Red Lantern.”','And in the margin, in the same small hand as before: *Some of these know the way back. Ask them.*']}],
 fame:300,why:'for being in front of Merrily Vane',after:'Two pages of five. The third belongs to Ottoline Grave, who has been arrested. She’s on a prison ship, off Sweetwater. She did it on purpose.'},
{at:'Sweetwater',title:'Ottoline Grave won’t come out',hint:'Ottoline Grave, third of the five, is on a prison ship off Sweetwater. She got herself arrested.',
 people:()=>({mim:{name:'Mim',role:'Ottoline’s first mate, and her daughter',at:'port+0+52',look:{coat:'#2f3a46',hair:'#5b2d22',style:16,seed:302,body:'human'},after:['Forty-one, I count now. She’s taught them all to whistle. It’s unbearable.']},
  grave:{name:'Ottoline Grave',role:'one of the five great captains',at:'port+16+70',from:2,look:{coat:'#20262d',hair:'#dfe3e6',style:9,seed:288,body:'broad'},after:['I don’t leave people. It’s not a virtue, it’s just very bad for my sleep.']}}),
 steps:[
 {do:'talk',who:'mim',text:'Somebody is whistling at the prison ship, very badly',lines:['She can hear me. She’s not whistling back. That means “go away, Mim, I’m busy.”','She walked into the garrison and said, “I believe you’re looking for me.” They’d forty people in that hull already. For unpaid things. Nets. Bread. She’d heard, and she couldn’t get aboard any other way.','I’ve tried twice to get her out. She won’t *come*. “Not the one of me, Mim,” she says. “The lot.”','They’re moving the ship tonight. After that it’s the Salt Islands, and nobody’s ever written home from there.'],ask:[
  {say:'Then we take the whole ship’s company.',run:kind,reply:['All forty? In *that*?','…She’s going to like you. It’s awful, being liked by her. You end up doing things.']},
  {say:'I came for a page.',note:'It’s the truth.',reply:['She hasn’t got it. She burned it. She knows it by heart.','So you’ll want her heart kept going, won’t you.']}]},
 {do:'board',at:'sea3',ship:'company',size:5,dark:.45,v:112,name:'The Settled Account',text:'Come alongside the *Settled Account*',shout:'She’s slow, and low in the water. She’s got forty people in her.',over:'The hooks bite. From under the deck, very faintly, somebody whistles two notes.',out:'They go up the ladder one after another, and every one of them stops at the top to look at the sky.',
  says:['“Heave to! There’s nobody aboard but *debtors*!”','Hands, at the gratings. A great many hands.','Mim’s at your rail with a hook in each fist, whistling.'],
  steps:[
   {do:'fight',at:'b',foe:'guard',n:2,text:'Two turnkeys, on the ladder',shout:'“Visiting day’s *Thursday*!”'},
   {do:'find',near:['c','d','b'],n:3,prop:'key',tint:'#e6c15a',tint2:'#7a5a2c',text:'Three keys. They hung them where the prisoners could see',each:['One. “That’s the men’s side,” says somebody in the dark. “Mind Old Tam, he cries when it opens.”','Two. A small voice counts along with you.','Three. And behind the last door, sitting on an upturned bucket, a large calm woman, knitting.']},
   {do:'defend',at:'d',prop:'lamp',tint:'#ffd98a',time:34,foe:'cutter',n:2,every:8,hp:16,text:'Hold the lamp, while forty people climb out by it',shout:'“Children first,” says Ottoline Grave. “Then anybody who’s frightened. Then the rest of you liars.”',lost:'The lamp’s out. In the dark they all sit down again, very quietly.'},
   {do:'fight',at:'end',foe:'brute',boss:'Warden Cobb Lister',epithet:'He keeps the accounts, and the people',hp:18,ways:['charge','slam'],text:'The warden has found his boots',shout:'“They *owe*! It’s written down! They all *owe*!”'}]},
 {do:'tell',who:'The quay at Sweetwater',lines:['Forty, on the stones, in blankets. People come out of the houses with bread. Nobody asked them to. One of them’s the baker who’d had a man locked up for a loaf, and he’s brought six.','Ottoline Grave counts them, twice. Then she sits down on the bucket, which she’s brought.']},
 {do:'talk',who:'grave',text:'She has kept her side of it',lines:['You’ll want your page. I burned it. I don’t trust paper, it gets taken off you at the door.','“One word, from a mother to a son, not sent. Little Pearl.”','“The names of the lamps on Low Lantern.”','“Forty people, off Sweetwater.” She stops. “Well. That’s one you can write *returned* on. I don’t believe anybody ever has.”'],ask:[
  {say:'Write it yourself.',note:'She did the sitting.',run:kind,reply:['I can’t, dear. I’ve no hands. I’ve been holding forty people for a month.','…Give it here.']},
  {say:'We’ll write it together.',run:kind,reply:['Your *g*’s are dreadful. Good. It should look as if somebody meant it.']}]},
 {do:'tell',who:'The third page',lines:['*Returned.* The ink dries. And you’d swear that somewhere a long way under the keel something very large, and very old, has shifted in its sleep, and made a little more room.','Mim whistles two notes. All forty-one of them whistle back.']}],
 fame:400,why:'for forty people who are at home tonight',after:'Three pages of five, and the first thing on the list has gone home. The Marines have written to you. It’s a polite letter. That’s worse. Barnabas Oake has the fourth page. His own crew is putting him on trial, at Rainsong.'},
{at:'Rainsong',title:'The crew against Barnabas Oake',hint:'Barnabas Oake, fourth of the five, is being tried by his own crew at Rainsong.',
 people:()=>({finch:{name:'Perpetua Finch',role:'boatswain, and prosecutor',at:'town+22+14',look:{coat:'#5d2b2b',hair:'#1c1a1e',style:13,seed:311,body:'slender'},after:['We’ve voted. He’s to have the good chair and shut up about it.']},
  oake:{name:'Barnabas Oake',role:'one of the five great captains',at:'town+46-10',look:{coat:'#2e4a3a',hair:'#b9b2a6',style:6,seed:327,body:'giant'},after:['Jory’s coming at the new moon. I’ve bought a goose. I don’t know what one says, with a goose.']}}),
 steps:[
 {do:'talk',who:'finch',text:'There’s a court sitting under the harp, in the rain',lines:['You. You’re nobody’s friend here, are you? Good. We’ve tried it four nights running and it always ends in singing. We need somebody who’ll *finish*.','Captain Barnabas Oake. Nineteen years we’ve sailed with him. There’s not one of us he hasn’t fished out of something.','And seven years ago, in the big blow, Jory Pell went over, with a line on him. And the line came back *cut*.','He’s never said. We’ve never asked. It’s been at the table with us for seven years, it’s got its own chair. So: tonight we’re asking.']},
 {do:'find',near:'harp',n:3,spread:44,prop:'mast',tint:'#8a6a44',grab:'Look closer',text:'What’s left of that night, laid out in the grass',each:['The line. Cut clean, with one stroke. By somebody whose hand wasn’t shaking, or who held it still with the other.','The log. “Nineteen aboard, one over. Mast going. If she broaches we are twenty over.” And then a line that’s been written, and scratched out, and written.','A lamp, the kind you hang out astern so that somebody in the water can see where you went. It’s been lit so often the glass has gone brown. There’s a date scratched for every night.']},
 {do:'order',at:'harp',prop:'stone',names:['the cut line','the wave','the lamp','the choice'],answer:[1,3,0,2],verb:'Set down',clue:'What came first, that night? And what never stopped?',hint:'First the sea. Then a man thinks. Then his hand. Then all the nights after.',text:'Put that night in order, for the crew',sting:.25},
 {do:'talk',who:'oake',text:'He’s sitting where the accused sits. He built the bench',lines:['Leave it, Captain. They’re right to be cross. A captain who cuts a line ought to be asked.','You’ve worked it out. I can see you have. I’d take it kindly if you said nothing. It’s mine, d’you see. I’ve got used to the weight.'],ask:[
  {say:'They’ve been carrying it too. For seven years.',note:'Tell them all of it.',flag:'told',run:kind,reply:['…Have they?','I thought I was keeping it *off* them.']},
  {say:'As you like. But I won’t lie, if they ask.',flag:'kept',reply:['No. No, that’s fair. That’s fairer than I’ve been.']}]},
 {do:'fight',at:'harp',foe:'brute',boss:'Hob Lyle',epithet:'Quartermaster. He was holding the other end',hp:15,ways:['charge','slam','charge'],look:{coat:'#4d4a42',hair:'#3a2f2a',style:2,seed:333,armed:1,body:'broad'},text:'Somebody doesn’t want it finished',shout:'“I *told* him to cut it! It was *me* that said it! Let it alone! LET IT ALONE!”'},
 {do:'tell',who:'The court under the harp',lines:['Hob Lyle sits in the wet grass and says it, all of it, to his boots. The mast going. Nineteen. “Cut it, Barney. *Cut* it.” And that the Captain never once said whose voice it was.','It’s quiet for as long as it takes. Then Perpetua Finch picks up the empty chair, the one that’s had its own place for seven years, and puts it by the fire with the others.']},
 {do:'talk',who:'oake',text:'The court has a question for the witness',lines:['You’ll want this. It’s the fourth. I’ve had it in the Bible. I’ve not dared look at it since I saw the last line.','Read it me. I can’t.'],ask:[
  {say:'“One man, Jory Pell. Off Rainsong.”',note:'And in the margin, in that small hand: *Ask the sailmaker at Springtide who sends him money.*',run:()=>{kind();P.save.leads['Springtide']=P.save.leads['Springtide']||'Old Pell the sailmaker gets money from somebody he won’t name.'},reply:['…Sends him…','Pell. *Old* Pell. That’s his father. Who sends his father—','He’s *alive*. Hob! HOB! He’s alive, the little devil, he’s been alive for seven *years*!']}]},
 {do:'tell',who:'The fourth page',lines:['There’s singing, in the end. There was always going to be.','You write it in while they’re at it. *Returned.* The rain’s still coming down, but it’s stopped being cold.','One page left. And everybody you ask about the fifth great captain says the same thing: “There isn’t one. Not any more. He got himself a coat.”']}],
 fame:450,why:'for a verdict',after:'Four pages of five. The fifth great captain took a coat, and then a desk. He’s Commodore Aurelian Voss, on Moondrop. He has the last page, and the other key.'},
{at:'Moondrop',title:'The Unpaid Hoard',hint:'The fifth great captain is Commodore Voss, on Moondrop. He has the last page.',
 people:f=>({brandt:{name:'Drillmaster Oona Brandt',role:'forty years, never raised her voice',at:'port+0+50',look:{coat:'#dbe3e8',hair:'#c9ced2',style:9,seed:88,body:'broad'},after:['I’ve had that gate written over for forty years. You’re the first that’s ever *answered* it.']},
  hale:{name:'Corin Hale',role:'lieutenant, reported dead',at:'port-12+64',gone:!f.officer,look:{...marine,seed:31,hair:'#b58a4a',coat:'#8a7a5c'},after:['I’m thinking of being alive again. There’s a form.']}}),
 steps:[
 {do:'talk',who:'brandt',text:'A Marine is waiting on the pier. Alone, with her hands empty',lines:['You’re late. I’ve been writing to you in margins for the best part of a year.','“Begin with the small ones.” That was me. I had the pages through my hands once, before they were shared out. I’m a tidy woman. I can’t see a list with nothing ticked.','Aurelian Voss was the fifth of you. Then he came in out of the weather and we gave him a coat, and he was good, he was very *good*. And one day he found out what’s under this rock, and he put a desk on top of it.','He burned the *Patient* because one of the prisoners aboard had seen him do it, and could read. I won’t tell you the strongroom’s under the clock. I’m a serving officer.']},
 {do:'talk',who:'hale',if:'officer',text:'A dead lieutenant has something in his pocket',lines:['My key. To a powder room that doesn’t exist any more. It seems it’s the same lock.','You turned round for me. I’ve been trying to think what one gives a person for that. This is all I had on me.']},
 {do:'sneak',at:'town',n:5,foe:'guard',look:marine,text:'Into the academy, under the clock. Four lanterns, and a cadet who’s taking it very seriously',caught:'“Halt! Who goes— is that the one from the *poster*?”'},
 {do:'below',at:'town',theme:'crypt',name:'Under the clock',dark:.55,size:4,text:'Down the stair that isn’t on the plan',label:'Go down',out:'You come up into bells. All of them. Somebody has seen a light in the Commodore’s window, and then a sail.',steps:[
   {do:'fight',at:'b',foe:'guard',n:2,text:'Two sentries, guarding a door nobody’s told them about',shout:'“We don’t know either! But you can’t!”'},
   {do:'find',near:['c','d','b','c'],n:4,prop:'jar',tint:'#d9b96a',tint2:'#fff1c0',text:'Shelves. And shelves. And every single thing has a label',each:['A bell. “Bellwater. Borrowed, for a wedding.” It hums when you breathe near it.','A left shoe, very small. Somebody’s kept it polished.','A letter with no stamp. “Little Pearl. To my son. Not sent.”','A jar, with a word in it. You hold it to your ear. It’s the word for *home*. You don’t speak the language and you know it anyway.']},
   {do:'tell',who:'The Unpaid Hoard',lines:['It isn’t gold. There’s *some* gold. Mostly it’s this: everything that was ever lent, or taken, or lost, or meant to be given back on Tuesday. The sea brought it here, a piece at a time, because somebody ought to have it. And a tidy woman wrote labels.','In the middle there’s a desk, and on it a ring in the dust, where a book has been. It’s only just gone.']}]},
 {do:'board',at:'sea3',ship:'crown',size:5,v:134,dark:.3,name:'The Final Notice',text:'He’s running, with the last page. Come alongside the *Final Notice*',shout:'“Commodore Voss to the burnt ship: this is a *closed* matter.”',over:'The hooks bite, and there he is at the wheel, an old man in a very good coat, and he looks at your flag as if it had once been his.',out:'The *Final Notice* turns into the wind and stops. Nobody has given an order. They’ve just stopped.',
  says:['He knows every trick you know. He taught them to the people who taught you.','“You could have had a *desk*!”','His hat’s gone. Under it he’s got hair like a boy who’s just come off a boat.'],
  steps:[
   {do:'fight',at:'b',foe:'guard',n:3,text:'His own guard. They’re very young',shout:'“For the Comm— who *is* it for, anyway?”'},
   {do:'fight',at:'end',foe:'duelist',boss:'Commodore Aurelian Voss',epithet:'He was the fifth',hp:15,size:1.15,ways:['dash','slam'],look:{...marine,seed:401,style:18,hair:'#e6e2da',coat:'#f4f1e6'},text:'The fifth great captain',shout:'“I gave it all *up*. Do you understand? I gave it up, and I was *good*. And it was still down there, every night, under my feet, asking.”'},
   {do:'tell',who:'Aurelian Voss',lines:['He steps back. He’s breathing hard, and he looks down at himself, and he takes the coat off, and folds it, because he’s a man who folds things. Under it there’s an old black shirt, mended at the elbow.','“There,” he says. “*Now* ask me.” And he puts his boot through the pin that holds the wheel.']},
   {do:'turn',at:'c',n:2,prop:'gear',tint:'#c98a3a',text:'She’s swinging round on to the rocks! Bring the wheel back',verb:'Heave'},
   {do:'fight',at:'end',foe:'duelist',boss:'Captain Voss',epithet:'Without the coat',hp:13,size:1.15,ways:['rush','shoot','dash'],look:{seed:401,style:18,hair:'#e6e2da',coat:'#26242c',body:'human'},text:'He’s laughing. He’s forty years younger',shout:'“Oh, I’d *forgotten*! Come on! Come *on*!”'}]},
 {do:'tell',who:'Aurelian Voss',lines:['He sits down on his own deck. Somebody has put the coat round his shoulders again. It’s too big for him. It always was; he’d had it taken in.','“There’s one line on that page,” he says. “I couldn’t give it back, so I couldn’t let anybody read it. And then there was a woman who could read, on a ship, and…” He doesn’t finish. He takes the page out of his sleeve and holds it out, like a boy with a broken window.','“One black flag,” it says. “Moondrop. Handed in, and never asked for again.”']},
 {do:'talk',who:'brandt',text:'Five pages. She’s brought a pen',lines:['That’s all of it, then. There’s the door, and there’s the key, and there’s you. I’ve been wondering for a year what you’d do. I found I couldn’t guess. I liked that.','So. Who’s it for?'],ask:[
  {say:'It goes back. All of it. Every shoe.',note:'It’ll take years. You’ve got a ship.',flag:'back',run:()=>hoard('back'),reply:['…Every *shoe*.','I’ll do you a list. In order of harbours. I’ve had it ready since I was twenty-four.']},
  {say:'It’s mine. I paid for it.',note:'You’d be the richest captain in the Four Seas.',flag:'kept',run:()=>hoard('kept'),reply:['You did. I can’t say you didn’t.','I’ll leave the pen. In case it asks you, too. At night.']},
  {say:'Lock it again. I only wanted to know that it’s there.',note:'Sail on, and leave the door shut.',flag:'shut',run:()=>hoard('shut'),reply:['Did you? Yes. I think that’s what *I* wanted.','Then somebody else will come up that pier one day, late, with four pages. I’ll wait. I’m used to it.']}]}],
 fame:1000,why:'and nobody’s quite sure any more what for',after:'The Unpaid Hoard is found, and you know who it’s for. The sea’s still there. So are you.'}
];
const hoard=how=>{const s=P.save;s.hoard=how;if(how==='back'){s.heart=(s.heart||0)+5;s.owed=Object.keys(owed)}if(how==='kept'){P.coins(1500);s.heart=(s.heart||0)-3}P.log('The Unpaid Hoard',{back:'You’re giving it back. Every shoe.',kept:'You kept it. It’s very quiet, for so much of it.',shut:'You locked the door, and gave back the key.'}[how])};
// What goes home first. Bring it into the town, and it changes something.
const owed={
 'Bellwater':['the bell','You hang it yourself. It takes six people and a ladder.','It was borrowed for a wedding a hundred and ten years ago. They ring it, once, to see. And from the far bank somebody rings back.'],
 'Greenhook':['the word','You open the jar in the market, and it goes round once, like a swallow in a house, and out.','A very old woman puts down her basket. She says it. Then the children do, all day, till they’re told to stop, and then the ones who told them do.'],
 'Little Pearl':['the letter','“To my son. Not sent.” There’s only one house it could be.','It’s one word long. Whoever it is reads it standing, and then sitting. Then they ask you in, and don’t explain, and give you soup.'],
 'Low Lantern':['the names of the lamps','There are four hundred and twelve. You read them out as you walk, and at each name one of them burns up a little.','Somebody’s been calling the one by the bridge “that one” for thirty years. It’s *Margaret*. He takes his hat off to it.'],
 'Red Lantern':['the tune','It’s in a snuffbox. You lift the lid by the lamplighters’ hall.','They stop on their ladders. One of them has the first line. One of them’s got the end, from his grandmother. By dark they’ve met in the middle.'],
 'Springtide':['a boy’s left shoe','Merrily Vane looks at it for a long time. It goes in her boot, where the page was.','“He was *always* losing that one,” she says. And then she laughs, and has to hold on to the bollard.']};
P.parts.push({tick(){
 const s=P.save;if(side()!=='pirate'||s.hoard!=='back'||!s.owed?.length||P.cave)return;const b=P.land(),o=b&&s.owed.includes(b.name)&&owed[b.name];if(!o||P.tale.side?.step&&P.tale.side.first)return;
 const t=P.at('town',b);P.settle(t,b);if(P.far(t.x,t.z)<26&&(!P.near||P.near.d>2))P.near={label:'Give back '+o[0],d:2,fn:()=>{s.owed=s.owed.filter(n=>n!==b.name);s.heart=(s.heart||0)+1;P.keep();P.sound('strand');vista.stage.burst(t.x,P.ground(t.x,t.z)+4,t.z,46,'#ffe9a0',12,14,1.5);
  P.ui.say({name:'Returned',role:b.name},o.slice(1),()=>{P.fame(80,'for giving something *back*');P.log(b.name,'Returned: '+o[0]+'.');if(!s.owed.length)setTimeout(()=>P.ui.say({name:'Oona Brandt',role:'a note, with a full stop after every word'},['“Six ticked. Four thousand and some to go. I have sharpened the pen. *Who is it for?* I believe I’ll have the question mark taken off.”'],()=>P.ui.title('Captain '+(s.name||''),'The Unpaid Hoard')),2600)})}}
}});
P.arcs={pirate};
const list=()=>P.arcs[side()]||[],here=()=>list()[A().ch];
// ---- The other side. Nobody is born with a coat on; a voyage remembers both.
P.maySwitch=()=>{const s=P.save;if(F.on||!P.land()||P.cave||P.foes.length||P.busy()&&!P.panel)return null;
 if(side()==='marine'&&(A().ch>=2||s.turned))return 'pirate';if(side()==='pirate'&&(A().ch>=4||s.turned))return 'marine';return null};
P.switchSides=()=>{
 const to=P.maySwitch();if(!to)return;const s=P.save,leave=to==='pirate';
 P.ui.say(leave?{name:'The coat'}:{name:'A polite letter',role:'with a seal on it'},leave?['It fits by now. That’s the trouble with it.','If you fold it up and leave it on the pier, somebody will find it in the morning. By noon there’ll be a poster.']:['“Captain {name}. It has been noticed that people are glad to see you. The office finds this difficult to file.”','“There is a coat here, two sizes too big. If you were to come for it, certain papers could be lost. We lose papers very well.” It’s signed *O. Brandt, Drillmaster*.'],null,[
  {say:leave?'Leave the coat on the pier.':'Go and get the coat.',note:leave?'You become a pirate. Your ship, coins, friends and weapons stay with you.':'You become a Marine. Your ship, coins, friends and weapons stay with you.',then:()=>turn(to)},
  {say:'Not today.',note:'You can come back to this in the log.'}])
};
const turn=to=>{
 const s=P.save,from=side();s.past=s.past||{};s.past[from]={...(s.past[from]||{}),arc:s.arc,rank:s.rank||0,bounty:s.bounty||0};s.turned=(s.turned||0)+1;
 const was=s.past[to];s.side=to;
 if(to==='pirate'){s.bounty=was?was.bounty+(was.left?0:150):400;s.past.pirate={...(was||{}),left:1};s.heart=Math.max(s.heart||0,Math.min(4,s.honour||0));s.epithet=s.epithet||'“The White Coat”';s.colours=s.colours||'one broken link';s.arc=was?.arc||{ch:3,i:0,flags:{},saved:{...(s.arc?.saved||{})}};P.log('The coat','You left it on the pier, folded. By noon there was a poster: “The White Coat”.')}
 else{s.rank=was?.rank||0;s.honour=Math.max(s.honour||0,Math.min(4,s.heart||0));s.standing=Math.min(s.standing||0,-1);s.arc=was?.arc||{ch:0,i:0,flags:{turned:1},saved:{turned:1}};P.log('The coat','Certain papers were lost. You went and got the coat.')}
 const c=P.arcs[to][s.arc.ch];if(c?.at)s.leads[c.at]=c.hint;
 P.sound('win');P.keep();P.fade(()=>{P.on=false;location.href=location.pathname},[leaveText(to)])
};
const leaveText=to=>to==='pirate'?'The wind’s cold without it. Then you notice that it’s only wind.':'It smells of soap, and of other people. You turn the sleeves up.';
const titles={pirate:'The Unpaid Hoard',marine:'The White Coat'};
St.title=()=>titles[side()]||'The Long Rope';
St.goesFirst=b=>mine()&&here()?.at===b.name;
St.ready=()=>mine()?!!here()?.at:rope.ready();
Object.defineProperty(St,'chapters',{get:()=>mine()?Object.assign([],{[P.save.chapter]:here()}):rope.chapters});
St.past=b=>{
 if(!mine())return rope.past(b);const a=A(),out={},f=a.saved||{};
 list().forEach((c,i)=>{if(i<a.ch&&c.at===b.name){for(const [k,p] of Object.entries(typeof c.people==='function'?c.people(f):c.people||{}))if(p.after&&!p.gone){for(const o of Object.keys(out))if(out[o].name===p.name)delete out[o];out['c'+i+k]=p}}});
 return Object.keys(out).length?out:null
};
St.land=(b,start)=>{
 if(!mine())return rope.land(b,start);
 const c=here(),a=A();if(!c||c.at!==b.name)return;
 for(const k of Object.keys(a.saved||{}))a.flags[k]=1;
 start({...c,people:c.people(a.flags),end(){
  c.end?.();const saved=P.save.arc.saved;P.save.arc={ch:a.ch+1,i:0,flags:{},saved};P.fame(c.fame,c.why);P.log(c.title,c.after);const n=here();if(n)P.save.leads[n.at]=n.hint;delete P.save.leads[c.at];
  P.keep();setTimeout(()=>P.ui.note(c.after,6000),2800)}},a)
};
St.summary=()=>{
 if(!mine())return rope.summary();const c=here(),prev=list()[A().ch-1];
 return c?.sea?'The ship is burning.':c?c.hint:prev?prev.after+(P.save.owed?.length?' Still aboard, and wanted home: '+P.save.owed.map(n=>owed[n][0]+' ('+n+')').join(', ')+'.':''):''
};
St.pointer=()=>{
 if(!mine())return rope.pointer();
 const c=here(),aim=P.save.aim&&!P.done(P.save.aim);if(aim||!c?.at)return rope.pointer();
 const b=P.isle(c.at);return {text:c.hint,x:b.x,z:landing(b)}
};
St.mend=()=>mine()?[]:rope.mend();
St.resume=()=>mine()?undefined:rope.resume();
St.crewTalk=k=>mine()?P.crew[k].talk.slice():rope.crewTalk(k);
St.opening=()=>side()==='marine'?enlist():mine()?burn():rope.opening();
const enlist=()=>{P.save.chapter=99;P.save.rank=0;P.keep()};
// ---- The burning cutter: under a minute, three things in the water, and a wheel
P.burning=F;P.firstPlace=()=>{if(side()==='marine'){P.ashore(P.isle(P.arcs.marine[0].at));return true}if(side()!=='pirate')return false;const q=open();player.x=q.x;player.y=q.z;return true};
const dawn=()=>P.isle('Lark Quay');
function open(){// clear water, well off the quay
 const b=dawn();for(let r=1.35;r<3;r+=.15)for(let k=0;k<16;k++){const a=k*.393+.4,x=b.x+Math.sin(a)*b.w*r+Math.sin(a)*1500,z=b.y+Math.cos(a)*b.h*r+Math.cos(a)*1500;let ok=true;for(let i=0;i<20&&ok;i++)for(const d of [400,900,1500])if(islandAt(x+Math.sin(i*.314)*d,z+Math.cos(i*.314)*d))ok=false;if(ok&&!islandAt(x,z))return {x,z}}
 return {x:b.x,z:b.y+b.h*3}
}
const finds=[
 {id:'people',a:-.95,r:1700,kind:'boat',tint:'#8a5a34',text:'Three people on a hatch cover, waving',got:['“Told you!” somebody’s shouting. “I *told* you they’d turn round!”']},
 {id:'chest',a:.75,r:1850,kind:'crateSea',tint:'#c99a3a',text:'The paymaster’s chest, still floating',got:['It’s heavy, it’s sealed, and it says *Paymaster* on it in very small, very careful letters.']},
 {id:'officer',a:2.6,r:1500,kind:'person',tint:'#fff',text:'The lieutenant who locked the irons. He can’t swim',got:['He’s stopped shouting. He looks at the hand you’ve put out as if it was written in another language.']}];
function burn(){
 const s=P.save;s.chapter=99;s.bounty=s.bounty||30;s.strands=s.strands||0;P.save.arc={ch:0,i:0,flags:{},saved:{}};place();
 P.ui.say({name:'The dark'},['Smoke. A deck, tilting. Somebody has run past you twice and not stopped.','You’re chained to the wheel of a Marine cutter. It’s on fire, and everybody who could swim has gone.','They chained you to the *wheel*. You turn it, a little. The ship turns.','On the inside of the rim, where only a hand would find it, somebody’s scratched two words with a nail: STILL HERE.'],()=>{F.t=52;P.keep();P.ui.note(touchGame?'Drag the wheel hub toward the gold arrow. Release to sail straight.':'A/D to steer toward the gold arrow. Three lights to save!',4600)})
}
function place(){
 const q=open();player.x=q.x;player.y=q.z;F.home=q;F.t=0;F.got=new Set();F.on=1;dir=Math.PI/2*3;yaw=0;P.ship.aboard=true;P.ship.gangway=null;P.ship.course=dir;P.ship.speed=0;P.ship.x=player.x;P.ship.y=player.y;P.hour='night';P.sea.clear();
 F.list=finds.map(f=>({...f,x:q.x+Math.sin(f.a)*f.r,z:q.z-Math.cos(f.a)*f.r}))
}
function wash(){
 F.on=0;const n=F.got.size;P.sound('crack');P.shake=1.4;
 P.ui.say({name:'The burning ship'},[n===3?'All three. You’re not sure how. The deck’s too hot to stand on, so you’ve stopped standing on it.':n?'There’s no more time. There’s hardly any more deck.':'You steered, and she burned, and the lights went by on either side.','The mast comes down like a man sitting. The chain parts, and you’re in the sea, which is wonderfully cold.'],()=>P.fade(()=>{
  P.hour=null;P.goal=null;P.save.arc={ch:1,i:0,flags:{},saved:Object.fromEntries([...F.got].map(k=>[k,1]))};if(F.got.has('chest'))P.coins(60);if(F.got.has('people'))kind();if(F.got.has('officer'))kind();
  P.ship.aboard=false;P.ashore(dawn());P.log('The burning cutter',n?'You went back for '+['','one of them','two of them','all three'][n]+'.':'You got away with a wheel and nothing else.');P.save.leads['Lark Quay']='You were washed up there.';P.keep()
 },['The sea has you for a while.']))
}
const slow=P.pace;P.pace=(...a)=>F.on?slow(...a)*(F.t>0?1.6-.5*(1-F.t/52):0):slow(...a);
const away=P.mayTravel;P.mayTravel=(...a)=>{if(F.on){P.ui.note('You are chained to a wheel.');return false}return away(...a)};
P.parts.push({tick(dt){
 if(!F.on){// a pirate who closed the game on the burning ship wakes up on it again
  if(P.on&&side()==='pirate'&&P.save.name&&!P.save.arc?.ch&&!P.busy()&&!P.panel)burn();return}
 P.goal={sea:1,text:F.t>0?'She’s burning. What do you save?':'',count:F.t>0?Math.ceil(F.t)+' s · '+F.got.size+' of 3':''};P.hour='night';P.calm=0;
 const next=F.list.filter(f=>!F.got.has(f.id)).sort((a,b)=>P.far(a.x,a.z)-P.far(b.x,b.z))[0];if(next&&F.t>0){P.goal.x=next.x;P.goal.z=next.z}// the needle shows the nearest light; which one you steer for is yours
 if(F.t<=0)return;if(P.helm)P.helm.sail=Math.max(P.helm.sail,P.helm.best);// nobody has struck her sails: she runs, whatever the wind
 F.t-=dt;F.k=(F.k||0)-dt;if(F.k<0){F.k=9;P.sea.clear();P.sound('crack')}
 for(const f of F.list)if(!F.got.has(f.id)){const d=P.far(f.x,f.z);if(d<62){F.got.add(f.id);P.sound('win');P.shake=.3;vista.stage.burst(f.x,2,f.z,26,'#dffaff',8,12,1);P.ui.note(f.got[0],4400)}else if(d<330&&!f.said){f.said=1;P.ui.note(f.text,2600)}}
 const heat=1-F.t/52,c=Math.cos(P.ship.course),z=Math.sin(P.ship.course),u=(Math.random()-.5)*(10+26*heat),v=(Math.random()-.5)*9;
 if(Math.random()<dt*(14+26*heat)){vista.stage.burst(player.x+c*u*1.7-z*v,14+Math.random()*(6+26*heat),player.y+z*u+c*v,5,Math.random()<.35?'#3a3432':Math.random()<.5?'#ff8a2a':'#ffd257',9,17,1.3)}
 if(F.t<=0||F.got.size===3)wash()
},draw(l){
 if(!F.on)return;const heat=1-Math.max(0,F.t)/52,c=Math.cos(P.ship.course),z=Math.sin(P.ship.course);
 [[24,3],[13,-7],[5,7],[-3,-7],[31,-3],[17,7],[-12,7],[9,0]].forEach(([u,v],i)=>{if(i<3+6*heat)l.push({id:'blaze'+i,kind:'flame',x:player.x+c*u-z*v,z:player.y+z*u+c*v,y:8.8,size:2.1+2.2*heat+.3*Math.sin(P.time*9+i*2)})});
 for(const f of F.list)if(!F.got.has(f.id)){l.push({id:'adrift'+f.id,kind:f.kind,tint:f.tint,look:f.kind==='person'?{...marine,seed:31}:undefined,x:f.x,z:f.z,y:f.kind==='person'?-3.4:.2+.4*Math.sin(P.time*1.6),rot:P.time*.2,size:f.kind==='person'?1.4:1.6});l.push({id:'adl'+f.id,kind:'beam',x:f.x,z:f.z,y:0,size:2.6,tint:{people:'#ffd98a',chest:'#ffb13a',officer:'#bfe4ff'}[f.id]})}
}});
// Firelight on everything near her.
const sky=P.weatherLook;P.weatherLook=(w,t)=>{sky?.(w,t);if(!F.on||!w.lantern)return;const heat=1-Math.max(0,F.t)/52;w.lantern.position.set(player.x+8*Math.cos(P.ship.course),21,player.y+8*Math.sin(P.ship.course));w.lantern.color.set('#ff8a3a');w.lantern.distance=170;w.lantern.intensity=(900+1500*heat)*(1+.18*Math.sin(t*11)+.12*Math.sin(t*17.3))};
// ---- The world reads posters
let word=0,hunt=140,last=null;
P.parts.push({tick(dt){
 if(side()!=='pirate'||F.on)return;const s=P.save,b=P.land(),rich=s.bounty||0;
 // The no-guns timed regatta excludes ambient pursuit, not ordinary bounty travel.
 if(!b&&!P.tale.current?.step?.seaRace){hunt-=dt;if(hunt<0&&rich>=250&&!P.sea.danger()&&!P.busy()){hunt=170;const m=P.me(),a=P.ship.course+(Math.random()-.5);for(let i=0;i<(rich>=1000?2:1);i++)P.sea.add('cutter',m.x+Math.cos(a+i*.3)*470,m.z+Math.sin(a+i*.3)*470);P.ui.note('A white sail, and it’s turning towards you. They’ve got your poster.',4200)}}
 if(b!==last){last=b;word=b?.culture&&rich>=100&&Math.random()<.7?5:0}
 if(word>0&&!P.busy()&&!P.foes.length&&(word-=dt)<=0)P.ui.note(P.pick((s.heart||0)>=2?['Someone has left a loaf on the harbour wall. There’s a poster of you under it, folded small.','Three children are playing at being you. They’re arguing about who has to be the Marines.','A shutter opens. “That’s them! That’s the one who went *back*!”']:['A door closes. Then, one after another, all the way up the street, so do the others.','“'+rich+' coins,” says somebody, and somebody else says, “Not for *me*, thank you.”','The fishwife counts out your change with one hand. The other’s under the counter.']),4600)
}});
}
