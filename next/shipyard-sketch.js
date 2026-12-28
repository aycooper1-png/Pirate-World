'use strict';
const catalog={
 Hull:[['Coastal sloop',0,'A narrow hull for close harbours.'],['Wide trade hull',44,'Adds a broad waist and a deeper cargo deck.']],
 Sails:[['Cream gaff',0,'One main sail and a small jib.'],['Twin teal sails',28,'A second mast and two wider sails.']],
 Cannons:[['One deck pair',0,'One bronze gun on each side.'],['Three-gun battery',34,'Three guns and red ports on each side.']],
 Rudder:[['Straight rudder',0,'A narrow timber blade beneath the stern.'],['Fan rudder',21,'A broad brass-ribbed blade behind the stern.']],
 Figurehead:[['Carved gull',0,'A pale wooden gull at the bow.'],['Brass lantern',15,'A brass cage around a warm lamp at the bow.']],
 Colours:[['Cedar and ink',0,'Warm planks with an ink-blue stripe.'],['Wine and cream',0,'Wine-red planks and a pale rail.']],
 Flag:[['Compass',0,'A pale compass diamond on teal cloth.'],['Chevron',0,'Ivory chevrons on a red field.']]
};
const keys=Object.keys(catalog),$=id=>document.getElementById(id),canvas=$('ship'),ctx=canvas.getContext('2d');
let installed=Object.fromEntries(keys.map(k=>[k,0])),preview={...installed},owned={},wallet=125;
let selected='Hull',angle=.76,compare=false,status='';
const portColors={Copperlight:['#79a4a7','#577d79'], 'Nacre Key':['#6bb5b3','#4f947d'], Ravenport:['#8aa4ad','#566e82']};
const amount=()=>keys.reduce((sum,k)=>sum+(preview[k]!==installed[k]&&!owned[k+':'+preview[k]]?catalog[k][preview[k]][1]:0),0);
const edited=()=>keys.some(k=>preview[k]!==installed[k]);
function update(){
 const cost=amount();
 $('wallet').textContent=wallet;$('cost').textContent=cost;$('remaining').textContent=wallet>=cost?wallet-cost:'Insufficient coins';
 $('apply').disabled=!edited()||cost>wallet;
 $('undo').disabled=!edited();
 $('compare').setAttribute('aria-pressed',String(compare));
 $('compare').textContent=compare?'Show preview':'Compare current';
 $('part-name').textContent=selected;
 $('description').textContent=catalog[selected][preview[selected]][2];
 $('message').textContent=status||(cost>wallet?'Choose fewer changes to fit this budget.':'Changes are previewed until you fit them.');
 for(const node of $('parts').children)node.setAttribute('aria-pressed',String(node.textContent===selected));
 for(const [i,node] of [...$('options').children].entries())node.setAttribute('aria-pressed',String(i===preview[selected]));
 draw()
}
function display(key){
 selected=key;
 $('options').replaceChildren(...catalog[key].map(([name,price],i)=>{
  const button=document.createElement('button'),small=document.createElement('small');
  button.type='button';button.className='option';button.textContent=name;
  small.textContent=owned[key+':'+i]?'Owned':price?price+' coins':'Included';button.append(small);
  button.addEventListener('click',()=>{preview[key]=i;compare=false;status='';update()});
  return button
 }));
 update()
}
for(const key of keys){
 const button=document.createElement('button');button.type='button';button.textContent=key;
 button.addEventListener('click',()=>display(key));$('parts').append(button)
}
$('apply').addEventListener('click',()=>{
 const cost=amount();
 if(!edited()||cost>wallet)return;
 for(const k of keys)if(preview[k]!==installed[k])owned[k+':'+preview[k]]=true;
 wallet-=cost;installed={...preview};compare=false;status='Fitted at '+$('port').value+'.';display(selected)
});
$('undo').addEventListener('click',()=>{preview={...installed};compare=false;status='Preview reset.';update()});
$('compare').addEventListener('click',()=>{compare=!compare;update()});
$('turn').addEventListener('click',()=>{angle+=.78;draw()});
$('port').addEventListener('change',()=>{status='';update()});
let drag=null;
canvas.addEventListener('pointerdown',e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(drag===null)return;angle+=(e.clientX-drag)*.012;drag=e.clientX;draw()});
canvas.addEventListener('lostpointercapture',()=>{drag=null});
new ResizeObserver(draw).observe(canvas);

function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const ratio=Math.min(devicePixelRatio||1,2);
 if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
 ctx.setTransform(ratio,0,0,ratio,0,0);
 const camera=Math.cos(angle),side=Math.sin(angle),scale=Math.min(w/267,h/183);
 const x0=w*.50,y0=h*.64;
 function project([x,y,z]){
  const depth=x*side+z*camera;
  return [x0+(x*camera-z*side)*scale,y0+(-y+depth*.36)*scale,depth]
 }
 function polygon(p,color,edge){
  ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(const q of p.slice(1))ctx.lineTo(q[0],q[1]);
  ctx.closePath();ctx.fillStyle=color;ctx.fill();
  if(edge){ctx.strokeStyle=edge;ctx.lineWidth=.65;ctx.stroke()}
 }
 const colours=portColors[$('port').value],sky=ctx.createLinearGradient(0,0,0,h);
 sky.addColorStop(0,'#c7aa84');sky.addColorStop(.42,'#ead0a2');sky.addColorStop(.44,colours[0]);sky.addColorStop(1,'#234b54');
 ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
 polygon([[0,h*.41],[w*.09,h*.35],[w*.17,h*.39],[w*.28,h*.27],[w*.40,h*.40],[w*.54,h*.32],[w*.72,h*.40],[w*.9,h*.31],[w,h*.35],[w,h*.45],[0,h*.45]],colours[1]);
 for(let i=0;i<37;i++){
  const y=h*(.46+i*.015),x=w*((i*43%101)/100);
  ctx.fillStyle=i%4?'#b5d0bc37':'#e3d8b665';ctx.fillRect(x,y,(15+(i*21%50))*scale,.65);
 }
 const hull=compare?installed:preview,wide=hull.Hull===1,palette=hull.Colours===1;
 const faces=[];
 const face=(v,fill,edge)=>{const p=v.map(project);faces.push({p,fill,edge,z:p.reduce((d,v)=>d+v[2],0)/p.length})};
 function bar(a,b,r,color){
  const [x,y,z]=a,[u,v,t]=b;
  const width=Math.abs(x-u)>Math.abs(z-t)?[0,0,r]:[r,0,0];
  face([[x-width[0],y,z-width[2]],[x+width[0],y,z+width[2]],[u+width[0],v,t+width[2]],[u-width[0],v,t-width[2]]],color);
  face([[x,y-r,z],[x,y+r,z],[u,v+r,t],[u,v-r,t]],color);
 }
 const stations=(wide?[[-75,0],[-55,23],[-28,32],[18,32],[51,24],[72,3]]:[[-62,0],[-44,15],[-25,23],[17,23],[40,16],[60,2]]);
 const plank=palette?['#8a444c','#a55d58','#5e2c35']:['#875541','#a7724a','#513b39'];
 const stripe=palette?'#e0b795':'#2d4d61';
 for(const sign of [-1,1]){
  for(let i=0;i<stations.length-1;i++){
   const [u,s]=stations[i],[v,t]=stations[i+1],w1=s*sign,w2=t*sign;
   face([[u,8,w1*.85],[v,8,w2*.85],[v,-11,w2*.54],[u,-11,w1*.54]],plank[2],'#192a2a66');
   for(let level=0;level<3;level++){
    const y=8+level*4.4;
    face([[u,y,w1*(.85+level*.048)],[v,y,w2*(.85+level*.048)],[v,y+4.4,w2*(.9+level*.047)],[u,y+4.4,w1*(.9+level*.047)]],level===2?stripe:plank[level],'#362e29');
   }
   bar([u,22,w1],[v,22,w2],.85,'#d9b181');
  }
 }
 const deck=stations.map(([x,z])=>[x,21.45,z]).concat(stations.slice().reverse().map(([x,z])=>[x,21.45,-z]));
 face(deck,palette?'#b98264':'#ba8c61','#d5a878');
 for(let i=-16;i<=16;i+=4)bar([-50,21.6,i],[49,21.6,i],.19,'#93664b');
 const stern=stations[0][0],bow=stations.at(-1)[0];
 if(hull.Rudder){
  face([[stern+3,10,0],[stern-8,9,0],[stern-19,-3,0],[stern-15,-16,0],[stern+1,-12,0]],'#647c75','#d09d6e');
  for(let i=0;i<3;i++)bar([stern+1,2,0],[stern-15,-3-i*4,0],.50,'#cc9c62')
 }else face([[stern+3,13,0],[stern-4,12,0],[stern-8,-11,0],[stern-1,-12,0]],'#84523e','#d3a774');
 const guns=hull.Cannons?[-21,0,21]:[3];
 for(const x of guns)for(const sign of [-1,1]){
  const z=(wide?31:22)*sign;
  face([[x-5,15,z],[x+5,15,z],[x+5,10,z*.95],[x-5,10,z*.95]],hull.Cannons?'#a94b40':'#473b35','#dca178');
  bar([x-2,20,z*.71],[x-3,23,z*1.2],hull.Cannons?1.6:1.45,hull.Cannons?'#473d3b':'#aa7c54');
 }
 const masts=hull.Sails?[[-23,92],[17,106]]:[[1,107]];
 for(const [x,y] of masts){
  bar([x,20,0],[x,y,0],1.4,'#694938');
  bar([x+17,y-13,-2],[x-32,y-22,0],.75,'#77513c');
  const sail=hull.Sails?['#94c4b3','#6caa9a','#4d887c']:['#f0dcb5','#e3c99f','#ccae8c'];
  const top=[x+17,y-14,-2],topRear=[x-32,y-22,0],mid=[x-23,y-47,10],belly=[x+8,y-45,12],foot=[x+9,36,0],rear=[x-35,39,0];
  face([top,topRear,mid,belly],sail[0],'#a78f69');
  face([mid,belly,foot,rear],sail[1],'#a78f69');
  face([belly,top,foot],sail[2]);
 }
 const [fx,fy]=masts.at(-1),fg=hull.Flag?'#a64143':'#1f575c';
 face([[fx,fy,0],[fx-24,fy+1,1],[fx-25,fy-13,1],[fx,fy-12,0]],fg,'#e6b281');
 const cloth=(x,y)=>[fx+x,fy+y,-x/24];
 const flagMark=hull.Flag?
  [cloth(-4,-3),cloth(-12,-6),cloth(-20,-3),cloth(-20,-5),cloth(-12,-9),cloth(-4,-5)]:
  [cloth(-11,-2),cloth(-16,-5),cloth(-11,-10),cloth(-6,-5)];
 bar([bow-6,24,0],[bow+14,29,0],1.15,'#af8059');
 if(hull.Figurehead){
  face([[bow+3,28,0],[bow+12,29,0],[bow+10,36,0],[bow+4,35,0]],'#ffd378','#ad713d');
  bar([bow+3,29,0],[bow+4,36,0],.55,'#a45b37');bar([bow+10,28,0],[bow+10,36,0],.55,'#a45b37')
 }else {
  face([[bow+2,28,0],[bow+13,31,0],[bow+7,34,0]],'#e7cd9e');
  face([[bow+8,32,0],[bow-5,34,10],[bow+4,30,2]],'#f0dfbc');
  face([[bow+8,32,0],[bow-5,34,-10],[bow+4,30,-2]],'#e2d0aa');
 }
 faces.sort((a,b)=>a.z-b.z).forEach(f=>polygon(f.p,f.fill,f.edge));
 polygon(flagMark.map(project),'#f7e2b7');
}
display(selected);
