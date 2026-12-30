import {Color,Vector3} from 'three';
import {mix} from './likeness.js';
import {captainHeadwear} from './captain-headwear.mjs';
const {PI,sin,cos,abs,sqrt,max,min,pow}=Math,tau=2*PI;
const gold='#d88937',glint='#ffe09a',ebony='#181529',ruby='#ae1636',blue='#152547',aqua='#0c8289';
function tint(c,f){return new Color(c).multiplyScalar(f)}
function arc(a,b,c,d,t){
 const v=1-t;
 return a.map((x,j)=>v**3*x+3*v*v*t*b[j]+3*v*t*t*c[j]+t**3*d[j])
}
export function millinery(M,o){
 const {hero,skin,hair,female,elder,seed,rugged,job,east}=o;
 const special=['plume','grove','gem','moss','reef'].includes(o.kind);
 const merchant=!hero&&female&&(job==="trader"||seed%3===0);
 const faceScale=(merchant?1.025:female?.976:1.052)*(1+.013*(seed%5-2));
 const base=mix(hair,'#190f22',.31),shine=mix(hair,elder?'#fff4e0':'#f09a63',hero?.16:.083);
 const straw=!special&&(job==='gardener'||job==='sailor'&&east);
 const bun=!straw&&!special&&female&&!hero&&(east||seed%2===1);
 const turn=hero?1:seed%2?1:-1;
 const part=f=>M.part(f,'head');
 // Swept radial sections, also used for the curls, the hat and the backs of ears.
 function grid(n,m,loc,dye){
  let prior;
  for(let j=0;j<=m;j++){
   const t=j/m,row=[];
   for(let i=0;i<=n;i++){
    const u=i/n;
    row.push([loc(u,t),dye(u,t)]);
    if(prior&&i){
     const vs=[prior[i-1],prior[i],row[i],row[i-1]];
     M.quad(...vs.map(v=>v[0]),vs.map(v=>v[1]))
    }
   }
   prior=row
  }
 }
 const around=(x,y,z,w,h,d,c,n=12,m=7)=>grid(n,m,(u,t)=>[x+w*sin(PI*t)*sin(tau*u),y-h*cos(PI*t),z+d*sin(PI*t)*cos(tau*u)],(u,t)=>tint(c,.55+.65*t));
 function strand(fn,rad,c,steps=10,sides=5){
  let last,v;
  for(let j=0;j<=steps;j++){
   const t=j/steps,origin=new Vector3(...fn(t)),r=typeof rad==='function'?rad(t):rad;
   const axis=new Vector3(...fn(t+.0001)).sub(new Vector3(...fn(t-.0001))).normalize();
   if(!v)v=abs(axis.y)<.93?new Vector3(0,1,0):new Vector3(1,0,0);
   const w=axis.clone().cross(v).normalize();
   v=w.clone().cross(axis).normalize();
   const ring=Array.from({length:sides},(_,i)=>origin.clone().addScaledVector(w,r*cos(i*tau/sides)).addScaledVector(v,r*sin(i*tau/sides)).toArray());
   if(last)for(let k=0;k<sides;k++){
    const b=(k+1)%sides;
    M.quad(last[k],ring[k],ring[b],last[b],c)
   }
   last=ring
  }
 }
 // One curled lock has an elliptical cross-section and a broken stripe of
 // reflected colour along the ridge. The side vector follows the local tangent.
 function lock(a,b,c,d,r,facing,shade=base,thick=.54,sweep=0){
  const path=t=>arc(a,b,c,d,t),n=hero?10:6,m=hero?12:o.plain?5:7;
  const rows=[];
  for(let j=0;j<=m;j++){
   const t=j/m,v=new Vector3(...path(t+.0001)).sub(new Vector3(...path(t-.0001))).normalize();
   const w=new Vector3(...facing).cross(v).normalize().applyAxisAngle(v,sweep*(t-.3));
   const z=v.clone().cross(w).normalize();
   const size=r*(.71+.33*sin(PI*t))*pow(1-t**2,.87);
   rows.push([new Vector3(...path(t)),w,z,size])
  }
  grid(n,m,(u,t)=>{
   const [p,w,z,size]=rows[Math.round(t*m)];
   return p.clone().addScaledVector(w,size*sin(tau*u)).addScaledVector(z,size*thick*cos(tau*u)).toArray()
  },(u,t)=>{
   const ridge=max(0,cos(tau*(u-.033)));
   const band=pow(max(0,cos((t-.414-.095*sin(tau*u))*7)),12);
   return tint(mix(shade,shine,ridge*(.088+.44*band+.17*pow(sin(3*PI*u),6))),(.72+.46*ridge)*(.66+.4*sin(t*PI)))
  })
 }
 // Ear helix and hanging enamel studs.
 for(const s of [-1,1]){
  part('skin');
  const x=s*.392*faceScale;
  around(x,5.61,.012,.077,.126,.091,skin,9,6);
  around(x+s*.036,5.614,.058,.037,.087,.053,mix(skin,'#9c3938',.41),8,5);
  if(hero||female||job==='sailor'){
   part('metal');
   const px=x+s*.048;
   around(px,5.518,.076,.037,.039,.043,glint,8,4);
   strand(t=>[px+.053*cos(t*tau),5.445+.082*sin(t*tau),.085+.025*cos(t*tau)],.01,gold,12,4);
   around(px,5.345,.082,.032,.058,.032,hero?aqua:ruby,7,4)
  }
 }
 part('hair');
 // Close scalp, the underside follows the nape. No hair above the lining.
 const cap=(u,t)=>{
  const a=u*tau,fore=cos(a),fall=1.77-.79*fore+.14*sin(3*a);
  const b=.015+t*fall;
  return [.477*faceScale*sin(a)*sin(b),5.756+.581*cos(b),-.044+.55*cos(a)*sin(b)]
 };
 grid(hero?40:24,10,cap,(u,t)=>tint(base,.7+.46*sin(t*PI)+.15*sin(28*tau*u+4*t)));
 const long=hero||female&&!bun&&!straw&&!special;
 const n=hero?17:o.plain?7:11;
 for(let j=0;j<n;j++){
  const a=1.266+(tau-2.532)*j/(n-1),s=sin(a),c=cos(a);
  const wave=sin(4.24*j+seed),len=long?.46+.113*wave+.055*cos(a*3):bun?.033:female?.094:-.176+.076*wave;
  const anchor=[.269*s,6.127,.263*c-.056];
  const side=(female?.533:.48)*faceScale;
  lock(anchor,[side*s,5.765,.61*c-.036],[side*s+.042*wave,5.47-len*.63,.556*c-.113],
    [(.371+len*.24*wave)*s+.19*wave*len,5.442-len,.53*c-.14-.216*len+.053*wave],(hero?.135:.154)*faceScale,[s,0,c],j%4===1?hair:base,.61,.41*wave)
 }
 // Tapered cheek pieces. Keep the jaw and earring visible through the curl.
 for(const s of [-1,1]){
  const h=long?.173+s*.093:female?.12:0;
  lock([s*.293,6.117,.209],[s*.47,5.91,.225],[s*.344,5.63,.238],[s*(.342+.034*turn),5.567-h,.298],female?.096:.074,[s*.75,0,.68],hair,.59,s*.59);
  if(female)lock([s*.398,5.937,.209],[s*.451,5.767,.143],[s*.394,5.59,.168],[s*.493,5.51-h,.265],.037,[s*.8,0,.6],base,.58,s*.7);
 }
 if(hero){
  // Windward flicks and brass beads at the end of a temple braid.
  for(const s of [-1,1]){
   for(let i=0;i<5;i++){
    const x=s*(.365+.014*i),z=.056-.083*i;
    lock([x,5.983,z],[x+s*.101,5.718,z-.031],[x+s*.025,5.263,z-.032],
     [x+s*(.13+.051*i),5.195+.053*sin(i*2.51),z-.171],.067,[s,.06,.46],i===2?shine:hair,.67,s*.964)
   }
  }
  for(let j=0;j<8;j++){
   part(j===6?'metal':'hair');
   const y=5.741-j*.082,x=-.41-.028*sin(j*.8);
   around(x,y,.247,.043,.065,.043,j===6?glint:j%2?base:hair,8,5)
  }
  part('metal');around(-.394,5.084,.254,.035,.083,.031,aqua,9,5);part('hair')
 }
 // Side part, deliberately unequal locks on the two sides.
 const flip=a=>[a[0]*turn,a[1],a[2]];
 function front(a,b,c,d,r,shade=base){
  lock(...[a,b,c,d].map(flip),r,[0,.18,1],shade,.52,-.33*turn)
 }
 if(merchant){
  // A curved, blunt fringe. The tips follow the brows and turn toward the temples.
  for(let j=-5;j<=5;j++){
   const a=j*.207,x=sin(a),z=cos(a),wave=sin(j*1.63);
   if(j===-3||j===2)continue;
   lock([.126*x,6.232,.127*z],[.43*x-.065,6.183,.522*z],[.482*x+.023,5.992,.48*z],[.449*x-.041,5.927-.09*x*x+.045*wave,.435*z],j===3||j===-2?.135:.098,[x,.119,z],j%3?base:hair,.618,.267*wave)
  }
 }else{
 const lift=hero?.005:straw?.03:0;
 front([.136,6.18,.219],[.086,6.035,.482],[-.228,6.09,.55],[-.377,5.72+lift,.259],.136,hair);
 front([.11,6.153,.26],[.164,5.945,.484],[-.063,5.952,.524],[-.292,5.85+lift,.336],.098);
 front([.172,6.137,.247],[.123,5.966,.427],[.31,5.992,.403],[.407,5.783+lift,.18],.121,hair);
 if(!straw){
  front([.098,6.205,.126],[-.031,6.186,.423],[-.356,6.135,.421],[-.464,5.76,.085],.13);
  front([.084,6.146,.28],[.19,6.032,.477],[.155,5.975,.473],[.053,5.855,.434],.046,hair)
 }
 }
 if(bun){
  around(-.044,6.348,-.309,.301,.286,.292,base,18,10);
  for(let j=0;j<7;j++){
   const a=j*tau/7,s=sin(a),c=cos(a);
   lock([0,6.19,-.32],[.45*s,6.26,.45*c-.32],[.383*s,6.688,.383*c-.32],[0,6.592,-.29],.159,[s,0,c],j%2?hair:base,.53,1.35)
  }
  part('silk');
  around(-.006,6.204,-.314,.351,.086,.355,ruby,18,6);
  part('metal');
  strand(t=>[-.61+t*1.16,6.37-t*.244,-.29],.018,gold,2);
  for(let i=0;i<3;i++){
   const x=-.445+i*.06,h=6.143;
   strand(t=>[x,h-t*(.284+.1*sin(i*4)),.101],.006,glint,2,4);
   around(x,h-.29-.1*sin(i*4),.101,.023,.048,.023,gold,6,4)
  }
  for(let j=0;j<3;j++){
   const x=-.355-.126*j,y=6.084+.142*j,z=.156-.123*j;
   part('silk');
   for(let i=0;i<5;i++){
    const a=i*tau/5+j;
    around(x+.074*cos(a),y+.084*sin(a),z,.069,.071,.042,j===1?'#ffcfb8':'#e13745',7,4)
   }
   part('metal');around(x,y,z+.039,.046,.044,.045,glint,8,4)
  }
 }
 if(!female&&!o.youth&&(elder||job==='gardener'||seed%3===2)){
  part('hair');
  const beard=mix(hair,'#361926',.62);
  for(let j=-4;j<=4;j++){
   const a=j*.21,x=sin(a),z=cos(a);
   lock([.295*x,5.39,.355*z],[.31*x,5.34,.383*z],[.195*x,5.24,.347*z],[.21*x,5.181+.111*x*x+.012*cos(j*2),.218*z],.061,[x,0,z],beard,.59,.21*j)
  }
  for(const s of [-1,1]){
   lock([s*.012,5.491,.407],[s*.051,5.505,.449],[s*.131,5.468,.413],[s*.165,5.427,.379],.034,[0,0,1],beard,.56,.119*s)
  }
 }
 if(straw){
  part('suede');
  const at=(u,t)=>{
   const a=tau*u,r=.012+.96*t;
   return [r*sin(a),6.646-.68*t+.081*cos(a)*t+.012*cos(a*11)*t,r*cos(a)]
  };
  grid(44,9,at,(u,t)=>tint(t<.16?gold:'#e6b358',.891+.135*sin(18*PI*u)+.21*cos(9*PI*t)));
  for(const [t,c,r] of [[1,'#74351f',.023],[.953,'#ffe096',.012],[.57,'#843028',.036],[.52,ruby,.024]]){
   strand(u=>at(u,t),r,c,38,5)
  }
 }
 if(!hero&&!special&&!straw&&!bun&&(o.draped||rugged||job==='watch'||job==='sailor')){
  part('silk');
  const dye=job==='watch'?blue:rugged?'#803941':job==='sailor'?ruby:'#c3965c';
  grid(24,9,(u,t)=>{
   const a=tau*u,r=.513+.049*sin(t*PI)+.018*cos(22*t+a*2)-.479*t**5;
   return [sin(a)*r,5.946+.524*t+.046*sin(a*2)*(1-t),cos(a)*r*1.094-.036]
  },(u,t)=>tint(dye,.765+.375*sin(22*tau*u/12+22*t)+.26*t));
  part('metal');around(0,6.031,.516,.094,.102,.036,gold,9,5);
  around(0,6.034,.543,.056,.076,.021,job==='watch'?ruby:aqua,8,4)
 }
 if(hero&&!o.marine){if(!o.headwear)tricorn(M,part,grid,strand,around);else captainHeadwear(M,o)}
}
function tricorn(M,part,grid,strand,around){
 // Lift the leather lip of the brim into three sweeping arcs. A fitted
 // sweatband follows the hairline with a separate wine-red ribbon.
 const tilt=(x,y,z)=>[x,y-.104*x+.036*z,z];
 const crown=(u,t)=>{
  const a=tau*u,r=.546+.029*sin(t*PI)-.074*t-.442*t**11;
  return tilt(r*sin(a),6.008+.535*t,r*1.082*cos(a)-.046)
 };
 part('suede');
 grid(54,11,crown,(u,t)=>tint(blue,.57+.63*t+.135*sin(6*tau*u)));
 part('silk');
 grid(54,5,(u,t)=>{
  const a=u*tau,r=.558+.027*sin(t*PI);
  return tilt(r*sin(a),5.983+.216*t+.02*sin(a*3+2*t),1.109*r*cos(a)-.038)
 },(u,t)=>tint(ruby,.55+.39*t+.24*sin(10*t+sin(u*tau*3))));
 const brim=(u,t,o=0)=>{
  const a=u*tau,q=.5+.5*cos(3*a),f=cos(a);
  const h=(1-q)**1.22,hx=.23+.54*h,deep=.135+.375*h;
  const w=.507+hx*sin(t*1.72)+.091*sin(PI*t);
  const v=.541+deep*sin(t*1.76)+.088*sin(PI*t);
  const ridge=.48+.201*f+.07*sin(3*a);
  return tilt((w+o)*sin(a),6.036-.164*sin(t*PI)+t*t*(q*ridge-.044)+o*.4,(v+o)*f-.048)
 };
 part('leather');
 grid(84,10,brim,(u,t)=>tint(t<.24?'#481e2d':blue,.58+.54*t+.24*cos(3*tau*u)));
 part('metal');
 for(const [t,w,c] of [[1,.029,glint],[.945,.012,gold],[.91,.008,gold]]){
  strand(u=>brim(u,t,.009),w,c,100,6)
 }
 for(let i=0;i<68;i++){
  const u=i/68;
  if(cos(tau*3*u)<-.45||abs(sin(tau*u))<.19)continue;
  const v=brim(u,.864,.012);
  around(...v,.012,.016,.012,glint,5,3)
 }
 // Compass rose set into the front. A second pin gathers the long quills.
 function rose(x,y,z,k){
  part('metal');
  around(x,y,z,.203*k,.212*k,.058*k,gold,22,8);
  around(x,y,z+.016*k,.187*k,.193*k,.056*k,'#0b4656',22,8);
  for(let i=0;i<8;i++){
   const a=i*PI/4-.086,r=i%2?.131:.239;
   const tip=[x+k*r*sin(a),y+k*r*cos(a),z+.083*k],hub=[x,y,z+.124*k];
   for(const s of [-1,1]){
    const v=a+s*.671;
    M.tri(tip,hub,[x+k*.063*sin(v),y+k*.063*cos(v),z+.078*k],s>0?glint:gold)
   }
  }
  around(x,y,z+.132*k,.049*k,.049*k,.031*k,ruby,10,7)
 }
 rose(0,6.343,.67,.936);
 function quill(a,b,c,d,rad,base,tip,angle){
  const path=t=>arc(a,b,c,d,t);
  const at=(t,v)=>{
   const [x,y,z]=path(t),w=rad*(.025+abs(sin(PI*t))**.62)*v;
   return [x+w*cos(angle),y+w*sin(angle)+.04*v*v,z-.062*v*v+.027*sin(8*t)]
  };
  part('silk');
  for(const s of [-1,1])for(let i=0;i<31;i++){
   const t=i/31,b=(i+1)/31,cut=.998-.54*pow(abs(cos(i*2.1+s)),9);
   const pt=(u,v)=>at(u*(1-.106*v),s*v);
   const color=mix(base,tip,t**1.3);
   M.quad(pt(t,0),pt(b,0),pt(b,1),pt(t,cut),[tint(color,1.25),color,tint(color,.74),tint(color,i%3?.89:.58)])
  }
  part('metal');strand(t=>{const p=at(t,0);p[2]+=.01;return p},t=>.018*(1-t)+.002,glint,24,5)
 }
 quill([-.66,6.233,.245],[-.825,6.846,.28],[-1.125,6.98,.36],[-1.631,6.802,.064],.116,'#7b1343','#f64b3e',-.65);
 quill([-.663,6.187,.238],[-.578,7.09,.081],[-1.02,7.43,.164],[-1.566,7.08,-.09],.188,'#074564','#3cdccc',-.86);
 rose(-.66,6.248,.348,.63)
}
