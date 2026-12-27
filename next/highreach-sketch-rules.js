// Disposable Highreach design contract. No game/runtime imports.
export const forms=Object.freeze({
  human:Object.freeze({scale:1,radius:1.4,height:6.2,pace:1,balancePerSecond:0}),
  shoulder:Object.freeze({scale:1,radius:2.15,height:6.2,pace:.78,balancePerSecond:0}),
  giant:Object.freeze({scale:3.05,radius:4.8,height:19.2,pace:.68,balancePerSecond:7})
});
export function clearForm(name,x,z,ground,ceiling,solid){
 const q=forms[name];if(!q||![x,z].every(Number.isFinite))return false;
 const floor=ground(x,z);if(!Number.isFinite(floor))return false;
 // Center and three concentric rings; the entire proposed footprint must fit.
 for(let r=0;r<=3;r++){for(let i=0;i<(r?16:1);i++){
  const a=i*Math.PI/8,px=x+q.radius*r/3*Math.cos(a),pz=z+q.radius*r/3*Math.sin(a),g=ground(px,pz);
  const top=ceiling(px,pz);if(!Number.isFinite(g)||Math.abs(g-floor)>(name==='giant'?1.35:.8)||!(top>=g+q.height+.35)||solid(px,pz,q.height))return false
 }}
 return true
}
export function growth(name,env,balance,atSea,belowDeck,wearingBlade){
 if(!forms[name])return {ok:false,reason:'Unknown form'};
 if(name==='human')return {ok:true,cost:0};
 if(atSea||belowDeck)return {ok:false,reason:'Only on clear land'};
 if(name==='giant'&&wearingBlade)return {ok:false,reason:'Stow the weapon first'};
 const cost=name==='giant'?22:9;if(!Number.isFinite(balance)||balance<cost)return {ok:false,reason:'Not enough Balance'};
 if(!clearForm(name,env.x,env.z,env.ground,env.ceiling,env.solid))return {ok:false,reason:'Not enough clear space'};
 return {ok:true,cost}
}
