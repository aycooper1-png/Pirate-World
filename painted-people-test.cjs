// Geometry-only regression check. Visual review uses real CanvasTexture and WebGL.
const {buildSync}=require('esbuild'),assert=require('node:assert/strict');
const {outputFiles}=buildSync({
 stdin:{contents:"export {resident} from './waterfront.js'; export {character} from './voyager.js'",resolveDir:__dirname},
 bundle:true,platform:'node',write:false,format:'cjs'
});
const canvas=new Proxy({}, {get:()=>()=>({addColorStop(){}})});
const out={};
new Function('module','document','Path2D',outputFiles[0].text)(out,{createElement:()=>({getContext:()=>canvas})},class{});
const {resident,character}=out.exports;
class B{static paintedPeople=true}
const families=['human','dwarf','giant','slender','broad','reach','stride','plume','grove','moss','gem','reef'];
const outfits=['edo','roma','arctic','guild','pueblo','han','swahili'];
let maximum=0;
function verify(g){
 const m=g.children[0],a=m.geometry.attributes;
 assert(m.isSkinnedMesh);
 assert.equal(g.children.length,1);
 const n=a.position.count;
 maximum=Math.max(n,maximum);
 for(const attr of Object.values(a)){
  assert.equal(attr.count,n);
  assert(attr.array.every(Number.isFinite))
 }
 assert(m.geometry.index.array.every(index=>index<n));
 for(let j=0;j<n*4;j+=4){
  const w=a.skinWeight.array;
  assert(Math.abs(w[j]+w[j+1]+w[j+2]+w[j+3]-1)<1e-6)
 }
 assert(a.skinIndex.array.every(i=>i<m.skeleton.bones.length));
 for(let j=0;j<32;j++){
  const q=j*Math.PI/16,d=g.userData;
  if(d.trade==='captain')d.tick(q,true,q);
  else{
   d.gesture.value=j>=24?2.63:0;
   d.move(q,q,j>=24?0:.48)
  }
  g.updateMatrixWorld(true);m.skeleton.update();
  assert(m.skeleton.boneMatrices.every(Number.isFinite));
 }
 // A high-knee sprint must lead with the opposite hand. Verify the
 // whole stride because a contact pose alone can hide a phase error.
 const data=g.userData;
 if(data.trade==='captain'){
  const jointZ=name=>data.bones[name].matrixWorld.elements[14];
  const lead=name=>jointZ(name+'-')-jointZ(name+'+');
  let kh=0,kk=0,hh=0;
  for(let i=0;i<96;i++){
   const phase=i*Math.PI/48;
   data.move(phase/7.3,phase,.48);g.updateMatrixWorld(true);
   const k=lead('shin'),h=lead('hand');
   kh+=k*h;kk+=k*k;hh+=h*h
  }
  const correlation=kh/Math.sqrt(kk*hh);
  console.log('Opposite hand and knee lead',correlation.toFixed(3));
  assert(correlation<-.75,'Sprint arm timing '+correlation)
 }
 m.geometry.dispose();m.material.dispose()
}
verify(character(B,{}).group);
// Unflagged batches and specialized centaurs still use the legacy geometry.
// Stop at the first Batch operation, before any legacy rendering is needed.
const sentinel=new Error('legacy batch');
class Probe{
 static paintedPeople=false;
 constructor(){throw sentinel}
}
class Horse extends Probe{static paintedPeople=true}
class RealHorse extends Probe{static realPeople=true}
const town={id:0,culture:'edo',style:0};
assert.throws(()=>resident(Probe,0,town,'human'),e=>e===sentinel);
assert.throws(()=>resident(Horse,1,town,'centaur'),e=>e===sentinel);
assert.throws(()=>resident(RealHorse,1,town,'centaur'),e=>e===sentinel);
assert.throws(()=>character(Probe,require('three')),e=>e===sentinel);
for(const [j,kind] of families.entries())for(let k=0;k<3;k++){
 const b={id:j,culture:outfits[(j+k)%outfits.length],style:j,cold:j===3};
 const g=resident(B,j===0?k:k*2+1,b,kind,null,{kind:'town',x:23,z:35},['balanced','lite','ultra'][k]);
 verify(g)
}
console.log('Verified painted captain and',families.length*3,'residents. Max vertices:',maximum)
