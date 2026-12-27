// Three distinct, original weapon profiles. Contact is still sampled from the actual meshes/rig.
const frozen=(o)=>Object.freeze(o);
export const WEAPONS=frozen({
 cutlass:frozen({name:'Cutlass',description:'Balanced reach, reliable guard and a forgiving three-cut rhythm.',price:0,scale:[1,1,1],seconds:[.34,.37,.49,.40,.66],impact:[.52,.47,.70,.49,.32],cost:[5,6,8,6,24],damage:[1,1.15,1.6,1,2.25],reach:11,regen:16,guard:1,heavyAt:.30,lock:.77,poise:[0,0,1,0,2],side:'single'}),
 twins:frozen({name:'Twin blades',description:'Fast left-right weave; each short blade has its own contact. Lighter hits and a costly guard.',price:55,scale:[1.1,.9,.72],seconds:[.25,.28,.34,.34,.47],impact:[.47,.48,.58,.48,.48],cost:[4,4,5,5,19],damage:[.76,.84,1.2,.79,1.55],reach:8.3,regen:20,guard:1.36,heavyAt:.24,lock:.42,poise:[0,0,0,0,1],side:'double'}),
 greatblade:frozen({name:'Greatblade',description:'Long two-handed steel; strong guard-breaking blows, but slow wind-up, costly Balance and planted feet.',price:110,scale:[1.9,1.23,1.64],seconds:[.58,.65,.82,.58,1.1],impact:[.59,.60,.68,.56,.55],cost:[11,12,15,12,36],damage:[1.42,1.62,2.2,1.35,3.35],reach:15.5,regen:11,guard:1.05,heavyAt:.40,lock:.89,poise:[1,1,2,0,3],side:'twohand'})
});
export const weaponProfile=id=>Object.hasOwn(WEAPONS,id)?WEAPONS[id]:WEAPONS.cutlass;
export const attackSet=(base,id)=>{const p=weaponProfile(id);return base.map((a,i)=>frozen({...a,seconds:p.seconds[i],impact:p.impact[i],name:id==='twins'?['Cross-step','Other hand','Scissor cut','Falling weave','Twin crescent'][i]:id==='greatblade'?['Low arc','Turn the keel','Iron descent','Weight of steel','Breakwater cleave'][i]:a.name}))};
