tale('Greenhook',{
rule:{say:'The mangroves catch hold of anyone in a hurry.',meter:{name:'Roots',up:'run',rate:6,fall:3,hurt:1,warn:'The roots are stirring. Slow down!',say:'The roots took you by the ankle.'},fog:.001,tone:'#dff0d2'},
rumour:'A ferrywoman there sells the truth, one day late.',
people:{
 dewi:{name:'Dewi',role:'ferrywoman',at:'town+24+16',look:{coat:'#3e6b4f',hair:'#d0c8c0',style:11,seed:71},idle:['It rained yesterday. …See? Never wrong.'],tie:'You left in a hurry, last time. I’ll tell you about it tomorrow.',loose:'I said something today that hasn’t happened yet. I had to go and lie down.'},
 rafi:{name:'Rafi',role:'smuggler, lost',at:'wild2',look:{coat:'#a5632f',hair:'#241c1a',seed:15},idle:['I know exactly where I am. I’m here.'],after:'Turns out I live two trees from where I was lost.'}},
opening:{do:'use',at:'town+10+24',prop:'sign',text:'A ferry ticket has your name on it',label:'Check the date · tomorrow'},
steps:[
 {do:'talk',who:'dewi',text:'Ask the ferrywoman the way',lines:['You want the Lost Colonnade. You wanted it yesterday, too. You didn’t find it.','I only know things a day late. It’s the water here. It keeps yesterday. I can tell anyone exactly where they went wrong.','Yesterday a man called Rafi went in among the roots, running. That’s all I’ve got on Rafi.']},
 {do:'go',at:'wild2',text:'Look for the man who ran. Don’t run',r:14},
 {do:'fight',at:'wild2',foe:'lizard',n:3,text:'He wasn’t the only one looking'},
 {do:'talk',who:'rafi',text:'Get Rafi out',lines:['Don’t pull! The more you pull. …Just stand with me a bit. There. They let go when you’re not going anywhere.','I was moving something for the Company. A box, for the Colonnade. It hums. I opened it. I shouldn’t have. There’s a day in it.','Not a calendar. A *day*. A Thursday. Somebody’s still in it, washing up.']},
 {do:'carry',from:'wild2+20+10',to:'ruins',care:'run',prop:'chest',size:.7,text:'Carry the box to the Colonnade. Softly',warn:'Something in it is singing, quite cheerfully.',foe:'snake'},
 {do:'order',at:'ruins',prop:'statue',names:['the pillar with the long shadow','the pillar with no shadow','the pillar whose shadow points at you'],answer:[1,2,0],verb:'Press',text:'A door that only opens yesterday',clue:'Shadows shrink towards noon. Start at noon, and go on into the afternoon',foe:'lizard',hint:'None, then yours, then long.'},
 {do:'below',at:'ruins',theme:'temple',name:'The Colonnade, Yesterday',size:3,dark:.3,text:'Go in, by yesterday’s door',steps:[
  {do:'sneak',at:'c',n:3,foe:'gunner',text:'Yesterday’s Company men are still here',caught:'“It’s the captain! From, from tomorrow!”'},
  {do:'tell',who:'The store room',lines:['Shelves and shelves of boxes, each one with a day in it, labelled in neat white ink. Tuesdays. A birthday. “Harvest supper, fair, some dancing.”','They’re not only cutting the rope. They’re unpicking it.']},
  {do:'use',at:'end',prop:'chest',label:'Open them all',text:'Let the days out',sound:'win'}]}],
strand:{at:'ruins',tint:'#c9ff8a',text:'The strand runs under the water of yesterday',lines:['Here the rope has frayed, and the frayed part has got into the water. That’s why it keeps the day before.'],q:'Dewi stands on the bank with her pole. “I know what you did,” she says. “But not till tomorrow.”',tieNote:'Yesterday stays in the water, where people can look things up.',looseNote:'The mangroves will have to make do with today.',tie:['You tie it. You know you’ve tied it well, because Dewi looks at you as though you’d never been here at all.','“Come back tomorrow,” she says, “and I’ll thank you.”'],loose:['The water clears. For the first time in her life, Dewi watches a fish jump at the moment it’s jumping. She laughs so hard she drops the pole.']},
trace:{tie:'Dewi will thank you tomorrow. She always will.',loose:'It’s today in Greenhook. The roots let people pass.'},
lead:[['Glass Harbor','The labels on the boxes came from there: Shearwater Company, Tide Palace.'],['Sage Hollow','Rafi’s aunt is a judge there. The case is ninety years old.']]});
