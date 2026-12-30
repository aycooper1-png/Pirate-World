// Stable appearance indices: append, never reorder. All voyages share the
// same vocabulary, but Realistic uses a natural-light skin/hair palette.
export const colors={
 skin:['#f1a574','#ffdbbe','#cc8052','#995536','#603426','#dab29a','#b47b59','#402b2c'],
 hair:['#492035','#211f30','#ad4826','#f0bb62','#e0e6ed','#57392b','#b9824a','#375b69'],
 coat:['#194479','#87253e','#116354','#693d8c','#322f45','#967143','#d8d4c7','#623b28'],
 iris:[null,'#376bb3','#7e5a36','#769344','#7895a1','#b8792c']
};
export const trims=['#188691','#eb9147','#76d5ba','#e6aeec','#e4c168','#442c23','#345a64','#d7ad70'];
export const faces=['Woman','Shaven man','Bearded man'];
export const labels={
 skin:['Honey','Peach','Bronze','Chestnut','Umber','Sand','Sienna','Deep brown'],
 hair:['Plum','Ink','Copper','Gold','Silver','Walnut','Caramel','Blue slate'],
 coat:['Ocean','Claret','Jade','Violet','Midnight','Ochre','Pearl','Tobacco'],
 headwear:['Original','Open hair','Harbor wrap','Watch cap','Rain brim'],
 iris:['Original','Blue','Hazel','Green','Grey','Amber']
};
const extraNatural={skin:['#c6a58e','#9c674b','#382728'],hair:['#493124','#9a6638','#394951']};
export function fitTones(own){
 if(!own)return colors;
 return {...colors,skin:[...own.skin,...extraNatural.skin],hair:[...own.hair,...extraNatural.hair]};
}
export function normalizeCaptain(s){
 const profile={name:typeof s?.name==='string'?s.name.slice(0,20):'',face:[1,2].includes(s?.face)?s.face:0};
 for(const k of Object.keys(labels))profile[k]=Number.isInteger(s?.[k])&&s[k]>=0&&s[k]<labels[k].length?s[k]:0;
 if(!s||typeof s!=='object'||Array.isArray(s))Object.defineProperty(profile,'none',{value:true});
 return profile
}
export function captainChoices(p,own,rank=-1){
 const tones=fitTones(own);
 const c=own&&p.none?{}:{skin:tones.skin[p.skin],hair:tones.hair[p.hair],female:!p.face,seed:p.face===2?17:16,
   youth:!!own&&p.face===1,uniform:[colors.coat[p.coat],trims[p.coat]],headwear:p.headwear};
 if(p.iris>0){c.iris=colors.iris[p.iris];c.customIris=true}
 if(rank>=0)Object.assign(c,{marine:true,marineRank:rank,uniform:['#edf0e6','#274b63'],headwear:0});
 return c
}
