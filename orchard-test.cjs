// Standalone geometry regression. Run with node orchard-test.cjs on Node 24.
const assert=require('node:assert/strict'),fs=require('node:fs');
const {growPainted}=require('./orchard.js');
global.rand=new Function(fs.readFileSync('seas.js','utf8').split('const islands=')[0]+';return rand')();
const tint=()=>({clone(){return this},lerp(){return this},multiplyScalar(){return this}});
function build(type,fine,style,variant){
 const B={p:[],bar(){this.extra+=40},part(){this.extra+=20},extra:0,push(x,y,z){this.p.push(x,y,z)}};
 growPainted(B,tint,type,style,fine,[0,0,0],1,variant);
 assert(B.p.every(Number.isFinite),type);
 assert.equal(B.p.length%9,0);
 if(type!=='thorn')assert(B.sprays.length>8,type);
 for(const [first,,uv] of B.sprays||[]){
  assert(first+6<=B.p.length/3);
  assert.equal(uv.length,12);
  assert(uv.every(n=>n>=0&&n<=1))
 }
 assert(!B.offsets,'Camera-aligned canopy returned');
 assert(B.p.length/9+B.extra<(fine?3300:450),type+' triangle budget');
 return B.p
}
for(const type of ['sakura','forest','pine','snow','marsh','savanna','town','cloudwood','cypress','sky','palm','canal','desert','thorn','gem','candy','bamboo']){
 for(const fine of [false,true])for(let style=0;style<5;style++){
  const p=build(type,fine,style,0);
  assert.deepEqual(p,build(type,fine,style,0));
  if(type==='sakura'||type==='forest')assert.notDeepEqual(p,build(type,fine,style,1))
 }
}
console.log('Painted botany passed for 17 families, 5 styles and both detail levels.')
