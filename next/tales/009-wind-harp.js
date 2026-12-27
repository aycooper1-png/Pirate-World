tale('Wind Harp',{
rule:{say:'The harp plays the weather, and then the weather happens.',wind:{every:6,force:34,color:'#fff0c0'}},
rumour:'A girl there has not touched the ground since spring.',
people:{
 vani:{name:'Vani',role:'tunes the great harp',at:'harp+26+30',look:{coat:'#d9772f',hair:'#1c1520',style:7,seed:36},idle:['Duck. …Now.'],tie:'Gentle westerlies, all week. I wrote them myself.',loose:'It plays whatever it likes. Yesterday it did snow. In the key of D.'},
 kiri:{name:'Kiri',role:'four metres up',at:'windmill+30+40',size:.8,look:{coat:'#f3c04a',hair:'#2b1b1e',style:5,seed:48},idle:['Can you pass me that apple? …Higher.'],after:'I can come down whenever I like. I just don’t like, much.'}},
opening:{do:'watch',at:'harp+38+34',of:'town',show:'feather',tint:'#ffe69a',time:2,text:'Watch the plume blow uphill toward town'},
steps:[
 {do:'talk',who:'vani',text:'Shout to the woman at the harp',lines:['Hold on to something! There’s a loose string, and every time it sounds somebody loses a hat!','The harp makes the wind here. It’s not the other way round, whatever they tell you. I tune it, we get weather. It was a good system.','Then my daughter plucked the string I told her not to. Go and see. She’s by the mill. *Above* the mill.']},
 {do:'talk',who:'kiri',text:'Look up',lines:['Hello! You look funny from here. Everybody’s just hats.','I only wanted to see over the wall. I tied my wrist to a gull’s foot with a gull’s knot, and thought like a gull. Now I can’t think of how to think like a person.','It’s nice. It’s cold. I miss soup. You have to hold the bowl *under* it.'],ask:[{say:'Are you stuck?',reply:['No! …Yes. Don’t tell Mum.']},{say:'Will you teach me?',reply:['You go over, under, and then you sort of stop believing in your feet.']}]},
 {do:'turn',at:'harp',n:4,prop:'lyre',tint:'#d9a441',text:'Tighten the pegs till the wind holds steady',verb:'Turn the peg'},
 {do:'fight',at:'harp',foe:'ray',n:3,waves:2,text:'Wind-rays have come to eat the tune',shout:'They ride the gusts. Jump late!'},
 {do:'repeat',at:'harp',n:5,length:6,prop:'lyre',text:'Play Kiri the wind that goes down',verb:'Pluck'},
 {do:'chase',at:'windmill',what:'person',look:{coat:'#f3c04a',hair:'#2b1b1e',style:5,seed:48},v:54,range:260,lift:5,text:'She’s drifting off! Catch her string'},
 {do:'talk',who:'kiri',text:'Reel her in',lines:['Ow. Ground’s hard. I’d forgotten it did that.','Here. Give me your wrist. Over, under… it’s only fair. I’ve had my turn.']}],
strand:{at:'harp',tint:'#ffe08a',text:'The loose string is no string',lines:['The string Kiri plucked is the end of the Long Rope. Vani’s family has been playing the world’s mooring line for two hundred years, and complaining of the tone.'],q:'Tied, the harp makes the weather. Let go, the weather will have to make itself.',tieNote:'Gentle winds, by arrangement.',looseNote:'Real weather. All of it.',tie:['It takes the strain, and the harp gives one clear note, and every flag on the island stands out straight and stays there.','“Finally,” says Vani. “In *tune*.”'],loose:['It goes with a twang they must have heard in the Boreal Sea. Then nothing. Then, very shyly, from nowhere anybody had planned: a breeze.','Kiri sticks her tongue out and tastes it.']},
trace:{tie:'Vani writes the weather, and signs it.',loose:'The weather over Wind Harp is making itself up as it goes.'},
knot:'gull',lead:[['Aerie','Kiri says the gulls are frightened of the birds up there. They wear wigs.'],['Zephyr Crown','The rays come from there. So do some lights that float.']]});
