// Chart coordinates are independent of screen size. Each entry specifies
// name, centre, horizontal and vertical radii, and landscape.
const W=9400,H=6400, islands=[
['Coconut Cay',6460,1650,279,209,'palm'],['Copperlight',7210,1420,250,208,'town'],
['Fennel Rock',5930,2080,169,122,'pine'],['Mothwing',5590,1200,298,189,'forest'],
['Starling',6290,770,197,134,'town'],['Briarhook',7560,580,440,240,'forest'],
['Goldfin Reef',8480,1000,269,250,'palm'],['Oyster Keys',8040,1730,142,130,'palm'],
['Bluebell',8700,2140,244,170,'town'],['Bell Buoy',6770,2220,146,111,'palm'],
['Wolfsnow',770,590,350,220,'snow'],['Whitegate',1940,600,305,170,'snow'],
['Larch Sound',1270,1400,531,247,'pine'],['Northwatch',2890,1010,307,250,'town'],
['Cold Lantern',3850,670,155,116,'snow'],['Frostglass',3570,1800,313,232,'snow'],
['Rosewood',2310,2080,300,258,'forest'],['Foxglove',690,2200,277,156,'pine'],
['Ashwake',520,2920,169,142,'volcano'],['Fire Opal',1120,3120,184,194,'desert'],
['The Thimble',1440,2750,98,96,'town'],['Basilisk',1800,3500,219,152,'forest'],
['Torch Isles',2210,2980,265,200,'volcano'],['Siltwater',2840,3480,187,151,'canal'],
['Rose Crown',3110,2800,219,140,'town'],['Black Kettle',3650,3320,195,172,'volcano'],
['Keel Key',5340,3110,125,110,'palm'],['Needle Bay',5760,3490,177,142,'cactus'],
['Oldgrowth',6050,2850,182,150,'forest'],['Crown of Ice',6440,3540,204,180,'snow'],
['Sunspill',6940,2960,350,276,'desert'],['Gullstep',7540,3490,159,145,'pine'],
['Bellwater',7960,2950,221,207,'canal'],['Saltspire',8530,3430,210,171,'town'],
['Horseshoe',8960,2800,179,153,'cactus'],['Ravenport',1130,4470,431,282,'town'],
['Sablewood',2170,4780,311,248,'pine'],['Glimmer',3210,4290,170,156,'palm'],
['Jawbone',3690,5250,323,271,'cactus'],['Fern Hollow',2730,5730,319,210,'forest'],
['Dusk Atoll',1020,5580,398,316,'volcano'],['Pearl Bank',5540,4530,279,183,'palm'],
['Plover',6500,4730,300,260,'pine'],['Honeycomb',7470,4400,311,199,'desert'],
['Kestrel',8450,4630,229,211,'town'],['Windlass',8690,5580,280,322,'forest'],
['Emberglass',7530,5590,385,238,'volcano'],['Mirage',5990,5670,380,250,'desert']
];
const regionAt=(x,y)=>Math.abs(y-3200)<680?'The Gilded Run':(y<3200?(x<4700?'Boreal Sea':'Dawn Sea'):(x<4700?'Dusk Sea':'Marigold Sea'));
// Breaks in the divide form a set of navigable straits.
for(const s of [[4530,550,430,820],[4680,1780,375,665],[4300,2700,240,285],[4980,2720,236,267],[4700,3190,155,132],[4230,3700,253,245],[4990,3740,242,234],[4630,4580,353,595],[4750,5860,461,840]])
  islands.push(['The Rust Divide',...s,'ridge']);
const PI=Math.PI,TAU=2*PI,rand=seed=>()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const worlds=islands.map(([name,x,y,w,h,type],id)=>{
 const r=rand(id*1891+91), phases=[r()*6,r()*6,r()*6],points=[];
 for(let i=0;i<100;i++){
  const a=i*TAU/100, d=.92+.105*Math.sin(3*a+phases[0])+.07*Math.sin(5*a+phases[1])+.04*Math.cos(11*a+phases[2])+r()*.055;
  points.push([w*d*Math.cos(a),h*d*Math.sin(a)]);
 }
 const path=new Path2D();points.forEach(p=>path.lineTo(...p));path.closePath();
 return {name,x,y,w,h,type,id,path,points};
});
const hit=document.createElement('canvas').getContext('2d');
function islandAt(x,y){return worlds.find(b=>Math.abs(x-b.x)<1.25*b.w&&Math.abs(y-b.y)<1.25*b.h&&hit.isPointInPath(b.path,x-b.x,y-b.y))}
// Paint visible islands once, retaining only a small neighbourhood.
const cache=new Map();
function paint(b){
 if(cache.has(b))return cache.get(b);
 const {w,h,type,path:p}=b,r=rand(139+b.id*973);
 const img=document.createElement('canvas'),scale=Math.min(1.4,1340/(2.48*Math.max(w,h)+166));
 img.width=Math.ceil((w*2.48+166)*scale);img.height=Math.ceil((h*2.48+166)*scale);
 const c=img.getContext('2d');c.translate(img.width/2,img.height/2);c.scale(scale,scale);
 const dot=(x,y,a,k,col)=>{c.beginPath();c.ellipse(x,y,a,k,0,0,TAU);c.fillStyle=col;c.fill()};
 function shape(col,...q){c.beginPath();for(let i=0;i<q.length;i+=2)c.lineTo(q[i],q[i+1]);c.closePath();c.fillStyle=col;c.fill()}
 function line(col,width,...q){c.beginPath();for(let i=0;i<q.length;i+=2)c.lineTo(q[i],q[i+1]);c.lineWidth=width;c.strokeStyle=col;c.stroke()}
 function edge(color,t){c.lineWidth=t;c.strokeStyle=color;c.stroke(p)}
 const ice=type==='snow', dry=['desert','cactus'].includes(type),rock=type==='ridge'||type==='volcano',city=['town','canal'].includes(type);
 c.lineJoin=c.lineCap='round';
 edge('#30dad535',110);edge('#42e5d945',84);edge('#5ef6d984',58);edge('#86f4dcb8',36);
 c.setLineDash([8,6,25,4,3,7]);edge('#effff390',43);c.setLineDash([]);edge('#6aded2',34);
 edge('#ffffec',13);edge('#ac6d37',5);c.fillStyle=ice?'#d3faff':rock?'#dd8a51':'#ffe5a1';c.fill(p);
 c.save();c.clip(p);
 const colors=ice?['#b8dfed','#f8ffff']:dry?['#d98944','#ffcf6e']:rock?['#863e38','#cc6440']:type==='forest'?['#217455','#78b34c']:['#60a542','#b4d952'];
 const g=c.createLinearGradient(0,-h,0,h);g.addColorStop(0,colors[1]);g.addColorStop(1,colors[0]);c.fillStyle=g;c.fill(p);
 const rim=Math.min(1,w/190);
 if(!rock){edge(ice?'#8fbed1':dry?'#ebb15c':'#55933a',66*rim);edge(ice?'#d8f4f4':'#d59547',53*rim);edge(ice?'#e6faff':'#ffdb86',48*rim);edge(ice?'white':'#ffecaf',28*rim)}
 for(let n=0;n<w*h/54;n++){let x=(r()-.5)*w*2.3,y=(r()-.5)*h*2.3;dot(x,y,r()*3+.5,r()+.6,r()<.5?'#fff9b650':'#754b2527')}
 if(city||type==='palm'){
  for(let n=0;n<3;n++){let a=n*2.1+.55;for(let t of [14,10]){c.strokeStyle=t===14?'#98712e69':'#f4cd80';c.lineWidth=t;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(w*.37*Math.cos(a+.8),h*.47*Math.sin(a+.8),w*.92*Math.cos(a),h*.92*Math.sin(a));c.stroke()}}
 }
 if(type==='canal'||type==='desert'){
  for(let j of (dry?[0]:[-1,1]))for(let t of [24,18,11]){c.strokeStyle=t===24?'#fff0ba':t===18?'#368eaa':'#46cfd5';c.lineWidth=t;c.beginPath();c.moveTo(w*j*.42,-h*.78);c.bezierCurveTo(w*(.46*j-.45),-h*.12,w*(.39*j+.35),h*.2,w*.41*j,h*.78);c.stroke()}
 }
 c.restore();
 const shadow=()=>dot(5,1,15,6,'#30221643');
 function palm(){
  shadow();line('#613824',5,0,0,-4,-14,0,-30);line('#e8ad59',2,-1,-2,-5,-15,-1,-30);
  c.translate(0,-29);
  for(let i=0;i<7;i++){c.rotate(.897);shape('#145b42',0,0,6,-9,15,-9,22,-1,13,-4,11,-2,8,-5,4,-2);shape(i%2?'#69b83c':'#94cf47',0,0,6,-10,15,-10,22,-1,13,-7,6,-6)}
  dot(1,1,4,3,'#b46823')
 }
 function tree(){
  shadow();
  if(ice||type==='pine'){
   line('#603921',5,0,0,0,-11);
   for(let i=0;i<3;i++){let y=-4-i*10,a=15-i*3;shape('#195747',-a,y,0,y-25,a,y);shape(ice?'#e4ffff':'#459d55',-a,y-3,0,y-25,a*.5,y-10,0,y-6,-3,y-10)}
  }else if(type==='cactus'){
   line('#12634c',8,0,0,0,-35);line('#268450',6,-10,-24,-10,-14,10,-14,10,-28);line('#8aca57',2,-2,-2,-2,-33);dot(0,-38,4,3,'#fb5352')
  }else{
   line('#643c29',6,0,0,0,-13);dot(1,-18,19,16,'#175b37');dot(-3,-23,16,14,'#278947');dot(-7,-28,11,8,'#78bd3a');dot(9,-21,7,7,'#3e9d39');dot(-10,-30,5,3,'#abd957')
  }
 }
 function house(){
  shadow();shape('#fce4a6',-14,-20,14,-20,14,0,-14,0);c.fillStyle='#91502e';c.fillRect(-5,-12,7,12);c.fillStyle='#38737a';c.fillRect(5,-14,5,7);
  shape('#893824',-18,-15,-8,-33,10,-33,19,-15);shape('#d65330',-19,-18,-9,-35,10,-35,18,-18);line('#ff9950',3,-10,-34,10,-34);line('#fff3ce',2,-16,-19,15,-19)
 }
 function peak(){
  shadow();shape('#623c39',-34,0,-11,-55,10,-58,36,0);shape(rock?'#b65333':'#627589',-34,-2,-11,-55,3,-50,-3,-14,-15,-4);
  shape(rock?'#e47d3c':'#889bad',-34,-2,-11,-55,-5,-55,-18,-18);
  shape(rock?'#fbba5a':'#fff',-19,-36,-11,-56,10,-58,20,-35,5,-41,1,-32,-6,-42);
  if(type==='volcano'){dot(0,-55,11,4,'#ff6130');line('#ff9e25',3,1,-52,6,-35,0,-24,4,-13)}
 }
 function beacon(){
  shadow();c.fillStyle='#fff2cf';c.fillRect(-10,-44,20,44);c.fillStyle='#ce4730';c.fillRect(-10,-22,20,10);c.fillStyle='#173c49';c.fillRect(-12,-52,24,10);c.fillStyle='#ffe380';c.fillRect(-7,-51,14,7);
  shape('#b73623',-16,-52,0,-67,16,-52);line('#573b21',2,0,-60,0,-82);shape('#ff5631',0,-82,22,-78,0,-72)
 }
 const objects=[],spread=(x,y)=>objects.every(o=>(o.x-x)**2+(o.y-y)**2>900);
 if(!rock&&!dry&&!ice)objects.push({x:0,y:-25,k:1.28,draw:beacon});
 if(rock||ice)objects.push({x:0,y:-12,k:Math.min(3,w/65),draw:peak});
 if(type==='canal'){
  objects.length=0;
  for(let i=0;i<3;i++){
   dot(0,-i*17,57-i*14,28-i*5,'#bd7043');dot(0,-i*17-6,57-i*14,28-i*5,'#fff1bc');dot(0,-i*17-8,51-i*14,24-i*5,'#54cce1')
  }
  for(let j=-1;j<=1;j++){line('#bfffff',4,j*12,-40,j*17,-58,j*27,-66,j*35,-58)}
 }
 for(let i=0;i<w*h/(rock?1150:430);i++){
  const x=(r()-.5)*w*2,y=(r()-.5)*h*2;
  if((type==='canal'&&Math.hypot(x,y)<77)||!c.isPointInPath(p,img.width/2+x*scale*1.23,img.height/2+y*scale*1.23)||!spread(x,y)||(!b.id&&Math.hypot(x,y-58)<51))continue;
  let draw=rock?peak:city&&r()<.57?house:type==='palm'||type==='desert'?(r()<.22?house:palm):ice&&r()<.23?peak:tree;
  if(type==='desert'&&r()<.7)continue;
  objects.push({x,y,k:(.62+r()*.59)*(rock?1.35:1),draw});
 }
 for(const o of objects.sort((a,b)=>a.y-b.y)){c.save();c.translate(o.x,o.y);c.scale(o.k,o.k);o.draw();c.restore()}
 const tile={img,w:img.width/scale,h:img.height/scale};
 if(cache.size>=14)cache.delete(cache.keys().next().value);
 cache.set(b,tile);return tile;
}
