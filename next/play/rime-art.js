import * as T from 'three';

// Long, low lenses of blue ice, with broad stern runners. The center ridge
// suggests the captain crouching into the glide rather than riding a vehicle.
const shape=[
 // z, half span, keel height, shoulder height, central ridge
 [-4.6,.76,.58,.81,1.02],[-3.9,1.69,.32,.94,1.47],[-2.4,2.06,.24,1.12,1.67],
 [-.55,2.05,.25,1.18,2.39],[1.21,1.68,.31,1.26,2.07],[2.7,1.18,.46,1.36,1.71],
 [4.42,.18,.79,1.72,1.93]
];
function ring([z,w,y,h,m]){
 return [[-w*.72,y,z],[w*.72,y,z],[w,h*.84,z],[w*.47,h,z],[0,m,z],[-w*.47,h,z],[-w,h*.84,z]];
}
function hull(){
 const rings=shape.map(ring),points=[],colors=[];
 const shades=['#35658c','#68a5ca','#a2dff0','#b6eeff','#87c5de','#64a6c5','#35658c'].map(c=>new T.Color(c));
 function tri(a,b,c,color){points.push(...a,...b,...c);for(let i=0;i<3;i++)colors.push(color.r,color.g,color.b)}
 for(let i=1;i<rings.length;i++){
  const prev=rings[i-1],cur=rings[i];
  for(let j=0;j<prev.length;j++){
   const k=(j+1)%prev.length,col=shades[j];
   tri(prev[j],prev[k],cur[k],col);
   tri(prev[j],cur[k],cur[j],col)
  }
 }
 for(const cap of [rings[0],rings.at(-1)]){
  const center=[0,.88,cap[0][2]];
  for(let j=0;j<cap.length;j++)tri(center,cap[j],cap[(j+1)%cap.length],shades[(j+1)%shades.length])
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return {g,rings};
}
export function rimeBody(){
 const group=new T.Group(),{g,rings}=hull();
 const shell=new T.Mesh(g,new T.MeshPhongMaterial({
  vertexColors:true,emissive:'#17344b',shininess:46,flatShading:true,transparent:true,
  opacity:.88,depthWrite:false,side:T.DoubleSide
 }));
 shell.renderOrder=3;
 const seams=[];
 for(const i of [1,2,4,5]){
  for(const pair of [[6,5],[5,4],[4,3],[3,2]]){
   const a=rings[i][pair[0]],b=rings[i][pair[1]];
   seams.push(a[0],a[1]+.035,a[2],b[0],b[1]+.035,b[2])
  }
 }
 for(const side of [-1,1]){
  const x=side*1.52;
  seams.push(x,.5,-3.85,x,.5,-.55,x,.5,-.55,side*.8,.62,2.81)
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(seams,3));
 const cracks=new T.LineSegments(geometry,new T.LineBasicMaterial({color:'#deffff',transparent:true,opacity:.8,depthWrite:false}));
 cracks.renderOrder=4;
 group.add(shell,cracks);
 return {group,rime:true}
}
