// Original Moondrop uniform. Sewn geometry follows the same neutral rig in both looks.
// A double wave over an upright lantern is the Four Seas' academy crest.
import {Color} from 'three';
const PI=Math.PI,T=2*PI, navy='#183a52',white='#edf0e6',shadow='#9faeb1',brass='#dca95d',dark='#1b2634';
const col=(c,v)=>new Color(c).multiplyScalar(v);
const clampRank=r=>Math.max(0,Math.min(5,Math.floor(Number(r)||0)));
function band(M,rows,n=32){
 for(let j=0;j+1<rows.length;j++)for(let i=0;i<n;i++){
  const p=(k,l)=>{const [y,w,d,z=0]=rows[k],a=(i+l)*T/n;return [Math.sin(a)*w,y,Math.cos(a)*d+z]};
  M.quad(p(j,0),p(j,1),p(j+1,1),p(j+1,0),col(rows[j][4]||white,.93+.13*Math.sin((i+.5)*T/n)))
 }
}
function plate(M,x,y,z,w,h,c){M.quad([x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z],c)}
function crest(M,x,y,z,k=1){
 plate(M,x,y,z,.19*k,.22*k,brass);plate(M,x,y,z+.008,.11*k,.133*k,navy);plate(M,x,y+.026*k,z+.014,.055*k,.105*k,white);
 for(const side of [-1,1])M.tri([x,y-.09*k,z+.02],[x+side*.19*k,y-.04*k,z+.02],[x+side*.12*k,y-.14*k,z+.02],brass)
}
export function marineCap(M,o){
 M.part('cloth','head');
 // Soft broad crown with a stiff midnight visor, deliberately unlike a tricorn.
 band(M,[[6.008,.51,.53,-.045,navy],[6.115,.535,.552,-.045,navy],[6.165,.57,.58,-.045,white],
 [6.33,.655,.66,-.035,white],[6.48,.64,.65,-.035,shadow],[6.53,.51,.54,-.032,white],[6.554,.001,.001,-.03]]);
 M.part('leather','head');const brim=(a,t)=>{const w=.51+.27*t;return [Math.sin(a)*w,6.055-.066*t+.019*Math.cos(a),Math.cos(a)*(.53+.43*t)-.038]};
 for(let j=0;j<18;j++){const a=(j/18-.5)*2.1,b=((j+1)/18-.5)*2.1;M.quad(brim(a,0),brim(b,0),brim(b,1),brim(a,1),col(dark,.95+.2*Math.cos(a)));M.quad(brim(b,0),brim(a,0),brim(a,1),brim(b,1),dark)}
 M.part('metal','head');crest(M,0,6.25,.58,.84)
}
export function marineCoat(M,o,hasCapeRig=false){
 const rank=clampRank(o.marineRank),W=o.female?.63:.78;
 M.part('cloth','chest');
 // Crisp shoulder yoke, navy collar, two tapered lapels over the white wool.
 for(const s of [-1,1]){
  M.quad([s*.25,4.94,.334],[s*(W+.02),4.82,.295],[s*.53,4.4,.42],[s*.19,4.26,.49],navy);
  M.tri([s*.26,4.91,.347],[s*.49,4.65,.443],[s*.19,4.26,.495],white);
  M.quad([s*.15,4.83,.332],[s*.24,4.91,.35],[s*.18,4.52,.50],[s*.11,4.43,.51],brass)
 }
 M.part('cloth','torso');
 // Open long coat tails. A central vent leaves leg swing and running pose clear.
 for(const s of [-1,1]){
  const row=(t,u)=>[s*(.11+u*(.68+.13*t)),3.48-1.05*t+.07*u,-.36-.12*t+.25*(u-.1*Math.sin(Math.PI*t))];
  for(let i=0;i<10;i++)for(let j=0;j<6;j++){
   const p=(a,b)=>row((i+a)/10,(j+b)/6);M.quad(p(0,0),p(0,1),p(1,1),p(1,0),i===9||j===5?navy:col(white,.85+.15*Math.sin(j/6*PI)))
  }
 }
 M.part('metal','chest');
 for(const s of [-1,1]){
  for(let j=0;j<4;j++){const x=s*(.28-.018*j),y=4.34-.22*j,z=.48-.023*j;plate(M,x,y,z,.083,.083,brass)}
  // Epaulette with rank bars; recruit has one stripe, increases on promotion.
  const x=s*(W-.06);
  M.quad([x-.20,4.95,-.16],[x+.20,4.95,-.16],[x+.20,4.95,.24],[x-.20,4.95,.24],navy);
  for(let j=0;j<rank+1;j++){const z=-.13+j*.055;M.quad([x-.175,4.961,z],[x+.175,4.961,z],[x+.175,4.961,z+.03],[x-.175,4.961,z+.03],brass)}
 }
 // Visible chest rank tab repeats shoulder bars so rank can be read from the service portrait.
 plate(M,.38,4.26,.66,.27,.22,navy);
 for(let j=0;j<rank+1;j++)plate(M,.38,4.175+j*.034,.669,.224,.021,brass);
 crest(M,-.43,4.48,.58,.72);
 const admiral=Math.min(4,Math.max(0,Math.trunc(Number(o.marineRank)||0)-5));
 if(admiral)admiralCape(M,o,admiral,hasCapeRig)
}

// Admirals wear a shoulder mantle over the white uniform. Tier determines
// the hem length, lining dye, and count of brass diamonds on the collar tab.
const admiralDyes=['#456a77','#2e596d','#324477','#222941'];
const cords=['#c1c9b8','#dfb675','#a4b8d5','#e5bf74'];
function admiralCape(M,o,tier,hasCapeRig){
 const W=o.female?.69:.81,lower=3.17-.30*tier;
 const lining=admiralDyes[tier-1],edge=cords[tier-1];
 const cloth=(t,u,inner=0)=>{
  const span=W+.20+(.21+.055*tier)*Math.sin(t*.5*Math.PI),y=4.91+(lower-4.91)*t+.085*u*u;
  const z=-.29-.83*t-.21*(1-u*u)-(.035+.02*tier)*Math.cos(3*Math.PI*u)*Math.sin(t*Math.PI/2);
  return [u*span,y,z+inner]
 };
 M.part('cloth',hasCapeRig?'cape':'torso');
 const across=12,down=12;
 for(let row=0;row<down;row++)for(let panel=0;panel<across;panel++){
  const t=row/down,next=(row+1)/down,u=2*panel/across-1,v=2*(panel+1)/across-1;
  const border=row===down-1||panel===0||panel===across-1;
  const fabric=row>=down-1-tier?lining:white;
  const tint=border?edge:col(fabric,.87+.11*Math.cos(panel*1.56));
  const a=cloth(t,u),b=cloth(next,u),c=cloth(next,v),d=cloth(t,v);
  M.quad(a,d,c,b,tint);
  M.quad(cloth(t,u,.05),cloth(next,u,.05),cloth(next,v,.05),cloth(t,v,.05),border?edge:lining);
 }
 // The continuous shoulder yoke is short by the arms. It stays at collar
 // height so an officer can raise the sword without catching a loose sleeve.
 M.part('cloth','chest');
 for(const sign of [-1,1]){
  M.quad([sign*.15,4.94,.22],[sign*(W+.14),4.98,.06],[sign*(W+.12),4.95,-.42],[sign*.13,5.01,-.37],white);
  M.quad([sign*.22,4.99,.23],[sign*(W+.16),5.01,.071],[sign*(W+.16),4.934,.079],[sign*.22,4.927,.27],edge);
  M.quad([sign*.21,4.79,.41],[sign*.54,4.82,.43],[sign*.50,4.70,.48],[sign*.25,4.69,.49],lining);
 }
 M.part('metal','chest');
 // Diamonds are high on the lapel where they stay visible at playing scale.
 plate(M,-.34,4.58,.66,.46,.20,navy);
 for(let j=0;j<tier;j++){
  const x=-.34+(j-(tier-1)/2)*.102,y=4.58,z=.675;
  M.quad([x,y+.044,z],[x-.036,y,z],[x,y-.044,z],[x+.036,y,z],brass)
 }
 for(const sign of [-1,1])plate(M,sign*.55,4.72,.55,.15,.15,brass);
}
