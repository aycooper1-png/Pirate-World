import {realm} from './realms.js';
import {REAL,SURF,wallOf} from './realism.js';
import {Color} from 'three';
// Island building kit. The same local coordinate frame serves harbor sheds,
// houses and civic halls. The facade faces positive local Z.
import {alienColors,alienBuilding} from './alien-cities.js';
const inks={
 nile:'edbc71 834333 167d89 1e98b0 ffe087',sumer:'dc9b58 823e2c b76232 23698b fff0bc',
 hellas:'fff4d8 846045 ae4126 3069ab ffd77b',roma:'efa475 923824 b03c28 92232c ffe9b2',
 pueblo:'ce8054 693726 96492f 159398 ffe6a5',longhouse:'985630 5f3328 704027 c48145 edbf85',
 paraty:'fff4d3 145684 c75434 00998e ffd244',loft:'a54331 372e3a 53434b 28616d f5be68',
 ranch:'c64733 603624 758995 fbf1d5 ffc057',sahel:'bf673b 5c3623 a14b31 ffce83 f4a545',
 swahili:'fce8bd 683329 b6673b 207884 ffcf78',ger:'fff0d2 a84228 e3be92 2180a6 f44837',
 han:'fff2c8 9f231d 1c665a e5331f ffcb43',edo:'ffedcb 662b26 19384b de4024 ffcb56',
 rus:'994626 572824 267965 3b9fc7 ffd557',stone:'edce97 96694c bca077 2a8083 fff7cd',
 white:'fffbed c7bd9f daddd8 198b9c 496480',hale:'bc8144 673724 d69d45 397855 fde2a9',
 babel:'245fa3 1a375e 1888bc 00b6bf ffd14e',chola:'f4ba7d 9b5134 b65835 00a490 ffce54',
 guild:'e4c595 623124 4a5f80 a22e24 ffcd69',salon:'ffddaa 967965 364455 398b93 fffff0',
 colonial:'dba078 643e29 a34232 357569 fff4db',shelter:'98806c 4a312b 674c3b c57942 f2d18a',
 fjord:'99502e 4f291f 4a6233 b63320 ffc353',andean:'b29175 5f4645 d29643 b83823 ffd169',
 arctic:'c8e5f3 6385ab f2fcff 244f7f 96ccdd',oar:'c48c5d 663728 b36736 256a75 f6d581',
 wind:'e6ae72 894531 2c9b9e 195680 fdda83',khmer:'a0785c 584042 6d5548 71965a f5b356',
 malay:'be6f38 5c2e26 9c3723 25887b ffce66',tudor:'fff1cf 422321 9f3d31 227d7c ffb24c'
};
export function colors(b){
 if(b.alien)return alienColors(b.alien);
 if(!b.paint){
  const p=inks[b.culture].split(' ').map(c=>'#'+c);
  // Slight local variation in fired clay, stone and painted trim.
  const tone=(c,v)=>'#'+c.slice(1).match(/../g).map(t=>Math.max(0,Math.min(255,parseInt(t,16)+v)).toString(16).padStart(2,'0')).join('');
  p[0]=tone(p[0],(b.id*17%31)-15);p[2]=tone(p[2],(b.id*23%39)-19);
  b.paint=p
 }
 return b.paint
}
export function building(B,b,X,Y,Z,yaw,k,detail,civic=false,role='house'){
 if(b.alien)return alienBuilding(B,b,X,Y,Z,yaw,k,detail,civic,role);
 const id=b.culture,mood=realm(b,X,Z);
 const [wall,beam,roof,accent,edge]=colors(b).map((ink,i)=>{
  const base=new Color(ink);
  return i===4?base.lerp(mood.glow,mood.power*.88):
   base.lerp(mood.stone,mood.power*(i===1?.14:.42)).multiplyScalar(1-mood.dark*.68)
 });
 if(REAL){wall.mat=wallOf(id);beam.mat=SURF.wood;roof.mat=SURF.tile}
 const dark='#28253a',sun=new Color('#ffb752').lerp(mood.glow,mood.power).multiplyScalar(1+mood.power*.65);
 const is=(...list)=>list.includes(id);
 const {sin,cos,PI}=Math,co=cos(yaw),si=sin(yaw);
 const raised=b.wet||is('malay'),round=is('arctic','ger'),lift=raised?2.35:b.cold?.75:.28;
 const pt=(u,y,v)=>[X+k*(u*co+v*si),Y+k*(y+lift),Z+k*(v*co-u*si)];
 const part=(form,c,u,y,v,w,h,d)=>B.part(form,c,...pt(u,y,v),k*w,k*h,k*d,yaw);
 const box=(...p)=>part('box',...p),post=(c,u,y,v,r,h)=>part('cylinder',c,u,y,v,r,h,r);
 const bar=(c,a,d,r)=>B.bar(c,pt(...a),pt(...d),k*r);
 const tri=(c,a,d,e)=>B.tri(pt(...a),pt(...d),pt(...e),c);
 const panel=(c,a,d,e,f)=>{tri(c,a,d,e);tri(c,d,e,f)};
 const floors=role==='shed'?1:id==='loft'?(civic?6:3+b.id%2):
  is('ger','hale','ranch','shelter','longhouse','arctic','fjord','oar','andean','pueblo','sahel')?1:
  civic?2:is('white','salon','paraty','tudor','guild','colonial','swahili')?2:1;
 const H=floors*8+1;
 const cap=(h,R,c)=>part('roof',c,0,h+R*.32,0,R*1.38,R*.64,R*1.32);
 const gable=(h,rise,c,width=9,len=9)=>{
  for(const s of [-1,1]){
   tri(wall,[-7,h,7*s],[7,h,7*s],[0,h+rise,7*s]);
   panel(c,[width*s,h,-len],[width*s,h,len],[0,h+rise,-len],[0,h+rise,len]);
   if(detail)bar(beam,[width*s,h,len],[0,h+rise,len],.39)
  }
  box(beam,0,h+rise,0,.75,.75,len*2+.4)
 };
 // Silhouettes grow from the existing facade. The foundations and
 // entrances stay fixed, including in round and open-sided buildings.
 const crooked=mood.dark,gleam=mood.magic,play=mood.play;
 const variation=.5+.5*sin(X*31+Z*.37);
 if(detail&&crooked>.08){
  for(const s of [-1,1]){
   const a=6.6*s,h=Math.min(13,H),v=is('longhouse','arctic','hale')?10.2:8.1;
   const rise=crooked*(4+variation*7);
   bar(beam,[a,0,v],[a+s*crooked,h*.64,v+.35],.36);
   bar(beam,[a+s*crooked,h*.64,v+.35],[a-.9*s,h,v],.32);
   bar(beam,[a-.9*s,h,v],[a+2*s*crooked,h+rise,v+.6],.26);
   tri(beam,[a,h+rise*.4,v],[a+s*crooked,h+rise*.62,v],[a-s*3*crooked,h+rise*1.13,v]);
   if(crooked>.35){
    bar(beam,[a,h,v],[a-s*1.8,h-2,v+.43],.12);
    part('ball',sun,a-s*1.8,h-2.5,v+.43,.52*crooked,1.14*crooked,.52*crooked)
   }
  }
 }
 if(detail&&gleam>.07){
  const v=is('longhouse','arctic','hale')?10.45:8.35;
  for(const s of [-1,1]){
   const h=6.4+gleam*(2+variation*4);
   bar(edge,[s*3.5,.2,v],[s*3.5,6.4,v],.18);
   bar(edge,[s*3.5,6.4,v],[0,h,v],.19);
   if(play>.18)part('ball',s===1?sun:accent,s*3.5,7,v,1.16*play,1.48*play,1.16*play)
  }
  part('ball',sun,0,6.4+gleam*(2+variation*4),v,.85*gleam,1.65*gleam,.85*gleam)
 }
 if(raised){
  box(beam,0,-.32,0,16,.72,15);
  for(const u of [-6,0,6])for(const v of [-6,6])box(beam,u,-3,v,1,6,1);
  if(detail)for(let i=0;i<4;i++)box(beam,0,-.55*i-.32,7.7+i*.78,4.6,.62,.95)
 }else box(b.cold?'#798da2':beam,0,-1.6,0,15.2,3.35,14.2);
 if(id==='shelter'){
  for(const s of [-1,1])part('ball',wall,5*s,3,0,4,7,8);
  part('ball',roof,0,9,-1,11,5,10);box(dark,0,4,-4,11,8,4);
  if(detail){
   tri(accent,[-6,0,7],[0,9,4],[1,0,8]);
   bar(beam,[6,0,8],[0,10,4],.43);bar(beam,[-6,0,8],[0,10,4],.43);
   part('cone',sun,3,1.1,6,1.2,2.6,1.2)
  }
  return
 }
 if(round){
  if(id==='ger'){
   post(wall,0,3.6,0,8,7.2);part('cone',roof,0,10,0,8.6,6.5,8.6);post(beam,0,13,0,1.9,1.1);
   for(const h of [1,6.4,7.1])post(h===6.4?accent:beam,0,h,0,8.15,.45);
   if(detail)for(let j=0;j<12;j++)bar(beam,[7.9*sin(j*PI/6),7,7.9*cos(j*PI/6)],[0,13,0],.1)
  }else{
   part('round',roof,0,.25,0,9.3,10,9.3);
   if(detail)for(let j=1;j<5;j++)post(wall,0,j*1.75,0,9.15*Math.sqrt(1-(j*.17)**2),.31);
   box(wall,0,2.3,7,6.4,4.6,6);part('round',roof,0,4,7,3.35,2.1,3.6)
  }
  box(beam,0,2.8,id==='ger'?8:10,4.6,5.8,.6);box(id==='ger'?edge:dark,0,2.4,id==='ger'?8.4:10.4,3.4,4.9,.4);
  return
 }
 if(id==='longhouse'){
  box(wall,0,3,0,12,6,20);
  for(let j=0;j<8;j++){
   const arc=(i,z)=>[6.3*cos(i*PI/8),6+6*sin(i*PI/8),z];
   panel(j%2?wall:roof,arc(j,-10),arc(j,10),arc(j+1,-10),arc(j+1,10));
   for(const s of [-1,1])tri(wall,arc(j,s*10),arc(j+1,s*10),[0,6,s*10]);
   if(detail)for(let v=-10;v<=10;v+=5)bar(beam,arc(j,v),arc(j+1,v),.18)
  }
  box(dark,0,3,10,4,6,.5);return
 }
 if(id==='hale'){
  box('#494944',0,-.25,0,16,.84,15);
  for(const s of [-1,1])for(const j of [-6,0,6])post(beam,6*s,4,j,.45,8);
  box(wall,0,3,-6,13,6,1);gable(6,10,roof,10,10);
  if(detail)for(let j=-9;j<=9;j+=2)for(const s of [-1,1])bar(edge,[0,16,j],[s*10,5.4,j],.16);
  return
 }
 box(wall,0,H/2,0,15,H,14);
 const overhang=b.wet?10.3:9;
 if(detail){
  // Warm stone skirt and cool reflected soffit, wrapping all four walls.
  box(beam,0,.72,0,15.45,1.44,14.44);
  box(b.cold?'#dee9f5':edge,0,1.46,0,15.66,.22,14.67);
  box(beam,0,H-.33,0,15.93,.49,14.83);
  for(let j=0;j<floors;j++){
   const h=j*8+4;
   if(j)box(beam,0,h-4,0,15.4,.55,14.4);
   for(const s of [-1,1]){
    const w=is('loft','white')?4.35:is('sahel','pueblo','nile','andean','sumer','babel')?1.5:3.1;
    box(beam,s*4.65,h,7.11,w+.6,4.45,.33);
    box(mood.power>.35?sun:b.dry?dark:(j+b.id)%2?sun:'#6fb5cf',s*4.65,h,7.34,w,3.9,.19);
    // Recessed side bays. A pale sky reflected over the shaded lower
    // pane, overhanging lintel, painted cross rail and deep sill.
    const side=(a,r,t)=>[s*a,h+r,t];
    const bay=(a,v0,v1,y0,y1,c)=>panel(c,side(a,y0,v0),side(a,y1,v0),side(a,y0,v1),side(a,y1,v1));
    const span=w*.56;
    box(beam,s*7.6,h,0,.4,4.5,w+.5);
    const glass=b.cold?'#b8dceb':b.dry?'#364461':'#517796';
    bay(7.83,-span,span,-1.94,1.94,dark);
    bay(7.85,-span+.15,span-.15,-1.45,1.81,glass);
    tri(b.dry?'#825943':'#b4d9e2',side(7.88,1.8,-span+.16),side(7.88,.16,-span+.16),side(7.88,1.8,span-.16));
    bay(7.91,-.093,.093,-1.93,1.92,beam);
    bay(7.91,-span,span,.45,.66,beam);
    if(w>2){
     box(b.cold?'#f2f4ff':edge,s*7.84,h-2.15,0,1.21,.28,w+1.31);
     box(beam,s*7.81,h+2.28,0,.96,.43,w+1.1)
    }
    if(j===0&&!b.cold&&!b.dry&&is('edo','han','guild','tudor','paraty','salon','colonial','roma')){
     box(beam,s*8,h-2.51,0,1.26,.76,w+.53);
     for(let f=0;f<6;f++){
      const t=(f-2.5)*.56,y=-1.97+sin(X+f)*.24;
      tri(f%2?'#418457':'#65ad42',side(8.2,-2.12,t-.42),side(8.2,-2.15,t+.41),side(8.65,y+.59,t));
      tri(f%3?'#ff6277':'#ffc358',side(8.73,y,t-.29),side(8.73,y+.37,t+.24),side(8.73,y-.24,t+.17))
     }
    }

    box(beam,s*4,h,-7.15,w,4,.45);
    if(w>2)box(beam,s*4.65,h,7.5,.25,4,.2);
    if(is('tudor','guild','edo','han','loft','rus','colonial','salon'))box(beam,s*7.2,h,7.12,.55,9,.62)
   }
  }
  box(beam,0,3.1,7.12,4.7,6.4,.64);box(id==='swahili'?beam:accent,0,2.8,7.55,3.55,5.8,.28);
  if(b.dry||b.wet)box(roof,0,7.35,8.4,13,.45,3.3);
  if(b.cold)box(edge,0,3,8.2,5,6.5,2.4),box(beam,0,2.7,9.53,3.6,5.7,.3)
 }
 const ledge=(h,c=roof,w=16)=>box(c,0,h,0,w,.91,w-.5);
 const steps=(h,n,c)=>{
  for(let j=0;j<n;j++){
   const a=16-j*12/n;
   box(j%2?c:wall,0,h+2+j*4,0,a,4,a);
   ledge(h+4+j*4,j%2?edge:beam,a+.7)
  }
 };
 switch(id){
 case 'nile':
  ledge(H,accent);ledge(H+1,edge,17);
  for(const side of [-1,1]){
   const u=side*6;
   box(wall,u,H*.52,7.7,4,H+3,3);
   box(beam,u,H+2,7.7,4.5,.7,3.5);
   if(civic){post(edge,u,H+6,7.7,.76,9);part('cone',edge,u,H+11,7.7,1,2,1)}
  }
  box(accent,0,7,8,9,1,1);part('ball',edge,0,8,8,.95,.95,.5);break;
 case 'sumer':steps(H,civic?5:2,roof);
  if(detail)for(let j=-2;j<=2;j++)box(beam,j*3,H-1,7.6,1,.9,1.45);break;
 case 'babel':
  ledge(H,edge);ledge(H-2,accent);ledge(1,edge);
  for(let j=-3;j<=3;j++)box(j%2?roof:accent,j*2,H+1,6,1.3,2,2);
  for(const s of [-1,1]){
   box(roof,s*6,H/2+2,7.7,3,H+5,3);
   for(let j=3;j<H+4;j+=4)part('ball',edge,s*6,j,9.24,1,.72,.24)
  }
  if(civic)steps(H+2,3,accent);break;
 case 'hellas':case 'roma':case 'salon':
  ledge(H,edge,18);
  for(const u of [-7,-3,3,7]){
   post(edge,u,H/2,9,.53,H);
   box(edge,u,H-.65,9,1.65,1,1.65);post(edge,u,.5,9,.89,.85)
  }
  box(edge,0,H,8,18,1.4,5);
  if(id==='hellas'){
   gable(H+1,4.2,roof,9.6,10.4);
   tri(edge,[-9,H+1,10.3],[9,H+1,10.3],[0,H+5,10.3]);
   tri(accent,[-6,H+1.55,10.4],[6,H+1.55,10.4],[0,H+4.3,10.4])
  }else if(id==='roma'){
   cap(H+1,10,roof);
   if(detail)for(const u of [-5,0,5]){
    part('round',beam,u,H-2.6,7.8,2,2.35,.52);part('round',edge,u,H-2.9,8,1.53,2,.55)
   }
   if(civic)part('round','#28857e',0,H+5,0,6,8,6)
  }else{
   box(roof,0,H+2,0,14,4,13);cap(H+4,8,roof);
   for(const u of [-4,0,4])box(edge,u,H+2,6.7,2.3,3,1);
   if(civic)part('round',accent,0,H+8,0,4,5,4)
  }
  break;
 case 'pueblo':
  ledge(H,wall);
  box(wall,-2,H+3,-2,10,7,10);box(beam,-2,H+3,3.2,2.2,3.4,.3);
  for(let j=-3;j<=3;j++)post(roof,j*2,H,7,.38,1.5);
  if(detail){
   for(const u of [3,5])bar(beam,[u,0,10],[u,H+3,6.5],.23);
   for(let j=1;j<10;j++)box(beam,4,j,10-j*.29,2.4,.25,.4)
  }
  break;
 case 'sahel':
  ledge(H,wall);
  for(const u of [-6,-2.5,2.5,6]){
   box(roof,u,H/2,7.3,1.2,H+3,1.8);
   part('cone',wall,u,H+2,7.3,1.15,3,1.15);
   for(let h=2;h<H;h+=3)box(beam,u,h,8.5,.48,.46,2.4)
  }
  if(civic)part('cliff',roof,0,H+6,0,4,13,4);
  break;
 case 'swahili':case 'stone':case 'wind':
  ledge(H,wall);
  for(const s of [-1,1])box(beam,s*2.4,3.6,7.7,.7,7.3,.82);
  box(beam,0,7.4,7.7,5.8,.8,.8);
  if(id==='swahili'){
   if(detail)for(const d of [-1,1])for(let j=1;j<=5;j++)part('ball',edge,d*1.25,j,7.88,.14,.14,.17);
   box(beam,0,H,8,16,.8,4);for(let i=-7;i<=7;i++)box(beam,i,H+1,9.8,.28,2,.31)
  }else if(id==='wind'){
   box(wall,3,H+6,0,6,13,5);
   for(let j=-1;j<=1;j++)box(dark,3+1.6*j,H+8,2.6,.98,6,.32);
   box(beam,3,H+12,0,7,1,6);part('round',roof,-3,H,0,4,4,4)
  }else{
   part('round',roof,0,H,0,7,4.3,6);
   if(detail)for(let j=1;j<H;j+=1.4)box('#c5ab87',0,j,0,15.08,.14,14.05)
  }
  break;
 case 'white':
  for(let f=0;f<=floors;f++){
   box(wall,0,f*8+.3,1,16,1,18);
   part('cylinder',wall,5,f*8+.3,7,3.1,1,3.1);
   if(f<floors)box('#274b61',0,f*8+5,7.6,14,1.9,.3)
  }
  box(wall,-3,H+1,0,6,3,9);break;
 case 'loft':
  ledge(H,beam);ledge(H+.8,roof,17);
  if(detail)for(let j=0;j<floors;j++){
   box(beam,0,j*8+1,8.4,6,.36,2);
   for(const u of [-2.6,2.6])bar(beam,[u,j*8+1,9],[u,(j+1)*8+1,9],.17);
   bar(beam,[-2.6,j*8+1,9],[2.6,(j+1)*8+1,9],.25)
  }
  if(civic||X%3>1){
   for(const s of [-1,1])for(const t of [-1,1])box(beam,2.5*s,H+3,2.5*t,.6,6,.6);
   post('#995136',0,H+8,0,4,7);
   for(const h of [5,10])post(beam,0,H+h,0,4.2,.44);
   part('cone',roof,0,H+13,0,4.5,3,4.5)
  }else post(wall,4,H+7,-4,1.4,16);
  break;
 case 'han':case 'edo':
  for(let n=0;n<((id==='han'?2:1)+(civic?1:0));n++){
   const h=H+n*5,R=overhang-n*1.4;
   if(n)box(wall,0,h-2,0,1.46*R,5,1.4*R);
   box(beam,0,h,0,2*R,1,2*R);
   cap(h+.4,R,roof);
   for(const s of [-1,1])for(const t of [-1,1]){
    tri(roof,[s*R,h,t*4],[s*4,h,t*R],[s*(R+1),h+(id==='han'?4:2),t*(R+1)]);
    if(detail)box(accent,s*.8*R,h-.65,t*.8*R,2,1.3,2)
   }
  }
  if(detail)for(const s of [-1,1]){
   part('round',accent,s*3,6.5,8.2,.72,1.23,.72);
   if(id==='edo')for(let j=0;j<5;j++)box(beam,s*(3.2+j*.7),4,7.68,.16,5,.3)
  }
  break;
 case 'chola':case 'khmer':
  steps(H,civic?5:2,id==='khmer'?roof:accent);
  for(let j=-2;j<=2;j++){
   if(j)box(beam,j*3.2,H/2,7.6,1,H,1.3);
   if(detail)part('ball',edge,j*2,H+2,7.3,.95,1.21,.82)
  }
  part('round',edge,0,H+(civic?21:9),0,2.45,2.6,2.45);break;
 case 'ranch':case 'colonial':case 'paraty':
  gable(H,id==='ranch'?4:6,roof,9.5,overhang);
  box(roof,0,7.5,8.7,17,.68,4.7);
  for(const u of [-7,-3,3,7])box(id==='paraty'?beam:edge,u,3.65,10.5,.54,7.4,.54);
  if(id==='ranch'){
   box(beam,5,H+3,-3,2.2,9,2.2);
   if(detail)for(let i=1;i<9;i++)box(edge,0,i,-7.05,15,.12,.14)
  }else if(id==='paraty'){
   for(const s of [-1,1])for(const j of [-1,1])box(accent,4.65*s+j*1.98,4,7.54,1.1,4.2,.48);
   ledge(H,beam)
  }else box(edge,-5,H+3,-3,2.4,11,2.4);
  break;
 case 'andean':
  gable(H,9,roof,9.3,overhang);
  for(let j=1;j<9;j+=1.8)box(beam,0,j,0,15.2,.14,14.15);
  for(const s of [-1,1])bar(beam,[2.35*s,0,8.15],[1.58*s,6.6,8.15],.54);break;
 case 'fjord':case 'oar':case 'malay':
  gable(H,id==='oar'?5:10,roof,10,10);
  for(const s of [-1,1]){
   bar(beam,[s*9,H,10],[-s*2,H+(id==='oar'?7:13),10],.44);
   if(id==='fjord')part('cylinder',accent,s*4,5,8,1.8,.6,1.8);
   if(id==='oar')bar(edge,[s*7,1,8],[s*4,H+4,9],.32);
   if(id==='malay')tri(accent,[s*8,H,10],[0,H+10,10],[s*5,H+9,10])
  }
  break;
 case 'rus':
  gable(H,10,roof);
  if(detail)for(let j=1;j<H;j+=1.3)box(beam,0,j,0,15.5,.38,14.2);
  if(civic){
   post(edge,0,H+10,0,3.4,8);part('round',accent,0,H+15,0,5,5,5);
   part('cone',accent,0,H+20,0,4,8,4);post(edge,0,H+24,0,.26,5)
  }
  break;
 case 'tudor':case 'guild':
  gable(H,11,roof);
  for(const s of [-1,1])bar(beam,[7*s,H,7.5],[0,H+9,7.5],.35);
  if(id==='tudor'){
   for(let j=-2;j<=2;j++)box(beam,2.1*j,H+2,7.4,.55,5,.61);
   for(const s of [-1,1])bar(beam,[7*s,8,7.8],[2*s,H,7.8],.34)
  }else if(civic){
   post(beam,0,H+10,0,3,9);part('cone',roof,0,H+21,0,4,14,4)
  }
  break
 }
}
