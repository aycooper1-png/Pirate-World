import * as T from 'three';
import {captain as paintedCaptain} from './painted-cast/players.js';
import {captain as realisticCaptain} from './real-cast/players.js';
import {buildCrownbackChange} from './play/crownback-change-art.mjs';
const real=document.documentElement.dataset.look==='real',scene=new T.Scene(),g=buildCrownbackChange((real?realisticCaptain:paintedCaptain)(),!real);
scene.background=new T.Color('#b9c7c3');
const floor=new T.Mesh(new T.PlaneGeometry(180,180),new T.MeshStandardMaterial({color:'#b4bcaa',roughness:1}));
floor.rotation.x=-Math.PI/2;floor.position.y=-.04;scene.add(floor,g.root);
const lighting=new T.DirectionalLight(0xffe2b5,3);lighting.position.set(10,17,13);
const rim=new T.DirectionalLight(0xbbdfff,2);rim.position.set(-12,8,-13);
scene.add(lighting,rim,new T.HemisphereLight(0xffe9cc,0x505e65,2.2));
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(640,480,false);renderer.toneMapping=T.ACESFilmicToneMapping;document.querySelector('#stage').append(renderer.domElement);
const cam=new T.OrthographicCamera(-16,16,12,-12,.1,120);cam.position.set(21,25,39);cam.lookAt(0,8,0);
const stats=[];
function draw(p,a,b){
 cam.zoom=Math.max(a,b)===1?1.65:1;cam.lookAt(0,Math.max(a,b)===1?4.4:8,0);cam.updateProjectionMatrix();
 g.update(p,a,b);renderer.render(scene,cam);
 const actor=g.hero.visible?g.hero:g.bear.group,box=new T.Box3().setFromObject(actor,true);
 const size=box.getSize(new T.Vector3());
 return {p,form:g.hero.visible?'captain':'bear',min:box.min.y,height:size.y,finite:size.toArray().every(Number.isFinite),dust:g.particles.filter(x=>x.visible).length};
}
for(const [a,b] of [[0,1],[1,2],[2,1],[1,0]]){
 for(let i=0;i<=24;i++){const s=draw(i/24,a,b);stats.push({a,b,...s});}
}
window.motionSamples=stats;
function strip(){
 for(const [a,b,label] of [[0,1,'Human → half'],[1,2,'Half → whole']]){
  const row=document.createElement('section');row.innerHTML='<h2>'+label+'</h2><div class="frames"></div>';
  const frames=row.querySelector('.frames');for(const p of [0,.14,.29,.43,.57,.71,.86,1]){
   draw(p,a,b);
   const fig=document.createElement('figure'),im=document.createElement('img');im.src=renderer.domElement.toDataURL('image/jpeg',.88);im.alt=label+' '+Math.round(p*100)+' percent';fig.append(im);
   const cap=document.createElement('figcaption');cap.textContent=Math.round(p*100)+'%';fig.append(cap);frames.append(fig);
  }
  document.querySelector('#strips').append(row);
 }
}
strip();let elapsed=0,mode=0,frame=0;
const modes=[[0,1],[1,2],[2,1],[1,0]],slider=document.querySelector('#phase');
function update(p){elapsed=p;slider.value=String(Math.round(p*100));draw(p,...modes[mode])}
document.querySelector('#mode').addEventListener('change',e=>{mode=Number(e.target.value);cancelAnimationFrame(frame);update(0)});
slider.addEventListener('input',e=>{cancelAnimationFrame(frame);update(Number(e.target.value)/100)});
document.querySelector('#play').addEventListener('click',()=>{
 cancelAnimationFrame(frame);const start=performance.now();
 const tick=now=>{const p=Math.min(1,(now-start)/920);update(p);if(p<1)frame=requestAnimationFrame(tick);else document.body.dataset.played='yes'};
 frame=requestAnimationFrame(tick)
});update(0);document.body.dataset.ready='yes';
