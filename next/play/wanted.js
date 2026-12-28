'use strict';
// 053 · Who attacks whom. A pirate with a price on their head is recognised in the street, and Marines don't ask twice.
// Whoever is truly feared has the whole town against them. A Marine is hated by pirates who have come ashore.
{
const P=Play,W=P.wanted={},marine={coat:'#e4e9ec',hair:'#33262c',style:4,armed:1,marine:true};
let wait=45,isle='';
// How well they know your face: 0 nobody, 1 some, 2 everybody, 3 everybody, and they are afraid.
W.face=()=>{const s=P.save,b=s.bounty||0;return s.side!=='pirate'?0:(s.destroyed?.length||0)>=3||b>=1000&&(s.heart||0)<=-2?3:b>=600?2:b>=120?1:0};
W.enemies=()=>{
 const s=P.save,f=W.face();
 if(f)return {kind:'cutter',n:1+f,look:{...marine},boss:f===3?{boss:'The officer in charge',epithet:'sent for you alone',hp:9}:null,
  shout:f===3?'“There! Don’t talk to them. Don’t *listen* to them. All together!”':f===2?'“That’s the face on the poster! Stand still, in the name of the Four Seas!”':'“You. Turn round. …I *know* you.”'};
 if(s.side==='marine'&&s.assize!=='break'&&(s.rank||0)>=1)return {kind:'wrecker',n:Math.min(4,1+Math.ceil((s.rank||0)/3)),shout:'“White coat! All on its own, too.”'};
 return null
};
W.come=()=>{
 const e=W.enemies(),b=P.land(),m=P.me();if(!e||!b)return 0;let n=0;
 // They come up the street from behind the houses in front of you, never out of thin air beside you.
 for(let i=0;i<e.n+(e.boss?1:0);i++)for(let k=0;k<14;k++){
  const a=yaw+(Math.random()-.5)*1.9,d=38+Math.random()*16,x=m.x+Math.sin(a)*d,z=m.z-Math.cos(a)*d;
  if(islandAt(x,z)!==b||!vista.free?.(x,z))continue;
  const last=e.boss&&i===e.n;if(P.spawn(last?'duelist':e.kind,x,z,{group:'wanted',look:e.look?{...e.look,seed:120+i*7,marineRank:last?2:0}:undefined,...(last?e.boss:{})}))n++;break
 }
 if(n){P.sound('warn');P.ui.note(e.shout,3600)}return n
};
P.parts.push({tick(dt){
 const b=P.land();if(P.roam||P.test||!b?.culture||P.cave||P.ship?.aboard){return}
 if(b.name!==isle){isle=b.name;wait=28+Math.random()*30}
 const c=P.tale.current?.def?.do,town=b.sites.some(s=>['town','port','capital'].includes(s.kind)&&P.far(b.x+s.x,b.y+s.z)<150);
 if(!town||P.busy()||P.foes.length||P.tale.calm||c&&!['go','talk','use','find'].includes(c)||P.save.hp<P.hearts()*.5||P.greenhorn?.()||!W.enemies())return;
 if((wait-=dt)>0)return;wait=W.face()===3?110:W.face()===2?170:240;W.come()
}});
}
