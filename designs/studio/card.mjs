import {T,PI,cloth,mat} from './kit.mjs';import {P} from './people.mjs';import {Q} from './refine1.mjs';import {R} from './refine2.mjs';Object.assign(P,Q,R);
const W=1200,H=800,r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);document.body.style.margin=0;document.body.append(r.domElement);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.autoClear=false;r.toneMapping=T.NoToneMapping;
function scene(c){const S=new T.Scene(),k=document.createElement('canvas');k.width=64;k.height=256;const g=k.getContext('2d'),q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,c.bg[1]);q.addColorStop(.62,c.bg[0]);q.addColorStop(1,c.bg[1]);g.fillStyle=q;g.fillRect(0,0,64,256);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;S.background=t;const d=c.dim||1;
 S.add(new T.HemisphereLight('#fff6ea',c.bg[0],1.7*d));const a=new T.DirectionalLight('#fff0dc',2.5*d);a.position.set(4,11,9);a.castShadow=true;a.shadow.mapSize.set(2048,2048);Object.assign(a.shadow.camera,{left:-10,right:10,top:11,bottom:-6});a.shadow.bias=-.0006;a.shadow.normalBias=.03;S.add(a);const b=new T.DirectionalLight(c.glow,1.7);b.position.set(-6,7,-7);S.add(b);
 const f=new T.Mesh(new T.CircleGeometry(26,64),new T.MeshStandardMaterial({color:new T.Color(c.bg[0]).lerp(new T.Color(c.bg[1]),.45),roughness:1}));f.rotation.x=-PI/2;f.receiveShadow=true;S.add(f);return S}
function shot(S,x,y,w,h,pos,at,fov=30){const c=new T.PerspectiveCamera(fov,w/h,.1,200);c.position.set(...pos);c.lookAt(...at);r.setViewport(x,H-y-h,w,h);r.setScissor(x,H-y-h,w,h);r.setScissorTest(true);r.clear();r.render(S,c)}
window.card=n=>{const c=P[n];const S=scene(c),A=c.make();A.pose(c.pose);S.add(A.root);S.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(A.mesh);A.root.position.y-=0;const s=A.g.scale.y,top=(c.top||{ordo:8.6,osric:7.6,plumb:7.6}[n]||6.7)*s,fat=c.fat||{osric:1.2,plumb:1.42}[n]||1,mid=top/2,D=(top+.9)*fat/2/Math.tan(15*PI/180);
 r.setScissorTest(false);r.clear();
 shot(S,0,0,396,H,[D*.26,mid+.5,D*.97],[0,mid-.05,0]);
 shot(S,400,0,398,396,(q=>[1.05*q,5.75*s+.12,4.6*q])(s>1.1?1.15:s),[0,(c.high?5.95:5.62)*s,0],c.high?34:c.fov||27);
 A.root.rotation.y=PI+.35;S.updateMatrixWorld(true);shot(S,802,0,398,396,[0,mid+.4,D*1.02],[0,mid-.05,0]);
 const Z=scene(c);c.big(Z);Z.updateMatrixWorld(true);const k=c.cam;shot(Z,400,400,800,400,[k.x*k.d+(k.tx||0),k.y+.7,k.d],[k.tx||0,k.y-.15,0],33);return true};
window.names=Object.keys(P);window.ready=true;
