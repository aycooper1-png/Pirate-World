// npx esbuild tools/snake-preview.mjs --bundle --format=iife --outfile=snake-preview.js
import * as T from 'three';
import {rigSnake} from '../play/snake-rig.mjs';
import {beasts} from '../play/beasts.js';
import {dressPieces} from '../play/sculpted.mjs';
(async()=>{const renderer=new T.WebGLRenderer({canvas:document.querySelector('canvas'),antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setClearColor('#a8b5a2');const scene=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.1,100),sun=new T.DirectionalLight('#fff0cf',2.3);sun.position.set(-4,7,5);scene.add(sun,new T.HemisphereLight('#deebee','#625b43',1.7));
const g=new T.Group(),mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),parts=[];for(let i=0;i<9;i++){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(new Float32Array([0,0,.4,.1,.1,0,0,0,-.4]),3));geo.setAttribute('color',new T.BufferAttribute(new Float32Array(9).fill(.4),3));const m=new T.Mesh(geo,mat);m.position.set(0,.6,-i*.8);g.add(m);parts.push(m)}
const rig=rigSnake(g,parts),s={pieces:rig.pieces,rests:rig.pieces.map(m=>m.position.toArray()),joints:rig.weigh};scene.add(g);g.rotation.y=.65;
if(!await dressPieces(s,'snake',true,beasts.snake.c))throw Error('Missing snake sculpture');
const options=document.getElementById('options');let k='sidewinding',still=null,t0=performance.now();const buttons={};for(const [n,label] of [['sidewinding','Slither'],['idle','Idle'],['bite','Bite']]){const b=document.createElement('button');b.textContent=label;buttons[n]=b;b.setAttribute('aria-pressed',n===k);b.onclick=()=>{k=n;still=null;t0=performance.now();for(const [j,x] of Object.entries(buttons))x.setAttribute('aria-pressed',j===k)};options.append(b)}
function size(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;g.rotation.y=w<h?0:.55;camera.position.set(w<h?0:4,w<h?18:8,w<h?10:9);camera.lookAt(w<h?0:-1.4,0,-2.4);camera.updateProjectionMatrix()}addEventListener('resize',size);size();
function draw(t){rig.update(t/1000,{},0,[k,still??((t-t0)/1700%1)]);renderer.render(scene,camera)}window.snakePreview=(n,u)=>{k=n;still=u;for(const [j,x] of Object.entries(buttons))x.setAttribute('aria-pressed',j===k);draw(performance.now())};window.snakePreviewReady=true;function loop(t){draw(t);requestAnimationFrame(loop)}requestAnimationFrame(loop);
})().catch(e=>{document.body.dataset.error=e.message;console.error(e)});
