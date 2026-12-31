// Original armor over the same continuously weighted local captain/cast rig.
// All plate pieces live on the corresponding anatomical joint; no licensed assets.
import * as T from 'three';
import {outfit as paintedOutfit} from '../painted-cast/players.js';
import {outfit as realOutfit} from '../real-cast/players.js';
const PI=Math.PI,clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
const mat=(c,r=.5,m=.5)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
export function makeMagnus(real=false){
 const actor=(real?realOutfit:paintedOutfit)({hero:false,kind:'slender',seed:23,i:0,b:{id:0,culture:"court"},job:'captain',skin:'#e1ae8d',hair:'#503a34',iris:'#74858d',female:false,guest:{coat:'#304961'},rank:2,plain:false,quality:'ultra'});
 const g=actor.group,B=g.userData.bones,root=new T.Group();root.add(g);
 // Polished slate silver, narrow brass edging, wine horsehair and blue charcoal lining.
 const steel=mat(real?'#adbfc7':'#b6cbd4',.28,.76),edge=mat('#516474',.34,.72),silver=mat('#e1e8e9',.26,.72),brass=mat('#b59460',.48,.62),cloth=mat('#283b55',.92,.05),horse=mat('#452839',.89,.02),horseLight=mat('#765268',.86,.02),strap=mat('#403633',.86,.04);
 let pieces=0;
 function add(p,geo,m,x=0,y=0,z=0){const a=new T.Mesh(geo,m);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;p.add(a);pieces++;return a}
 function ell(p,m,x,y,z,w,h,d){const a=add(p,new T.SphereGeometry(1,20,12),m,x,y,z);a.scale.set(w,h,d);return a}
 function beam(p,m,a,b,r=.027){const u=new T.Vector3(...a),v=new T.Vector3(...b),d=v.clone().sub(u);const q=add(p,new T.CylinderGeometry(r,r,d.length(),10),m,...u.clone().lerp(v,.5).toArray());q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return q}
 function curve(p,m,points,r=.025){const c=new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q)));return add(p,new T.TubeGeometry(c,24,r,7,false),m)}
 // Curved shell between anatomically fitted rings; no sphere breastplate.
 function shell(p,m,rows,start=-PI,end=PI,segments=30){if(rows[0][0]>rows.at(-1)[0])rows=rows.slice().reverse();let pos=[],idx=[];for(let j=0;j<rows.length;j++){const [y,w,d,shift]=rows[j];for(let i=0;i<=segments;i++){const a=start+(end-start)*i/segments;pos.push(Math.sin(a)*w,y,(shift||0)+Math.cos(a)*d)}}for(let j=0;j<rows.length-1;j++)for(let i=0;i<segments;i++){const a=j*(segments+1)+i,b=a+segments+1;idx.push(a,a+1,b,b,a+1,b+1)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(pos,3));q.setIndex(idx);q.computeVertexNormals();return add(p,q,m)}
 const chest=B.chest;
 const rows=[[.22,.55,.39,.012],[.45,.56,.43,.033],[.70,.64,.47,.047],[.98,.72,.51,.06],[1.26,.75,.47,.025],[1.46,.65,.36,-.007],[1.53,.28,.26,.015]];
 shell(chest,steel,rows,-PI/2-.12,PI/2+.12);shell(chest,edge,rows.map(([y,w,d,z])=>[y,w*.98,d*.95,z]),PI/2+.12,3*PI/2-.12);
 // Raised central keel and rolled hem, fitted lames at the waist.
 curve(chest,silver,rows.map(([y,w,d,z])=>[0,y,d+z+.027]),.026);
 for(const y of [.25,.38,.51]){const w=.56+(y-.25)*.06;shell(chest,steel,[[y-.08,w+.025,.41,.01],[y+.045,w,.42,.01]],-1.64,1.64,24)}
 for(const sign of [-1,1]){curve(chest,brass,rows.map(([y,w,d,z])=>[sign*w*.85,y,z+d*.52]),.021);
  for(let i=0;i<4;i++)ell(chest,brass,sign*(.49+i*.027),.53+i*.18,.31,.048,.042,.027)}
 // Polished, asymmetric jousting pauldrons and forearm protection.
 for(const sign of [-1,1]){const k=sign<0?'-':'+',U=B['upper'+k],F=B['forearm'+k],K=B['shin'+k],A=B['foot'+k];
  ell(U,steel,sign*.045,-.075,0,.36,.37,.38);
  for(let j=0;j<3;j++){const y=-.18-j*.13,r=.34-j*.035;shell(U,j===0?edge:steel,[[y-.13,r,.29-j*.015,0],[y+.02,r+.02,.32-j*.017,0]],-PI,PI,20);ell(U,brass,sign*r,y-.03,.09,.037,.043,.041)}
  shell(F,steel,[[-.67,.16,.15,.09],[-.53,.20,.20,.03],[-.10,.23,.24,0],[.04,.212,.226,0]],-2.25,2.25,22);
  curve(F,silver,[[0,-.61,.26],[0,-.35,.28],[0,-.08,.265]],.022);
  ell(K,steel,0,-.06,.075,.22,.22,.16);
  shell(K,steel,[[-.17,.235,.225,.03],[-.58,.205,.22,.01],[-1.04,.175,.22,.015]],-1.63,1.63,24);
  // Exposed curved twin spring leaves: heel mounts, elastic bow, forward toe stop.
  for(const s of [-1,1]){const x=s*.19;
   curve(A,steel,[[x,.18,-.32],[x,-.035,-.44],[x,-.37,-.21],[x,-.43,.24],[x,-.24,.55],[x,-.05,.60]],.065);
   curve(A,silver,[[x,.16,-.30],[x,-.025,-.37],[x,-.25,-.13],[x,-.28,.22],[x,-.12,.49]],.025);
   beam(A,edge,[x,.12,-.30],[x,.43,-.22],.055);
   ell(A,brass,x,.16,-.32,.076,.076,.072);
  }
  beam(A,edge,[-.21,-.36,.1],[.21,-.36,.1],.056);
  shell(A,edge,[[.12,.23,.36,.14],[.25,.24,.34,.13]],-2.7,2.7,20);
 }
 // Open-faced tournament helmet; nose/eyes/mouth stay clear.
 const head=B.head;
 const helmetRows=[[.50,.50,.46,-.035],[.73,.54,.49,-.035],[.99,.49,.43,-.04],[1.16,.35,.30,-.055],[1.24,.014,.014,-.06]];
 shell(head,steel,helmetRows,-PI,PI,32);
 shell(head,steel,[[.12,.45,.37,-.07],[.40,.54,.46,-.04],[.57,.53,.48,-.032]],PI/2-.09,3*PI/2+.09,26);
 for(let s of [-1,1]){curve(head,edge,[[s*.52,.65,.01],[s*.53,.35,.03],[s*.45,.10,.11]],.035);ell(head,brass,s*.51,.53,.08,.065,.067,.036)}
 curve(head,silver,[[-.47,.61,.15],[-.27,.58,.43],[0,.61,.49],[.27,.58,.43],[.47,.61,.15]],.036);
 // Tall horsehair crest sweeps backward from a fitted steel saddle.
 shell(head,edge,[[1.16,.18,.38,-.03],[1.30,.13,.34,-.05]],-PI,PI,24);
 for(let j=0;j<64;j++){const t=j/63,z=.36-t*.88,w=.11+.045*Math.sin(t*PI),dy=.50+.30*Math.sin(t*PI);for(const q of [-1,1]){
  const x=q*w*(.50+.50*Math.sin(j*2.1)**2);curve(head,j%4===0?horseLight:horse,[[x,1.25,z],[x*1.15,1.35+dy*.82,z-.15],[x*.8,1.35+dy,z-.37],[x*.48,1.27+dy*.62,z-.57]],.021+j%3*.005)
 }}
 // Slender original straight rapier, swept hand cage and steel point.
 const sword=new T.Group();B['hand+'].add(sword);sword.position.set(.015,-.10,.10);sword.rotation.x=PI/2;
 beam(sword,strap,[0,-.34,0],[0,.18,0],.065);ell(sword,brass,0,-.39,0,.10,.095,.10);
 for(let i=0;i<4;i++){const a=i*PI/2,x=Math.cos(a),z=Math.sin(a);curve(sword,brass,[[0,-.22,0],[x*.22,-.04,z*.22],[x*.29,.13,z*.29],[x*.10,.31,z*.10],[0,.35,0]],.028)}
 beam(sword,silver,[-.30,.19,0],[.30,.19,0],.032);
 const blade=add(sword,new T.CylinderGeometry(.004,.042,3.83,4),silver,0,2.21,0);blade.rotation.y=PI/4;
 const flat=B;const reset=()=>{for(const v of Object.values(flat))v.rotation.set(0,0,0);g.position.set(0,.25,0);root.position.y=0;root.rotation.set(0,0,0)};
 function pose(kind='ready',t=.5){reset();t=clamp(t);
  if(kind==='bow'){const u=smooth(t);B.hips.rotation.x=.10*u;B.chest.rotation.x=.24*u;B.head.rotation.x=-.08*u;B['upper-'].rotation.x=-.60*u;B['forearm-'].rotation.x=-1.05*u;B['forearm+'].rotation.x=-.32*u;sword.rotation.set(PI/2,0,.36)}
  else if(kind==='lunge'){const u=smooth(Math.min(1,t*3)),v=1-smooth(Math.max(0,(t-.72)/.28)),k=u*v;
   B.chest.rotation.set(.24*k,-.28*k,0);B['upper+'].rotation.x=-1.42*k;B['forearm+'].rotation.x=-.16*k;B['upper-'].rotation.x=.88*k;B['forearm-'].rotation.x=-.43;B['thigh+'].rotation.x=-.66*k;B['shin+'].rotation.x=.51*k;B['thigh-'].rotation.x=.47*k;B['shin-'].rotation.x=.13*k;B.hips.rotation.x=.15*k;sword.rotation.set(PI/2,0,0)}
  else if(kind==='spring'){const up=Math.sin(PI*t),brace=1-smooth(t/.19),land=smooth((t-.78)/.22);B.chest.rotation.x=-.16*up+.19*(brace+land);B.hips.rotation.x=.20*(brace+land);B['thigh+'].rotation.x=-1.0*up-.32*(brace+land);B['thigh-'].rotation.x=-.56*up-.32*(brace+land);B['shin+'].rotation.x=.88*up+.58*(brace+land);B['shin-'].rotation.x=.95*up+.58*(brace+land);B['foot+'].rotation.x=-.30*up;B['foot-'].rotation.x=-.33*up;B['upper+'].rotation.x=-.84*up;B['upper-'].rotation.x=.55*up;B['forearm+'].rotation.x=-.68;B['forearm-'].rotation.x=-.5;root.position.y=3.2*up;sword.rotation.set(PI/2,0,.25)}
  else{B.chest.rotation.y=-.13;B['upper+'].rotation.x=-.42;B['forearm+'].rotation.x=-.96;B['upper-'].rotation.x=.14;B['forearm-'].rotation.x=-.38;B['thigh+'].rotation.x=-.10;B['shin+'].rotation.x=.10;B['thigh-'].rotation.x=.08;sword.rotation.set(PI/2,0,.22)}
  g.updateMatrixWorld(true);
  // Align the lowest actual spring sole to the floor in each ground pose.
  const foot=new T.Vector3(0,-.43,.1);let lowest=Infinity;
  for(const k of ['foot+','foot-'])lowest=Math.min(lowest,B[k].localToWorld(foot.clone()).y-root.position.y);
  g.position.y-=lowest;g.updateMatrixWorld(true);
 }
 pose();return {root,group:g,bones:B,sword,pose,pieces};
}
