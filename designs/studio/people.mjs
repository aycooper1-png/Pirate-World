// The nine open Keep people. Each: background, the figure, and its big moment (AI: Claude).
import {T,PI,sin,cos,abs,lerp,mat,lit,body,put,ell,box,rod,line,cloth,sleeves,coat,rope,glowLine,halo,TORSO} from './kit.mjs';
const stand={'upper-':[.03,0,-.10],'upper+':[.03,0,.10],'forearm-':[-.22,0,0],'forearm+':[-.22,0,0]};
const P={};
// ---------- Idris Sunmark ----------
function idris(){
 const A=body({elder:true,seed:20,skin:'#a87552',hair:'#f1ece2',iris:'#c99b3a',kind:'slender',shirt:'#e4d6b4',arm:'#b8954d',legs:'#7d6b4b',boots:'#6d5236',face:{old:1.25,gaunt:.75,eye:'#d9a23a'},cut:(k,x,y,z)=>k===4&&y<5.45&&z>.2});
 const gold=mat('#c9a65a',.93),dark=mat('#a27f3b',.9),bright=mat('#e7c97a',.85),white=mat('#f4f0e6',.95);
 coat(A,gold,{open:.20,hem:.62,flare:.86,fold:.022});sleeves(A,gold,{top:.29,mid:.25,end:.34,cuff:dark});
 cloth(A.on.chest,dark,[[5.22,.36,.33,-.03],[5.0,.44,.36,-.01],[4.88,.60,.40,0]],.5,2*PI-.5,{seg:40});
 for(const s of [-1,1])line(A.on.chest,dark,[[s*.17,4.95,.31],[s*.14,4.6,.50],[s*.12,4.1,.49],[s*.11,3.5,.49]],.03);
 // four empty places: the cloth under the lost badges kept its old gold, the thread is still there
 for(const [x,y,z,r] of [[-.36,4.62,.52,-.46],[.36,4.62,.52,.46],[-.36,4.24,.475,-.46],[.36,4.24,.475,.46]]){const d=put(A.on.chest,new T.CylinderGeometry(.115,.115,.02,24),bright,x,y,z);d.rotation.set(PI/2,0,-r);d.rotation.order='YXZ';d.rotation.y=r;for(let i=0;i<8;i++){const a=i*PI/4;const q=box(A.on.chest,dark,x+.125*cos(a)*cos(r),y+.125*sin(a),z-.125*cos(a)*sin(r)+.012,.018,.045,.012);q.rotation.z=a+PI/2}}
 cloth(A.on.head,white,[[5.95,.40,.44,-.05,.01],[5.5,.42,.44,-.07,.02],[4.9,.46,.40,-.12,.03],[4.3,.30,.30,-.22,.03]],PI*.62,PI*1.38,{seg:40,flutes:12,rag:.05});
 // beard in one braid
 const H=A.on.head;for(let i=0;i<11;i++){const t=i/10,w=.15*(1-t*.55);for(const s of [-1,1]){const e=ell(H,white,s*w*.42,5.30-t*1.35,.43+.12*sin(t*2)-(t>.2?.0:.02),w*.72,.105,.10*(1-t*.3));e.rotation.z=s*.6}}
 ell(H,white,0,5.36,.36,.24,.17,.13);line(H,dark,[[-.07,4.01,.55],[0,3.99,.61],[.07,4.01,.55]],.035);ell(H,white,0,3.88,.52,.06,.12,.05);
 // rope burns round both hands
 for(const s of [-1,1]){const k=s<0?'-':'+';for(let i=0;i<3;i++){const y=2.96-i*.09,p=[];for(let a=0;a<9;a++)p.push([s*1.05+.112*sin(a*PI/4),y+.03*sin(a*PI/4),.15+.17*cos(a*PI/4)]);line(A.on['hand'+k],mat('#8c3b2c',.9),p,.014)}}
 return A}
P.idris={name:'Idris Sunmark',bg:['#4a3a24','#1a1712'],glow:'#ffcf6b',make:idris,pose:stand,
 big(S){const A=idris();A.pose({'upper-':[-1.05,0,.12],'upper+':[-1.05,0,-.12],'forearm-':[-.75,0,.35],'forearm+':[-.75,0,-.35],head:[.14,0,0]});S.add(A.root);
  const pts=[];for(let i=0;i<=40;i++){const a=i/40*PI*2;pts.push([sin(a)*.42+sin(3*a)*.23,4.25+cos(a)*.38-cos(3*a)*.16,1.75+.14*sin(4*a)])}glowLine(S,'#c98a1e',pts,.036);
  for(const s of [-1,1]){rope(S,'#d6b26a',[[s*.55,4.25,1.7],[s*1.7,3.7,1.2],[s*3.3,4.3,-.2],[s*5.6,3.2,-2],[s*9,4.6,-5]],.09,120);glowLine(S,'#ffb640',[[s*.55,4.25,1.7],[s*1.7,3.72,1.22],[s*3.3,4.32,-.18],[s*5.6,3.22,-2],[s*9,4.6,-5]],.018,.8)}
  halo(S,'#c98a2e',0,4.25,1.2,2.0,.35)},cam:{y:4.35,d:9.6,x:.25}};
// ---------- Osric Vardane ----------
function osric(){
 const A=body({seed:23,skin:'#dcebf4',hair:'#eaf6ff',iris:'#6fd0ff',kind:'broad',shirt:'#6b8296',legs:'#3f5468',boots:'#4c5b69',cuffs:'#8aa4b8',arm:'#2f5573',face:{pale:.75,tone:'#b9d3e2',old:.8,gaunt:1,stern:.8,brow:'#e9f5fb',eye:'#6fd6ff',ink:'#41637c'},cut:(k,x,y,z)=>k===4&&y<5.5&&z>.15});
 const steel=mat('#7f9bb2',.42,.45),fur=mat('#f2f8fc',.98),cloak=mat('#2f5573',.92),ice=mat('#bfe8fb',.12,.1,.25,{transparent:true,opacity:.86}),frost=mat('#f4fbff',.8,0,.16);
 cloth(A.on.chest,steel,TORSO.map(([y,w,d,z])=>[y,w+.03,d+.04,z]),-PI,PI,{seg:50});
 for(const y of [3.62,3.95,4.28])cloth(A.on.chest,mat('#597389',.5,.4),[[y+.05,.67,.50,.02],[y-.05,.70,.53,.02]],-1.5,1.5);
 cloth(A.on.hips,cloak,[[3.5,.70,.52,0,.01],[2.6,.80,.62,0,.03],[1.35,.86,.70,-.03,.045]],.30,2*PI-.30,{seg:80,rag:.05});
 sleeves(A,cloak,{top:.33,mid:.29,end:.30,cuff:fur});
 cloth(A.on.chest,cloak,[[4.95,.72,.40,-.2,.01],[4.3,1.05,.62,-.42,.05],[3.2,1.12,.6,-.62,.07],[1.8,1.18,.6,-.75,.09],[.35,1.28,.65,-.9,.1]],PI*.55,PI*1.45,{seg:80,flutes:13,rag:.09});
 for(let i=0;i<46;i++){const a=i/46*2*PI,q=ell(A.on.chest,fur,sin(a)*(.70+.07*sin(i*5)),4.95+.07*cos(i*7)-.08*abs(sin(a)),cos(a)*.46-.02,.17,.16,.16);q.rotation.z=i}
 // crown of icicles, grown out of the brow
 const H=A.on.head;for(let i=0;i<19;i++){const a=(i-9)/19*2*PI,h=(i%2?.55:.95)*(1-.28*abs(a)/PI),r=.44;const g=new T.ConeGeometry(.075+.02*(i%3),h,6);const q=put(H,g,ice,sin(a)*r*1.02,6.02+h/2-.05,cos(a)*r-.03);q.rotation.set(cos(a)*.16,i,-sin(a)*.16)}
 for(let i=0;i<24;i++){const a=i/24*2*PI;ell(H,frost,sin(a)*.44,6.0+.03*sin(i*3),cos(a)*.445-.03,.085,.075,.07)}
 // beard of frost and hanging ice
 for(let i=0;i<15;i++){const x=(i-7)*.05,h=.62-1.15*abs(x)+.1*sin(i*4);const q=put(H,new T.ConeGeometry(.052,h,5),i%3?frost:ice,x,5.44-h/2-.35*x*x,.36+.06*cos(x*5)-.10*abs(x)*3);q.rotation.x=PI+.10}
 for(const s of [-1,1]){line(H,frost,[[0,5.52,.45],[s*.14,5.50,.43],[s*.25,5.36,.36]],.042);line(H,frost,[[s*.07,5.885,.44],[s*.19,5.915,.41],[s*.29,5.86,.35]],.035);for(let i=0;i<6;i++)ell(H,frost,s*(.24+.025*i),5.62-.05*i+.03*sin(i*3),.33-.045*i,.045,.03,.03)}
 for(const s of [-1,1]){const k=s<0?'-':'+';for(let i=0;i<7;i++){const q=put(A.on['upper'+k],new T.ConeGeometry(.07,.45+.12*(i%3),5),ice,s*(.72+.05*i),4.98-.03*i,.18-.08*i);q.rotation.z=-s*(.3+.12*i)}}
 return A}
function spear(p,x=0,y=0,z=0,rx=0,rz=0){const g=new T.Group(),ice=mat('#c4f0ff',.08,.1,.5,{transparent:true,opacity:.9});rod(g,mat('#51677a',.6,.3),[0,-4.2,0],[0,3.2,0],.065);for(let i=0;i<5;i++)rod(g,mat('#dbeaf2',.8),[0,-.9+i*.42,0],[0,-.78+i*.42,0],.085);const q=put(g,new T.OctahedronGeometry(.34),ice,0,4.15,0);q.scale.set(.75,3.4,.32);for(const s of [-1,1]){const w=put(g,new T.OctahedronGeometry(.2),ice,s*.32,3.35,0);w.scale.set(.6,2.3,.4);w.rotation.z=-s*.55}halo(g,'#7fd8ff',0,4.1,0,1.5,.55);g.position.set(x,y,z);g.rotation.set(rx,0,rz);p.add(g);return g}
P.osric={name:'Osric Vardane',bg:['#3a5d78','#101c29'],glow:'#8fdcff',make(){const A=osric();spear(A.on['hand-'],-1.02,2.80,.22,0,0);return A},pose:{'upper-':[-.25,0,-.22],'forearm-':[-.35,0,.1],'upper+':[.05,0,.16],'forearm+':[-.18,0,0]},
 big(S){const ice=mat('#9fd4ee',.18,.1,.18,{transparent:true,opacity:.93}),blue=mat('#4f86a6',.3,.1);
  box(S,blue,0,1.1,-.7,3.0,2.2,2.4);box(S,ice,0,4.6,-1.75,3.0,5.6,.5);for(const s of [-1,1]){box(S,ice,s*1.55,2.7,-.5,.5,1.1,2.3)}
  for(let i=0;i<17;i++){const x=(i-8)*.36,h=1.6+2.6*cos(x*.42)+.6*sin(i*4);const q=put(S,new T.ConeGeometry(.24,h,6),ice,x,6.9+h/2-.7,-1.8);q.rotation.z=-x*.10}
  for(let i=0;i<26;i++){const s=i%2?1:-1,x=s*(2.2+.17*i),h=.7+1.4*abs(sin(i*2.3));put(S,new T.ConeGeometry(.3,h,6),ice,x,h/2,-1.4+1.7*sin(i*1.7)).rotation.z=-s*.15}
  const A=osric();A.pose({'thigh-':[-1.5,0,-.12],'thigh+':[-1.5,0,.12],'shin-':[1.45,0,0],'shin+':[1.45,0,0],'upper-':[-.55,0,-.30],'forearm-':[-.75,0,.05],'upper+':[-.35,0,.34],'forearm+':[-.95,0,-.1],head:[.05,0,0]});A.root.position.set(0,-.72,.1);S.add(A.root);spear(S,-1.75,3.4,1.25,0,.05);
  for(const s of [-1,1])for(let i=0;i<3;i++){const G=body({seed:25+i,skin:'#c4dcea',hair:'#e8f5fd',iris:'#9adfff',face:{pale:.9,tone:'#a9c8da',gaunt:1,eye:'#bff0ff',ink:'#41637c'},shirt:'#5d7c93',legs:'#466077',boots:'#435767',cuffs:'#7895a9'});G.pose({...stand,head:[.12,-s*.35,0]});G.root.position.set(s*(3.6+1.5*i),0,-1.6-1.5*i);S.add(G.root);cloth(G.on.head,ice,[[6.45,.05,.05,0],[6.25,.36,.36,-.03],[5.95,.47,.47,-.03]],-PI,PI,{seg:20});cloth(G.on.chest,mat('#dcebf3',.95),[[5,.5,.4,0],[4.7,.84,.5,0,.03]],-PI,PI)}},cam:{y:4.7,d:15.5,x:.0}};
// ---------- Tamsin Orrell ----------
function tamsin(){
 const A=body({female:true,seed:20,skin:'#efbd98',hair:'#7a3b22',iris:'#5a7a3a',shirt:'#6b3f63',arm:'#f3e6cc',legs:'#5b3b2c',boots:'#6b4127',cuffs:'#f3e6cc',face:{eye:'#6fa04a'}});
 const or=mat('#e8801e',.9),deep=mat('#b8560f',.9),gown=mat('#6b3f63',.92),cream=mat('#f6ead2',.9),gold=mat('#e9bd52',.4,.4);
 coat(A,gown,{hem:.35,flare:.95,fold:.035,waist:-.03});sleeves(A,cream,{top:.27,mid:.25,end:.24,low:3.3});
 cloth(A.on.hips,gold,[[3.62,.66,.49,0],[3.46,.68,.51,0]],-PI,PI);
 // cloak, open in front, thrown back over the shoulders
 cloth(A.on.chest,or,[[5.12,.40,.34,-.04,.0],[4.95,.78,.44,-.05,.01],[4.5,.98,.58,-.09,.03],[3.4,1.08,.70,-.18,.05],[1.9,1.2,.85,-.28,.07],[.42,1.36,1.0,-.38,.08]],.98,2*PI-.98,{seg:110,flutes:14});
 cloth(A.on.chest,deep,[[5.45,.46,.40,-.10,.01],[5.2,.52,.42,-.08,.015],[4.95,.62,.44,-.03,.01]],.75,2*PI-.75,{seg:50});
 // marigold clasp and marigold in the hair
 const flower=(p,x,y,z,r,ry=0)=>{const g=new T.Group();for(let j=0;j<3;j++)for(let i=0;i<14-j*3;i++){const a=i/(14-j*3)*2*PI+j;const e=ell(g,j?mat('#ffb52e',.8,0,.12):mat('#f28a1b',.8,0,.1),cos(a)*r*(.78-.25*j),sin(a)*r*(.78-.25*j),j*r*.18,r*.32,r*.17,r*.12);e.rotation.z=a}ell(g,mat('#a34f0d',.9),0,0,r*.45,r*.2);g.position.set(x,y,z);g.rotation.y=ry;p.add(g)};
 flower(A.on.chest,0,4.80,.52,.17);flower(A.on.head,.40,5.98,.22,.15,.9);line(A.on.chest,gold,[[-.62,4.86,.28],[-.2,4.80,.50],[.2,4.80,.50],[.62,4.86,.28]],.025);
 // freckles, ink on the fingers
 for(let i=0;i<34;i++){const s=i%2?1:-1,x=s*(.03+.23*abs(sin(i*7.1))),y=5.615+.055*sin(i*3.3);ell(A.on.head,mat('#c98058',1),x,y,.418-.62*x*x+.022*Math.exp(-(((abs(x)-.13)/.09)**2)),.0068,.0068,.005)}
 for(const s of [-1,1])for(let j=0;j<4;j++){const k=s<0?'-':'+';ell(A.on['hand'+k],mat('#1e2348',.6),s*.965,2.535+.029*abs(j-1),.288-.079*j,.042,.075,.042)}
 return A}
P.tamsin={name:'Tamsin Orrell',bg:['#7a4a22','#2a1712'],glow:'#ffb04a',make:tamsin,small:.9,pose:{'upper-':[-.2,0,-.10],'forearm-':[-1.0,0,.5],'upper+':[.02,0,.10],'forearm+':[-.25,0,0]},
 big(S){const A=tamsin();A.pose({'upper-':[-.95,0,-.35],'upper+':[-.95,0,.35],'forearm-':[-.65,0,.1],'forearm+':[-.65,0,-.1],head:[.04,.1,0]});S.add(A.root);const k=document.createElement('canvas');k.width=128;k.height=160;const g=k.getContext('2d');g.fillStyle='#f3dfb0';g.fillRect(0,0,128,160);g.strokeStyle='#4a3524';g.lineWidth=3;for(let i=0;i<9;i++){g.beginPath();for(let x=12;x<112-(i*17)%40;x+=4)g.lineTo(x,20+i*15+2.5*sin(x*1.3+i));g.stroke()}const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;
  for(let i=0;i<5;i++){const a=(i-2)*.62,sh=new T.PlaneGeometry(1.0,1.25,8,8),p=sh.attributes.position;for(let j=0;j<p.count;j++){const x=p.getX(j),y=p.getY(j);p.setZ(j,.12*sin(x*3+i)+.08*cos(y*3));if(abs(x)>.49||abs(y)>.61){p.setX(j,x+.06*sin(y*13+i*2));p.setY(j,y+.07*sin(x*15+i))}}sh.computeVertexNormals();const q=put(S,sh,new T.MeshStandardMaterial({map:tx,side:T.DoubleSide,roughness:.9,emissive:'#7a5a2a',emissiveIntensity:.35}),sin(a)*3.3,5.0+cos(a)*1.9,.6+.3*cos(a));q.rotation.set(.1*sin(i*2),-.35*a,-.3*a+.1);halo(S,'#ffb24a',sin(a)*3.3,5.0+cos(a)*1.9,.4,1.0,.35)}},cam:{y:4.9,d:11.4,x:0}};
// ---------- The Unraveler ----------
function wander(v=0){
 const o=[{seed:22,skin:'#b98058',hair:'#5b3a28',iris:'#6a8b4a'},{seed:23,skin:'#6f4630',hair:'#1d1717',iris:'#8a6a2c'},{female:true,seed:20,skin:'#f0c6a4',hair:'#b98a3c',iris:'#3a7c8c'}][v];
 const A=body({...o,shirt:['#d8cbb0','#7c3f35','#d8d6c6'][v],legs:['#4c5648','#3c3f52','#6a5644'][v],boots:'#6b4a30',arm:['#3f6b62','#39436b','#7a4a58'][v],face:v===1?{old:.5}:null,cuffs:['#d8cbb0','#7c3f35','#d8d6c6'][v]});
 const c=mat(['#3f6b62','#39436b','#7a4a58'][v],.93),d=mat(['#2b4a45','#272e4c','#55323d'][v],.93),gold=mat('#e2ac2f',.82,0,.12),lite=mat('#f6d778',.85,0,.1),patch=[mat('#b8472e',.9),mat('#2f7f86',.9),mat('#8a5a9c',.9),mat('#f3e3bd',.9)],rp='#cfae74';
 coat(A,c,{open:.42,hem:v===1?1.15:1.6,flare:.88,fold:.03,rag:.05});sleeves(A,c,{top:.30,mid:.26,end:.27,cuff:d});
 for(const s of [-1,1])line(A.on.chest,d,[[s*.30,4.95,.30],[s*.33,4.5,.46],[s*.31,3.9,.41],[s*.33,3.5,.43]],.035);
 // the scarf, always the same
 for(let i=0;i<4;i++)cloth(A.on.chest,i%2?lite:gold,[[5.27-i*.11,.36+.075*i,.35+.06*i,.02,.012],[5.18-i*.11,.43+.075*i,.42+.06*i,.03,.02],[5.08-i*.11,.40+.075*i,.38+.06*i,.02,.012]],-PI,PI,{seg:50,flutes:6});
 const tail=(x0,L,sw,z0,n)=>{const g=new T.PlaneGeometry(.52,L,10,40),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=.5-p.getY(i)/L,u=p.getX(i);p.setXYZ(i,x0+u+sw*t*.8+.12*sin(t*7),4.95-t*L*.86+.06*sin(t*9+u*4),z0-(z0<0?1.5:.05)*t*t+.07*sin(u*14+t*4)+.12*sin(t*6))}g.computeVertexNormals();put(A.on.chest,g,gold);for(let j=0;j<n;j++){const t=.22+j*.22,q=box(A.on.chest,patch[(j+v)%4],x0+sw*t*.8+.12*sin(t*7)+(j%2?.08:-.08),4.95-t*L*.86,z0-(z0<0?1.5:.05)*t*t+.12*sin(t*6)+(z0<0?-.09:.1),.26,.25,.03);q.rotation.z=.2*sin(j*5);for(let e=0;e<4;e++)for(const w of [-1,1])box(q,mat('#5a3d18',1),-.10+e*.066,w*.125,z0<0?-.02:.02,.012,.055,.02)}};
 tail(-.34,2.5,-.25,-.50,3);tail(.24,1.75,.12,.68,2);
 // rope round the boots
 for(const s of [-1,1]){const k=s<0?'-':'+',p=[];for(let i=0;i<=40;i++){const a=i/40*PI*8;p.push([s*.36+.225*sin(a),.40+i*.019,-.02+.235*cos(a)])}rope(A.on['shin'+k],rp,p,.035,160);rope(A.on['shin'+k],rp,[[s*.36,1.1,.23],[s*.36+.17,1.22,.30],[s*.36+.12,1.05,.33],[s*.36,1.1,.26],[s*.36-.17,1.22,.30],[s*.36-.12,1.05,.33],[s*.36,1.1,.25]],.026,60)}
 return A}
P.unraveler={name:'The Unraveler',bg:['#365a58','#141d24'],glow:'#ffd15e',make:()=>wander(0),pose:{'upper-':[.1,0,-.16],'forearm-':[-.3,0,0],'upper+':[-.35,0,.12],'forearm+':[-1.25,0,-.2],'thigh-':[-.2,0,0],'shin-':[.12,0,0]},
 big(S){for(const [v,x,z,p] of [[1,-2.7,-.5,{'upper-':[-2.5,0,-.35],'forearm-':[-.3,0,0],'upper+':[.1,0,.2],'forearm+':[-.4,0,0],head:[-.12,.3,0]}],[0,0,.6,{'upper-':[-.4,0,-.7],'forearm-':[-1.7,0,1.2],'upper+':[-.4,0,.7],'forearm+':[-1.7,0,-1.2],head:[-.06,0,.1]}],[2,2.7,-.5,{'upper+':[-1.2,0,.15],'forearm+':[-.4,0,0],'upper-':[.2,0,-.2],'thigh+':[-.5,0,0],'shin+':[.6,0,0],head:[-.05,-.3,0]}]]){const A=wander(v);A.pose(p);A.root.position.set(x,0,z);S.add(A.root)}
  glowLine(S,'#ffc84a',[[-6,.3,-1],[-3.5,.15,1.2],[-1,.1,2],[2,.15,1.6],[4.5,.4,.4],[7,1.5,-1.5]],.03);},cam:{y:3.9,d:13.2,x:0}};
// ---------- Axiom Ordo ----------
function ordo(){
 const A=body({seed:24,face:{pale:.65,tone:'#d8c8bc',gaunt:.4,flat:'#dccdc2',stern:.7,brow:'#b9ab97',eye:'#ffd75e',ink:'#6d5a52'},arm:'#e6e3db',skin:'#ead9cd',hair:'#ddd6cc',iris:'#d8b04a',shirt:'#d8d6d0',legs:'#cfccc6',boots:'#e6e3dc',cuffs:'#eceae4',cut:(k,x,y,z)=>k===4&&z>.30&&y>5.8});
 const mar=mat('#f3f1ec',.28,.05,.10),vein=mat('#c2c3c8',.4),gold=mat('#e6bf5c',.28,.5,.14),robe=mat('#e9e4d8',.9);
 cloth(A.on.chest,mar,[[4.96,.55,.34,0],[4.80,.78,.47,.01],[4.5,.80,.57,.05],[4.1,.70,.53,.03],[3.75,.62,.46,0],[3.55,.64,.48,0]],-PI,PI,{seg:60});
 line(A.on.chest,gold,[[0,4.92,.38],[0,4.5,.64],[0,4.0,.57],[0,3.58,.50]],.028);
 for(const s of [-1,1]){line(A.on.chest,gold,[[s*.08,4.9,.38],[s*.45,4.70,.50],[s*.62,4.35,.36],[s*.45,3.95,.42],[s*.06,3.75,.49]],.02);
  for(let i=0;i<4;i++)line(A.on.chest,vein,[[s*(.1+.12*i),4.7-.1*i,.60-.04*i],[s*(.2+.1*i),4.45-.12*i,.60-.05*i],[s*(.16+.13*i),4.2-.1*i,.55-.07*i]],.006);
  const k=s<0?'-':'+',U=A.on['upper'+k];for(let j=0;j<4;j++)cloth(U,j%2?mat('#e6e3db',.3,.05,.08):mar,[[5.06-j*.17,.20+.02*j,.24,0,0,s*(.66+.05*j)],[4.98-j*.17,.38,.38,0,0,s*(.76+.03*j)],[4.80-j*.17,.41-.02*j,.41-.02*j,-.01,0,s*(.80+.03*j)]],-PI,PI,{seg:28});
  line(U,gold,[[s*.55,4.98,.30],[s*.85,5.0,.32],[s*1.12,4.82,.16],[s*1.12,4.82,-.16],[s*.8,4.98,-.32]],.022);
  cloth(A.on['forearm'+k],mar,[[3.85,.23,.23,-.05,0,s*.96],[3.5,.23,.24,.01,0,s*1.0],[3.12,.18,.20,.10,0,s*1.035]],-PI,PI,{seg:26});cloth(A.on['forearm'+k],gold,[[3.17,.20,.22,.10,0,s*1.035],[3.10,.20,.22,.11,0,s*1.035]],-PI,PI,{seg:26});
  cloth(A.on['shin'+k],mar,[[1.75,.25,.27,.05,0,s*.35],[1.2,.24,.26,.01,0,s*.36],[.45,.20,.22,0,0,s*.36]],-PI,PI,{seg:26})}
 cloth(A.on.hips,robe,[[3.62,.66,.50,0,.004],[3.0,.72,.56,0,.02],[1.8,.84,.68,-.04,.03],[.25,1.02,.86,-.12,.04]],.36,2*PI-.36,{seg:90,flutes:16});
 cloth(A.on.hips,gold,[[3.62,.68,.52,0],[3.50,.70,.54,0]],-PI,PI);
 cloth(A.on.chest,mat('#f7f4ec',.92),[[4.98,.72,.38,-.18,.0],[4.2,.98,.5,-.35,.03],[2.4,1.08,.6,-.6,.05],[.08,1.35,.95,-1.0,.06]],PI*.58,PI*1.42,{seg:90,flutes:15});
 // a crown like a tall narrow gate
 const H=A.on.head;for(const s of [-1,1]){box(H,mar,s*.20,6.95,.30,.12,1.75,.12);box(H,gold,s*.20,7.86,.30,.17,.09,.17);box(H,gold,s*.20,6.12,.32,.16,.08,.15)}
 line(H,mar,[[-.20,7.75,.30],[-.14,8.05,.30],[0,8.2,.30],[.14,8.05,.30],[.20,7.75,.30]],.06);box(H,mar,0,7.55,.30,.36,.09,.09);for(let i=-1;i<2;i++)rod(H,gold,[i*.085,6.1,.30],[i*.085,7.55,.30],.016);
 cloth(H,mar,[[6.24,.44,.45,-.03],[6.06,.465,.47,-.03]],-PI,PI,{seg:40});for(const y of [6.24,6.06])cloth(H,gold,[[y+.018,.468,.475,-.03],[y-.018,.472,.478,-.03]],-PI,PI,{seg:40});
 return A}
P.ordo={name:'Axiom Ordo',bg:['#8b8674','#25242b'],glow:'#ffdd82',make:ordo,pose:{'upper-':[-.12,0,-.10],'forearm-':[-1.25,0,.35],'upper+':[.02,0,.12],'forearm+':[-.15,0,0]},high:1,
 big(S){const mar=mat('#e4e1da',.5),gold=mat('#e6bf5c',.3,.5,.2);for(let i=0;i<4;i++)box(S,mar,0,.15+i*.3,-1-i*.55,7.5-i*1.2,.3,4-i*.7);for(const s of [-1,1])for(let i=0;i<3;i++){put(S,new T.CylinderGeometry(.5,.58,11,18),mar,s*(5+i*1.4),5.5,-3-i*2.6)}
  box(S,mar,0,3.9,-3.5,2.7,5.4,.5);line(S,gold,[[-1.35,1.2,-3.2],[-1.35,6.6,-3.2],[0,7.7,-3.2],[1.35,6.6,-3.2],[1.35,1.2,-3.2]],.09);
  const A=ordo();A.pose({'upper-':[-1.25,0,-.95],'forearm-':[-.35,0,0],'upper+':[.02,0,.12],'forearm+':[-.2,0,0]});A.root.position.set(0,1.2,-2);S.add(A.root);A.root.updateMatrixWorld(true);const h=A.B['hand-'].localToWorld(new T.Vector3(0,-.5,.1)).toArray();
  for(let i=0;i<46;i++){const a=i*2.4,r=5+4*((i*.37)%1),e=[h[0]+sin(a)*r*1.5,h[1]+cos(a)*r*.75+.3,h[2]+5.5-((i*.61)%1)*9];glowLine(S,'#ffc84a',[h,[lerp(h[0],e[0],.5)+.4*sin(i),lerp(h[1],e[1],.5)-.45,lerp(h[2],e[2],.5)],e],.009,.75)}
  halo(S,'#ffe39a',...h,1.1,.9);
  for(let i=0;i<8;i++){const s=i%2?1:-1,G=body({seed:21+i,female:i%3===0,skin:['#c08b66','#8a5a3e','#e6b994'][i%3],hair:['#3a2a22','#75452c','#1d1a1c'][i%3],shirt:['#6b7a78','#7a5a48','#56607a'][i%3],legs:'#3b3d45',boots:'#3a2d28'});G.pose({'thigh-':[-1.4,0,0],'shin-':[1.4,0,0],'thigh+':[.1,0,0],'shin+':[1.5,0,0],chest:[.35,0,0],head:[.5,0,0],'upper-':[-.4,0,0],'upper+':[-.4,0,0]});G.root.position.set(s*(1.7+1.05*i*.5),-2.5,2.9-.3*i);G.root.rotation.y=PI-s*.25;S.add(G.root)}},cam:{y:4.9,d:15,x:.10}};
// ---------- Static ----------
function statik(){
 const A=body({seed:24,kind:'slender',arm:'#7b7d80',face:{pale:1,tone:'#a9a9a6',gaunt:.62,old:.8,flat:'#a3a3a0',stern:.5,brow:'#77787a',eye:'#dfe9ee',ink:'#3f4246'},skin:'#b7b6b2',hair:'#8f9091',iris:'#b9c0c4',shirt:'#8d8e8f',legs:'#5c5e61',boots:'#4a4b4e',cuffs:'#77787a'});
 const c=mat('#7b7d80',.98),d=mat('#5d5f63',.98),dust=mat('#c9c6bd',1);
 coat(A,c,{open:.10,hem:.16,flare:1.12,fold:.0,tail:.1,flutes:6});sleeves(A,c,{top:.27,mid:.235,end:.25,fold:0,cuff:d});
 // stiff folds that never move: cut like stone
 for(let i=0;i<15;i++){const a=.35+i*(2*PI-.7)/14;rod(A.on.hips,d,[sin(a)*.68,3.3,cos(a)*.51],[sin(a)*1.13,.18,cos(a)*.95-.15],.012,.004)}
 cloth(A.on.chest,d,[[5.62,.42,.40,-.10],[5.3,.40,.36,-.05],[5.0,.50,.36,0],[4.86,.64,.42,0]],.62,2*PI-.62,{seg:40});
 for(let i=0;i<7;i++)ell(A.on[i<4?'chest':'hips'],mat('#46484c',.5,.3),.07,4.6-i*.38+(i>3?-.05:0),i<4?.515-.035*i:.47+.09*(i-3),.036,.036,.022);
 // dust that has lain on him for years
 for(const s of [-1,1])for(let i=0;i<150;i++){const x=.30+.62*((i*.618)%1),z=.27*sin(i*5.3);ell(A.on.chest,dust,s*x,4.975-.30*(x-.3)**2+.018*sin(i*2),z*.95,.035+.02*abs(sin(i)),.014,.035)}
 for(let i=0;i<60;i++){const a=i*2.4,r=.36*((i*.618)%1)**.5;ell(A.on.head,dust,sin(a)*r,6.30-.5*r*r,cos(a)*r-.05,.03,.012,.03)}
 return A}
function bird(p,x,y,z,r,c='#dfe3e6',k=.8){const g=new T.Group(),m=mat(c,.9),d=mat('#59626b',.9);ell(g,m,0,0,0,.15,.14,.34);ell(g,m,0,.09,.33,.10,.10,.12);const b=put(g,new T.ConeGeometry(.035,.15,6),mat('#d8973a',.7),0,.08,.49);b.rotation.x=PI/2;for(const s of [-1,1]){const w=put(g,new T.PlaneGeometry(.95,.34,8,1),m,s*.55,.08+k*.18,0),q=w.geometry.attributes.position;for(let i=0;i<q.count;i++){const u=(q.getX(i)*s+.475)/.95;q.setZ(i,k*.45*u*(1.2-u)+.0);q.setY(i,q.getY(i)*(1-.75*u*u)-.1*u)}w.geometry.computeVertexNormals();w.rotation.x=-PI/2;const t=put(g,new T.PlaneGeometry(.35,.16),d,s*.93,.12+k*.17,-.08);t.rotation.x=-PI/2;t.visible=false}const t=put(g,new T.ConeGeometry(.12,.35,4),m,0,0,-.42);t.rotation.x=-PI/2;t.scale.z=.3;g.position.set(x,y,z);g.rotation.y=r;p.add(g);return g}
P.statik={name:'Static',bg:['#6a7075','#1d2024'],glow:'#dfe9ee',make:statik,pose:{'upper-':[0,0,-.02],'upper+':[0,0,.02]},
 big(S){const A=statik();A.pose({'upper+':[-1.35,0,.18],'forearm+':[-.2,0,0],'upper-':[0,0,-.02]});S.add(A.root);A.root.rotation.y=.25;
  for(let i=0;i<15;i++){const a=i*2.39,x=3.1*sin(a)*(1+.08*i)+(sin(a)>0?1:-1)*.9;bird(S,x*1.1,3.1+3.7*((i*.618)%1),-1.6+1.9*cos(a),a,'#dfe3e6',i%2?1:-.5).scale.setScalar(1.1)}
  bird(S,1.35,4.65,2.05,-2.2,'#eef1f2',1).scale.setScalar(1.15);
  for(let i=0;i<150;i++){const q=box(S,lit('#dfe8ee',.55),14*(((i*.618)%1)-.5),8*((i*.377)%1),-4+7*((i*.731)%1),.022,.022,.022);q.scale.y=i%3?1:6}},cam:{y:3.9,d:10.5,x:.1}};
// ---------- Plumb ----------
function plumbBob(p,h){const lead=mat('#6d747c',.35,.5),g=new T.Group();const pts=[[0,-.62],[.05,-.5],[.27,-.12],[.31,.1],[.29,.26],[.16,.34],[.10,.44],[0,.46]].map(q=>new T.Vector2(...q));put(g,new T.LatheGeometry(pts,24),lead);put(g,new T.TorusGeometry(.09,.028,8,16),lead,0,.52,0);rod(g,mat('#f2efe6',.9),[0,.6,0],[0,.6+h,0],.018);p.add(g);return g}
function plumb(){
 const A=body({seed:24,arm:'#5b6168',face:{stern:1,flat:'#c08c6b',old:.75,gaunt:.35,brow:'#4b4540',eye:'#9fb2bf'},kind:'broad',skin:'#c79372',hair:'#59524c',iris:'#5b6670',shirt:'#d8d2c4',legs:'#4a4a4e',boots:'#38322f',cuffs:'#c79372'});
 A.g.scale.multiplyScalar(1.28);
 const ap=mat('#8a6f50',.9),st=mat('#6b5339',.9),coatm=mat('#5b6168',.95),dk=mat('#41464c',.95),chalk=mat('#f4f2ea',1),brass=mat('#c49a4a',.35,.5);
 // square-cut mason's coat
 cloth(A.on.chest,coatm,[[5.0,.52,.35,0],[4.95,.92,.44,0],[4.75,.98,.52,.02],[4.2,.94,.56,.03],[3.42,.92,.58,0]],.55,2*PI-.55,{seg:60});
 cloth(A.on.hips,coatm,[[3.55,.92,.58,0],[2.5,.96,.62,-.02],[1.75,.98,.64,-.03]],.6,2*PI-.6,{seg:60});
 sleeves(A,coatm,{top:.37,mid:.33,end:.33,fold:.005,cuff:dk,low:3.45});
 for(const s of [-1,1]){box(A.on.chest,dk,s*.78,4.98,0,.52,.10,.78);line(A.on.chest,dk,[[s*.5,4.95,.32],[s*.52,4.4,.52],[s*.5,3.5,.52]],.04)}
 cloth(A.on.chest,ap,[[4.62,.42,.55,.06],[4.2,.66,.60,.04],[3.5,.70,.62,.02]],-.62,.62,{seg:30});cloth(A.on.hips,ap,[[3.55,.74,.62,.02],[2.4,.80,.68,.02],[1.35,.84,.72,0]],-.66,.66,{seg:30});
 for(const s of [-1,1])line(A.on.chest,st,[[s*.30,4.6,.58],[s*.40,4.95,.36],[s*.38,5.02,0]],.045);
 cloth(A.on.hips,st,[[3.52,.97,.66,0],[3.30,.98,.67,0]],-PI,PI);box(A.on.hips,brass,0,3.41,.69,.26,.24,.05);
 // set square and folding rule on the belt
 box(A.on.hips,brass,-.80,2.95,.50,.07,.85,.03);box(A.on.hips,brass,-.60,2.56,.55,.45,.07,.03);for(let i=0;i<4;i++)box(A.on.hips,mat('#e0c078',.7),.70+.055*i,2.95,.52-.02*i,.045,.85,.03);
 // chalked gloves
 for(const s of [-1,1]){const k=s<0?'-':'+',H=A.on['hand'+k];ell(H,chalk,s*1.05,2.86,.15,.15,.21,.22);for(let j=0;j<4;j++)ell(H,chalk,s*1.01,2.62,.285-.082*j,.062,.17,.055);ell(H,chalk,s*.97,2.80,.33,.07,.14,.075);cloth(A.on['forearm'+k],mat('#ddd8ca',1),[[3.42,.24,.25,.06,0,s*1.02],[3.0,.17,.2,.125,0,s*1.035]],-PI,PI,{seg:20})}
  // jaw and brow like a cut block
 const sk=mat('#c79372',.8);box(A.on.head,mat('#4b4540',.95),0,6.20,-.03,1.02,.36,1.04);box(A.on.head,mat('#3a3531',.95),0,6.05,.0,1.08,.09,1.12);
 return A}
P.plumb={name:'Plumb',bg:['#6b6a60','#20211f'],glow:'#ffffff',make(){const A=plumb();const b=plumbBob(A.on['hand+'],.95);b.position.set(.99,1.55,.2);return A},big0:1,pose:{'upper-':[.02,0,-.12],'forearm-':[-.15,0,0],'upper+':[-.18,0,.12],'forearm+':[-.42,0,0]},
 big(S){const A=plumb();A.pose({'upper+':[-1.7,0,.5],'forearm+':[-.35,0,0],'upper-':[.3,0,-.35],'forearm-':[-.6,0,0],'thigh+':[-.3,0,0],'thigh-':[.3,0,0],chest:[0,-.35,0]});A.root.position.set(-3.1,0,-.4);A.root.rotation.y=.75;S.add(A.root);A.root.updateMatrixWorld(true);const h=A.B['hand+'].localToWorld(new T.Vector3(0,-.4,.1));
  const b=plumbBob(S,.01),e=new T.Vector3(1.1,6.2,2.2);b.position.copy(e);const d=e.clone().sub(h);b.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),d.clone().normalize());b.scale.setScalar(1.25);rod(S,mat('#f2efe6'),h.toArray(),e.clone().addScaledVector(d.normalize(),-.6).toArray(),.02);
  for(const [a,c] of [[[-.7,7.8,.6],[3.6,-.4,.6]],[[5.4,8,-.6],[5.4,0,-.6]],[[-.2,.9,2.4],[7.2,3.1,-1.4]]])glowLine(S,'#cfeaff',[a,[lerp(a[0],c[0],.5),lerp(a[1],c[1],.5),lerp(a[2],c[2],.5)],c],.022);
  // a house wall, cut and sliding apart
  const w=mat('#b9a58c',.95),r=mat('#94533f',.9),half=(s)=>{const g=new T.Group(),sh=new T.Shape();if(s<0){sh.moveTo(-2,0);sh.lineTo(1.05,0);sh.lineTo(-.85,3.6);sh.lineTo(-2,3.6)}else{sh.moveTo(1.05,0);sh.lineTo(2,0);sh.lineTo(2,3.6);sh.lineTo(-.85,3.6)}put(g,new T.ExtrudeGeometry(sh,{depth:1.7,bevelEnabled:false}),w);return g};
  const L=half(-1),R=half(1);L.position.set(1.65,0,-1.7);R.position.set(2.35,-.02,-1.7);R.rotation.z=-.09;S.add(L,R);const roof=put(R,new T.CylinderGeometry(.02,1.6,1.2,4),r,.55,4.15,.85);roof.rotation.y=PI/4;for(const y of [1.2,2.4])box(L,mat('#3b3a40'),-1.35,y,1.72,.5,.6,.05);box(R,mat('#3b3a40'),1.35,2.4,1.72,.5,.6,.05);
  for(let i=0;i<16;i++)box(S,w,1.4+.22*i,.12+.5*abs(sin(i*3)),.7+.5*sin(i*5),.2,.16,.2).rotation.set(i,i*2,i)},cam:{y:4.6,d:15.5,x:-.05,tx:.6}};
// ---------- Constant ----------
function constant(age=0){
 const A=body({female:true,elder:age===2,seed:22,face:[{eye:'#63b57a'},{eye:'#63b57a',old:.75,gaunt:.4},{eye:'#63b57a',old:1.5,gaunt:1.1,stern:.6,brow:'#d9d6d0'}][age],skin:['#f3c8a8','#e8b999','#dcb39a'][age],hair:['#c98b3e','#a79a86','#f2f0ec'][age],iris:'#5a9a6a',shirt:'#f6d34a',legs:'#f3c8a8',boots:'#f7efe0',cuffs:['#f3c8a8','#e8b999','#dcb39a'][age],belt:'#fff4d6'});
 const y=mat(['#ffd84a','#e9bd3a','#c79c30'][age],.9,0,.09),w=mat('#fff6df',.9,0,.06),petal=mat('#ff8f9c',.7,0,.15);
 cloth(A.on.chest,y,[[4.86,.50,.36,.0],[4.70,.70,.46,.02],[4.45,.69,.52,.05],[4.1,.60,.46,.03],[3.75,.545,.41,0],[3.5,.60,.46,0]],-PI,PI,{seg:60});
 cloth(A.on.hips,y,[[3.6,.57,.43,0,.006],[3.2,.75,.58,0,.03],[2.4,1.05,.9,0,.06],[1.45,1.32,1.16,0,.085]],-PI,PI,{seg:120,flutes:15});
 cloth(A.on.hips,w,[[1.56,1.27,1.11,0,.08],[1.32,1.32,1.17,0,.085]],-PI,PI,{seg:120,flutes:15});
 cloth(A.on.hips,w,[[3.66,.575,.445,0],[3.48,.62,.49,0]],-PI,PI);for(const s of [-1,1]){const q=ell(A.on.hips,w,s*.24,3.55,-.56,.24,.13,.07);q.rotation.z=s*.3;rod(A.on.hips,w,[s*.05,3.5,-.56],[s*.25,2.6,-.85],.05,.09)}
 for(const s of [-1,1]){const k=s<0?'-':'+';cloth(A.on['upper'+k],y,[[4.98,.10,.12,0,0,s*.60],[4.9,.26,.28,0,.01,s*.70],[4.68,.34,.34,0,.03,s*.80],[4.40,.27,.27,-.02,.02,s*.86]],-PI,PI,{seg:36,flutes:7});cloth(A.on['upper'+k],w,[[4.43,.28,.28,-.02,.02,s*.86],[4.36,.27,.27,-.02,.02,s*.87]],-PI,PI,{seg:36,flutes:7})}
 cloth(A.on.chest,w,[[5.13,.34,.32,0,.006],[4.97,.56,.42,.01,.01],[4.80,.72,.535,.03,.02]],-PI,PI,{seg:80,flutes:12});
 const f=new T.Group(),n=[10,0,0][age];for(let i=0;i<n;i++){const a=i/10*2*PI,e=ell(f,petal,cos(a)*.115,sin(a)*.115,0,.085,.042,.018);e.rotation.z=a}ell(f,mat('#ffcf3f',.8,0,.2),0,0,.02,.055,.055,.04);rod(f,mat('#5b8a3c'),[0,0,-.01],[-.08,-.24,-.06],.014);f.position.set(.42,5.83,.20);f.rotation.y=.75;A.on.head.add(f);
 return A}
P.constant={name:'Constant',bg:['#5c9a94','#1b3a44'],glow:'#fff0a0',make:()=>constant(0),pose:{'upper-':[.02,0,-.30],'forearm-':[-.3,0,.1],'upper+':[.02,0,.30],'forearm+':[-.3,0,-.1],head:[0,0,.07]},
 big(S){for(const [a,x,z,p] of [[0,-3,-.2,{'upper-':[-.5,0,-.7],'forearm-':[-.5,0,0],'upper+':[.05,0,.35],'forearm+':[-.4,0,0],head:[0,.2,.08]}],[1,0,.1,{'upper-':[-1.2,0,-.55],'upper+':[-1.2,0,.55],'forearm-':[-.4,0,0],'forearm+':[-.4,0,0],head:[.05,0,0]}],[2,2.9,-.1,{hips:[.2,0,0],chest:[.38,0,0],head:[-.35,-.2,0],'upper-':[-.7,0,-.2],'forearm-':[-1.0,0,.2],'upper+':[-2.2,0,.45],'forearm+':[-.4,0,0],'thigh-':[-.25,0,0],'thigh+':[-.25,0,0]}]]){const A=constant(a);A.pose(p);A.root.position.set(x,0,z);S.add(A.root);
   if(a)for(let i=0;i<3;i++){const r=[];for(let j=0;j<=40;j++){const t=j/40*2*PI;r.push([x+(1.5+.28*i)*sin(t),(a===2?3.5:2.9)+.5*i+(.16)*sin(2*t+i),z+(1.5+.28*i)*cos(t)])}glowLine(S,a===2?'#ff9d5c':'#ffe27a',r,.014,.75)}}
  for(let i=0;i<10;i++){const q=ell(S,mat('#ff8f9c',.7,0,.2),-1.9+.42*i,4.6-.36*i+.4*sin(i*2),1.1+.3*cos(i),.10,.055,.02);q.rotation.set(i,i*2,i*3)}},cam:{y:3.7,d:12.4,x:0}};
// ---------- Cornelius Fenn ----------
function fenn(){
 const A=body({seed:24,arm:'#191b21',face:{dark:'#0c1210'},kind:'slender',skin:'#4b5550',hair:'#15181a',iris:'#5dff8a',shirt:'#d9dcd2',legs:'#17191d',boots:'#101215',cuffs:'#17191d',belt:'#17191d'});
 const b=mat('#191b21',.82),gr=mat('#35d86a',.7,0,.22),cap=mat('#23262c',.95),wd=mat('#4a2c1c',.5);
 cloth(A.on.chest,b,TORSO.map(([y,w,d,z])=>[y,w,d,z]),.50,2*PI-.50,{seg:60});cloth(A.on.chest,mat('#2c5a40',.8),[[4.75,.60,.46,.02],[4.2,.62,.48,.03],[3.5,.60,.46,0]],-.62,.62,{seg:30});
 for(let i=0;i<4;i++)ell(A.on.chest,mat('#d9dcc0',.3,.5),0,4.45-i*.26,.52-.02*i,.028);
 for(const s of [-1,1]){cloth(A.on.chest,gr,[[4.98,.50,.34,0],[4.6,.70,.51,.045],[4.0,.62,.47,.03]],s*.42,s*.62,{seg:8});
  // tails, black outside and bright green inside
  for(const [m,o] of [[b,0],[gr,-.028]])cloth(A.on.hips,m,[[3.6,.63+o,.47+o,0],[3.1,.74+o,.60+o,-.02,.01],[2.0,.86+o,.78+o,-.12,.02],[.72,.95+o,.95+o,-.30,.03]],s>0?1.55:PI+.10,s>0?PI-.10:2*PI-1.55,{seg:40})}
 cloth(A.on.hips,b,[[3.62,.64,.47,0],[3.35,.69,.52,0]],.5,2*PI-.5,{seg:60});
 sleeves(A,b,{top:.28,mid:.24,end:.23,fold:.006,cuff:gr});
 line(A.on.chest,gr,[[-.17,4.98,.36],[0,4.90,.44],[.17,4.98,.36]],.06);
 const H=A.on.head;const c=ell(H,cap,0,6.17,-.02,.56,.20,.57);c.rotation.x=.08;const v=ell(H,cap,0,6.10,.42,.38,.045,.30);v.rotation.x=.22;ell(H,cap,0,6.36,-.02,.06,.03,.06);
 // the face is only shadow with two green points
 for(const s of [-1,1])halo(H,'#38ff7c',s*.155,5.72,.50,.13,.6);
 // long pipe
 line(H,wd,[[.10,5.44,.42],[.16,5.30,.80],[.24,5.10,1.25],[.28,5.04,1.45]],.024);const p=put(H,new T.CylinderGeometry(.095,.07,.20,14),wd,.29,5.12,1.50);const e=new T.Mesh(new T.CircleGeometry(.075,14),lit('#6dffa0'));e.rotation.x=-PI/2;e.position.set(.29,5.225,1.50);H.add(e);halo(H,'#38ff7c',.29,5.25,1.5,.25,.8);
 return A}
function smoke(S,txt,x,y,z,w,o=.9,rot=0){const k=document.createElement('canvas');k.width=512;k.height=128;const g=k.getContext('2d');g.font='italic 74px Georgia, "DejaVu Serif", serif';g.textAlign='center';g.fillStyle='#c9ffd8';g.shadowColor='#4dff8c';g.shadowBlur=22;for(let i=0;i<3;i++){g.globalAlpha=.42;g.fillText(txt,256+i*4-4,84-i*4)}g.globalAlpha=1;const s=new T.Mesh(new T.PlaneGeometry(w,w/4,20,2),new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide})),p=s.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+.14*sin(p.getX(i)*2.4+x));s.position.set(x,y,z);s.rotation.z=rot;S.add(s)}
P.fenn={name:'Cornelius Fenn',bg:['#23382f','#0b0f10'],glow:'#54ff94',make:fenn,pose:{'upper-':[.02,0,-.08],'forearm-':[-.15,0,0],'upper+':[-.45,0,.05],'forearm+':[-1.55,0,-.35]},dim:.8,
 big(S){const A=fenn();A.pose({'upper-':[-1.05,0,-.12],'forearm-':[-.55,0,.1],'upper+':[.05,0,.12],'forearm+':[-.4,0,0],head:[.1,.12,0]});A.root.position.set(-1.3,0,0);A.root.rotation.y=.35;S.add(A.root);A.root.updateMatrixWorld(true);const h=A.B['hand-'].localToWorld(new T.Vector3(-.05,-.5,.15));
  const k=document.createElement('canvas');k.width=160;k.height=210;const g=k.getContext('2d');g.fillStyle='#e9e2c6';g.fillRect(0,0,160,210);g.strokeStyle='#333';g.lineWidth=2;for(let i=0;i<9;i++){g.beginPath();g.moveTo(18,28+i*14);g.lineTo(142-(i*23)%50,28+i*14);g.stroke()}g.fillStyle='#0c7a38';g.font='italic 26px serif';g.fillText('Your name',24,186);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;const pg=put(S,new T.PlaneGeometry(1.0,1.3),new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.9,emissive:'#556',emissiveIntensity:.2}),h.x-.05,h.y-.35,h.z+.12);pg.rotation.set(-.12,.18,.05);
  smoke(S,'Annie Crewe',.9,5.8,.9,3.4,.95,.08);smoke(S,'Tobias Lamb',2.7,6.7,0,3.6,.7,.12);smoke(S,'Wren Hallow',2.5,4.8,.2,3.2,.75,-.05);smoke(S,'Old Pell',4.4,5.7,-1,3.2,.45,.1);smoke(S,'Joss Tarry',4.3,3.7,-1,3.2,.4,-.08)},cam:{y:4.7,d:11.6,x:-.05,tx:1.0}};
export {P};
