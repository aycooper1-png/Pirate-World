// Indexed mesh builder. Keep the paint seam separate from the smooth surface:
// a cloth dye change should not put a crease in the underlying garment.
import {wearFolds} from '../play/folds.mjs';
import {Color,BufferGeometry,Float32BufferAttribute,DoubleSide,MeshLambertMaterial} from 'three';
const finishes=['cloth','skin','metal','leather','hair','eye','ink','silk','suede','face'];
export function atelier(){
 const p=[],c=[],n=[],indices=[],uv=[],kinds=[],bones=[],next=[],paint=new Map(),points=new Map();
 let kind=0,bone='';
 const part=(name,joint='')=>{kind=Math.max(0,finishes.indexOf(name));bone=joint};
 function vert(v,paintColor){
  let tint=paintColor;
  if(!tint.isColor){
   if(!paint.has(tint))paint.set(tint,new Color(tint));
   tint=paint.get(tint)
  }
  const x=v[0],y=v[1],z=v[2],u=v[3]??0,w=v[4]??0;
  const key=Math.imul(Math.round(x*100000),73856093)^Math.imul(Math.round(y*100000),19349663)^Math.imul(Math.round(z*100000),83492791);
  const head=points.get(key)??-1;
  for(let i=head;i>=0;i=next[i]){
   const j=i*3;
   if(kinds[i]===kind&&bones[i]===bone&&c[j]===tint.r&&c[j+1]===tint.g&&c[j+2]===tint.b&&
     uv[i*2]===u&&uv[i*2+1]===w&&Math.abs(x-p[j])+Math.abs(y-p[j+1])+Math.abs(z-p[j+2])<.00001)return i
  }
  const i=p.length/3;
  points.set(key,i);next.push(head);
  p.push(x,y,z);c.push(tint.r,tint.g,tint.b);uv.push(u,w);kinds.push(kind);bones.push(bone);
  return i
 }
 const tri=(a,b,d,col)=>{
  const [x,y,z]=Array.isArray(col)?col:[col,col,col];
  indices.push(vert(a,x),vert(b,y),vert(d,z))
 };
 const quad=(a,b,d,e,col)=>{
  if(Array.isArray(col)){tri(a,b,d,col);tri(a,d,e,[col[0],col[2],col[3]])}
  else{tri(a,b,d,col);tri(a,d,e,col)}
 };
 function finish(){
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  g.setAttribute('color',new Float32BufferAttribute(c,3));
  g.setAttribute('uv',new Float32BufferAttribute(uv,2));
  g.setAttribute('finishId',new Float32BufferAttribute(kinds,1));
  g.setIndex(indices);g.computeVertexNormals();
  const arr=g.attributes.normal.array;
  for(const head of points.values())for(let i=head;i>=0;i=next[i]){
   const j=3*i;let a=0,b=0,d=0;
   for(let other=head;other>=0;other=next[other]){
    const k=3*other;
    if(bones[i]!==bones[other]||Math.abs(p[j]-p[k])+Math.abs(p[j+1]-p[k+1])+Math.abs(p[j+2]-p[k+2])>.00002)continue;
    if(arr[j]*arr[k]+arr[j+1]*arr[k+1]+arr[j+2]*arr[k+2]<.48)continue;
    a+=arr[k];b+=arr[k+1];d+=arr[k+2]
   }
   const l=1/(Math.hypot(a,b,d)||1);
   n[j]=a*l;n[j+1]=b*l;n[j+2]=d*l
  }
  arr.set(n);g.userData.bones=bones;
  return g
 }
 return {part,tri,quad,finish}
}

export function enamel(map){
 const mat=new MeshLambertMaterial({side:DoubleSide,vertexColors:true});
 mat.userData.lids={value:0};mat.userData.portrait={value:map};
 mat.addEventListener('dispose',()=>map.dispose());
 mat.customProgramCacheKey=()=>'oils-3';
 mat.onBeforeCompile=s=>{
  s.uniforms.portrait=mat.userData.portrait;
  s.uniforms.lids=mat.userData.lids;
  const data='#define PHOTO\n'+'varying float finishIdV; varying vec2 chart; varying vec3 restPoint;\n';
  s.vertexShader=data+'attribute float finishId;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   finishIdV=finishId; chart=uv; restPoint=position;`);
  s.fragmentShader=data+'uniform sampler2D portrait; uniform float lids;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    float k=finishIdV;
    if(k>8.5){
     vec2 f=vec2(chart.x,chart.y*.5+.5);
     // Retain drawn features where the whole head is only 15-30 pixels.
     float small=smoothstep(.014,.049,length(fwidth(chart)));
     vec3 paint=texture2D(portrait,f,-.95*small).rgb;
     if(lids>.001)paint=mix(paint,texture2D(portrait,f-vec2(0.,.5),-.95*small).rgb,smoothstep(.06,.88,lids));
     vec2 eyes=vec2(abs(chart.x-.5)-.155,chart.y-.48);
     float socket=length(eyes*vec2(8.,13.));
     float offset=abs(chart.x-.5);
     vec2 smile=vec2(offset*6.9,(chart.y-.207-.24*offset*offset)*24.);
     float brow=1.-smoothstep(.29,1.,length(vec2(eyes.x*8.3,(chart.y-.563+.94*eyes.x*eyes.x)*24.)));
     float mouth=1.-smoothstep(.26,1.,length(smile));
     float detail=1.-smoothstep(.19,1.,socket);
     float accent=max(.58*brow,max(.78*detail,.71*mouth));
     paint*=(1.-small*accent)*(1.-.092*small);
     diffuseColor.rgb=paint;
    }
    if(k<.5||k>6.5&&k<8.5||abs(k-3.)<.5){
     vec3 q=restPoint;
     float fiber=(sin(q.x*438.+q.y*104.+q.z*194.)*sin(q.y*368.+q.x*75.));
     float grain=1.-smoothstep(.006,.026,length(fwidth(q)));
     diffuseColor.rgb*=1.+grain*.095*fiber+.031*sin(q.y*53.+q.x*68.+sin(39.*q.z));
     // Broken brush marks in rest coordinates follow the animation.
     vec3 h=q*vec3(41.,19.,22.);
     float chalk=sin(2.*h.y-h.z+cos(h.x))*sin(h.x+sin(h.y*1.27)+h.z);
     diffuseColor.rgb*=1.+.062*chalk;
    }`)
   .replace('#include <opaque_fragment>',`
    vec3 eyeVector=normalize(vViewPosition);
    float edge=1.-max(0.,dot(normal,eyeVector));
    vec3 lamp=normalize(mat3(viewMatrix)*vec3(.45,.82,.32));
    float reflection=max(0.,dot(normal,normalize(lamp+eyeVector)));
    float sky=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
    float skin=float(k>8.5||abs(k-1.)<.5);
    float copper=float(abs(k-2.)<.5);
    float sheen=float(abs(k-7.)<.5||abs(k-4.)<.5||abs(k-3.)<.5);
    float ink=float(abs(k-6.)<.5);
    vec3 body=diffuseColor.rgb;
    // A cool, broad sky plane and a narrower sunlit plane keep the
    // drawing legible in both the game's overhead camera and close profile.
    vec3 key=normalize(mat3(viewMatrix)*vec3(-.48,.77,.51));
    float facing=dot(key,normal);
    float plane=smoothstep(-.14,.20,facing)*.44+max(facing,0.)*.56;
    vec3 palette=mix(vec3(.55,.548,.64),vec3(1.047,1.014,.96),plane);
    vec3 ground=body*(.47+.6*sky);
    outgoingLight=mix(outgoingLight,ground,.28+.13*skin)*mix(palette,vec3(.937,.903,.902),.36*skin)*1.14;
    vec3 glint=vec3(1.,.885,.679);
    outgoingLight+=copper*(glint*(.65*pow(reflection,34.)+.187*pow(reflection,5.))+.21*body);
    outgoingLight+=sheen*(body+.017)*pow(reflection,18.)*.38;
    // Occlusion at the throat, clavicles and hairline
    if(abs(k-1.)<.5 && restPoint.y>5. && abs(restPoint.x)<.315)
     outgoingLight*=1.-.48*smoothstep(5.05,5.47,restPoint.y);
    if(k>8.5){
     outgoingLight=mix(outgoingLight,body*vec3(.945,.86,.87),.274);
     outgoingLight*=1.-.25*smoothstep(.619,.732,chart.y);
    }
    float rim=edge*edge*edge*(.044+.148*sky+.085*copper);
    outgoingLight+=(1.-ink)*mix(vec3(.18,.195,.269),vec3(.882,.857,.754),sky)*rim;
    float grey=dot(outgoingLight,vec3(.28,.60,.12));
    outgoingLight=mix(outgoingLight,vec3(grey),.105)+vec3(.005,.004,.009);
    #include <opaque_fragment>`);
  wearFolds(s,1.15)
 };
 return mat
}
