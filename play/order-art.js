import {Group} from 'three';

const wood='#634738',oak='#8b6550',navy='#25465c',brass='#c79555',iron='#394856';
const box=(B,c,x,y,z,w,h,d)=>B.part('box',c,x,y,z,w,h,d);

function parcel(B){
 box(B,'#a98a62',0,.35,0,1.47,.68,1.03);
 box(B,'#b79a70',0,.693,0,1.485,.022,1.047);
 for(const z of [-.541,.541]){
  box(B,'#745a46',0,.36,z,1.39,.054,.015);
  box(B,'#d3bc8e',0,.37,z,.075,.68,.016);
 }
 box(B,'#d3bc8e',0,.72,0,.075,.038,1.12);
 box(B,'#d3bc8e',0,.72,0,1.55,.038,.082);
 box(B,'#d8c49b',.32,.722,.18,.45,.019,.28);
 B.part('cylinder','#99484b',-.075,.743,.05,.102,.067,.102);
 for(const z of [.12,.18,.23])box(B,'#68513f',.31,.737,z,.26,.007,.014);
}

function board(B){
 for(const x of [-1.38,1.38]){
  box(B,iron,x,.23,0,.62,.45,.53);
  box(B,wood,x,1.91,0,.34,3.82,.32);
  box(B,brass,x,1.02,.179,.35,.10,.038);
 }
 box(B,oak,0,2.91,.038,3.11,1.84,.15);
 for(const z of [-.052,.133]){
  box(B,wood,0,2.06,z,3.25,.16,.1);
  box(B,navy,0,3.64,z,3.30,.28,.11);
 }
 box(B,navy,0,3.91,.037,3.4,.26,.69);
 box(B,brass,0,3.80,.413,3.35,.055,.066);
 box(B,wood,0,1.95,.15,3.25,.11,.22);
 box(B,brass,0,3.72,.214,.32,.19,.05);
 box(B,navy,0,3.74,.249,.13,.112,.038);
 for(const x of [-.99,.99])for(const y of [2.11,3.53])B.part('ball',brass,x,y,.172,.079,.079,.041);
}

const notices=[
 {x:-.94,y:3.36,w:.56,h:.95,c:'#eddfb8',tilt:-.07,phase:.5},
 {x:-.24,y:3.36,w:.67,h:1.17,c:'#e4dcc1',tilt:.04,phase:2.0},
 {x:.53,y:3.34,w:.62,h:.91,c:'#f1e3c7',tilt:-.035,phase:1.1},
 {x:.96,y:2.89,w:.62,h:.65,c:'#d2b690',tilt:.07,phase:3.5}
];

export function orderProp(kind,Batch){
 const group=new Group(),B=new Batch();
 group.userData.orderArt=kind;
 if(kind==='marine-order-parcel'){
  parcel(B);group.add(B.finish());return {group};
 }
 board(B);group.add(B.finish());
 const sheets=notices.map(({x,y,w,h,c,tilt,phase})=>{
  const geometry=new Batch();
  box(geometry,c,0,-h/2,0,w,h,.027);
  box(geometry,navy,0,-.13,.023,w*.59,.056,.014);
  for(let j=0;j<4;j++)box(geometry,'#8f7f66',-.02,-.27-j*.119,.022,w*(.62-(j%3)*.075),.021,.012);
  geometry.part('ball','#94585a',w*.24,-h+.15,.035,.059,.059,.02);
  const paper=geometry.finish();
  paper.position.set(x,y,.16+(phase%1)*.07);
  paper.rotation.z=tilt;
  group.add(paper);
  return {paper,phase};
 });
 const tick=t=>{for(const {paper,phase} of sheets)paper.rotation.x=.12+.089*Math.sin(t*2.85+phase)+.044*Math.sin(t*7.9+phase)};
 return {group,orderPaper:tick};
}
