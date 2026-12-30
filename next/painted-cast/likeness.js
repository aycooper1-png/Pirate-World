// Parametric facial sculpt and albedo. Face coordinates are in millimetres
// of the bind model, measured down from the crown. Eyes sit on the orbital
// surface, including in profile. The second UV panel holds the relaxed lids.
import {Color,CanvasTexture,SRGBColorSpace} from 'three';
const {sin,cos,PI,exp,abs,min,max,sqrt}=Math;
const clamp=x=>min(1,max(0,x));
export function mix(a,b,t){return new Color(a).lerp(new Color(b),t)}
function portraitMap(o){
 const {hero,skin,hair,female,elder,youth,iris,seed}=o;
 const merchant=female&&!hero&&(o.job==="trader"||seed%3===0);
 const canvas=document.createElement('canvas');
 const width=hero?768:o.plain?160:320;
 canvas.width=width;canvas.height=width*2;
 const g=canvas.getContext('2d');
 const shade=(a,b,t)=>'#'+mix(a,b,t).getHexString();
 const dark=shade(skin,'#280f20',.72),lip=shade(skin,'#b32239',female?.64:.38);
 const brow=shade(hair,'#210f1e',elder?.58:.68);
 const mul=(a,v)=>'#'+new Color(a).multiplyScalar(v).getHexString();
 const line=(fill,d)=>{g.fillStyle=fill;g.fill(new Path2D(d))};
 function spot(c,x,y,w,h,a=1){
  g.save();g.translate(x,y);g.scale(w,h);
  const p=g.createRadialGradient(0,0,0,0,0,1);
  p.addColorStop(0,c);p.addColorStop(1,c+'00');g.globalAlpha=a;
  g.fillStyle=p;g.fillRect(-1,-1,2,2);g.restore()
 }
 const gradient=(a,b,...colors)=>{
  const v=g.createLinearGradient(0,a,0,b);
  colors.forEach((c,i)=>v.addColorStop(i/(colors.length-1),c));return v
 };
 function ellipse(c,x,y,w,h){
  g.beginPath();g.ellipse(x,y,w,h,0,0,PI*2);g.fillStyle=c;g.fill()
 }
 for(let panel=0;panel<2;panel++){
  g.setTransform(width/1000,0,0,width/1080,width/2,panel*width);
  g.fillStyle=gradient(220,1055,mul(skin,.58),skin,skin,mul(skin,.79));g.fillRect(-500,0,1000,1080);
  spot(mul(skin,1.35),0,665,370,440,.69);
  spot(mul(skin,.66),0,883,186,85,.39);
  for(const s of [-1,1]){
   g.save();g.scale(s,1);
   spot('#d0353b',220,682,160,98,merchant?.39:female?.30:.20);
   if(merchant&&s>0)ellipse('#623038',249,655,5,5);
   spot('#ffd59a',185,627,112,37,.16);
   spot('#ffbe95',226,640,71,12,.27);
   if(hero||!merchant&&seed%4===0)for(let i=0;i<19;i++){
    const x=92+194*abs(sin(712*i+s*18)),y=655+38*cos(69*i+s*19)+11*sin(i*4);
    ellipse(dark+'8a',x,y,1.8+i%3,2.5+i%2)
   }
   spot('#672036',155,514,182,132,.34);
   spot(dark,160,527,113,74,.49);
   spot('#fdb078',175,593,115,25,.44);
   g.translate((merchant?175:163)+(seed%4-2)*3,558+(elder?5:merchant?19:0));
   g.scale(youth?1.07:merchant?1.03:female?1:.91,elder?.69:merchant?.745:youth?1.16:female?1.04:.83);
   g.rotate((hero?-.023:merchant?-.115:((seed%7)-3)*.033)+(elder?.09:0));
   const pen='#291525';
   if(panel){
    line(pen,'M-92 17 Q-15 44 97 2 L116 -5 Q54 55 -92 17');
    line(dark,'M-76 -5 Q-30 13 56 -7 Q0 18 -76 -5')
   }else{
    const aperture='M-93 13 C-57 -64 42 -66 99 -23 C79 36 -8 64 -93 13';
    g.save();g.clip(new Path2D(aperture));
    g.fillStyle=gradient(-44,29,'#9c6c75','#f6e1d3','#fff7da');g.fillRect(-130,-80,260,160);
    g.translate(-4,hero?-1:merchant?2:6);
    ellipse('#211325',0,0,49,53);
    const hue=hero&&!o.customIris?'#177780':iris;
    ellipse(gradient(-43,46,'#171023','#201629',hue,shade(hue,'#ffdd69',.60)),0,0,43,48);
    for(let j=0;j<15;j++){
     const a=.32+j*.17;
     ellipse('#ffe8a049',35*cos(a),39*sin(a),1.6,3)
    }
    ellipse('#180f22',0,-4,26,32);
    spot('#fcffe7',-13*s,-15,21,19,.55);
    ellipse('#fff8e5',-15*s,-15,merchant?6:9,merchant?6:9);
    ellipse('#fff3d4',23*s,17,4,4);g.restore();
    line(pen,female?'M-96 17 C-57 -74 30 -63 89 -37 Q102 -32 117 -44 L106 -24 L119 -30 L84 -1 L96 -21 C42 -55 -51 -57 -96 17':'M-96 17 C-56 -72 26 -68 110 -35 L87 -7 L95 -22 Q-19 -78 -96 17');
    line('#532034','M-52 32 Q38 61 93 -13 Q48 60 -52 32');
    line(dark+'b5','M-81 -24 Q-31 -86 55 -66 Q-27 -81 -81 -24')
   }
   g.restore();
   g.save();g.scale(s,1);g.translate(171,444+(s>0&&hero?-14:0)+7*sin(seed+3*s));
   g.rotate(merchant?.18:hero?.036:elder?.12:.055*cos(seed));
   g.scale(merchant?.842:.99,merchant?.74:female?.89:1.53);
   line(brow,'M-110 -2 Q-102 -12 -94 -13 C-23 -34 35 -46 113 9 C29 -25 2 -8 -87 6 L-99 3 L-106 5Z');
   if(elder){
    line(dark+'aa','M84 141 Q119 132 129 112 Q119 139 84 141');
    line(dark+'99','M-89 168 Q-29 191 6 172 Q-24 196 -89 168')
   }
   g.restore()
  }
  spot('#c3342d',0,709,86,49,.35);
  spot('#ffebbe',-8,696,28,15,.63);
  line(dark+'cf','M-49 723 Q-37 715 -15 733 Q-43 728 -49 723 M14 733 Q46 713 49 725 L35 723 Z');
  spot('#712234',0,749,43,21,.22);
  g.save();g.translate(1,838+(seed%3)*5);g.scale(female?.96:1.13,1);
  g.rotate(hero?-.061:seed%2?.038:-.022);
  if(merchant){g.rotate(-.064);g.scale(.91,1.21)}
  const smile=hero||!merchant&&seed%3===1;
  if(smile){
   line(lip,'M-129 -26 Q-79 -15 -8 -13 Q33 -22 121 -28 Q-8 79 -129 -26');
   line('#60172a','M-132 -31 Q-63 -3 127 -31 Q4 46 -132 -31');
   line('#fff4dc','M-94 -16 Q-39 -4 91 -20 Q4 24 -94 -16');
  }else{
   line(lip,'M-105 -12 Q-31 -19 -2 -13 Q27 -22 110 -18 Q17 6 -105 -12');
   line(lip,'M-84 0 Q0 48 79 -6 Q6 15 -84 0');
   line('#622131','M-112 -18 Q-53 8 0 -1 Q21 4 117 -23 Q26 24 -112 -18')
  }
  spot('#ffdeab',6,21,43,7,.53);
  spot(dark,-114,-20,14,15,.46);spot(dark,112,-24,14,15,.45);g.restore();
  if(!female&&!youth&&(elder||o.job==='gardener'||seed%3===2)){
   const beard=shade(hair,'#2a1320',.46);
   line(beard+'bb','M-420 534 Q-333 609 -302 709 Q-250 824 -164 843 Q-116 865 -75 916 L-29 927 L-24 909 L25 910 L36 925 Q151 882 166 840 Q301 760 314 669 L434 491 L480 1080 L-500 1080Z');
   if(elder||seed%2||o.job==='gardener')for(const s of [-1,1]){
    g.save();g.scale(s,1);line(beard,'M2 791 Q79 759 169 862 Q100 817 39 815 Q23 811 2 791');g.restore()
   }
  }
 }
 const tex=new CanvasTexture(canvas);tex.colorSpace=SRGBColorSpace;tex.anisotropy=4;
 return tex
}
export function visage(M,o){
 const {female,hero,skin,elder,seed}=o;
 const soft=!hero&&female&&(o.job==="trader"||seed%3===0);
 const width=(soft?1.025:female?.976:1.052)*(1+.013*(seed%5-2)),jaw=soft?.043:female?0:elder?.053:.044;
 // Down from crown, radius, front plane, back plane.
 const rows=[[4,.016,.046,-.09],[35,.19,.164,-.219],[103,.302,.27,-.365],[193,.378,.365,-.454],[329,.414,.41,-.483],[453,.407,.42,-.483],[511,.403,.414,-.474],[554,.397,.408,-.46],[601,.39,.408,-.444],[648,.383,.415,-.417],[680,.376,.415,-.382],[705,.37,.413,-.359],[720,.365,.412,-.342],[742,.355,.409,-.303],[768,.349,.406,-.263],[804,.335,.404,-.218],[842,.31+jaw*.3,.399,-.183],[891,.276+jaw*.5,.387,-.111],[938,.226+jaw*.81,.369,-.042],[984,.164+jaw,.352,.062],[1023,.082+jaw,.32,.16],[1041,.002,.253,.25]];
 M.part('face','head');
 const count=hero?72:o.plain?26:40;
 const ring=([d,r,front,back],j)=>{
  const a=2*PI*(j/count-.5),u=Math.sign(a)*PI*(abs(a)/PI)**1.34;
  const x=width*r*sin(u),y=6.28-.001*d+(soft?.000265*max(0,d-854):0);
  const gauss=(cx,cy,w,h)=>exp(-(((abs(x)-cx)/w)**2+((d-cy)/h)**2));
  let z=(front+back)*.5+(front-back)*.5*cos(u);
  if(cos(u)>0){
   z+=((soft?.04:.020)*gauss(.205,647,.121,87)-.014*gauss(.161,551,.09,63)+.012*gauss(.127,468,.116,50)+.018*gauss(0,832,.117,55));
   z+=(soft?.049:female?.064:.078)*gauss(0,696,.061,54)+.047*gauss(0,604,.043,126)+.018*gauss(.047,713,.021,25);
   z-=.008*gauss(0,903,.088,23)
  }
  return [x,y,z,.5+(cos(u)>0?x:(x<0?-.472:.472)),1-d/1080]
 };
 for(let i=1;i<rows.length;i++)for(let j=0;j<count;j++){
  const at=(l,q)=>ring(rows[l],q);
  M.quad(at(i-1,j),at(i,j),at(i,j+1),at(i-1,j+1),'#ffffff')
 }
 return portraitMap(o)
}
