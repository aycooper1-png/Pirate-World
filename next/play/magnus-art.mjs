// Original armor over the same continuously weighted local captain/cast rig.
// All plate pieces live on the corresponding anatomical joint; no licensed assets.
import * as T from 'three';
import {outfit as paintedOutfit} from '../painted-cast/players.js';
const PI=Math.PI,clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
const mat=(c,r=.5,m=.5)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:Math.min(.50,m),emissive:c,emissiveIntensity:m>.4?.17:.035});
export function makeMagnus(real=false){
 const actor=paintedOutfit({hero:false,kind:'slender',seed:23,i:0,b:{id:0,culture:"court"},job:'captain',skin:'#e1ae8d',hair:'#503a34',iris:'#74858d',female:false,guest:{coat:'#304961'},rank:2,plain:false,quality:'ultra'});
 const g=actor.group,B=g.userData.bones,root=new T.Group();root.add(g);g.scale.y=1.13;g.scale.z*=.96;
 // Polished slate silver, narrow brass edging, wine horsehair and blue charcoal lining.
 const steel=mat(real?'#d6e1e8':'#c6d6e1',.24,.50),edge=mat('#738b9d',.26,.50),silver=mat('#f0f5f6',.21,.50),brass=mat('#d4d4c6',.29,.46),cloth=mat('#283b55',.92,.05),horse=mat('#452839',.89,.02),horseLight=mat('#765268',.86,.02),strap=mat('#253e53',.86,.04);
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
 // Fine engraving, two restrained mirrored wave-leaf scrolls in the steel.
 for(const sg of [-1,1]){
  curve(chest,edge,[[sg*.18,.73,.495],[sg*.33,.87,.509],[sg*.28,1.04,.525],[sg*.43,1.19,.48],[sg*.52,1.15,.42]],.012);
  curve(chest,silver,[[sg*.19,.745,.499],[sg*.34,.88,.513],[sg*.29,1.05,.529],[sg*.44,1.20,.485]],.010);
  for(let e=0;e<3;e++){const x=sg*(.29+e*.055),y=.83+e*.11;curve(chest,edge,[[x,y,.51],[x+sg*.066,y+.055,.50],[x+sg*.08,y+.115,.489]],.008)}
 }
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
 const helmetRows=[[.81,.52,.49,-.055],[.93,.54,.49,-.055],[1.12,.49,.43,-.06],[1.29,.35,.30,-.075],[1.37,.014,.014,-.08]];
 shell(head,steel,helmetRows,-PI,PI,32);
 shell(head,steel,[[.12,.45,.37,-.07],[.40,.54,.46,-.04],[.81,.53,.48,-.032]],PI/2+.06,3*PI/2-.06,26);
 for(let s of [-1,1]){curve(head,edge,[[s*.52,.82,.01],[s*.53,.35,.03],[s*.45,.10,.11]],.035);ell(head,brass,s*.51,.66,.08,.065,.067,.036)}
 curve(head,silver,[[-.48,.82,.14],[-.27,.82,.44],[0,.86,.50],[.27,.82,.44],[.48,.82,.14]],.036);
 for(const sg of [-1,1])curve(head,edge,[[sg*.12,.93,.415],[sg*.26,.98,.364],[sg*.39,1.04,.257]],.011);
 // Tall horsehair crest sweeps backward from a fitted steel saddle.
 shell(head,edge,[[1.29,.18,.38,-.03],[1.43,.13,.34,-.05]],-PI,PI,24);
 for(let j=0;j<64;j++){const t=j/63,z=.36-t*.88,w=.11+.045*Math.sin(t*PI),dy=.50+.30*Math.sin(t*PI);for(const q of [-1,1]){
  const x=q*w*(.50+.50*Math.sin(j*2.1)**2);curve(head,j%4===0?horseLight:horse,[[x,1.38,z],[x*1.15,1.48+dy*.82,z-.15],[x*.8,1.48+dy,z-.37],[x*.48,1.40+dy*.62,z-.57]],.021+j%3*.005)
 }}
 // Slender original straight rapier, swept hand cage and steel point.
 const sword=new T.Group();B['hand+'].add(sword);sword.position.set(.015,-.10,.10);sword.rotation.x=PI/2;
 beam(sword,strap,[0,-.34,0],[0,.18,0],.065);ell(sword,brass,0,-.39,0,.10,.095,.10);
 for(let i=0;i<4;i++){const a=i*PI/2,x=Math.cos(a),z=Math.sin(a);curve(sword,brass,[[0,-.22,0],[x*.22,-.04,z*.22],[x*.29,.13,z*.29],[x*.10,.31,z*.10],[0,.35,0]],.028)}
 beam(sword,silver,[-.30,.19,0],[.30,.19,0],.032);
 const blade=add(sword,new T.CylinderGeometry(.004,.042,3.83,4),silver,0,2.21,0);blade.rotation.y=PI/4;
 const flat=B;const reset=()=>{for(const v of Object.values(flat))v.rotation.set(0,0,0);g.position.set(0,.25,0);root.position.y=0;root.rotation.set(0,0,0)};
 function pose(kind='ready',t=.5){reset();t=clamp(t);
  if(kind==='bow'){const u=smooth(t);B.hips.rotation.x=.10*u;B.chest.rotation.x=.43*u;B.head.rotation.x=-.08*u;B['upper-'].rotation.set(-.64*u,0,.58*u);B['forearm-'].rotation.set(-1.29*u,0,.76*u);B['forearm+'].rotation.x=-.32*u;sword.rotation.set(PI/2,0,.36)}
  else if(kind==='lunge'){const u=smooth(Math.min(1,t*3)),v=1-smooth(Math.max(0,(t-.72)/.28)),k=u*v;
   B.chest.rotation.set(.18*k,-.18*k,0);B['upper+'].rotation.x=-1.65*k;B['forearm+'].rotation.x=-.035*k;B['upper-'].rotation.x=.96*k;B['forearm-'].rotation.x=-.29;B['thigh+'].rotation.x=-1.08*k;B['shin+'].rotation.x=.93*k;B['thigh-'].rotation.x=.79*k;B['shin-'].rotation.x=.03*k;B.hips.rotation.x=.065*k;sword.rotation.set(PI,0,0);
   // Both soles stay on the same plane. Keep the long rear knee straight,
   // solve its hip extension against the bent leading leg, then level boots.
   const sole=new T.Vector3(0,-.43,.1);
   const level=(name)=>B['foot'+name].rotation.x=-(B.hips.rotation.x+B['thigh'+name].rotation.x+B['shin'+name].rotation.x);
   level('+');let lo=0,hi=1.12*k;
   for(let i=0;i<18;i++){const a=(lo+hi)/2;B['thigh-'].rotation.x=a;level('-');g.updateMatrixWorld(true);
    const front=B['foot+'].localToWorld(sole.clone()).y,rear=B['foot-'].localToWorld(sole.clone()).y;
    if(rear>front)hi=a;else lo=a;
   }
   B['thigh-'].rotation.x=(lo+hi)/2;level('-')
  }
  else if(kind==='spring'){const up=Math.sin(PI*t),brace=1-smooth(t/.19),land=smooth((t-.78)/.22);B.chest.rotation.x=-.16*up+.19*(brace+land);B.hips.rotation.x=.20*(brace+land);B['thigh+'].rotation.x=-1.0*up-.32*(brace+land);B['thigh-'].rotation.x=-.56*up-.32*(brace+land);B['shin+'].rotation.x=.88*up+.58*(brace+land);B['shin-'].rotation.x=.95*up+.58*(brace+land);B['foot+'].rotation.x=-.30*up;B['foot-'].rotation.x=-.33*up;B['upper+'].rotation.x=-.84*up;B['upper-'].rotation.x=.55*up;B['forearm+'].rotation.x=-.68;B['forearm-'].rotation.x=-.5;root.position.y=3.2*up;sword.rotation.set(PI/2,0,.25)}
  // Drawn back over the rear leg, the point already on you: this is the warning before a lunge.
  else if(kind==='coil'){const k=smooth(t);B.chest.rotation.set(-.16*k,-.13-.34*k,0);B['upper+'].rotation.x=-.42-.62*k;B['forearm+'].rotation.x=-.96-.72*k;B['upper-'].rotation.set(.14-.5*k,0,-.5*k);B['forearm-'].rotation.x=-.38-.7*k;B['thigh+'].rotation.x=-.10-.38*k;B['shin+'].rotation.x=.10+.42*k;B['thigh-'].rotation.x=.08-.30*k;B['shin-'].rotation.x=.62*k;B['foot-'].rotation.x=-.32*k;sword.rotation.set(PI/2+1.05*k,0,.22*(1-k))}
  // Beaten: one knee down, the blade lowered.
  else if(kind==='kneel'){const k=smooth(t);B.chest.rotation.x=.34*k;B.head.rotation.x=.20*k;B['thigh+'].rotation.x=-1.45*k;B['shin+'].rotation.x=1.45*k;B['thigh-'].rotation.x=-.05*k;B['shin-'].rotation.x=1.62*k;B['foot-'].rotation.x=.6*k;B['upper+'].rotation.x=-.42*k;B['forearm+'].rotation.x=-.35*k;B['upper-'].rotation.x=-.62*k;B['forearm-'].rotation.x=-.75*k;sword.rotation.set(PI/2+.35*k,0,.22)}
  else{B.chest.rotation.y=-.13;B['upper+'].rotation.x=-.42;B['forearm+'].rotation.x=-.96;B['upper-'].rotation.x=.14;B['forearm-'].rotation.x=-.38;B['thigh+'].rotation.x=-.10;B['shin+'].rotation.x=.10;B['thigh-'].rotation.x=.08;sword.rotation.set(PI/2,0,.22)}
  g.updateMatrixWorld(true);
  // Align the lowest actual spring sole to the floor in each ground pose.
  const foot=new T.Vector3(0,-.43,.1);let lowest=Infinity;
  for(const k of ['foot+','foot-'])lowest=Math.min(lowest,B[k].localToWorld(foot.clone()).y-root.position.y);
  g.position.y-=lowest;g.updateMatrixWorld(true);
 }
 pose();
 // The game has no mirror room around him: less metal and more of its own light keeps the steel polished.
 const shine=()=>{for(const m of [steel,edge,silver,brass]){m.metalness=.12;m.roughness=.34;m.emissiveIntensity=.30}cloth.emissiveIntensity=.16;horse.emissiveIntensity=horseLight.emissiveIntensity=.75};let shone=false;
 // In the game one pose flows into the next. `cue.walk` adds steps, the fight gives the height itself.
 const names=Object.keys(B),was=new Map(names.map(k=>[k,B[k].quaternion.clone()])),blade0=sword.quaternion.clone(),sole=new T.Vector3(0,-.43,.1);let fresh=true;
 function play(c={},dt=.033){if(!shone){shine();shone=true}
  pose(c.kind||'ready',c.t??.5);root.position.y=0;
  if(c.walk&&(!c.kind||c.kind==='ready')){const u=Math.sin(c.walk);B['thigh+'].rotation.x=-.10-u*.34;B['thigh-'].rotation.x=.08+u*.34;B['shin+'].rotation.x=.10+Math.max(0,u)*.5;B['shin-'].rotation.x=Math.max(0,-u)*.5}
  const k=fresh?1:1-Math.exp(-Math.min(.1,Math.max(0,dt))*(c.fast?34:15));fresh=false;
  for(const n of names){const q=was.get(n);q.slerp(B[n].quaternion,k);B[n].quaternion.copy(q)}blade0.slerp(sword.quaternion,k);sword.quaternion.copy(blade0);
  g.position.y=.25;root.updateMatrixWorld(true);const o=root.getWorldPosition(new T.Vector3()).y,h=root.getWorldScale(new T.Vector3()).y||1;let low=Infinity;
  for(const n of c.kind==='kneel'?['foot+']:['foot+','foot-'])low=Math.min(low,(B[n].localToWorld(sole.clone()).y-o)/h);g.position.y-=low;
 }
 const free=()=>{const M=new Set(),X=new Set();root.traverse(o=>{if(o.isMesh)for(const m of [].concat(o.material)){M.add(m);if(m.map)X.add(m.map)}o.skeleton?.dispose()});for(const m of M)m.dispose();for(const x of X)x.dispose()};
 const outer=new T.Group();outer.add(root);outer.userData.magnusPieces=pieces;
 return {root,group:g,outer,bones:B,sword,pose,play,free,pieces};
}
