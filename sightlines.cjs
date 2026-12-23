// Compare the field-guide viewpoint with each animated formation. This
// checks terrain and camera frusta, not foreground models or art direction.
// Requires the esbuild and three versions used by build.sh.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=file=>fs.readFileSync(__dirname+'/'+file,'utf8');
class Path2D{lineTo(){} closePath(){}}
const survey=read('seas.js')+'\n'+read('discoveries.js');
Object.assign(global,new Function('Path2D',survey+';return {worlds,discovery,coastDistance,rand,riverX,islandAt,planRoads,roadDistance,quay,climateAt}')(Path2D));
global.window={};
const code=read('scenery.js')+'\nwindow.test={Batch,elevation,groundAt,pageant};';
const built=require('esbuild').buildSync({stdin:{contents:code,resolveDir:__dirname},bundle:true,external:['three'],write:false,format:'cjs',platform:'node'}).outputFiles[0].text;
new Function('require',built)(require);
const {Batch,elevation,groundAt,pageant}=window.test;
const T=require("three");
const voyage=read('voyage.js');
const viewpoint=new Function('b','s','let yaw,pitch,dir;'+voyage.slice(voyage.indexOf('function lookout'),voyage.indexOf('function chapter'))+';faceWonder(b);return [...lookout(b,s),yaw,pitch]');
const rows=[];
for(const b of worlds.filter(b=>b.culture)){
 planRoads(b);
 const d=discovery(b),s=d.site;
 const [gx,gz,yaw,pitch]=viewpoint(b,s),y=groundAt(b,gx,gz);
 assert.equal(islandAt(gx,gz),b,b.name+' landing');
 assert.ok(Math.hypot(gx-b.x-s.x,gz-b.y-s.z)<=152,b.name+' recording radius');
 const cx=gx-Math.sin(yaw)*25*Math.cos(pitch),cz=gz+Math.cos(yaw)*25*Math.cos(pitch);
 const cy=Math.max(y+5.5+Math.sin(pitch)*25,2+groundAt(islandAt(cx,cz),cx,cz));
 const camera=new T.PerspectiveCamera(61,1.44,.34,6500);
 camera.position.set(cx,cy,cz);
 camera.lookAt(gx,y+9.825,gz);
 camera.updateMatrixWorld();
 const scene=new T.Scene(),update=pageant(scene,Batch,elevation);
 let wide=0,phone=0;
 for(let j=0;j<48;j++){
  update(j*.5,b,gx,gz);
  let best=Infinity;
  for(const g of scene.children){
   const p=g.position.clone().project(camera);
   if(Math.abs(p.y)>.94||Math.abs(p.z)>1||Math.abs(p.x)>.95)continue;
   let clear=true;
   for(let k=1;k<20;k++){
    const a=cx+(g.position.x-cx)*k/20,c=cz+(g.position.z-cz)*k/20;
    if(cy+(g.position.y-cy)*k/20<elevation(b,a-b.x,c-b.y)){clear=false;break}
   }
   if(clear)best=Math.min(best,Math.abs(p.x))
  }
  if(best<=.95)wide++;
  if(best*1.44*844/390<=.95)phone++
 }
 rows.push({id:b.id,island:b.name,animal:d.animal,form:d.formation,n:scene.children.length,weather:b.weather,site:s.name,note:d.note,stops:d.route.length,wide,phone,port:!!b.port?.x});
 update(0,null,0,0)
}
if(process.argv.includes('--json'))console.log(JSON.stringify(rows));
else console.log('Sightlines checked on',rows.length,'islands. Minimum visible samples of 48 in landscape and portrait',Math.min(...rows.map(r=>r.wide)),Math.min(...rows.map(r=>r.phone)));
assert.equal(rows.length,119);
for(const r of rows){
 assert.ok(r.wide>=40&&r.phone>=30,r.island+' encounter spends too long outside the frame')
}
