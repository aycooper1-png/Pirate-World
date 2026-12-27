// REVIEW ONLY: bundle into a temporary directory; not part of the game build.
import * as T from 'three';
import {captain as painted} from '../painted-cast/players.js';
import {captain as realistic} from '../real-cast/players.js';
import {ATTACKS,combatPose} from '../combat-pose.js';
const args=new URLSearchParams(location.search);
const look=args.get('look')==='realistic'?'realistic':'painted';
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
const w=240,h=270,cols=8,rows=5;
renderer.setSize(w,h,false);
const scene=new T.Scene();scene.background=new T.Color('#879f9d');
const sun=new T.DirectionalLight(0xffead1,2);sun.position.set(-6,12,8);scene.add(sun,new T.HemisphereLight(0xe7f5ff,0x625649,1.8));
const grid=new T.GridHelper(24,12,0x3e5f59,0x7c938a);grid.position.y=-.025;scene.add(grid);
const camera=new T.PerspectiveCamera(61,w/h,.34,100),angle=(Number(args.get('angle'))||135)*Math.PI/180;
const dist=20.5;camera.position.set(Math.sin(angle)*dist,10,Math.cos(angle)*dist);camera.lookAt(0,2.8,0);
const {group:g}=(look==='realistic'?realistic:painted)();scene.add(g);
const sword=new T.Group(),metal=new T.MeshStandardMaterial({color:0xd7e4e6,metalness:.5,roughness:.3}),brass=new T.MeshStandardMaterial({color:0xae7d34});
function box(x,y,z,a,b,c,m){const o=new T.Mesh(new T.BoxGeometry(a,b,c),m);o.position.set(x,y,z);sword.add(o)}
box(0,0,1.7,.09,.34,3,metal);box(0,0,.15,.65,.13,.13,brass);g.userData.bones['hand+'].add(sword);sword.position.set(.03,-.2,.1);sword.scale.setScalar(1.05);
const grip=new T.Quaternion(),sweep=new T.Euler(),sheet=document.createElement('canvas');sheet.width=w*cols;sheet.height=(h+26)*rows;
const ctx=sheet.getContext('2d');ctx.font='15px system-ui';
document.body.append(sheet);
for(let r=0;r<rows;r++)for(let i=0;i<cols;i++){
 const p=i/(cols-1);g.position.set(0,0,0);g.rotation.set(0,0,0);g.userData.tick(2,false,1.2,0);sword.quaternion.identity();
 if(r===0){ // Existing stage.sword pose logic, sampled at the same phase.
  const up=Math.sin(p*Math.PI),B=g.userData.bones;sword.rotation.set(p?-.1:.75,0,0);
  if(p){B['upper+'].rotation.set(-1.5-.5*up,.9-2.3*p,.25,'YXZ');B['forearm+'].rotation.set(-.25*(1-p),0,0);B.chest.rotation.y+=.5-p;B['hand+'].getWorldQuaternion(grip).invert();sword.quaternion.copy(grip).multiply(g.quaternion).multiply(grip.setFromEuler(sweep.set(.34*(p-.5),1.04-2.08*p,0,'YXZ')))}
 }else{const a=r-1;combatPose(g,a,ATTACKS[a].seconds*p,{air:a===3,chainIn:a>0&&a<3,chainOut:a<2});if(a===3)g.position.y+=2*Math.sin(Math.PI*p)}
 renderer.render(scene,camera);const y=r*(h+26);ctx.fillStyle='#19323a';ctx.fillRect(i*w,y,w,h+26);ctx.drawImage(renderer.domElement,i*w,y+26);ctx.fillStyle='white';ctx.fillText((r===0?'Before':ATTACKS[r-1].name)+' · '+Math.round(p*100)+'%',i*w+8,y+18)
}
document.title='027 review · '+look;
