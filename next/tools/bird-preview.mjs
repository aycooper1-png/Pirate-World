// Build with: npx esbuild tools/bird-preview.mjs --bundle --format=iife --outfile=bird-preview.js
// Standalone art review using the exact runtime rig and existing full sculpted birds, not a substitute model.
import * as T from 'three';
import {rigBird,birdMoves} from '../play/bird-rig.mjs';
import {beasts} from '../play/beasts.js';
import {dressPieces} from '../play/sculpted.mjs';
(async()=>{const canvas=document.querySelector('canvas'),renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setClearColor('#b6c5c9');const scene=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.1,100),sun=new T.DirectionalLight('#fff0cf',2.3);sun.position.set(-4,7,5);scene.add(sun,new T.HemisphereLight('#dbeaf2','#655b52',2));
const options=document.getElementById('options'),objects=[];let current='flap',still=null,t0=performance.now();
for(const [key,label] of [['flap','Flap'],['glide','Glide'],['idle','Perch'],['take-off','Take off'],['land','Land']]){const b=document.createElement('button');b.textContent=label;b.dataset.clip=key;b.setAttribute('aria-pressed',key===current);b.onclick=()=>{current=key;still=null;t0=performance.now();for(const v of options.children)v.setAttribute('aria-pressed',v===b)};options.append(b)}
const [w,h,l]=beasts.crow.body;
for(const [i,kind] of ['crow','cliffcrow'].entries()){const g=new T.Group(),mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),shape=beasts[kind];const placeholder=x=>{const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(new Float32Array([0,0,0,.2,.1,0,0,.2,.1]),3));geo.setAttribute('color',new T.BufferAttribute(new Float32Array(9).fill(.4),3));const m=new T.Mesh(geo,mat);m.position.set(x,x?.1:0,0);g.add(m);return m};const wings=[placeholder(-w*.6),placeholder(w*.6)],body=placeholder(0),rig=rigBird(g,wings,body,shape),s={pieces:rig.pieces,rests:rig.pieces.map(m=>m.position.toArray()),joints:rig.weigh};g.rotation.y=.6;scene.add(g);objects.push({g,rig,s,kind});}
await Promise.all(objects.map(async a=>{if(!await dressPieces(a.s,a.kind,true,beasts[a.kind].c))throw Error('Missing sculpture '+a.kind)}));
function size(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.set(0,w<h?10:6.7,w<h?16:15);camera.lookAt(0,0,0);camera.updateProjectionMatrix();objects.forEach((a,i)=>{a.g.position.set(w<h?0:(i-.5)*7,w<h?(0.5-i)*3.5:0,0)})}window.addEventListener('resize',size);size();
window.birdPreview=(k,u)=>{current=k;still=u;draw(performance.now())};function draw(t){const u=still??((t-t0)/1400%1);for(const a of objects)a.rig.update(t/1000,{},0,[current,u]);renderer.render(scene,camera)}window.birdPreviewReady=true;function loop(t){draw(t);requestAnimationFrame(loop)}requestAnimationFrame(loop);
})().catch(e=>{document.body.dataset.error=e.message;console.error(e)});
