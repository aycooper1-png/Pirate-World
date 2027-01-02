import * as T from 'three';

// Standalone lineup pieces for the new forms. Inputs are the captain's rig
// and the scarf colour from the same lineup row.
const clay=color=>new T.MeshStandardMaterial({color,roughness:.84});
const shape=(group,geometry,material,x,y,z,sx=1,sy=1,sz=1)=>{
 const m=new T.Mesh(geometry,material);
 m.position.set(x,y,z);m.scale.set(sx,sy,sz);group.add(m);return m;
};
const ellipsoid=new T.SphereGeometry(1,24,18);
const up=new T.Vector3(0,1,0);
function segment(parent,a,b,r0,r1,surface){
 const p=new T.Vector3(...a),q=new T.Vector3(...b),axis=q.clone().sub(p),length=axis.length();
 const m=shape(parent,new T.CylinderGeometry(r1,r0,length,7),surface,0,0,0);
 m.position.copy(p).lerp(q,.5);
 m.quaternion.setFromUnitVectors(up,axis.normalize());
 return m;
}

export function halfStagLineup(captain,scarf='#294955'){
 const bones=captain.userData.bones,head=new T.Group();
 bones.head.add(head);
 const fur=clay('#283d55'),light=clay('#7388a0'),hoof=clay('#192f47'),horn=clay('#dce9ea');
 const flame=new T.MeshBasicMaterial({color:'#ffbe56'});
 shape(head,ellipsoid,fur,0,.19,.64,.39,.34,.84);
 shape(head,ellipsoid,hoof,0,.20,1.27,.32,.22,.25);
 for(const side of [-1,1]){
  const ear=shape(head,ellipsoid,light,side*.56,.71,.32,.14,.49,.19);
  ear.rotation.z=-side*.67;
  const a=[side*.30,.64,0],b=[side*.61,1.45,-.21],c=[side*.87,2.34,-.28],tip=[side*1.3,2.88,-.38];
  segment(head,a,b,.155,.116,horn);segment(head,b,c,.115,.078,horn);segment(head,c,tip,.075,.022,horn);
  for(const [p,q] of [[b,[side*1.06,2.08,.05]],[c,[side*.68,2.9,.12]]]){
   segment(head,p,q,.066,.019,horn);
   shape(head,ellipsoid,flame,...q,.082,.21,.083);
  }
  const shin=bones['shin'+(side<0?'-':'+')];
  if(shin)shape(shin,ellipsoid,fur,0,-.49,-.06,.22,.69,.23);
  const foot=bones['foot'+(side<0?'-':'+')];
  if(foot)shape(foot,ellipsoid,hoof,0,-.14,.06,.32,.25,.37);
 }
 const mane=new T.Group();bones.chest.add(mane);
 for(let i=0;i<7;i++){
  const tuft=shape(mane,ellipsoid,i%2?fur:light,(i-3)*.17,.74+.15*Math.cos(i),-.38,.29,.66,.36);
  tuft.rotation.z=(i-3)*.095;
 }
 shape(mane,ellipsoid,clay(scarf),0,1.04,.08,.69,.14,.65);
 return captain;
}

export function wholeOctopusLineup(scarf='#294955'){
 const root=new T.Group(),skin=clay('#252f61'),edge=clay('#4f6587'),rim=clay('#f0a65a');
 const inlay=clay(scarf),eye=clay('#e8c8a4'),pupil=clay('#281d34');
 const mantle=shape(root,ellipsoid,skin,0,3.65,-1.13,2.28,2.24,3.6);
 mantle.rotation.x=-.31;
 shape(root,ellipsoid,edge,0,2.45,.75,2.56,1.58,2.20);
 for(const side of [-1,1]){
  shape(root,ellipsoid,eye,side*1.91,3.04,2.03,.27,.31,.19);
  shape(root,ellipsoid,pupil,side*1.95,3.04,2.20,.21,.083,.064);
 }
 const band=shape(root,new T.TorusGeometry(2.32,.14,8,32),inlay,0,2.3,-.04,1,1,1);
 band.rotation.x=Math.PI/2+.12;band.rotation.z=.14;
 const harness=shape(root,new T.BoxGeometry(.31,.32,3.75),clay('#c7c9bd'),1.02,5.12,-.72,1,1,1);
 harness.rotation.set(-.29,.4,-.18);
 for(let i=0;i<8;i++){
  const bearing=(i+.28)*Math.PI/4;
  const reach=i===2||i===5?8.45:6.35+(i%3)*.77;
  const points=Array.from({length:12},(_,j)=>{
   const u=j/11,a=bearing+u*u*(i%2?.25:-.25);
   const r=1.43+reach*u,y=.46+1.28*(1-u)**3+(i%4===2?2.85:.68)*u**3;
   return new T.Vector3(Math.sin(a)*r,y,Math.cos(a)*r);
  });
  const curve=new T.CatmullRomCurve3(points),n=44,sides=14,frames=curve.computeFrenetFrames(n,false);
  const vertices=[],colors=[],indices=[];
  const blue=new T.Color('#293653'),orange=new T.Color('#bc784e');
  for(let j=0;j<=n;j++){
   const u=j/n,p=curve.getPointAt(u),radius=.70*(1-u)**.72+.047;
   for(let k=0;k<sides;k++){
    const theta=k*Math.PI*2/sides;
    const pos=p.clone().addScaledVector(frames.normals[j],Math.cos(theta)*radius)
      .addScaledVector(frames.binormals[j],Math.sin(theta)*radius);
    vertices.push(...pos.toArray());
    const shade=blue.clone().lerp(orange,Math.max(0,-(pos.y-p.y)/radius)**2*.92);
    colors.push(...shade.toArray());
    if(j<n){const a=j*sides+k,b=j*sides+(k+1)%sides;indices.push(a,b,a+sides,b,b+sides,a+sides)}
   }
   if(j>3&&j<34&&j%4===0){
    const cupSize=radius*.38;
    for(const sign of [-1,1]){
     const cup=shape(root,new T.TorusGeometry(cupSize,cupSize*.29,5,12),rim,
      p.x+sign*frames.binormals[j].x*radius*.29,p.y-radius*.75,p.z+sign*frames.binormals[j].z*radius*.29);
     cup.rotation.x=Math.PI/2;
    }
   }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  const arm=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.49,side:T.DoubleSide}));
  arm.name='arm '+(i+1);root.add(arm);

 }
 return root;
}
