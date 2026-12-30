// npx esbuild tools/spider-preview.mjs --bundle --format=iife --outfile=spider-preview.js
import * as T from 'three';
import {rigSpider} from '../play/spider-rig.mjs';
import {beasts} from '../play/beasts.js';
import {dressPieces} from '../play/sculpted.mjs';
(async()=>{const renderer=new T.WebGLRenderer({canvas:document.querySelector('canvas'),antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setClearColor('#a8b5a2');const scene=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.1,100),sun=new T.DirectionalLight('#fff0cf',2.3);sun.position.set(-4,7,5);scene.add(sun,new T.HemisphereLight('#deebee','#625b43',1.7));
 const g=new T.Group(),mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),parts=[],o=beasts.spider,[w,h,l]=o.body,y=o.h;
 function piece(x,y,z){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(new Float32Array([0,0,.4,.1,.1,0,0,0,-.4]),3));geo.setAttribute('color',new T.BufferAttribute(new Float32Array(9).fill(.4),3));const m=new T.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m}
 for(const s of [-1,1])for(let i=0;i<4;i++)parts.push(piece(s*w*.8,y,l*.72*(1-2*i/3)));
 const rig=rigSpider(g,parts,piece(0,0,0),o),s={pieces:rig.pieces,rests:rig.pieces.map(m=>m.position.toArray()),joints:rig.weigh};scene.add(g);
 const floor=new T.Mesh(new T.PlaneGeometry(30,30),new T.MeshLambertMaterial({color:'#a8b5a2'}));floor.rotation.x=-Math.PI/2;floor.position.y=-.015;scene.add(floor);
 if(!await dressPieces(s,'spider',true,o.c))throw Error('Missing spider sculpture');
 const options=document.getElementById('options');let k='walk',still=null,t0=performance.now();const buttons={};for(const [n,label] of [['walk','Walk'],['idle','Idle'],['attack','Attack'],['threat-display','Threat']]){const b=document.createElement('button');b.textContent=label;buttons[n]=b;b.setAttribute('aria-pressed',n===k);b.onclick=()=>{k=n;still=null;t0=performance.now();for(const [j,x] of Object.entries(buttons))x.setAttribute('aria-pressed',j===k)};options.append(b)}
 function size(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;g.rotation.y=w<h?.15:.55;camera.position.set(w<h?5:5,w<h?19:9,w<h?16:10);camera.lookAt(0,1.15,-.4);camera.updateProjectionMatrix()}addEventListener('resize',size);size();
 function draw(t){rig.update(t/1000,{},0,[k,still??((t-t0)/1700%1)]);renderer.render(scene,camera)}window.spiderPreview=(n,u)=>{k=n;still=u;for(const [j,x] of Object.entries(buttons))x.setAttribute('aria-pressed',j===k);draw(performance.now())};window.spiderPreviewReady=true;function loop(t){draw(t);requestAnimationFrame(loop)}requestAnimationFrame(loop)
})().catch(e=>{document.body.dataset.error=e.message;console.error(e)});
