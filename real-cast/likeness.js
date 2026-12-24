// Model coordinates are in thousandths of the skull height from the crown.
// The brow, nasal bridge, lid sockets, zygoma, lips and chin are part of the
// same surface. A frontal UV chart places the portrait on that surface.
import {Color,CanvasTexture,SRGBColorSpace} from 'three';
const {sin,cos,PI,pow,abs,exp,sqrt,min,max}=Math;
export const mix=(a,b,t)=>new Color(a).lerp(new Color(b),t);
export function features(o){
 const {hero,female,job,seed,youth,elder}=o;
 const square=!female&&!youth;
 const width=(female?.961:hero?1.005:1.003+.014*(seed%6))*(youth?1.018:1);
 const beard=square&&(hero||elder||job!=='gardener'&&seed%4===2);
 const hood=!hero&&['human','dwarf','giant','broad','slender','reach','stride'].includes(o.kind)&&
  (job==='trader'&&female||job==='scholar'||o.rugged&&seed%2===0);
 const side=hero||seed%2===1?1:-1;
 const eye=female?157:hero?155:152+(seed%4-2)*3;
 return {square,width,beard,hood,side,eye}
}

function pigments(o,F){
 const {skin,hair,iris,female,youth,elder,hero,seed}=o,{beard,hood,eye}=F;
 const page=document.createElement('canvas'),k=hero?768:o.plain?192:448;
 page.width=k;page.height=k*2;
 const g=page.getContext('2d');
 const ink=(a,b,t)=>'#'+mix(a,b,t).getHexString();
 const dye=(c,f)=>'#'+new Color(c).multiplyScalar(f).getHexString();
 const key=ink(skin,'#fff0c9',.26),lit=ink(skin,'#ffe8bd',.17),russet=ink(skin,'#a73d31',.54);
 const low=dye(ink(skin,'#662e39',.51),.59),warm=ink(skin,'#b14b3e',.37);
 const deep=dye(ink(low,'#281824',.57),.59);
 const lash=ink('#190f19',hair,.043),brow=dye(ink('#26161a',hair,elder?.45:.36),.59);
 const draw=(c,d,alpha=1)=>{g.globalAlpha=alpha;g.fillStyle=c;g.fill(new Path2D(d));g.globalAlpha=1};
 const dot=(c,x,y,rx,ry,a=1)=>{g.fillStyle=c;g.globalAlpha=a;g.beginPath();g.ellipse(x,y,rx,ry,0,0,2*PI);g.fill();g.globalAlpha=1};
 function dab(c,x,y,w,h,a=1,angle=0){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(w,h);
  const r=g.createRadialGradient(0,0,0,0,0,1);
  r.addColorStop(0,c);r.addColorStop(1,c+'00');
  g.fillStyle=r;g.globalAlpha=a;g.fillRect(-1,-1,2,2);g.restore()
 }
 function blend(y,h,...cols){
  const p=g.createLinearGradient(0,y,0,h);
  cols.forEach((c,j)=>p.addColorStop(j/(cols.length-1),c));return p
 }
 for(const close of [0,1]){
  g.setTransform(k/1000,0,0,k/1000,k*.5,close*k);
  g.fillStyle=blend(93,995,low,skin,skin,warm,skin,dye(skin,.66));g.fillRect(-500,0,1000,1000);
  dab(lit,-10,380,306,218,.61);
  dab(low,0,269,399,138,hood?.76:.25);
  for(const s of [-1,1]){
   g.save();g.scale(s,1);
   // Warm planes over the cheekbones, cool recesses under them.
   draw(low,'M249 355 L420 398 L425 900 L266 980 L206 883 L258 808 L226 719 L303 655 L318 567 L261 481Z',.36);
   draw(key,'M57 584 L212 560 L292 559 L307 624 L216 662 L142 677 Z',.18);
   draw(russet,'M166 722 L294 630 L335 612 L312 662 L239 707 L215 833 Z',.142);
   dab(russet,226,645,163,106,.32,-.28);
   dab(lit,242,605,83,49,.461,-.25);
   dab(low,180,521,147,95,.72,-.19);
   dab(deep,119,505,91,72,.57,-.37);
   draw(low,'M42 424 L81 457 L283 408 L319 463 L249 515 L150 529 L74 515 L53 598 L21 610 Z',.24);
   draw(lit,'M91 412 L257 385 L268 407 L151 437 L73 449Z',.33);
   draw(low,'M48 540 L73 611 L80 688 L49 714 L20 689Z',.24);
   draw(russet,'M77 690 Q131 725 157 798 L131 762Z',female?.083:.22);
   dab(deep,124,800,16,9,.31);
   // The two irises are lit from the same side, even on the mirrored chart.
   g.save();g.translate(eye,520+(elder?7:0));
   g.scale(female?1.02:1,youth?1.24:female?1.16:elder?.81:1);
   g.rotate(female?-.112:hero?-.084:.037*sin(seed*12));
   draw(deep,'M-93 2 Q-100 -34 -76 -43 Q-30 -58 70 -48 L94 -19 Q39 -48 -34 -36 Z',.51);
   if(!close){
    const aperture='M-81 13 Q-63 -28 -1 -29 Q32 -32 79 -12 Q48 32 -3 31 Q-54 27 -81 13Z';
    g.save();g.clip(new Path2D(aperture));
    g.fillStyle=blend(-33,31,'#694438','#cead91','#fff1d6','#e0b89c');g.fillRect(-102,-50,204,100);
    g.translate(-4,hero?-2:3);
    dot('#201724',0,0,35,39);
    dot(blend(-32,33,'#120f1e','#15121a',iris,ink(iris,'#f2ca78',.56)),0,0,29,33);
    dot('#120e17',0,-2,16,20);
    for(let j=0;j<8;j++)dot('#ffe8ad',21*cos(.5+j*.31),26*sin(.5+j*.31),1.1,2.1,.31);
    dot('#fff5d7',-11*s,-7,5.7,5.7);dot('#ffe8b3',13*s,9,2,2,.73);g.restore();
    draw(lash,female?'M-88 16 Q-50 -55 57 -29 L97 -30 L73 -10 Q25 -30 -24 -22 Q-65 -17 -88 16':'M-85 15 Q-55 -41 14 -34 L95 -20 L67 -5 Q27 -30 -24 -23 Q-57 -20 -85 15');
    draw(deep,'M-78 13 Q-4 53 79 -12 Q61 18 34 27 Q-39 46 -78 13',.83)
   }else{
    draw(lash,'M-81 6 Q11 23 87 -10 Q36 43 -81 6');
    draw(ink(warm,lit,.47),'M-66 -18 Q-31 -38 63 -21 Q21 0 -55 0Z',.68)
   }
   draw(low,'M-80 23 Q-33 57 40 38 L9 51 Q-47 55 -80 23',.72);
   draw(key,'M-45 36 L15 39 L50 29 Q22 56 -45 36',.49);
   if(elder||!female&&seed%3===0)draw(low,'M51 31 L119 5 L85 24 L121 27 L73 32 L103 44Z',.71);
   g.restore();
   const pitch=female?.045:hero?-.112:o.job==="gardener"?.076:.052;
   g.translate(149,hero?female?439:453:female?437:438+(s===1?9:-3));
   g.rotate(pitch+(hero?.032*s:.073*s));
   g.scale(female?.907:.98,female?.64:hero?1:.96);
   draw(darkBrow(), 'M-113 -6 Q-60 -13 16 -26 L78 -26 L137 17 L64 1 L-76 28 L-102 27 L-98 17Z');
   draw(brow,'M-108 2 L-60 13 L64 -18 L115 12 L63 3 L-92 33Z');
   function darkBrow(){return blend(-24,30,ink(brow,hair,.21),brow,lash)}
   g.restore()
  }
  // Nose planes and philtrum.
  dab(lit,-7,598,29,101,.67);
  draw(warm,'M-52 665 L-14 647 L51 653 L80 690 L41 719 L10 732 L-26 722 L-75 696Z',.69);
  draw(low,'M-81 692 L-32 676 L17 684 L63 677 L77 692 L14 719 L-13 719Z',.82);
  draw(deep,'M-69 696 Q-55 678 -22 703 L-51 697 Z M23 704 Q58 681 72 696 L55 695Z');
  dab('#ffe4b1',-15,659,38,12,.67);
  draw(low,'M-24 714 L15 719 L15 742 L-3 754 L-16 741Z',.41);
  g.save();g.translate(0,793);g.scale(female?.8:beard?1:.92,1);g.rotate(hero?-.039:female?-.016:.018);
  const lip=ink(russet,'#762838',female?.55:.32);
  draw(lip,'M-139 1 L-55 -19 L-18 -23 L0 -17 L24 -23 L73 -16 L133 -4 L34 11 L-50 9 Z',.84);
  draw(ink(lip,skin,.4),'M-111 6 L-47 9 L33 8 L106 1 L53 33 L-43 34Z');
  if((female||o.job==='gardener')){
   draw('#4b1e25','M-143 -7 Q-64 4 -10 -3 Q74 1 148 -17 Q122 3 7 10 Q-97 11 -143 -7');
   dab(deep,132,-12,21,9,.37,-.35);dab(deep,-128,-5,18,9,.37,.62);
  }else draw('#4a2021','M-145 -5 L-108 0 L-43 -3 L-3 1 L33 -4 L103 -3 L148 -13 L115 1 L42 8 L-6 13 L-47 7 L-125 8Z');
  dab('#ffce9e',-8,21,59,7,.59);
  g.restore();
  dab(deep,0,850,98,21,.57);dab(lit,-9,908,126,66,.57);
  if(beard||!female&&!youth){
   const stubble=beard?.83:hero?.23:.097;
   draw(brow,'M-460 493 L-305 577 L-275 690 L-153 789 L-146 850 L-42 879 L-24 853 L18 853 L44 874 L135 851 L165 784 L274 700 L307 593 L426 535 L485 1010 L-464 1010Z',stubble);
   for(let j=0;j<475;j++){
    const x=333*sin(491.14*j),y=696+292*abs(cos(38.63*j+seed));
    if(y>878-.42*abs(x)&&abs(x)<288)dot(deep,x,y,1.2,3.7,.26)
   }
  }
  if(female){
   for(let i=0;i<19;i++){
    const x=(141+92*cos(i*114))*(i%2?1:-1),y=638+sin(i*24.4)*23;
    dot(low,x,y,3.1,2.8,.33)
   }
   if(hero)dot(deep,-173,730,6.2,6.1,.73)
  }
  if(hero){
   // Old cut through the left eyebrow.
   draw(low,'M-203 367 L-164 486 L-173 487Z',.84);
   draw(lit,'M-212 352 L-193 399 L-172 486 L-187 453Z',.74)
  }
 }
 const tex=new CanvasTexture(page);tex.colorSpace=SRGBColorSpace;tex.anisotropy=4;
 return tex
}
export function visage(M,o){
 const F=features(o),{width,square,eye}=F;
 // height from crown, temple radius, forward plane, nape, nasal ridge
 const rows=[
 [0,1,11,-7,0],[26,141,105,-218,0],[109,273,239,-367,0],[218,338,344,-448,0],
 [303,364,388,-462,0],[379,362,393,-465,0],[421,366,397,-462,0],[453,364,409,-456,0],
 [481,362,395,-449,11],[503,356,382,-433,18],[523,354,378,-417,29],
 [546,353,381,-405,43],[571,357,390,-397,52],[607,362,397,-378,76],[633,359,397,-357,94],
 [655,354,392,-338,109],[673,349,388,-314,111],[689,348,382,-299,89],[708,345,379,-283,44],
 [723,339,381,-265,19],[744,333,389,-235,6],[774,325,392,-203,0],[789,322,396,-191,0],
 [799,320,390,-181,0],[817,317,394,-159,0],[845,304,375,-124,0],[875,288,379,-76,0],
 [918,242,389,-7,0],[966,168,373,108,0],[990,107,346,182,0],[1000,1,264,257,0]];
   const table={
    571:[357,388,-397],607:[361,391,-378],633:[360,390,-357],
    655:[356,388,-336],673:[352,386,-318],689:[348,384,-301],
    708:[343,382,-281],723:[339,381,-265],744:[333,380,-241],
    774:[323,379,-206],789:[317,378,-187],799:[312,377,-174],
    817:[302,375,-149],845:[281,372,-106],875:[252,369,-54],
    918:[197,362,23],966:[131,344,116],990:[81,316,193]
   };
 const point=([d,r,f,b,nose],j)=>{
  const phi=PI*(2*j-1),a=Math.sign(phi)*PI*pow(abs(phi)/PI,1.38);
  const jaw=min(1,max(0,(d-620)/350));
  // The break between the lips belongs only to the philtrum area. Keep
  // the full arc of each cheek convex as it rounds into the mandible.
  if(!F.beard&&d>570&&d<1000){
   if(table[d])[r,f,b]=table[d]
  }
  const u=(r*(1+jaw*(square?F.beard?.021:.029:o.hero?-.222:-.265)))*sin(a)*width,x=abs(u);
  const y=6.225-.000915*d+(square?0:.062*jaw**1.19);
  const v=cos(a),z0=(f+b)*.5+(f-b)*v*.5;
  let z=z0;
  if(v>0){
   const bump=(cx,cy,w,h)=>exp(-(((x-cx)/w)**2+((d-cy)/h)**2));
   const mask=1-exp(-((v/.47)**2));
   // Flatten the frontal plane. Turn the jaw abruptly under the ear.
   z+=mask*(square?42:26)*sin(a)**2;
   z+=nose*(square?o.job==="gardener"?.76:1:.684)*max(0,1-(x/(d<648?58:o.job==="gardener"?91:72))**1.42);
   z+=(square?34:23)*bump(61,685,20,24)-14*bump(45,697,16,10);
   z+=(square?23:11)*bump(eye,450,104,34)-29*bump(eye,515,101,53);
   z+=19*bump(eye,522,69,26)+14*bump(226,586,112,81)-8*bump(219,733,69,130);
   z+=(square?13:9)*bump(26,771,92,37)+11*bump(28,811,86,18);
   z-=6*bump(36,795,93,9);
   z+=12*bump(0,914,101,53)-8*bump(0,851,81,24)
  }
  return [u*.000915,y,z*.000915,.5+(v>0?u:(u<0?-449:449))*.001,1-d*.001]
 };
 const n=o.hero?80:o.plain?28:52;
 M.part('face','head');
 let previous;
 for(const row of rows){
  const ring=Array.from({length:n+1},(_,i)=>point(row,i/n));
  if(previous)for(let j=0;j<n;j++)M.quad(previous[j],ring[j],ring[j+1],previous[j+1],'#ffffff');
  previous=ring
 }
 return pigments(o,F)
}
