// 051 · The castle and the stage of the test island. Built out of drawn walls: solids.js reads them, so what you see is what stops you.
// Court: 120 wide, 104 deep, gate to the south (+z). GPT's proper castle takes the place of buildCastle(); keep COURT where it is.
export const COURT={w:120,d:104,gate:16};
const DECK = 22;
const WALK = 65;
const REAR = -119;
const STAIR_END = 49;
const STAIR_START = 91;
const STEPS = 18;
const COURT_LANDING = 23;
const COURT_LANE = 45;
const THRESHOLD = 2.25;

function local(b,x,z){
 if(b?.name!=='Test Island')return null;
 const site=b.sites.find(s=>s.kind==='castle');
 if(!site)return null;
 const u=x-b.x-site.x,v=z-b.y-site.z;
 return Math.abs(u)<90&&v>-129&&v<95?{u,v}:null
}
export function castleLift(b,x,z){
 const p=local(b,x,z);
 if(!p)return 0;
 const {u,v}=p,westEast=Math.abs(Math.abs(u)-WALK)<5;
 if(westEast&&v>=REAR&&v<=STAIR_END)return DECK;
 if(Math.abs(v-COURT_LANE)<3.5&&u>COURT_LANDING&&u<WALK-5){
  const rise=(u-COURT_LANDING)/(WALK-5-COURT_LANDING);
  return Math.floor(rise*STEPS)*DECK/STEPS
 }
 if(Math.abs(v-REAR)<5&&Math.abs(u)<WALK+5)return DECK;
 if(westEast&&v>STAIR_END&&v<STAIR_START){
  const rise=(STAIR_START-v)/(STAIR_START-STAIR_END);
  return Math.floor(rise*STEPS)*DECK/STEPS
 }
 return 0
}
export function castleStepBlocked(b,x,z,fromX,fromZ){
 if(b?.name!=='Test Island')return null;
 const from=castleLift(b,fromX,fromZ),to=castleLift(b,x,z);
 if(from===0&&to===0)return null;
 return Math.abs(to-from)>THRESHOLD
}
const kit=(B,s,at)=>{
 const g=(u,v)=>at(s.x+u,s.z+v);
 return {g,box:(c,u,y,v,w,h,d)=>B.part('box',c,s.x+u,g(u,v)+y,s.z+v,w,h,d),cyl:(c,u,y,v,r,h)=>B.part('cylinder',c,s.x+u,g(u,v)+y,s.z+v,r,h,r),
  cone:(c,u,y,v,r,h)=>B.part('cone',c,s.x+u,g(u,v)+y,s.z+v,r,h,r)}
};
export function buildCastle(B,b,s,at,detail){
 const {box,cyl,cone}=kit(B,s,at),stone='#b9ad98',dark='#7b705f',trim='#ddd0b4',roof='#7a3340',wood='#66462f',gold='#e0b04e';
 const wall=(u,v,w,d,h=18)=>{
  box(dark,u,.6,v,w+1.4,1.6,d+1.4);box(stone,u,h/2,v,w,h,d);box(trim,u,h,v,w+1,1,d+1);
  if(detail){const long=w>d,n=Math.floor(Math.max(w,d)/6);for(let i=0;i<n;i++){const o=((i+.5)/n-.5)*(long?w:d);box(stone,u+(long?o:0),h+1.9,v+(long?0:o),long?3:w+.8,2.8,long?d+.8:3)}
   for(let i=0;i<n;i+=2){const o=((i+.5)/n-.5)*(long?w:d);for(const k of [-1,1])box(dark,u+(long?o:k*(w/2+.1)),h*.62,v+(long?k*(d/2+.1):o),long?.8:.3,3.4,long?.3:.8)}}
 };
 const W=60,D=52,G=8;
 for(const k of [-1,1]){
  const u=k*WALK;
  if(k<0)wall(u,-35,10,168,DECK-.4);
  else {wall(u,-39,10,160,DECK-.4);box(stone,u,10.8,45,10,21.6,8)}
  wall(k*(G+(W-G)/2),D+3,W-G,6);
  box(trim,u,DECK-.18,-35,10,.36,168);
  // Parapets stand outside the top walking strip, with an opening where each stair meets it.
  box(stone,u+k*5.3,DECK+1.65,-35,1.6,3.3,168);
  if(k<0)box(stone,u-k*5.3,DECK+1.65,-35,1.6,3.3,168);
  else box(stone,u-k*5.3,DECK+1.65,-39,1.6,3.3,160);
  const tread=(STAIR_START-STAIR_END)/STEPS;
  for(let j=0;j<STEPS;j++){
   const level=(j+1)*DECK/STEPS,v=STAIR_START-(j+1.5)*tread;
   if(v<STAIR_END-tread*.5)continue;
   box(j%2?trim:'#cbb291',u,level/2,v,10,level,tread+.03);
  }
  box(stone,u,DECK-.5,49,10,1,2.6);
  // Open roofed towers let the upper path continue below an unmistakable silhouette.
  for(const v of [REAR,45]){
   box(dark,u,1,v,15,2,15);
   for(const du of [-6.5,6.5])for(const dv of [-6.2,6.2]){
    box(stone,u+du,21,v+dv,3.1,42,3.1);
    box(trim,u+du,DECK+.2,v+dv,3.8,1,3.8);
   }
   box(trim,u,41.3,v,16,2.6,16);
   cone(roof,u,48,v,13,13);
   cyl(gold,u,55,v,.42,4);
   if(detail) for(const du of [-4.2,4.2])box(roof,u+du,33,v+8,.9,7.5,.25);
  }
  box(dark,k*(G+4),1,D+3,9.4,2,10.4);box(stone,k*(G+4),15,D+3,8,30,9);
  box(trim,k*(G+4),30,D+3,9,1.2,10);cone(roof,k*(G+4),36,D+3,7,11);
  if(detail)for(let i=0;i<9;i++)box(i%2?roof:gold,k*(G+4),23-i*1.3,D+7.7-.2,3.4-(i>6?(i-6)*1.1:0),1.3,.25)
 }
 const dropTread=(WALK-5-COURT_LANDING)/STEPS;
 for(let j=0;j<STEPS;j++){
  const level=j*DECK/STEPS;
  if(level>0)box(j%2?trim:'#cbb291',COURT_LANDING+(j+.5)*dropTread,level/2,COURT_LANE,dropTread+.03,level,7)
 }
 box(trim,0,DECK-.20,REAR,140,.40,10);
 for(const v of [REAR-5.25,REAR+5.25])box(stone,0,DECK+1.55,v,140,3.1,1.3);
 if(detail) for(let u=-55;u<=55;u+=6){
  box(trim,u,DECK+3.8,REAR-5.25,2.75,1.5,1.7);
  box(trim,u,DECK+3.8,REAR+5.25,2.75,1.5,1.7)
 }
 box(stone,0,20,D+3,2*G,7,6);box(gold,0,20,D+6.2,2*G-2,1.1,.4);
 // The great hall behind the court: a wide door, pillars, a high table. Its roof is open beams, so there is always light and air for a power.
 wall(-36.5,-D-3,53,6,22);wall(36.5,-D-3,53,6,22);
 for(const k of [-1,1]){wall(k*33,-D-32,6,52,22);box(gold,k*10,11.4,-D-3,1.2,22,7)}
 wall(0,-D-61,72,6,22);box(stone,0,21,-D-3,20,5,6);
 for(const k of [-1,1])for(let i=0;i<4;i++){const v=-D-13-i*12;cyl(dark,k*18,.6,v,2.2,1.4);cyl(trim,k*18,10,v,1.5,19);if(detail)box(i%2?roof:gold,k*29.7,13,v,.3,9,4)}
 for(let i=0;i<5;i++){
  const v=-D-10-i*12;
  box(wood,0,23.3,v,62,1.35,1.3);
  B.bar(wood,[s.x-29,at(s.x-29,s.z+v)+23,s.z+v],[s.x,at(s.x,s.z+v)+33,s.z+v],.7);
  B.bar(wood,[s.x,at(s.x,s.z+v)+33,s.z+v],[s.x+29,at(s.x+29,s.z+v)+23,s.z+v],.7)
 }
 box(wood,0,2.4,-D-52,22,.8,5);for(const k of [-1,1])box(wood,k*9,1.2,-D-52,1,2.4,4);box(roof,0,5,-D-56.6,5,10,1.6);box(gold,0,10.4,-D-56.6,5.6,1,2);
 if(detail){
  box(roof,0,.09,-D-29,7,.16,48);
  for(let i=-6;i<=6;i++)for(let j=-5;j<=5;j++)box((i+j)%2?'#a89c87':'#b8ac95',i*9,.05,j*9,8.8,.12,8.8);
  for(let i=-3;i<=3;i++)for(let j=0;j<6;j++)box((i+j)%2?'#9d8f78':'#b3a589',i*8.6,.05,-D-10-j*9,8.4,.12,8.8);
  for(let v=D+8;v<D+44;v+=6)box('#a89c87',0,.06,v,13,.12,5.7);
 }
 return true
}
export function buildStage(B,b,s,at,detail){
 const {box,cyl}=kit(B,s,at),wood='#8a5a35',dark='#563722',red='#a3323a',gold='#e0b04e';
 // The backdrop stands to the north; the floor lies flush, so that every button can simply be walked up to.
 for(let i=-11;i<=11;i++)box(i%2?wood:'#97663e',i*3.4,.08,0,3.35,.16,62);
 box(dark,0,12,-33,82,24,2);
 for(let i=0;i<13;i++)box(i%2?red:'#8a2731',-36+i*6,11,-31.6,5.9,21,.6);
 box(gold,0,23,-31.4,82,1.4,1);
 for(const k of [-1,1]){cyl(gold,k*41,13,-32,1.6,26);if(detail)for(let j=0;j<5;j++)cyl(j%2?'#ffe6a0':gold,k*41,3+j*5,-32,2,.7)}
 return true
}
