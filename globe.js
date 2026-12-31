// Orthographic atlas. The historical survey has 520 rows north of the Run
// and 480 south. Keep every old coordinate and put the Run on the equator.
const equator=520*unit;
const belts=[
 {low:410*unit,high:432*unit,name:'North Stillwater Belt'},
 {low:608*unit,high:630*unit,name:'South Stillwater Belt'}
];
const beltAt=y=>belts.find(b=>Math.abs(y-equator)>=88*unit&&Math.abs(y-equator)<110*unit&&y>=b.low&&y<=b.high);
// A calibrated, continuous drag envelope: no edge snap, no zero-speed
// trap. The deep doldrums consume most sail drive and storm-tail carry.
const stillWaterDrive=y=>{
 const b=belts.find(b=>y>=b.low&&y<=b.high);if(!b)return 1;
 const edge=Math.min(y-b.low,b.high-y)/(4*unit);
 const t=Math.max(0,Math.min(1,edge)),blend=t*t*(3-2*t);
 return 1-.84*blend
};

const wrapSea=x=>x-W*Math.floor(x/W);
const latitude=y=>(equator-y)*PI/2/(y<equator?equator:H-equator);
const surveyY=lat=>equator-lat*2/PI*(lat>0?equator:H-equator);
function seaPosition(x,y){
 const crossed=y<0||y>H;
 return {x:wrapSea(x+(crossed?W/2:0)),y:y<0?-y:y>H?2*H-y:y,crossed}
}
let globe=true,longitude=0,tilt=0;
function globePoint(x,y){
 const lon=x/W*TAU-longitude,lat=latitude(clamp(y,0,H));
 const a=Math.cos(lat),b=Math.sin(lat),z=a*Math.cos(lon);
 return [a*Math.sin(lon),Math.sin(tilt)*z-Math.cos(tilt)*b,Math.sin(tilt)*b+Math.cos(tilt)*z]
}
function globePick(u,v){
 const d=1-u*u-v*v;
 if(d<0)return null;
 const z=Math.sqrt(d),lat=Math.asin(clamp(z*Math.sin(tilt)-v*Math.cos(tilt),-1,1));
 return [wrapSea((longitude+Math.atan2(u,z*Math.cos(tilt)+v*Math.sin(tilt)))*W/TAU),surveyY(lat)]
}
function drawGlobe(){
 const narrow=width<680&&height>490;
 const top=narrow?162:70,base=Math.max(1,Math.min(width-28,height-top-66)/2);
 const cx=width/2,cy=(height+top-54)/2,r=base*mapZoom;
 project={cx,cy,r};
 c.save();
 const bg=c.createRadialGradient(cx,cy,0,cx,cy,base*1.65);
 bg.addColorStop(0,'#195369');bg.addColorStop(1,'#041625');
 c.fillStyle=bg;c.fillRect(0,0,width,height);
 const rng=rand(659);
 for(let i=0;i<230;i++)oval(rng()*width,rng()*height,.8,.8,'#ffedbc49');
 c.beginPath();c.rect(0,top-5,width,height-top-46);c.clip();
 c.translate(cx,cy);c.scale(r,r);
 const circle=(radius,color,w)=>{
  c.beginPath();c.arc(0,0,radius,0,TAU);c.strokeStyle=color;c.lineWidth=w/r;c.stroke()
 };
 circle(1+6/r,'#cfab6977',1);
 circle(1,'#ffdb91',3);c.clip();
 c.fillStyle='#146180';c.fillRect(-1,-1,2,2);
 // Clip coastal polygons and ribbon segments against the visible hemisphere.
 function face(points){
  let a=points[points.length-1],started=false;
  function add(x,y){if(started)c.lineTo(x,y);else c.moveTo(x,y);started=true}
  for(const b of points){
   if((a[2]>=0)!==(b[2]>=0)){
    const t=a[2]/(a[2]-b[2]);
    add(a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]))
   }
   if(b[2]>=0)add(b[0],b[1]);
   a=b
  }
  if(started)c.closePath()
 }
 function parallel(y,color,w){
  c.beginPath();
  let front=false;
  for(let i=0;i<=240;i++){
   const [u,v,d]=globePoint(i*W/240,y);
   if(d>=0){if(front)c.lineTo(u,v);else c.moveTo(u,v)}
   front=d>=0
  }
  c.lineWidth=w/r;c.strokeStyle=color;c.stroke()
 }
 function band(lo,hi,color){
  c.beginPath();
  let a=globePoint(0,lo),b=globePoint(0,hi);
  for(let i=1;i<=240;i++){
   const p=globePoint(i*W/240,lo),q=globePoint(i*W/240,hi);
   face([a,p,q,b]);a=p;b=q
  }
  c.fillStyle=color;c.fill()
 }
 band(belts[0].high,belts[1].low,'#29636a');
 for(const {low,high} of belts){
  band(low,high,'#60f3d8');
  for(const y of [low,high])parallel(y,'#fff2ae',1.3)
 }
 for(let i=1;i<12;i++)parallel(surveyY(PI*(.5-i/12)),'#d1ffff45',.8);
 c.beginPath();
 for(let i=0;i<24;i++){
  let front=false;
  for(let j=0;j<=80;j++){
   const [u,v,d]=globePoint(i*W/24,j*H/80);
   if(d>=0){if(front)c.lineTo(u,v);else c.moveTo(u,v)}
   front=d>=0
  }
 }
 c.strokeStyle='#d1ffff45';c.lineWidth=.8/r;c.stroke();
 const ridges=[];
 for(const b of worlds){
  if(b.seamCopy)continue;
  const [x,y,d]=globePoint(b.x,b.y);
  if(d>=0)marks.push({b,u:cx+r*x,v:cy+r*y});
  const coast=b.points.map(([x,y])=>globePoint(b.x+x,b.y+y));
  if(b.type==='ridge'){ridges.push(coast);continue}
  c.beginPath();face(coast);
  c.strokeStyle='#092f44';c.lineWidth=3/r;c.stroke();
  c.strokeStyle='#ffe5a6';c.lineWidth=1.6/r;c.stroke();
  c.fillStyle=({snow:'#e3f6fb',desert:'#efb760',volcano:'#dc8155',sakura:'#f9b3ad',sky:'#c7dbe9'}[b.type]||'#9dc775');c.fill()
 }
 // Outline the continental coast once so overlapping peaks read as one landmass.
 for(const coast of ridges){
  c.beginPath();face(coast);
  c.strokeStyle='#552b2b';c.lineWidth=3/r;c.stroke();
  c.strokeStyle='#ffce85';c.lineWidth=1.7/r;c.stroke()
 }
 for(const coast of ridges){
  c.beginPath();face(coast);c.fillStyle='#bd5435';c.fill()
 }
 const shade=c.createRadialGradient(-.26,-.32,.08,0,0,1);
 shade.addColorStop(0,'#8bfffa26');shade.addColorStop(.72,'#00123108');
 shade.addColorStop(.96,'#00102d83');shade.addColorStop(1,'#61d6ec70');
 c.fillStyle=shade;c.fillRect(-1,-1,2,2);
 c.scale(1/r,1/r);c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
 function caption(name,x,y,color,size){
  c.font='bold '+size+'px Georgia';c.strokeStyle='#042339';c.lineWidth=3.5;
  c.strokeText(name,x,y);c.fillStyle=color;c.fillText(name,x,y)
 }
 const [px,py,pd]=globePoint(player.x,player.y);
 const size=clamp(base/17,10,16);
 const occupied=pd>=0?[[px*r,py*r,9,9]]:[];
 function place(text,x,y,color,font){
  c.font='bold '+font+'px Georgia';
  const w=c.measureText(text).width/2+3,h=font/2+2;
  if(Math.hypot(Math.abs(x)+w,Math.abs(y)+h)>r||occupied.some(([a,b,i,j])=>Math.abs(a-x)<i+w&&Math.abs(b-y)<j+h))return;
  caption(text,x,y,color,font);occupied.push([x,y,w,h]);return true
 }
 for(const [y,name] of [[equator,'The Gilded Run'],...belts.map(b=>[(b.low+b.high)/2,b.name])]){
  const [,v,d]=globePoint(longitude*W/TAU,y);
  if(d<.54||Math.abs(v*r)>base-9)continue;
  place(name,0,v*r,y===equator?'#ffda89':'#baffec',Math.min(size,Math.max(8,r*d*.09)))
 }
 for(const meridian of [0,W/2]){
  for(const row of [335,710]){
   const [u,v,d]=globePoint(meridian,row*unit);
   if(d>.56&&place('Rust Divide',u*r,v*r,'#ffd3a0',size))break
  }
 }
 for(const y of [250,775]){
  for(const x of [350,1050]){
   const delta=angleDelta(x/1400*TAU-longitude);
   if(Math.abs(delta)>PI*.52)continue;
   const [u,v,d]=globePoint((longitude+delta*.72)*W/TAU,y*unit);
   if(d>.35)place(regionAt(x*unit,y*unit),u*r,v*r,'#f8f3d6',size+2)
  }
 }
 if(mapZoom>1.45)for(const {b,u,v} of marks){
  if(b.type!=='ridge'&&u>0&&u<width&&v>top&&v<height-55)
   place(b.name,u-cx,v-cy+12,'#fff4d6',12)
 }
 if(pd>=0){oval(px*r,py*r,7,7,'#fff9db');oval(px*r,py*r,4.5,4.5,'#e2392c')}
 c.restore();
 c.fillStyle='#ffe2a0';c.font='bold 20px Georgia';c.fillText('The Four Seas',14,27,width-126);
 c.font='12px Arial';c.fillStyle='#ffebcb';c.fillText(typeof Play!=='undefined'&&Play.on?'Ring: settled · Dot: reached, tap to travel · ?: heard of':'Drag to spin · Tap to travel',14,47,width-126);
 if(height>480){
  c.save();c.textAlign='center';c.fillStyle='#a2ffe8';c.font='bold 12px Georgia';
  c.fillText('Stillwater Belts',cx,height-61);
  for(const side of [-1,1])stroke('#60f3d8',4,cx+side*57,height-65,cx+side*83,height-65);
  c.restore()
 }
}
