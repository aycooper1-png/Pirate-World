// Eight pictures of each move, on the captain. esbuild tools/strip.js --bundle --define:NAMES='["cut1","roll"]' --outfile=_strip.js, then a page with <canvas></canvas> and that script.
import * as T from 'three';import {captain} from '../painted-cast/players.js';import {playMove} from '../moves.js';
const r=new T.WebGLRenderer({canvas:document.querySelector('canvas'),antialias:true,preserveDrawingBuffer:true});r.setSize(1440,220*NAMES.length);r.autoClear=false;r.setScissorTest(true);r.setClearColor('#cfe0ea');
const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#8aa',2.2));const l=new T.DirectionalLight('#fff',2);l.position.set(3,8,6);s.add(l);const fl=new T.Mesh(new T.PlaneGeometry(30,30),new T.MeshLambertMaterial({color:'#9db59a'}));fl.rotation.x=-Math.PI/2;s.add(fl);
const a=captain(),g=a.group;s.add(g);const blade=new T.Mesh(new T.BoxGeometry(.12,3.2,.28),new T.MeshLambertMaterial({color:'#fff6c8',emissive:'#554'}));blade.geometry.translate(0,1.6,0);
const c=new T.PerspectiveCamera(32,180/220,.1,100);c.position.set(9,5.5,13);c.lookAt(0,3,0);
const hand=g.userData.bones['hand-'];hand.add(blade);blade.rotation.x=Math.PI/2;
NAMES.forEach((n,y)=>{for(let i=0;i<8;i++){g.userData.tick?.(1,false,0,0);playMove(g,n,i/7);g.updateMatrixWorld(true);r.setViewport(i*180,(NAMES.length-1-y)*220,180,220);r.setScissor(i*180,(NAMES.length-1-y)*220,180,220);r.clear();r.render(s,c)}});document.title='ok';
