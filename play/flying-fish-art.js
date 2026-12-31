import * as T from 'three';
import {pelt} from '../fauna.js';

const back='#193956',violet='#bbb0cd',gold='#c6a255',tip='#23394c';
const {sin,cos,atan2,PI,max,min,hypot}=Math;
const mix=(a,b,t)=>a+(b-a)*t;
const joint=(parent,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g};
const put=(parent,Batch,draw)=>{const b=new Batch();draw(b);const mesh=b.finish();mesh.castShadow=false;parent.add(mesh)};

const membraneMaterial=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false});
function ribbon(parent,outline,color){
 const g=new T.BufferGeometry(),vertices=[],colors=[],indices=[];
 const c=new T.Color(color);
 outline.forEach(([x,y,z,a],i)=>{
  vertices.push(x,y,z);colors.push(c.r,c.g,c.b,a);
  if(i>=2)indices.push(0,i-1,i);
 });
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,4));g.setIndex(indices);g.computeVertexNormals();
 parent.add(new T.Mesh(g,membraneMaterial));
}

export function flyingFishArt(Batch){
 const body=new T.Group();
 body.name='Silverwing flying fish';
 put(body,Batch,b=>{
  pelt(b,'z',[[0,0,-1.49,.052,.065],[0,.04,-1.04,.16,.16],
   [0,.07,-.44,.29,.25],[0,.06,.29,.33,.24],[0,.05,.80,.25,.23],
   [0,.01,1.24,.16,.13],[0,-.02,1.47,.025,.029]],12,back,violet);
  b.tri([0,.26,-.64],[0,.54,-.77],[0,.29,.11],'#5a6d84');
  for(const s of [-1,1]){
   const band=[[s*.084,.107,-1.29],[s*.205,.128,-.82],[s*.313,.151,-.26],[s*.313,.137,.47],[s*.25,.091,.89]];
   for(let i=1;i<band.length;i++)b.bar(gold,band[i-1],band[i],i>2?.027:.019);
   b.part('round','#8392a1',s*.211,.13,.88,.109,.128,.132);
   b.part('round','#0d202e',s*.254,.142,.907,.073,.091,.103);
   b.part('ball','#e6eee6',s*.303,.184,.943,.026,.027,.027);
   b.bar(tip,[s*.049,-.045,1.41],[s*.13,-.059,1.24],.018);
  }
 });
 const fins=[];
 for(const s of [-1,1])for(const rear of [false,true]){
  const fin=joint(body,s*(rear?.165:.256),rear?.008:.056,rear?-.70:.36);
  const reach=rear?.79:2.17;
  const outline=[[0,0,.23,.70],[s*reach*.44,.09,.15,.58],[s*reach*.86,.12,-.15,.45],
   [s*reach,.08,-.44,.23],[s*reach*.77,-.03,-.69,.30],
   [s*reach*.42,-.05,-.63,.43],[0,-.025,-.46,.62]];
  ribbon(fin,outline,rear?'#aaaebf':'#b7c7d9');
  put(fin,Batch,b=>{
   for(let i=1;i<outline.length-1;i++){
    const [x,y,z]=outline[i];
    b.bar(i===1?gold:'#8194a1',[0,.015,.17-i*.045],[x*.96,y+.013,z],rear?.011:.015);
   }
  });
  fins.push({fin,s,rear});
 }
 const tail=joint(body,0,0,-1.39);
 put(tail,Batch,b=>{
  const root=[0,.012,.055],notch=[0,-.105,-.39],upper=[0,.47,-.69],lower=[0,-.64,-.81];
  b.tri(root,upper,notch,'#708da0');b.tri(root,notch,lower,'#8094aa');
  b.tri(root,[0,.011,-.35],upper,back);b.tri(root,lower,[0,.011,-.35],violet);
  b.bar(gold,root,[0,-.11,-.49],.018);
 });
 body.userData.fishTick=(time,spread=1)=>{
  tail.rotation.y=(.09+.46*(1-spread))*sin(time*22);
  for(const {fin,s,rear} of fins){
   fin.rotation.y=s*((1-spread)*(rear?1.11:1.42)+.09*sin(time*5));
   fin.rotation.z=s*(.12+.19*(1-spread)+.071*sin(time*6-s*.28));
  }
 };
 return body;
}

const schoolSizes=[1.35,1.12,1.05,1.30,.91,1.18];
export function flyingFishSchool(scene,Batch,elevation){
 const group=new T.Group();group.name='Flying fish school';scene.add(group);
 let entered=-Infinity,active=-1,start=null,lastT=-Infinity;
 const fish=schoolSizes.map((size,i)=>{
  const member=flyingFishArt(Batch);
  member.scale.setScalar(size);
  member.name='Flying fish '+(i+1);
  group.add(member);
  return member;
 });
 function update(time,open,x,z){
  if(!open){group.visible=false;entered=-Infinity;active=-1;return}
  if(!Number.isFinite(entered)||time<lastT){entered=time;active=-1}
  lastT=time;
  const cycle=Math.floor((time-entered)/15),age=(time-entered)%15;
  if(cycle!==active){
   active=cycle;
   const heading=1.24+.76*sin(x*.046+z*.011+cycle*9.7);
   start={x:x-24*sin(heading),z:z+24*cos(heading),heading};
  }
  group.visible=age<4.8&&hypot(x-start.x,z-start.z)<154;
  if(!group.visible)return;
  const dx=sin(start.heading),dz=-cos(start.heading);
  for(let i=0;i<fish.length;i++){
   const member=fish[i],flight=age-.19*i,duration=2.36+.14*(i%3),u=flight/duration;
   member.visible=u>=0&&u<=1;
   if(!member.visible)continue;
   const cross=(i/2|0)*6.7*(i%2?-1:1)+(i%2?-.7:1.2);
   const d=flight*(19+.81*i)-i*2.7,px=start.x+dx*d-dz*cross,pz=start.z+dz*d+dx*cross;
   const arch=4*u*(1-u)*(3.9+.45*(i%3));
   const vy=4*(1-2*u)*(3.9+.45*(i%3))/duration;
   member.position.set(px,elevation(px,pz,time)+arch+.12,pz);
   member.rotation.set(-atan2(vy,19+.81*i),PI-start.heading,.09*sin(age*3+i),'YXZ');
   member.userData.fishTick(time+i*.14,min(1,u/.18,(1-u)/.16));
  }
 }
 return {group,update};
}
