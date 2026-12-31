import {Group} from 'three';
import {pelt} from '../fauna.js';

const ivory='#e8d9b4',shadow='#837967',gold='#9b7041',brown='#4a332b';
const quill='#333c43',talon='#201b1a',amber='#ebad4a',sable='#292d35';
const cover='#a78a60',cream='#c6ad81';
const {sin,cos,PI}=Math;

function joint(parent,x,y,z){
 const node=new Group();node.position.set(x,y,z);parent.add(node);return node;
}

function skin(parent,Batch,draw){
 const b=new Batch();draw(b);const mesh=b.finish();parent.add(mesh);return mesh;
}

function feather(b,from,v,end,color,shade){
 const middle=from.map((value,i)=>value+(end[i]-value)*.58);
 const a=middle.map((value,i)=>value+v[i]),c=middle.map((value,i)=>value-v[i]);
 const ridge=[middle[0],middle[1]+.10,middle[2]],low=[middle[0],middle[1]-.06,middle[2]];
 b.tri(from,a,ridge,color);b.tri(a,end,ridge,color);
 b.tri(from,ridge,c,shade);b.tri(ridge,end,c,shade);
 b.tri(from,low,a,shade);b.tri(a,low,end,shade);
 b.tri(from,c,low,shade);b.tri(c,end,low,shade);
}

// Build a thick shoulder that tapers into a smooth, cambered leading edge.
function flightSurface(b,side,rings){
 const p=([x,y,z])=>[side*x,y,z];
 for(let i=1;i<rings.length;i++)for(let j=0;j<4;j++){
  const k=(j+1)%4,a=p(rings[i-1][j]),c=p(rings[i-1][k]),d=p(rings[i][j]),e=p(rings[i][k]);
  b.tri(a,c,d,j<2?gold:brown);b.tri(d,c,e,j<2?gold:brown);
 }
}

export function griffinArt(Batch){
 const root=new Group();
 root.name='Griffin';
 const body=joint(root,0,0,0);
 skin(body,Batch,b=>{
  // The lion tapers behind a deep breast. The rear hocks remain separately articulated.
  pelt(b,'z',[[0,.10,-4.0,.14,.19],[0,.02,-3.50,.72,.86],[0,-.05,-2.63,1.46,1.50],
   [0,.12,-1.50,1.00,1.11],[0,.34,-.42,1.05,1.24],[0,.25,1.21,1.58,1.83],
   [0,.52,2.18,1.55,1.58],[0,.73,2.93,.98,.94],[0,.94,3.43,.12,.17]],15,gold,brown);
  pelt(b,'y',[[0,.54,2.07,1.54,1.43],[0,1.14,2.16,1.48,1.37],
   [0,1.73,2.44,1.19,1.06],[0,2.39,2.60,.96,.77]],15,cream,shadow);
  for(const side of [-1,1]){
   pelt(b,'z',[[side*.88,-.22,-3.48,.34,.67],[side*1.11,-.09,-2.76,.83,1.36],
    [side*1.07,.13,-1.91,.63,1.10],[side*.88,.24,-1.51,.30,.60]],11,gold,brown);
  }
  // Ruff: four curved overlapping ranks from the pale collar to the darker keel feathers.
  for(let row=0;row<4;row++)for(let j=0;j<13;j++){
   const a=-1.93+j*3.86/12+(row%2?.12:0),x=sin(a)*(1.04+row*.16);
   const y=2.10-row*.51+.11*cos(a*2),z=2.25+cos(a)*(1.06+row*.15);
   const width=.22+.045*row,tip=[x*1.20,y-.78-row*.025,z+.30*cos(a)];
   feather(b,[x,y,z],[width*cos(a),.041,-width*sin(a)],tip,
    row===0&&j%3!==0?ivory:(j+row)%3===0?cover:cream,row===3?brown:shadow);
  }
 });
 const head=joint(body,0,2.27,2.63);
 skin(head,Batch,b=>{
  pelt(b,'z',[[0,.02,-.75,.54,.67],[0,.26,-.12,1.12,1.05],
   [0,.30,.56,1.11,.99],[0,.15,1.06,.81,.79],[0,.03,1.33,.49,.44]],13,ivory,shadow);
  // The taper curves the upper beak over its much shorter lower jaw.
  pelt(b,'z',[[0,-.05,.97,.59,.44],[0,-.10,1.48,.52,.44],
   [0,-.23,2.01,.38,.37],[0,-.43,2.28,.21,.23],[0,-.72,2.11,.058,.062]],11,amber,'#a36838');
  pelt(b,'z',[[0,-.42,1,.45,.2],[0,-.43,1.53,.35,.16],[0,-.48,1.78,.085,.08]],9,'#785135',talon);
  for(const s of [-1,1]){
   b.part('ball',talon,s*.94,.33,.62,.27,.30,.31);
   b.part('ball','#c18d48',s*1.04,.32,.71,.17,.18,.19);
   b.part('ball',talon,s*1.14,.33,.76,.093,.136,.125);
   b.bar(quill,[s*.99,.56,.14],[s*.88,.43,1.00],.16);
   for(let i=0;i<4;i++){
    const x=s*(.55+i*.10),z=-.36-i*.085;
    feather(b,[x,.78,z],[s*.11,.09,.07],[x*1.37,1.67-i*.07,z-.56],i%2?shadow:ivory,quill);
   }
   for(let row=0;row<3;row++)for(let j=0;j<5;j++){
    const y=.22+row*.30,z=.97-j*.31,x=s*(.88+.10*sin(j)-row*.034);
    feather(b,[x,y,z],[s*.06,.14,.11],[x+s*.20,y-.23,z-.69],
     (row+j)%3===0?cream:ivory,shadow);
   }
  }
 });
 const feet=[],wings=[];
 for(const s of [-1,1]){
  const front=joint(body,s*1.07,-.25,1.86),rear=joint(body,s*1.1,-.25,-2.68);
  skin(front,Batch,b=>{
   pelt(b,'y',[[0,.71,0,.42,.48],[0,.05,0,.52,.64],[0,-.61,-.19,.35,.33],
    [0,-1.55,.08,.25,.26],[0,-2.21,.46,.19,.29]],9,shadow,gold);
   for(let i=0;i<5;i++){
    const y=-1.42-i*.16,z=.09+i*.066;
    b.bar(brown,[-.16,y,z+.22],[.16,y,z+.22],.032);
   }
   for(const x of [-.27,0,.27]){
    b.bar(gold,[0,-2.22,.43],[x,-2.31,.88],.127);
    b.bar(gold,[x,-2.31,.88],[x*1.27,-2.29,1.09],.108);
    b.bar(talon,[x*1.27,-2.29,1.09],[x*1.36,-2.37,1.48],.099);
    b.bar(talon,[x*1.36,-2.37,1.48],[x*1.42,-2.65,1.56],.058);
   }
   b.bar(talon,[0,-2.2,.25],[s*.25,-2.45,.08],.10);
  });
  skin(rear,Batch,b=>{
   pelt(b,'y',[[0,.59,0,.75,.90],[0,-.15,-.16,.8,1],[0,-.74,-.43,.51,.62],
    [0,-1.45,-.57,.30,.39],[0,-1.98,-.20,.21,.32],[0,-2.19,.03,.36,.43],
    [0,-2.47,.25,.43,.57]],11,gold,brown);
   for(const x of [-.23,0,.22])b.part('round',gold,x,-2.43,.47,.19,.15,.25);
  });
  feet.push({s,front,rear});
  const wing=joint(body,s*1.4,1.21,1.35);
  const elbow=joint(wing,s*4.65,.55,.38);
  skin(wing,Batch,b=>{
   const p=(x,y,z)=>[s*x,y,z];
   flightSurface(b,s,[
    [[0,.10,1.52],[0,.53,.72],[0,.02,-1.53],[0,-.31,.50]],
    [[1.5,.25,1.36],[1.5,.68,.49],[1.5,.06,-1.81],[1.5,-.22,.38]],
    [[3.2,.44,1.10],[3.2,.72,.25],[3.2,.20,-1.83],[3.2,-.02,.24]],
    [[4.7,.55,.58],[4.7,.68,.03],[4.7,.34,-1.40],[4.7,.37,.10]]
   ]);
   for(let i=0;i<9;i++){
    const x=.32+i*.46,y=.07+i*.049,z=.75-i*.10;
    feather(b,p(x,y,z),p(.37,.11,-.02),p(x+1.22,y-.19,z-2.96),i%3===0?brown:quill,sable);
    feather(b,p(x,y+.31,z+.19),p(.35,.08,0),p(x+.63,y+.04,z-1.57),i%2?cover:cream,brown);
    feather(b,p(x-.11,y+.46,z+.29),p(.28,.06,0),p(x+.24,y+.25,z-.64),i%3?gold:cream,shadow);
   }
  });
  skin(elbow,Batch,b=>{
   const p=(x,y,z)=>[s*x,y,z];
   flightSurface(b,s,[
    [[0,.05,.34],[0,.19,-.27],[0,-.10,-1.76],[0,-.12,-.19]],
    [[2.3,.33,.12],[2.3,.47,-.39],[2.3,.18,-1.14],[2.3,.23,-.33]],
    [[4.9,.65,-.25],[4.9,.71,-.42],[4.9,.52,-.75],[4.9,.54,-.40]]
   ]);
   for(let i=0;i<9;i++){
    const u=i/8,x=.17+4.8*u,y=.58*u,z=.12-.69*u;
    feather(b,p(x,y,z),p(.39,.10,0),p(x+1.80-.65*u,y-.16,z-2.86+1.38*u),i%3===0?brown:quill,sable);
    feather(b,p(x,y+.24,z+.12),p(.35,.07,0),p(x+.98,y+.09,z-1.47+u*.68),i%2?cover:cream,brown);
    feather(b,p(x-.09,y+.33,z+.19),p(.24,.06,0),p(x+.42,y+.16,z-.56+u*.23),i%3?gold:cover,shadow);
   }
  });
  wings.push({s,wing,elbow});
 }
 const tail=joint(body,0,.26,-3.52);
 skin(tail,Batch,b=>{
  pelt(b,'z',[[0,-.15,-4.36,.04,.04],[0,.13,-4.12,.12,.12],[0,.16,-3.21,.13,.14],
   [0,.04,-2.32,.16,.16],[0,-.03,-1.44,.20,.18],[0,0,-.58,.24,.22],[0,0,0,.29,.28]],9,gold,brown);
  b.part('round',brown,0,.07,-4.04,.33,.32,.74);
 });
 root.userData.tick=(time,threat=0)=>{
  const beat=sin(time*3.1),flare=sin(PI*Math.max(0,Math.min(1,threat)));
  body.rotation.x=-.12*beat-.48*flare;head.rotation.x=.10*beat+.21*flare;
  tail.rotation.y=.29*sin(time*3.1-.84);tail.rotation.x=.10*beat-.12*flare;
  for(const {s,front,rear} of feet){
   front.rotation.x=.91+.09*sin(time*3.1+s*.48)-2.0*flare;
   rear.rotation.x=.69+.13*sin(time*3.1-s*.7)+.55*flare;
  }
  for(const {s,wing,elbow} of wings){
   wing.rotation.z=s*(.26+.48*beat+.83*flare);
   elbow.rotation.set(0,s*(.21+.24*sin(time*3.1-1.02)),s*.23*sin(time*3.1-.62));
  }
 };
 return root;
}
