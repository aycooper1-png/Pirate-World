// 051 · The castle and the stage of the test island. Built out of drawn walls: solids.js reads them, so what you see is what stops you.
// Court: 120 wide, 104 deep, gate to the south (+z). GPT's proper castle takes the place of buildCastle(); keep COURT where it is.
export const COURT={w:120,d:104,gate:16};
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
 for(const k of [-1,1]){wall(k*(W+3),0,6,2*D);wall(k*(G+(W-G)/2),D+3,W-G,6);for(const j of [-1,1]){
  cyl(dark,k*(W+3),1,j*(D+3),8.6,2);cyl(stone,k*(W+3),14,j*(D+3),8,28);cyl(trim,k*(W+3),28.4,j*(D+3),9,1.4);cone(roof,k*(W+3),35,j*(D+3),9.6,12);cyl(gold,k*(W+3),42,j*(D+3),.3,4)}
  // gate towers
  box(dark,k*(G+4),1,D+3,9.4,2,10.4);box(stone,k*(G+4),13,D+3,8,26,9);box(trim,k*(G+4),26,D+3,9,1.2,10);cone(roof,k*(G+4),31,D+3,7,9);
  if(detail)for(let i=0;i<9;i++)box(i%2?roof:gold,k*(G+4),20-i*1.3,D+7.7-.2,3.4-(i>6?(i-6)*1.1:0),1.3,.25)}
 box(stone,0,20,D+3,2*G,7,6);box(gold,0,20,D+6.2,2*G-2,1.1,.4);
 // The great hall behind the court: a wide door, pillars, a high table. Its roof is open beams, so there is always light and air for a power.
 wall(-36.5,-D-3,53,6,22);wall(36.5,-D-3,53,6,22);
 for(const k of [-1,1]){wall(k*33,-D-32,6,52,22);box(gold,k*10,11.4,-D-3,1.2,22,7)}
 wall(0,-D-61,72,6,22);box(stone,0,21,-D-3,20,5,6);
 for(const k of [-1,1])for(let i=0;i<4;i++){const v=-D-13-i*12;cyl(dark,k*18,.6,v,2.2,1.4);cyl(trim,k*18,10,v,1.5,19);if(detail)box(i%2?roof:gold,k*29.7,13,v,.3,9,4)}
 for(let i=0;i<5;i++)box(wood,0,21.6,-D-10-i*12,62,1.3,1.3);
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
