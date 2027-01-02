import {rockContact} from './play/rock-contact.mjs';
import {shoulderProfile,easeShoulder,shoulderPose} from './play/shoulder-camera.mjs';
import {boomLength,boomNearCircle} from './play/camera-boom.mjs';
import {cameraHitSolver} from './play/camera-hit.mjs';
import * as deckLayout from './play/ship-deck-layout.js';
import * as cutterInterior from './play/cutter-interior.mjs';
import {cutterExteriorClip,inProtectedHull} from './play/cutter-exterior-clip.mjs';
import {rivetWardrobe} from './play/second-art.mjs';
import {emberCostume} from './play/ember-performance-art.mjs';
import {rimewardCaptain} from './play/rimeward-performance-art.mjs';
import {copperReformArt} from './play/copper-performance-art.mjs';
import {elementCutout} from './play/element-cutout.mjs';
import {sailSightline} from './play/sail-sightline.js';
import {awningVertex,awningFragment,awningDiscard,clothRay} from './play/awning-view.mjs';
globalThis.pirateDeckLayout=deckLayout;
globalThis.pirateCutterInterior=cutterInterior;
import * as fleetLayout from './play/fleet-layout.js';
import {fleetModel} from './play/fleet-model.js';
globalThis.pirateFleetLayout=fleetLayout;
import {knockseed,KNOCKSEED} from './play/knockseed.js';
import {knockseedImpact} from './play/knockseed-fx.js';
import {halfBeast} from './play/half-beast.mjs';
import {dress as sculpted} from './play/sculpted.mjs';
import {dressModel,dressWhileSeen} from './play/models.mjs';
import {makeCrownback,poseCrownback,hybridMotion,crownbackImpact} from './play/crownback-mesh.js';
import {shipWater} from './play/ship-water.mjs';
import {duskpoolShadow} from './play/duskpool-shadow.mjs';
import {makeEightwakeArms} from './play/eightwake-art.mjs';
import {driftgrainCostume} from './play/driftgrain-body.js';
import {lanternTines} from './play/lanternstag-art.js';
import {makeStag,poseStag} from './play/whole-beast.mjs';
import {beastPerformance,rollBeast} from './play/beast-performance.js';
import {highreachCostume} from './play/highreach-pose.js';
import {copperLight} from './copper-light.js';
import {bladeContact} from './combat-contact.js';
import {ATTACKS,weaponAttacks,combatPose,combatBlade,combatBlades,weaponHoldPose,cutlassGuardPose,cutlassReaction} from './combat-pose.js';
import {AttackTimeline} from './combat-timeline.js';
import {WEAPONS,weaponProfile} from './weapon-data.js';
import {rollPose,prepareRollPose,groundPose} from './roll-pose.js';
import {movementAttackPose,movementAirPose,movementBlend} from './movement-pose.js';
import {createLightControls,createSpeedMeter} from './light-controls.js';
import {shadowOffset} from './light-math.js';
import {stage} from './play/stage.js';
import {lightShore} from './starlight.js';
import {alienMonument} from './alien-cities.js';
import {technology} from './technology.js';
import {travelers} from './visitors.js';
import {growPainted} from './orchard.js';
import {painted,uvFor} from './botany.js';
import {paintFrame,cloudStrip} from './illustration.js';
import {REAL,photoFrame,material,surfaces,reliefs,cost,clearing as parting} from './realism.js';
import {realSurfaces,realSky,realSea,seaCount} from './realism-world.js';
import {specimen} from './wild-plants.js';
import {photoTree,photoCrown,photoGrass,foliage} from './photo-trees.js';
import {pageant} from './pageant.js';
import {bestiary,legend} from './bestiary.js';
import {skyMantaSchool} from './play/manta-art.js';
import {peopleName,resident} from './waterfront.js';
import {berth,streetLife,population} from './waterfront.js';
import {solidWorld,readGrove} from './solids.js';
import {realm,routeNames,wild} from './realms.js';
import {encounters} from './encounters.js';
import {regionalWildlife,skySpecies} from './fauna.js';
import {building,colors} from './heritage.js';
import {buildDistrict} from './districts.js';
import {academy,verdict,isAcademy} from './academy.js';
import {buildCastle,buildStage,castleLift,castleStepBlocked} from './test-castle.js';
import {buildRustKeep} from './rust-keep.js';
import {buildFort,fortSolid,fortLocal} from './marine-fort.js';
import {palaceIndoor} from './palace.js';
import {marineHQArt,marineHQGate} from './marine-hq-art.js';
import {buildFortressPort,fortressLift,fortressSolid,greyglassFleet} from './fortress-port.js';
import {character,ship} from './voyager.js';
import {settlement,wardBuildings} from './settlements.js';
import {wonderSite} from './wonders.js';
// Bundled separately so Game Trial never downloads the 3D engine.
import * as T from 'three';
const {sin,cos,sqrt,hypot,atan2,pow,abs,max,min,PI}=Math, tau=2*PI;
const vec=(...v)=>new T.Vector3(...v),color=s=>new T.Color(s);
const geometry={
 box:new T.BoxGeometry(),ball:new T.IcosahedronGeometry(1,0),round:new T.IcosahedronGeometry(1,1),
 cylinder:new T.CylinderGeometry(1,1,1,10),cone:new T.ConeGeometry(1,1,9),
 roof:new T.ConeGeometry(1,1,4,1,false,PI/4),cliff:new T.CylinderGeometry(.79,1,1,8)
};
const solid=new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide});
// Give the ground a continuous trail and sunlit flecks, independent of triangle size.
const ground=solid.clone();ground.flatShading=false;
// Fade scenery between the camera and the explorer, without moving the camera.
const wind={value:0},watch={value:vec(0,-10000,0)};
const scenery=solid.clone(),focus={value:vec()},awningOn={value:0},awningFoeOn={value:0},awningFoe={value:vec()};
scenery.defaultAttributeValues={awning:[0]};
scenery.onBeforeCompile=shader=>{
 shader.uniforms.guard=watch;shader.uniforms.focus=focus;shader.uniforms.brushMap=grain;
 shader.uniforms.clock=wind;shader.uniforms.awningOn=awningOn;shader.uniforms.awningFoeOn=awningFoeOn;shader.uniforms.awningFoe=awningFoe;
 shader.vertexShader=awningVertex+'varying vec3 surface;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n surface=(modelMatrix*vec4(position,1.)).xyz; marketCloth=awning;');
 shader.fragmentShader=awningFragment+'uniform sampler2D brushMap; uniform float clock; uniform vec3 guard,focus; varying vec3 surface;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec3 ray=focus-cameraPosition;
 float t=dot(surface-cameraPosition,ray)/max(.001,dot(ray,ray));
 float edge=distance(surface,cameraPosition+ray*t);
 vec3 pigment=diffuseColor.rgb;
 if(pigment.r>.34&&pigment.b>pigment.g*1.13&&pigment.r>pigment.g*1.8){
  vec3 swatch=texture2D(brushMap,(surface.xy+surface.z*vec2(.54,.69))*.025).rgb;
  float flowers=smoothstep(.52,.69,dot(swatch,vec3(.38,.41,.21)));
  diffuseColor.rgb+=flowers*vec3(.33,.17,.18);
 }
 float shade=sin(surface.y*.9+sin(surface.x*.5+surface.z*.3))*.022;
 diffuseColor.rgb*=1.+shade;
 // Stagger the courses of masonry with chipped, uneven seams. Smooth
 // stucco shares the same underpainting but has a much lighter joint.
 vec2 local=vec2(surface.x+.943*surface.z,surface.y);
 vec4 dab=texture2D(brushMap,local*vec2(.006,.014));
 float wash=dot(dab-.5,vec4(.3,.2,.17,.12));
 vec2 brick=local*vec2(.345,.78)+wash*.075;
 brick.x+=.5*mod(floor(brick.y),2.);
 vec2 edgeUV=abs(fract(brick)-.5);
 float block=smoothstep(.424,.488,max(edgeUV.x,edgeUV.y));
 float clay=step(.03,pigment.r-pigment.g)*step(.028,pigment.g-pigment.b);
 float closeUp=1.-smoothstep(62.,152.,length(cameraPosition-surface));
 // 199 · Each stuff has its own touch: grain runs only in wood, lamplit glass stays clear, cut stone gets mottling
 // and faint joints on its upright sides. Before, one fine ripple lay over everything and read as stripes.
 vec3 flatSide=normalize(cross(dFdx(surface),dFdy(surface)));
 float luma=dot(pigment,vec3(.3,.55,.15)),upright=1.-smoothstep(.25,.6,abs(flatSide.y));
 float timber=step(pigment.b*1.9,pigment.r)*step(pigment.g*1.25,pigment.r)*(1.-smoothstep(.4,.55,pigment.r));
 float pane=smoothstep(.62,.78,pigment.g)*step(pigment.b*1.5,pigment.g);
 float grey=(1.-smoothstep(.10,.2,abs(pigment.r-pigment.b)))*smoothstep(.1,.2,luma)*(1.-smoothstep(.72,.86,luma));
 clay*=1.-pane;
 float ripple=.06*timber*sin(13.*local.y+wash*16.);
 vec4 mottle=texture2D(brushMap,local*vec2(.06,.075)+.3);
 float worn=dot(mottle-.5,vec4(.22,.2,.16,.12))*grey;
 diffuseColor.rgb*=1.+wash*.82*(1.-.7*pane)+closeUp*(ripple+worn-.29*block*clay-.10*block*grey*upright);
 diffuseColor.rgb+=closeUp*clay*block*vec3(.056,.036,.024);

 if(pigment.b>.64&&pigment.g>.39&&pigment.b>pigment.r*1.45){
  float line=sin(surface.y*.76+clock*7.+sin(surface.x*2.1)*3.);
  diffuseColor.rgb+=.16*smoothstep(.8,1.,line);
 }
 if(max(max(pigment.r,pigment.g),pigment.b)>1.08)totalEmissiveRadiance+=pigment*(.55+.18*sin(clock*1.6+surface.x));
 if(pigment.r>.86&&pigment.g>.23&&pigment.g<.74&&pigment.b<.15){
  totalEmissiveRadiance+=pigment*.58;
 }
 if(abs(guard.y-surface.y)<1.3){
  vec2 gap=(surface.xz-guard.xz)*vec2(.28,.53);
  diffuseColor.rgb*=1.-.77*(1.-smoothstep(.08,1.45,dot(gap,gap)));
 }
 vec3 faceNormal=normalize(cross(dFdx(surface),dFdy(surface)));
 float cover=smoothstep(.06,.16,t)*(1.-smoothstep(.80,.94,t))*(1.-smoothstep(.5,2.35,edge));
 ${awningDiscard}
 if(t>0. && t<.94 && abs(faceNormal.y)<.72 && surface.y>focus.y-1.8 &&
    fract(dot(floor(gl_FragCoord.xy),vec2(.47,.31)))<cover)discard;
 `);
};
// A single repeating, mipmapped grain map shared by the sky and the ground.
function weatherTexture(){
 const size=256,data=new Uint8Array(size*size*4),r=rand(854);
 const sample=Float32Array.from({length:size*size},()=>r());
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const k=4*(j*size+i);
  for(let c=0;c<4;c++){
   const n=8<<c,u=i*n/size,v=j*n/size,x=Math.floor(u),y=Math.floor(v);
   const value=(a,b)=>sample[((a+n)%n)+((b+n)%n)*size+c*64];
   const a=u-x,b=v-y,dx=a*a*(3-2*a),dz=b*b*(3-2*b);
   data[k+c]=255*((1-dz)*((1-dx)*value(x,y)+dx*value(x+1,y))+dz*((1-dx)*value(x,y+1)+dx*value(x+1,y+1)))
  }
 }
 const texture=new T.DataTexture(data,size,size);
 texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearMipmapLinearFilter;
 texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.generateMipmaps=true;texture.needsUpdate=true;
 return {value:texture}
}
const grain=weatherTexture();
const stoneFace=solid.clone();stoneFace.defaultAttributeValues={awning:[0]};
stoneFace.onBeforeCompile=shader=>{
 scenery.onBeforeCompile(shader);
 shader.uniforms.grain=grain;
 shader.fragmentShader='uniform sampler2D grain;\n'+shader.fragmentShader.replace('vec3 pigment=diffuseColor.rgb;',`
  vec3 pigment=diffuseColor.rgb;
  vec2 cliffUV=vec2(surface.x+.61*surface.z,surface.y+.13*surface.z);
  vec4 rock=texture2D(grain,cliffUV*.003);
  vec4 dust=texture2D(grain,vec2(surface.z-surface.x*.4,surface.y)*.028);
  float layer=surface.y*.37+.055*surface.x+rock.r*4.+rock.g+rock.b*.4;
  float seam=smoothstep(.74,.98,cos(layer));
  float detail=dot(dust-.5,vec4(.21,.2,.13,.11));
  diffuseColor.rgb*=1.+detail+.41*(rock.b-.5)+.23*(rock.a-.5)-.22*seam;
  diffuseColor.rgb+=vec3(.046,.033,.02)*smoothstep(.64,.85,rock.g);
 `)
};
const blankRoad=new T.DataTexture(new Uint8Array(4),1,1);blankRoad.needsUpdate=true;
ground.onBeforeCompile=function(shader){
 shader.uniforms.grain=grain;
 shader.uniforms.routes={value:this.userData.routes||blankRoad};
 shader.uniforms.cell={value:this.userData.cell||new T.Vector2()};
 shader.uniforms.clock=wind;
 shader.vertexShader='varying vec3 localPos; varying vec2 shore;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n localPos=position; shore=uv;');
 shader.fragmentShader='uniform sampler2D grain,routes; uniform vec2 cell; uniform float clock; varying vec3 localPos; varying vec2 shore;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec2 p=localPos.xz;
 float fleck=fract(sin(dot(floor(p*vec2(1.2,2.)),vec2(34.9,18.3)))*149.37);
 float cloud=sin(p.x*.064+cos(p.y*.12))*sin(p.y*.08);
 float dappling=sin(.18*p.x+.015*p.y+cos(p.y*.42))*sin(p.y*.22+.72*sin(.29*p.x));
 float wash=sin(p.x*.013+cos(.03*p.y)+clock*.12)*cos(p.y*.017+clock*.085);
 diffuseColor.rgb*=1.+.075*dappling+.12*wash;
 float strands=sin(p.x*.81+sin(p.y*.67)+p.y*.25);
 vec4 grit=texture2D(grain,p*.029);
 vec4 soilMap=texture2D(grain,p*.0039);
 float chips=dot(grit-.5,vec4(.13,.24,.27,.21));
 float soil=dot(soilMap,vec4(.5,.25,.15,.1));
 float dry=1.-smoothstep(.0,.08,vColor.g-vColor.r);
 float beach=1.-smoothstep(24.,46.,shore.x);
 float ridges=sin(p.x*2.1+p.y*1.5+6.*soilMap.g+grit.r);
 float sediment=sin(localPos.y*1.6+soilMap.r*4.+grit.g*.4);
 float cliff=1.-smoothstep(.48,.93,abs((vec4(normalize(vNormal),0.)*viewMatrix).y));
 float turf=smoothstep(.36,.68,soil);
 diffuseColor.rgb*=1.+chips+.24*(turf-.5)+.09*mix(mix(strands,ridges,max(dry,beach)),sediment,cliff);
 diffuseColor.rgb+=vec3(.09,.068,.04)*smoothstep(.755,.87,grit.a*.72+grit.b*.28);
 if(shore.x>22.){
  float road=texture2D(routes,(p-cell)/384.).a;
  vec3 dirt=vec3(.87,.56,.27);
  if(shore.y>2.5)dirt=mix(vec3(.51,.25,.09),vec3(.76,.52,.26),step(.09,fract((p.x+p.y)*.66)));
  else if(shore.y>1.5)dirt=vec3(.54,.51,.45);
  else if(shore.y>.5)dirt=vec3(.82,.63,.39);
  if(vColor.b>.64)dirt=vec3(.47,.66,.76);
  vec2 stone=vec2(p.x*.84+step(.5,fract(p.y*.7))*.5,p.y*1.4);
  float grout=min(abs(fract(stone.x)-.5),abs(fract(stone.y)-.5));
  dirt*=.82+.18*smoothstep(0.,.065,grout);
  diffuseColor.rgb=mix(diffuseColor.rgb,dirt,road);
  diffuseColor.rgb*=.94+.1*fleck+.09*cloud+.03*strands;
 }else{
  float edge=shore.x+2.7*(soilMap.b-.5)+.85*(grit.a-.5);
  float tide=6.+2.45*sin(clock*1.24+cloud)+1.3*sin(clock*.72+p.y*.063);
  float lace=abs(edge-tide);
  float froth=1.-smoothstep(.12,1.38,lace);
  float retreat=(1.-smoothstep(.0,tide,edge))*(.56+.42*grit.g);
  diffuseColor.rgb*=.67+.33*smoothstep(6.,16.,edge);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.91,.98,1.),max(froth,retreat));
 }
 `);
};
// The realistic look swaps the shaders and keeps every shape, place and rule.
const lighting=createLightControls(location.search,REAL);
const real=REAL?realSurfaces({watch,focus,wind,grain,blankRoad,lighting,awningOn,awningFoeOn,awningFoe}):null;
if(REAL){scenery.onBeforeCompile=real.built();stoneFace.onBeforeCompile=real.cliffs;ground.onBeforeCompile=real.land}
const tmp=new T.Object3D(),up=vec(0,1,0),point=vec();
const palette=new Map();
function tint(hex){if(hex.isColor)return hex;if(!palette.has(hex))palette.set(hex,color(hex));return palette.get(hex)}
// Bake static geometry together by island, including vertex tints.
class Batch{
 constructor(){this.p=[];this.c=[];this.m=[]}
 push(x,y,z,t){this.p.push(x,y,z);this.c.push(t.r,t.g,t.b);if(REAL)this.m.push(t.mat??material(t))}
 tri(a,b,c,s){const t=tint(s);for(const v of [a,b,c])this.push(...v,t)}
 awningTri(a,b,c,s){(this.awningTriangles??=[]).push(this.p.length/3);this.tri(a,b,c,s)}
 part(form,s,x,y,z,a,b,d,angle=0){
  const g=geometry[form],idx=g.index,attr=g.attributes.position,t=tint(s);
  tmp.position.set(x,y,z);tmp.scale.set(a,b,d);
  if(typeof angle==='number')tmp.rotation.set(0,angle,0);else tmp.quaternion.copy(angle);
  tmp.updateMatrix();
  const n=idx?idx.count:attr.count;
  for(let i=0;i<n;i++){
   point.fromBufferAttribute(attr,idx?idx.getX(i):i).applyMatrix4(tmp.matrix);
   this.push(point.x,point.y,point.z,t)
  }
 }
 bar(s,a,b,r){const q=vec(...b).sub(vec(...a)),l=q.length();this.part('cylinder',s,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,l,r,new T.Quaternion().setFromUnitVectors(up,q.normalize()))}
 finish(mat=solid){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));if(REAL)g.setAttribute('mat',new T.Float32BufferAttribute(this.m,1));if(this.awningTriangles){const tags=new Uint8Array(this.p.length/3);for(const i of this.awningTriangles)tags.fill(1,i,i+3);g.setAttribute('awning',new T.Uint8BufferAttribute(tags,1));}if(this.sprays){
   g.setAttribute('uv',new T.BufferAttribute(uvFor(this),2));mat=painted(mat)
  }
  g.computeVertexNormals();const mesh=new T.Mesh(g,mat);mesh.castShadow=mesh.receiveShadow=true;return mesh}
}
// Smooth adjacent facets on skin, pelts and tailored panels. Keep sharp
// creases and preserve the original vertex order for hinges and blink rigs.
// Keep Realistic's film curve and Painted's palette. Use a narrow band of
// reflected skylight to separate overlapping limbs and backlit silhouettes.
class CastMaterial extends T.MeshLambertMaterial{
 onBeforeCompile(shader){
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eyeDir=normalize(vViewPosition);
   float grazing=1.-abs(dot(normal,eyeDir));
   float upLight=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
   vec3 sheen=mix(vec3(.54,.77,1.),vec3(1.,.87,.59),upLight);
   outgoingLight+=sheen*grazing*grazing*(.08+.32*upLight)*(reflectedLight.indirectDiffuse+.35*reflectedLight.directDiffuse);
   #include <opaque_fragment>`)
 }
}
const castMaterial=new CastMaterial({vertexColors:true,side:T.DoubleSide});
class ActorBatch extends Batch{
 static paintedPeople=!REAL;
 static realPeople=REAL;
 finish(mat=castMaterial){
  const mesh=super.finish(mat),g=mesh.geometry;
  const p=g.attributes.position.array,n=g.attributes.normal.array;
  const hash=i=>Math.imul(Math.round(p[i]*5000),73856093)^Math.imul(Math.round(p[i+1]*5000),19349663)^Math.imul(Math.round(p[i+2]*5000),83492791);
  const next=new Int32Array(p.length/3),heads=new Map(),source=n.slice();
  for(let i=0;i<p.length;i+=3){
   const key=hash(i);
   next[i/3]=heads.get(key)??-1;heads.set(key,i)
  }
  for(let i=0;i<n.length;i+=3){
   let x=0,y=0,z=0;
   for(let j=heads.get(hash(i));j>=0;j=next[j/3]){
    if(abs(p[i]-p[j])+abs(p[i+1]-p[j+1])+abs(p[i+2]-p[j+2])>.0005)continue;
    const dot=source[i]*source[j]+source[i+1]*source[j+1]+source[i+2]*source[j+2];
    if(dot<.54)continue;
    x+=source[j];y+=source[j+1];z+=source[j+2]
   }
   const f=1/(sqrt(x*x+y*y+z*z)||1);
   n[i]=x*f;n[i+1]=y*f;n[i+2]=z*f
  }
  return mesh
 }
}
// High relief changes on a regional scale. Shelter the villages and squares
// with flat building pads, and bring the whole surface down to sea level.
const smooth=t=>(t=max(0,min(1,t)),t*t*(3-2*t));
const tileSize=384,grid=12;
function hill(b,x,z){
 const f=b.id*.932,X=x*.0046+f,Z=z*.0041-f;
 const fold=sin(1.4*X+sin(Z*1.7))*cos(Z-.7*sin(X));
 const roll=sin(X*.47+Z*.51)+cos(Z*.68-X*.22)+fold*.7;
 const veins=sin(.014*x+f)*cos(z*.012)+.5*cos(x*.022-z*.018);
 const wave=sin(.008*x+.003*z+f)+sin(z*.009+f);
 const ridge=smooth((roll+.3)*.49);
 const valley=smooth((hypot(x,z)-120)/410);
 let relief;
 switch(b.relief){
  case 'grassland':relief=27+20*sin(X*.69)+14*cos(Z*.98)+9*fold;break;
  case 'estuary':relief=8+11*ridge+4*wave;break;
  case 'badlands':relief=164*smooth((roll-.3)*2.2)+57*smooth((roll-1.1)*3)+34*fold;break;
  case 'glacier':relief=64*ridge+93*smooth((abs(sin(X*.54+Z*.26))-.5)*3);break;
  case 'ravine':relief=142*smooth(abs(sin(.55*X+.25*sin(Z)))*1.5)+26*fold;break;
  case 'kopjes':relief=21*ridge+144*smooth((roll-1.32)*2.7);break;
  case 'cordillera':relief=64*ridge+45*(smooth(roll+1.2)+smooth(roll+.2)+smooth(roll-.8))+86*abs(wave);break;
  case 'limestone':relief=90*ridge+40*smooth((wave-.4)*1.7);break;
  case 'alpine':relief=(b.type==='ridge'?640:360)*ridge*ridge+68*abs(wave);break;
  case 'karst':relief=240*smooth((roll-.94)*1.9)+60*ridge+46*fold;break;
  case 'table':relief=125*smooth((roll+.58)*2.1)+98*smooth((roll-1.12)*1.6);break;
  case 'crater':relief=260*pow(max(0,1-abs(hypot(x/b.w,z/b.h)-.36+.045*fold)*5.7),2)+52*ridge;break;
  case 'terrace':relief=43*(smooth(roll*2+2.3)+smooth(roll*2+.3)+smooth(roll*2-1.7))+21*fold;break;
  case 'flat':relief=3;break;
  case 'lagoon':relief=30*ridge+80*smooth(roll-1.12);break;
  case 'dunes':relief=31*(1+sin(Z*2.8+sin(2*X)))+86*ridge;break;
  default:relief=130*ridge+42*fold;
 }
 const mood=realm(b,x,z);
 const cut=abs(sin(X*1.63+fold+.4*wave));
 relief+=mood.dark*(58*cut*cut-17+14*veins)+mood.red*92*pow(cut,6)+mood.magic*(32+29*fold+18*wave);
 // Keep the alien highlands above the harbor, but grade their approaches.
 if(b.alien)relief*=b.alien==='stone'||b.alien==='skaari'?.54:.77;
 return 21+max(0,relief+12)*valley+5*veins+(b.type==='sky'?(b.alien?190:305):0)
}
function terrain(b,x,z,d){
 if(d<0)return max(-6,d*.16);
 const fort=b.fortressPort,hq=b.marineHQ;
 // Grade the military yard and its approach to the quay; the rest of
 // Copperlight keeps its original terrain and public port.
 if(hq){const u=abs(x-hq.x),v=(z-hq.shore)*hq.sign,m=smooth((204-u)/42)*smooth((390+v)/65)*smooth((80-v)/65);if(m>0){const target=2.45+4.55*smooth((-v-40)/60);if(m>=.999)return target;return target*m+terrainWithoutHQ(b,x,z,d)*(1-m)}}
 return terrainWithoutHQ(b,x,z,d)
}
function terrainWithoutHQ(b,x,z,d){
 if(d<0)return max(-6,d*.16);
 const fort=b.fortressPort;
 const apron=fort?smooth((323-abs(x-fort.x))/48)*smooth((319-abs(z-fort.z))/42)*smooth((d-9)/46):0;
 if(apron>=1)return 7;
 const fade=min(b.type==='sky'?535:305,min(b.w,b.h)*.59);
 let height=hill(b,x,z),strength=0,target=0;
 for(const s of b.districts){
  if(s===fort||s===b.marineHQ)continue;
  if(abs(s.x-x)>324||abs(s.z-z)>324)continue;
  if(s.kind==='ward'){
   const u=x-s.x,v=z-s.z;
   const d=Math.max(Math.abs(u*s.dz-v*s.dx),Math.abs(u*s.dx+v*s.dz)-s.end/2);
   if(d<145){
    s.level??=hill(b,s.x,s.z);
    const blend=smooth((145-d)/86);
    strength*=smooth((d-59)/50);
    height+=(s.level-height)*blend
   }
   continue
  }
  const distance=s.kind==='capital'?max(abs(s.x-x),abs(s.z-z)):hypot(s.x-x,s.z-z);
  if(s.kind==='port'){if(distance<145)return min(5,d*.10)+height*smooth((distance-130)/194)*smooth((d-42)/305);height*=smooth((distance-130)/194);continue}
  if(distance>=324)continue;
  if(s.level===undefined)s.level=hill(b,s.x,s.z);
  const shelf=s.kind==='town'&&['andean','khmer','pueblo'].includes(b.culture)
   ?3*(smooth((z-s.z-32)/10)-smooth((s.z-z-32)/10)):0;
  // Cut level benches *after* shore attenuation. Otherwise a flat pad on
  // a coastal slope tilts the whole street, especially on the sky islands.
  if(s.kind==='fort'||s.kind==='castle'||s.kind==='stage'||s.kind==='rust-keep'){const edge=max(abs(x-s.x)-(s.kind==='rust-keep'?110:96),abs(z-s.z)-(s.kind==='rust-keep'?130:s.kind==='castle'?124:92)),blend=smooth(1-edge/65)*smooth((d-8)/62);if(blend>strength){s.bench??=s.level*smooth((coastDistance(b,s.x,s.z)-42)/fade);strength=blend;target=s.bench}}
  if(s.kind==='town'||s.kind==='farm'||s.kind==='center'&&['town','canal','desert','sakura'].includes(b.type)){
   const u=abs(x-s.x),v=abs(z-s.z),center=s.kind==='center',compact=min(b.w,b.h)<900;
   const edge=center?max(u-(b.type==='canal'?185:160),v-191):
    s.kind==='farm'?max(u,v)-96:max(max(u,v)-(compact?76:150),min(u,v)-73);
   const blend=smooth(1-edge/(compact?44:87))*smooth((d-8)/62);
   if(blend>strength){
    s.bench??=s.level*smooth((coastDistance(b,s.x,s.z)-42)/fade);
    strength=blend;target=s.bench+shelf
   }
  }
  // Keep the viewing terrace and the harp / kite stage at the
  // same contour on cliff islands, including the camera behind it.
  if(b.type==='sky'&&['harp','kites','falls'].includes(s.kind)){
   const edge=max(abs(x-s.x)-73,abs(z-s.z-54)-127);
   const blend=smooth(1-edge/92)*smooth((d-8)/94);
   if(blend>strength){
    s.bench??=s.level*smooth((coastDistance(b,s.x,s.z)-42)/fade);
    strength=blend;target=s.bench
   }
  }
  height+=(s.level+shelf-height)*smooth((324-distance)/(s.kind==='capital'?110:155))
 }
 const natural=height*smooth((d-42)/fade);
 const y=min(5,d*.126)+natural+(target-natural)*strength;
 return y+(7-y)*apron
}
// Sample the actual triangle underfoot, even on steep mountains.
function elevation(b,x,z,slope){
 const i=Math.floor(x/grid)*grid,j=Math.floor(z/grid)*grid,u=(x-i)/grid,v=(z-j)/grid;
 const at=(p,q)=>terrain(b,p,q,coastDistance(b,p,q));
 const a=at(i,j),d=at(i+grid,j+grid);
 const corner=u>v?at(i+grid,j):at(i,j+grid);
 if(slope){
  slope[0]=(u>v?corner-a:d-corner)/grid;
  slope[1]=(u>v?d-corner:corner-a)/grid
 }
 return max(.08,a*(1-max(u,v))+d*min(u,v)+abs(u-v)*corner)
}
// Neighboring sections of the mountain divide meet along uneven seams.
// The visible surface is the upper envelope of those triangles.
// The walkable terraces, stairs and wall tops of the Marine headquarters (marine-hq-layout.js).
function hqDeck(b,x,z){const L=globalThis.pirateMarineHQ;if(!b.marineHQ||!L)return null;const [u,v]=L.local(x,z,b);return v>-95&&hqAfloat()?null:L.deck(u,v)}
function groundAt(b,x,z){
 if(!b)return 0;
 const fort=hqDeck(b,x,z);if(fort)return fort.y;
 if(quay(b,x-b.x,z-b.y))return 2.45;
 let h=elevation(b,x-b.x,z-b.y)+castleLift(b,x,z);
 if(b.type==='ridge')for(const other of divides){
  if(other!==b&&abs(x-other.x)<1.25*other.w&&abs(z-other.y)<1.25*other.h&&coastDistance(other,x-other.x,z-other.y)>=0)
   h=max(h,elevation(other,x-other.x,z-other.y))
 }
 return h
}
const divides=worlds.filter(b=>b.type==='ridge');
const terrainInks={
 prairie:['#8c9e38','#eace6e','#9c7054'],savanna:['#b5863e','#ffda6c','#944c41'],
 marsh:['#299283','#6ca156','#395f62'],bamboo:['#39894e','#b4cf47','#486863'],
 tundra:['#91b4c8','#f1f3fc','#587599'],mesa:['#cf5535','#eea953','#852e35'],
 cloudwood:['#21795d','#87aa41','#425063'],cypress:['#8caa58','#d3ca87','#b3957c'],
 sakura:['#78bb61','#afcf56','#745475'],palm:['#44b569','#92d447','#6e6756'],
 sky:['#84d6c4','#ebda83','#7490b9'],town:['#649f48','#aed449','#79635f'],
 forest:['#247c55','#78ba3e','#564566'],canal:['#4ca489','#9dca63','#836253'],
 coral:['#52bbad','#84e0bc','#b577a2'],snow:['#b6ddfc','#fff8ff','#566997'],
 pine:['#3d8b6b','#82b553','#565479'],crystal:['#8b89d4','#bfe8f7','#5c4d99'],
 volcano:['#492d43','#ae4942','#40223b'],desert:['#eb9053','#ffe394','#a14838'],
 cactus:['#dd7040','#ffd575','#97433e'],spore:['#618b94','#94cf7b','#643d6c'],
 ridge:['#a43931','#e47941','#622936']
};
function terrainTile(b,I,J,fine){
 const N=fine?32:8,stride=N+1,step=tileSize/N;
 const x0=I*tileSize,z0=J*tileSize;
 const pos=[],col=[],uv=[],idx=[];
 const [shade,sun,rock]=terrainInks[b.biome].map(tint);
 const coast=tint(b.type==='snow'?'#e1fcff':b.type==='volcano'||b.type==='ridge'?'#933831':'#ffdb8b');
 const c=new T.Color();
 let highest=-10;
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
  const x=x0+i*step,z=z0+j*step,d=coastDistance(b,x,z),y=terrain(b,x,z,d);
  highest=max(highest,y);
  const f=.5+.27*sin(x*.013+b.id)*cos(z*.011)+.19*sin(x*.024-z*.018);
  c.copy(shade).lerp(sun,f).lerp(rock,smooth((y-(b.type==='sky'?415:105))/116)*.94);
  if(b.relief==='alpine'&&b.type!=='ridge')c.lerp(tint('#e8faff'),smooth((y-322)/84));
  const m=realm(b,x,z);
  c.lerp(m.stone,m.power*(.24+.23*f)).multiplyScalar(1-.67*m.dark);
  if(m.red>.01)c.lerp(m.glow,.3*m.red*smooth((sin(x*.031+sin(.019*z)+z*.023)-.88)*9));
  c.lerp(coast,1-smooth((d-32)/41));
  pos.push(x,y,z);col.push(c.r,c.g,c.b);uv.push(d,b.paving+(REAL?icyLand(b)?8:aridLand(b)?16:0:0));
  if(i&&j){const k=i+j*stride;idx.push(k-stride-1,k-1,k,k,k-stride,k-stride-1)}
 }
 if(highest<=0)return null;
 // Skirts prevent cracks between adjacent levels of detail.
 for(let j=0;j<N;j++)for(const [a,m] of [[j,1],[j*stride,stride],[N*stride+j,1],[j*stride+N,stride]]){
  const k=pos.length/3;
  for(const u of [a,a+m]){
   pos.push(pos[3*u],pos[3*u+1]-110,pos[3*u+2]);col.push(...col.slice(u*3,u*3+3));uv.push(uv[u*2],uv[u*2+1])
  }
  idx.push(a,a+m,k,k,k+1,a+m)
 }
 const g=new T.BufferGeometry();
 for(const [name,data,size] of [['position',pos,3],['color',col,3],['uv',uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(data,size));
 g.setIndex(idx);g.computeVertexNormals();
 let mat=ground;
 if(b.roads.length&&roadDistance(b,x0+192,z0+192)<281){
  const sheet=document.createElement('canvas');sheet.width=sheet.height=fine?384:96;
  const c=sheet.getContext('2d');c.scale(sheet.width/384,sheet.width/384);c.translate(-x0,-z0);
  c.lineWidth=11;c.strokeStyle='white';drawRoutes(c,b);
  mat=ground.clone();mat.onBeforeCompile=ground.onBeforeCompile;
  const routes=new T.CanvasTexture(sheet);routes.flipY=false;
  mat.userData={routes,cell:new T.Vector2(x0,z0)}
 }
 const m=new T.Mesh(g,mat);m.receiveShadow=fine;return m
}
function palm(B,x,y,z,k,r){
 const u=x+2*k,v=y+14*k;
 if(REAL){B.bar('#854728',[x,y-1,z],[x-.3*k,y+6*k,z],.78*k);B.bar('#a76735',[x-.3*k,y+6*k,z],[u,v,z],.61*k)}
 else{
  growPainted(B,tint,'palm',0,true,[x,y,z],k,Math.floor(x+z));
  for(let j=0;j<10;j++)r();
  return
 }
 for(let i=0;i<10;i++){
  const a=i*2.4,l=(7+r()*5)*k,h=(i%2?1:3.6)*k,mid=[u+cos(a)*l*.54,v+h,z+sin(a)*l*.54],tip=[u+cos(a)*l,v+h-3.8*k,z+sin(a)*l];
  for(const sign of [-1,1]){
   const edge=[mid[0]-sin(a)*sign*1.7*k,mid[1]-1.3*k,mid[2]+cos(a)*sign*1.7*k],s=sign>0?(i%2?'#419e33':'#93c936'):(i%2?'#17754a':'#51b943');
   B.tri([u,v,z],mid,edge,s);B.tri(edge,mid,tip,s);
   for(let j=1;j<8;j++){
    const t=j/8,side=sign*k*(1.2+1.45*sin(t*PI)),leaf=(q,w,drop)=>[u+cos(a)*q*l-sin(a)*w,v+h*sin(q*PI)-drop*k+q*(h-3.8*k),z+sin(a)*q*l+cos(a)*w];
    B.tri(leaf(t-.09,0,0),leaf(t+.09,0,0),leaf(t+.16,side,2+sin(j)*.5),s)
   }
  }
 }
 for(let i=0;i<3;i++)B.part('ball','#904027',u+cos(i*2)*k,v-k,z+sin(i*2)*k,k,k,k)
}
function lighthouse(B,b,x,y,z,k){
 const [masonry,,tile,accent]=colors(b);
 B.blocks.push([x,z,7*k+1]);
 const put=(form,s,u,v,w,a,b,d)=>B.part(form,s,x+u*k,y+v*k,z+w*k,a*k,b*k,d*k);
 for(let j=0;j<5;j++)put('cylinder',j%2?accent:masonry,0,3+j*7,0,7-j*.6,7.1,7-j*.6);
 put('cylinder','#253847',0,35,0,7,2,7);put('cylinder','#ffe37a',0,39,0,4.2,7,4.2);
 for(let a=0;a<tau;a+=PI/4)put('cylinder','#283549',4*cos(a),39,4*sin(a),.28,7,.28);
 put('cone',tile,0,46,0,6.7,7,6.7);put('cylinder','#614027',0,51,0,.23,8,.23);
 B.tri([x,y+55*k,z],[x+11*k,y+53*k,z],[x,y+50*k,z],'#f43822');
 for(let i=0;i<3;i++)put('box','#244055',0,3+i*14,6.9-i*1.18,2,4,1);
}
function monument(B,b,x,y,z,r){
 switch(b.type){
 case 'town':case 'palm':lighthouse(B,b,x,y,z,b.id===0?1.28:1);break;
 case 'canal':
  B.blocks.push([x,z,49]);
  for(let j=0;j<4;j++){
   const rad=48-j*10,Y=y+j*12;
   B.part('cylinder','#e6b572',x,Y+4,z,rad,13,rad);B.part('cylinder','#fff2cd',x,Y+10,z,rad+1,2,rad+1);B.part('cylinder','#33dbef',x,Y+11,z,rad,.6,rad);
   for(let a=0;a<tau;a+=PI/4)B.bar('#51cfee',[x+cos(a)*rad,Y+11,z+sin(a)*rad],[x+cos(a)*(rad+6),Y-2,z+sin(a)*(rad+6)],2.8)
  }
  for(let j=0;j<3;j++){
   const rad=48-j*10;
   for(let a=0;a<tau;a+=PI/16){
    const X=x+sin(a+.1)*rad,Z=z+cos(a+.1)*rad;
    B.part('cylinder','#d08a55',X,y+j*12+4,Z,1.15,10,1.15);
    B.part('ball','#ffeea3',X,y+j*12+10,Z,1.6,1.5,1.6)
   }
  }
  for(let a=PI/8;a<tau;a+=PI/4){
   const X=x+sin(a)*51,Z=z+cos(a)*51;
   B.part('cylinder','#ffdfad',X,y+5,Z,5,21,5);
   B.part('cylinder','#7a4b36',X,y+13,Z,5.2,2,5.2);
   B.part('cone','#208ca1',X,y+20,Z,6,10,6);
   B.part('ball','#ffcd49',X,y+25,Z,1,1,1)
  }
  lighthouse(B,b,x,y+47,z,.74);break;
 case 'volcano':{
  B.blocks.push([x,z,76]);
  const rings=[];
  for(let j=0;j<7;j++){
   const ring=[];
   for(let i=0;i<36;i++){
    const a=i*tau/36+.039*sin(i+j),R=[76,58,41,31,24,15,0][j]*(1+.083*cos(a*7)+.076*sin(a*5+j*.61));
    ring.push([x+sin(a)*R,y+[-17,18,39,62,81,72,72][j]+(j>4?0:r()*7),z+cos(a)*R])
   }
   rings.push(ring)
  }
  for(let j=1;j<7;j++)for(let i=0;i<36;i++){
   const l=(i+1)%36,A=rings[j-1][i],C=rings[j-1][l],D=rings[j][l],E=rings[j][i];
   const c=j===6?'#ffbd35':j===5?'#e44c1c':['#553744','#4a3441','#704243','#623443'][Math.floor(r()*4)];
   B.tri(A,C,E,c);if(j<6)B.tri(C,D,E,c);
   if(j<5&&i%9===3){
    const mid=(u,v,k)=>[u[0]+(v[0]-u[0])*k,u[1]+.85,u[2]+(v[2]-u[2])*k];
    B.bar('#fc531f',mid(A,C,.5),mid(E,D,.5),.92);
    B.bar('#ffb938',mid(A,C,.5),mid(E,D,.5),.51)
   }
  }
  for(let i=0;i<11;i++)B.part('round',i<5?'#574252':'#8b7e85',x+i*i*.68,y+87+8*i,z+sin(i)*7,8+i,10+i,9+i)
  break
 }
 case 'pine':
  lighthouse(B,b,x,y,z,1.18);break;
 case 'snow':case 'ridge':{
  const ice=b.type==='snow';
  for(let i=0;i<6;i++){
   let X=x+(i?cos(i*2)*48:0),Z=z+(i?sin(i*2)*42:0),h=i?32+r()*61:117;
   B.blocks.push([X,Z,24]);
   B.part('cliff',ice?'#7694ae':'#954438',X,y+h*.42-12,Z,23,h+27,23,i);
   B.part('cliff',ice?'#e2ffff':'#dc7741',X,y+h*.92,Z,19,9,19,i);
   if(!i&&ice)building(B,b,X,y+h*.92+5,Z,0,1.5,true,true)
  }break}
 case 'forest':{
  B.blocks.push([x,z,11]);
  const haunted=b.name==='Tanglewood',alpine=b.name==='Giantfoot',orchard=b.name==='Lost Orchard';
  const bark=haunted?'#372238':alpine?'#683929':'#654032';
  const inks=haunted?['#322041','#63274d','#ad3651','#ff8759']:
   alpine?['#18354e','#295a66','#438d88','#99dec2']:
   orchard?['#923851','#dd5362','#ff9367','#ffdf87']:['#14404a','#137452','#52ad53','#b9ea62'];
  // Photographed boughs on the giant's own limbs.
  const clump=['clump:'+(haunted?'aspen':orchard?'blossom':alpine?'pine':'oak'),haunted?'#e8a58a':orchard?'#ffd9d2':alpine?'#c6dcd4':'#d3e2bd'];
  const leafy=(p,w,h,d,a)=>REAL?(B.photo??=[]).push([clump[0],...p,[w/25,h/19,d/25],a,clump[1]]):crown(B,inks,...p,w,h,d,a,true,orchard);
  const base=[x,y-5,z],fork=[x-3,y+34,z+1],bend=[x+5,y+54,z-2];
  B.bar(bark,base,fork,9);B.bar(bark,fork,bend,6);
  for(let i=0;i<10;i++){
   const a=i*2.4+b.id,u=cos(a),v=sin(a),r=(alpine?35-i*2:32+6*sin(i*7)),h=haunted?48+sin(i)*15:alpine?44+i*6:55+i*3;
   const root=[x+u*13,y+6,z+v*13],knee=[x+u*r*.64,y+h-15,z+v*r*.64],tip=[x+u*r,y+h,z+v*r];
   B.bar(bark,[x,y+19,z],root,4);B.bar(bark,root,[x+u*30,y-6,z+v*30],2.5);
   B.bar(bark,i<4?fork:bend,knee,3.7);B.bar(bark,knee,tip,2.4);
   leafy(tip,25,alpine?10:16,23,a);
   if(haunted||!alpine&&i%2===0){
    const end=[tip[0]+v*9,tip[1]-22-i,tip[2]-u*9];
    B.bar(bark,tip,end,.44);
    B.part('round',haunted?'#ff6d39':'#fff490',...end,1.3,3,1.3)
   }
  }
  const top=[x-6,y+(alpine?109:haunted?71:91),z];
  B.bar(bark,bend,top,4);leafy(top,alpine?15:32,19,28,b.id);
  break}
 default:
  building(B,b,x,y,z,0,3.4,true,true);
  B.blocks.push([x,z,36])
 }
}
// REAL: planted as photographed trees when the district is finished. The random numbers are
// still drawn, so everything after them stands where it always did.
function blossom(B,x,y,z,k,r,full){
 if(REAL){for(let i=0;i<253;i++)r();(B.photo??=[]).push(['blossom',x,y,z,k*(.6+.12*Math.abs(sin(x*3.1+z))),x*1.7+z]);return}
 growPainted(B,tint,'sakura',0,full,[x,y,z],k*.88,Math.floor(100*r()));
 for(let j=1;j<253;j++)r()
}
function arch(B,x,y,z,k){
 for(const s of [-1,1]){
  const X=x+s*9*k;
  B.part('cylinder','#c83224',X,y+8*k,z,k,22*k,k);
  B.part('cylinder','#282444',X,y+k,z,k*1.3,k*5,k*1.3);
  B.part('round','#ff9639',X-s*2.6*k,y+13*k,z,1.2*k,1.9*k,1.2*k);
  B.bar('#17283a',[X,y+19*k,z],[x+s*15*k,y+20.5*k,z],.86*k);
  B.blocks.push([X,z,1+k])
 }
 B.part('box','#c93223',x,y+15*k,z,24*k,1.1*k,k);
 B.part('box','#dd4b26',x,y+18*k,z,27*k,1.6*k,2*k);
 B.part('box','#19334c',x,y+19*k,z,21*k,1.4*k,2.4*k);
 B.part('box','#ffd869',x,y+16*k,z,2.3*k,3.9*k,1.4*k)
}
function tower(B,x,y,z,k,n){
 B.blocks.push([x,z,k*13]);
 for(let i=0;i<n;i++){
  const w=k*(16-i*1.45),Y=y+i*k*11;
  B.part('box','#ffdfaa',x,Y+4*k,z,w*1.45,k*10,w*1.45);
  for(const s of [-1,1])for(let j=-2;j<=2;j++){
   B.part('box','#8d2323',x+j*w*.34,Y+4*k,z+s*w*.73,k,10*k,k);
   B.part('box','#772536',x+s*w*.73,Y+4*k,z+j*w*.34,k,10*k,k);
   if(j<2)B.part('box','#ffa53a',x+(j+.5)*w*.34,Y+4*k,z+s*w*.74,w*.21,k*4,k)
  }
  for(const s of [-1,1]){
   B.part('box','#aa2c23',x,Y+8*k,z+s*w*.84,2*w,1.3*k,k);
   for(const j of [-1,1])B.bar('#205169',[x+s*w*.72,Y+10*k,z+j*w*.72],[x+s*w*1.05,Y+13*k,z+j*w*1.05],k*.95)
  }
  B.part('roof','#193951',x,Y+12*k,z,w*1.46,k*8,w*1.46);
  B.part('roof','#297987',x,Y+13*k,z,w*1.37,k*8,w*1.37)
 }
 B.part('cone','#ffc24e',x,y+(n*11+8)*k,z,1.7*k,13*k,1.7*k)
}
function spire(B,x,y,z,h,s){
 B.part('cliff',s,x,y+h*.39,z,h*.18,h*.87,h*.18);
 B.part('cone','#bbf9ff',x,y+h*.94,z,h*.16,h*.27,h*.16)
}
function coral(B,x,y,z,k,r){
 let s=r()>.5?'#ff6350':'#fd74ae';
 B.bar(s,[x,y-1,z],[x,y+8*k,z],k);
 for(let j=0;j<5;j++){
  const a=j*2.4,X=x+cos(a)*4*k,Z=z+sin(a)*4*k;
  B.bar(s,[x,y+(j+1)*k,z],[X,y+(j+3)*k,Z],k*.68);
  B.bar(s,[X,y+(j+3)*k,Z],[X,y+(j+7)*k,Z],k*.65);
  B.part('ball','#ffdf98',X,y+(j+7)*k,Z,k,k,k)
 }
}
function fungus(B,x,y,z,k,r){
 B.part('cliff','#fff1bf',x,y+6*k,z,1.85*k,14*k,1.85*k);
 B.part('round','#ffe3ac',x,y+12*k,z,8*k,1.5*k,8*k);
 B.part('round',r()>.5?'#db4055':'#944aba',x,y+14*k,z,8.2*k,4*k,8.2*k);
 for(let a=0;a<6;a++)B.part('ball','#fff399',x+5*k*cos(a),y+16.6*k,z+5*k*sin(a),1.2*k,k,1.2*k)
}
function wonder(B,b,x,y,z,r,detail){
 const type=b.type;
 if(type==='sakura'){
  if(b.culture==='han'){
   building(B,b,x,y,z,0,2.45,detail,true);B.blocks.push([x,z,26])
  }else tower(B,x,y,z,1.2+b.style*.17,5);
  if(b.culture==='edo')for(const [X,Z] of [[8,31],[-6,-6],[0,-41]])arch(B,X,elevation(b,X,Z),Z,1);
  if(detail){
   for(const s of [-1,1]){
    for(let i=0;i<8;i++){
     const Z=49-i*12,X=8*sin(.04*Z)+s*(10+r()*3),Y=elevation(b,X,Z);
     B.part('box','#654353',X,Y+2,Z,.75,6,.75);
     B.part('box','#ffad46',X,Y+5,Z,1.7,2,1.7);
     B.part('roof','#224055',X,Y+6.6,Z,2.1,1.4,2.1);
     if(i%3===0)blossom(B,X+17*s,Y,Z,1.12,r,true)
    }
   }
  }
 }else if(type==='sky'){
  building(B,b,x,y,z,0,1.55,detail,true);B.blocks.push([x,z,17]);
  for(let j=0;j<16;j++){
   const a=j*tau/16,X=x+cos(a)*29,Z=z+sin(a)*29,h=j%4?24:37;
   B.part('cylinder','#fff1cb',X,y+h/2-4,Z,2.6,h+8,2.6);
   B.part('cylinder','#d79842',X,y+h,Z,3.4,3,3.4);
   B.part('cone','#158b9b',X,y+h+8,Z,4,15,4)
  }
  for(let i=0;i<50;i++){
   const [X,Z]=b.points[i*2];B.part('round','#fff7ed',X*.74,279,Z*.74,45,19,41)
  }
  B.part('round','#ffc452',x,y+92,z,15,15,15)
 }else if(type==='spore'){
  fungus(B,x,y,z,5,r);B.blocks.push([x,z,11]);
  for(let i=0;i<6;i++)fungus(B,x+cos(i)*40,y,z+sin(i)*40,1.7+r(),r)
 }else if(type==='coral'){
  for(let i=0;i<8;i++){
   const a=i*tau/8,X=x+cos(a)*32,Z=z+sin(a)*32;
   coral(B,X,y,Z,2.1,r);B.part('cylinder','#e6c087',X,y+8,Z,4,20,4)
  }
  B.part('round','#ffefcc',x,y+25,z,13,13,13)
 }else if(type==='crystal'){
  for(let i=0;i<13;i++){
   const X=x+sin(i*2.4)*i*4,Z=z+cos(i*2.4)*i*4,h=100-i*6;
   spire(B,X,y-3,Z,h,i%2?'#69bbda':'#9473da');B.blocks.push([X,Z,h*.18])
  }
 }else return false;
 return true
}


const leaves=solid.clone();
leaves.onBeforeCompile=shader=>{
 shader.uniforms.thinEnabled=lighting.transmission;
 shader.uniforms.breeze=wind;shader.uniforms.washMap=grain;
 shader.uniforms.clearing=parting;shader.uniforms.guard=watch;shader.uniforms.focus=focus;
 shader.vertexShader='varying vec3 foliage; uniform float breeze;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  vec3 origin=instanceMatrix[3].xyz;
  float gust=sin(breeze*1.9+origin.z*.127+origin.x*.18+position.y*.15);
  float bark=max(0.,position.y);
  transformed.x+=gust*min(.84,position.y*.045)*(1.+instanceColor.g);
  transformed.x+=instanceColor.r*min(4.,bark*.16)*sin(bark*.32+origin.x);
  transformed.y+=instanceColor.b*sin(breeze*2.2+origin.z)*min(1.4,bark*.065);
  transformed.xz*=1.-.24*instanceColor.r;
  transformed.z+=sin(1.4*breeze+origin.x*.11)*position.y*.018;
  foliage=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
 `);
 shader.vertexShader=shader.vertexShader.replace('#include <color_vertex>',`
  vColor.xyz=color.xyz;
  float canopy=smoothstep(0.,8.,position.y);
  vColor.xyz=mix(vColor.xyz,vec3(.15,.63,.75),instanceColor.g*.25*canopy);
  vColor.xyz=mix(vColor.xyz,vec3(.9,.29,.47),instanceColor.b*.29*canopy);
  vColor.xyz*=vec3(1.)-instanceColor.r*vec3(.68,.82,.73);
 `);
 shader.fragmentShader='uniform float thinEnabled; uniform sampler2D washMap; varying vec3 foliage; uniform float clearing; uniform vec3 guard,focus;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec3 r=focus-cameraPosition,rel=foliage-cameraPosition;
 float d=dot(rel,r)/max(dot(r,r),.001);
 if(clearing>.02&&foliage.y>focus.y+1.5&&fract(dot(floor(gl_FragCoord.xy),vec2(.47,.31)))<clearing*(1.-smoothstep(52.,84.,length(foliage.xz-focus.xz))))discard;
 // What stands between you and the captain gives way. A trunk beside the captain stays as a veil: it stops you, so you must see it.
 if(d<1.&&length(rel-d*r)<5.5&&(d<.5||foliage.y>focus.y+4.5||fract(dot(floor(gl_FragCoord.xy),vec2(.47,.31)))>.42))discard;
 vec2 stroke=foliage.xy+vec2(.71,.31)*foliage.z;
 vec4 leaves=texture2D(washMap,stroke*vec2(.026,.048));
 float daub=dot(leaves,vec4(.34,.35,.23,.08));
 float tilt=sin(stroke.x*1.6+stroke.y*.65+leaves.r*4.);
 float sunspot=smoothstep(.61,.69,daub+.04*tilt);
 float pool=smoothstep(.32,.47,daub);
 // Painted foliage remains painted: only green or pale blossom daubs.
 float leafColor=max(smoothstep(.0,.13,diffuseColor.g-diffuseColor.r),smoothstep(.035,.13,diffuseColor.b-diffuseColor.g));
 pirateThin=.27*thinEnabled*leafColor*smoothstep(3.,12.,foliage.y-guard.y)*(1.-smoothstep(180.,440.,length(rel)));
 diffuseColor.rgb*=vec3(.73,.68,.87)+pool*vec3(.34,.39,.24)+sunspot*vec3(.34,.33,.15);
 diffuseColor.rgb+=vec3(.11,.088,.03)*sunspot;
  `).replace('#include <dithering_fragment>','gl_FragColor.a=.28;');
};
if(REAL)leaves.onBeforeCompile=real.greens();
const sprigs=leaves.clone();
if(REAL){sprigs.onBeforeCompile=real.greens(true);sprigs.customProgramCacheKey=()=>'photo-sprigs';sprigs.map=foliage;sprigs.alphaTest=.42}
// Which photographed tree stands in for each painted one.
const icyLand=b=>b.cold||['snow','crystal'].includes(b.type)||b.biome==='snow'||b.biome==='crystal';
const aridLand=b=>!icyLand(b)&&(b.dry||['cactus','desert','ridge','volcano'].includes(b.type)||['cactus','desert','mesa','savanna'].includes(b.biome));
// Solid specimens carry vein coordinates, not cutout UVs. Keep alpha
// testing off in their shadow pass so stems and fronds cast full shadows.
const solidPlant=REAL?sprigs.clone():null;
if(REAL){
 solidPlant.alphaTest=0;solidPlant.onBeforeCompile=sprigs.onBeforeCompile;
 solidPlant.customProgramCacheKey=()=>'solid-plant'
}
const acacia=[.62,.58,.2],bluegum=[.36,.60,.56];
function realTree(type,style,near,icy=false){
 const seed=style*77+type.length*13+5;
 if(['palm','desert','canal'].includes(type))return specimen('palm',seed,near,style);
 if(['bamboo','spore','cactus'].includes(type))return specimen(type,seed,near,style);
 if(type==='sakura')return photoTree('blossom',seed,near,{size:.86,tint:['#ffffff','#fff4f6','#ffd9e0'][style%3]});
 if(type==='pine'||type==='snow'||type==='tundra')return photoTree('pine',seed,near,{size:type==='snow'?.8:.9,snow:type==='snow'||icy,tint:['#d8e4d0','#e6efdc','#c9dcd6','#f0e2c4','#cfe0d2'][style]});
 if(type==='cypress')return photoTree('column',seed,near,{size:.86,tint:'#a9bb9a'});
 if(type==='savanna')return photoTree('spread',seed,near,{size:.92,tint:acacia,dye:true,flat:.36});
 if(type==='marsh')return photoTree('spread',seed,near,{size:.72,marsh:true,tint:'#b9cbb0'});
 if(type==='cloudwood')return photoTree('oak',seed,near,{size:1.28,tint:'#b4cdb0'});
 if(type==='sky')return photoTree('ash',seed,near,{size:.9,tint:'#d5f0dc'});
 if(['town','forest'].includes(type)){
  const k=type==='forest'?1.32:.88;
  return photoTree(style===2?'aspen':style%2?'ash':'oak',seed,near,{size:k,tint:['#dfe9cf','#e2efd2','#ffffff','#f2f5d6','#cfe3d4'][style]})
 }
 return null
}
function plantPhotos(m,B,near){
 const groups=new Map();
 for(const p of B.photo||[]){if(!groups.has(p[0]))groups.set(p[0],[]);groups.get(p[0]).push(p)}
 for(const [kind,list] of groups){
  const key='planted:'+kind+near;
  if(!orchard.has(key))orchard.set(key,
   kind==='coconut'?specimen('palm',34,near):kind==='rush'?photoGrass(rand(552),{habitat:'bog',tall:1.08}):
   kind==='dune'?photoGrass(rand(231),{habitat:'meadow',dye:true,tint:[.78,.66,.32],tall:.82}):
   kind.startsWith('clump:')?photoCrown(kind.slice(6),near,list[0][6]):photoTree(kind,21,near,{tint:'#fff2f5'}));
  const it=new T.InstancedMesh(orchard.get(key),kind==='coconut'?solidPlant:sprigs,list.length);
  list.forEach(([,x,y,z,k,a],i)=>{tmp.position.set(x,y,z);tmp.rotation.set(0,a,0);if(Array.isArray(k))tmp.scale.set(...k);else tmp.scale.setScalar(k);tmp.updateMatrix();it.setMatrixAt(i,tmp.matrix)});
  it.instanceColor=new T.InstancedBufferAttribute(new Float32Array(list.length*3),3);
  it.castShadow=it.receiveShadow=near;m.add(it)
 }
}
function realGrass(b,patch){
 const snow=icyLand(b),arid=aridLand(b),prairie=b.biome==='prairie',wet=b.biome==='marsh';
 const habitat=snow?'frost':arid?'scrub':prairie?'meadow':wet?'bog':
  ['palm','coral','canal'].includes(b.biome)?'palm':patch===1?'fern':'bush';
 const flower=arid||snow||patch===2?null:b.type==='sakura'?'#ffd4da':['#f0c65c','#fff6da','#e78560','#b68ce4','#eed382'][b.style];
 return photoGrass(rand(571+b.style+patch*701),{habitat:patch?habitat:'',flower,dye:snow||arid||prairie,
  tint:snow?[.66,.62,.52]:arid||prairie?[.80,.58,.24]:wet?'#c5d3a0':'#e9f2c4',
  tall:prairie?1.34:snow?.68:arid?.88:.96})
}
const orchard=new Map();
// The elder tree carries lanterns on its established scaffolding.
function crown(B,inks,x,y,z,w,h,d,seed,fine,flowers=false){
 growPainted(B,tint,flowers?'sakura':'forest',0,true,[x,y,z],w/12,Math.floor(seed*51),inks,true)
}
function flora(type,style,r,detail,variant=0){
 const B=new Batch(),spore=type==='spore';
 const rock=type==='volcano'||type==='ridge';
 if(type==='tundra'||type==='mesa'){
  const ice=type==='tundra';
  for(let i=0;i<4;i++){
   const h=(ice?4:18)*(1-i*.19);
   B.part('cliff',ice?'#71b4db':'#b74629',i*2,h*.39,sin(i)*3,3,h,3,i);
   B.part('cliff',ice?'#effbff':'#f78d51',i*2,h*.89,sin(i)*3,2.56,h*.18,2.6,i)
  }
 }else if(type==='prairie'){
  for(let i=0;i<9;i++){
   const x=cos(i*2.4)*2,z=sin(i*2.4)*2,h=1+r()*3;
   B.tri([x-.25,-1,z],[x+.25,-1,z+.3],[x+1,h,z],'#bb8c29');
   B.part('ball','#ffda78',x+1,h,z,.25,.96,.29)
  }
 }else if(rock){

  const shade=type==='volcano'?'#47324b':'#9c392d';
  B.part('cliff',shade,0,3,0,6,14,5,.6);
  B.part('cliff','#e16142',0,10,0,4.85,1.3,4,.6);
  if(detail)for(let i=0;i<6;i++)B.part('ball','#562738',cos(i)*5,1,sin(i)*5,2,4*r(),3)
 }else if(type==='crystal'){
  spire(B,0,-2,0,25,style%2?'#7851c6':'#328caf');
  if(detail)for(let i=0;i<5;i++)spire(B,cos(i)*4,-2,sin(i)*4,7+r()*9,i%2?'#70d6e0':'#a375c3')
 }else if(type==='cactus'){
  B.part('cylinder','#338862',0,5,0,1.62,14,1.62);
  if(detail)for(let s of [-1,1]){
   B.bar('#379851',[0,4+s,0],[4*s,6+s,0],1);
   B.bar('#61b356',[4*s,6+s,0],[4*s,11+s,0],1);
   B.part('round','#fd5866',4*s,11+s,0,1.1,.92,1.25)
  }
 }else if(type==='coral'&&detail)coral(B,0,0,0,1.5,r);
 else if(spore){
  const cap=['#e13c59','#5830b2','#e57b22','#e63971','#438adb'][style];
  B.part('cliff','#ffdca8',0,6,0,1.95,16,1.95);
  B.part(detail?'round':'ball',cap,0,14,0,8,4.9,8);
  if(detail){
   B.part('round','#ffce7a',0,12,0,7.7,1.8,7.7);
   for(let j=0;j<16;j++){
    const a=j*2.4,k=2+r()*5;
    B.part('ball','#ffedc3',cos(a)*k,14+4.85*sqrt(1-k*k/64),sin(a)*k,1,.45,1)
   }
  }
 }else growPainted(B,tint,type,style,detail,[0,0,0],1,variant);
 return B.finish(leaves).geometry
}
function grass(b,r){
 const B=new Batch(),bloom=b.type==='sakura',snow=b.cold,arid=b.dry||b.biome==='prairie'||['cactus','desert','ridge','volcano'].includes(b.type);
 const dark=snow?'#78bcd5':arid?'#af5d30':b.type==='crystal'?'#7956a9':'#68a64e',tip=snow?'#f3ffff':arid?'#ffdf86':b.type==='crystal'?'#99edff':'#c9dd5f';
 for(let i=0;i<30;i++){
  const x=r()*6-3,z=r()*6-3,h=.32+r()*.84;
  B.tri([x-.17,-.4,z],[x+.21,-.32,z+.08],[x+.42,h,z+.24],i%4?dark:tip)
 }
 if(!arid&&!snow){
  const petal=bloom?'#ff77ae':['#ffce34','#fffbee','#ed645d','#b992ff','#feac35'][b.style];
  for(let j=0;j<3;j++){
   const x=j*.66,y=1.32-r()*.64,z=sin(j);
   for(let i=0;i<5;i++){
    const a=i*tau/5;
    B.tri([x,y,z],[x+cos(a)*.48,y+.35,z+sin(a)*.48],[x+cos(a+1)*.5,y+.22,z+sin(a+1)*.5],j===0?'#fffbe1':petal)
   }
   B.tri([x-.12,y+.12,z],[x+.17,y+.12,z+.08],[x,y+.37,z+.14],'#ffd749')
  }
 }
 // Small stones, leaf litter and drift fragments share the tuft instance.
 for(let i=0;i<5;i++){
  const x=r()*6-3,z=r()*6-3,a=r()*tau,w=.13+r()*.32;
  if(i<2||arid||snow){
   B.part('ball',snow?'#d7f1ff':arid?i%2?'#aa6343':'#ebaf69':i?'#767367':'#b4ab85',x,.04,z,w,w*.61,w*.81,a)
  }else{
   const dx=cos(a)*w,dz=sin(a)*w,c=bloom?'#ffaec5':b.wet?'#99be42':'#de9a43';
   B.tri([x-dx,.06,z-dz],[x+dz*.5,.12,z-dx*.5],[x+dx,.06,z+dz],c);
   B.tri([x-dx,.06,z-dz],[x-dz*.5,.07,z+dx*.5],[x+dx,.06,z+dz],c)
  }
 }
 return B.finish(leaves).geometry
}
// The same seed supplies all levels, so trees stay planted as detail changes.
// A second canopy silhouette appears in scattered stands rather than
// switching a whole forest to one model at a region boundary.
function strangeTree(kind,detail){
 const B=new Batch();
 growPainted(B,tint,kind,0,detail);
 return B.finish(leaves).geometry
}
function grove(b,I,J,level){
 const grassOnly=level===3,side=grassOnly?48:144;
 const slope=REAL&&grassOnly?[]:null;
 const patch=slope?Math.floor(rand(1441+I*47131+J*7919+b.id*941)()*3):0;
 const r=rand(31201*b.id+Math.imul(196613,I)+72577*J+2026),list=[],tones=[];
 const sparse=['tundra','mesa','savanna'].includes(b.biome)||['cactus','desert','volcano','ridge','coral','crystal'].includes(b.type);
 const count=grassOnly?(sparse||b.type==='snow'?33:115):sparse?7:b.type==='forest'?30:16;
 for(let p=0;p<count;p++){
  const x=(I+r())*side,z=(J+r())*side,k=(.65+r()*.86),a=r()*tau;
  const field=sin(x*.015+b.id)*cos(z*.012)+.41*sin(z*.027+x*.023);
  if(field<-.53||coastDistance(b,x,z)<(grassOnly?46:b.biome==='marsh'?-5:64))continue;
  if(grassOnly&&['town','desert','sakura','canal'].includes(b.type)&&abs(x)>26&&abs(x)<171&&abs(z)<181)continue;
  const path=roadDistance(b,x,z);
  if(path<(grassOnly?5.5:15))continue;
  if(b.districts.some(s=>{
   const u=x-s.x,v=z-s.z;
   if(s.kind==='fort')return abs(u)<95&&abs(v)<95||b.name==='Lark Quay'&&abs(u)<81&&v>=95&&v<194;
   if(s.kind==='fortress-port')return abs(u)<283&&abs(v)<276;
   if(s.kind==='marine-hq')return abs(x-s.x)<170&&abs(z-s.shore)<300;
   if(s.kind==='stage')return abs(u)<95&&abs(v)<95;
   if(s.kind==='castle')return abs(u)<76&&abs(v)<122;
   if(s.kind==='rust-keep')return abs(u)<106&&abs(v)<118;
   if(s.kind==='ward')return abs(u*s.dz-v*s.dx)<40&&abs(u*s.dx+v*s.dz)<s.end/2+23;
   if(!grassOnly&&s.kind==='center'&&['town','desert','sakura','canal'].includes(b.type)&&abs(x)<183&&abs(z)<189)return true;
   if(s.kind==='capital')return (abs(u)<212&&abs(v)<212)||(abs(u)<46&&v>0&&v<320);
   if(s.kind==='town'||s.kind==='port'){
    const limit=s.kind==='town'?148:122;
    if((abs(u)<limit&&abs(v)<70)||(abs(v)<limit&&abs(u)<70))return true
   }
   if(['port','manor','farm'].includes(s.kind))return abs(u)<94&&abs(v)<106;
   if(grassOnly)return s.kind==='town'&&abs(u)<69&&abs(v)<69;
   return u*u+v*v<(s.kind==='town'?100:120)**2||(abs(u)<34&&v>0&&v<211)
  }))continue;
  const h=level===0?terrain(b,x,z,coastDistance(b,x,z)):elevation(b,x,z,slope);
  tmp.position.set(x,h,z);tmp.rotation.set(0,a,0);
  const size=k*(grassOnly?.91:1.02+.42*field);
  tmp.scale.set(size,size*(grassOnly?1:1.1+.25*sin(x)),size);
  const m=realm(b,x,z);
  tones.push(m.dark,m.magic,m.play);
  tmp.scale.y*=1+.32*m.magic+.29*m.dark;
  tmp.updateMatrix();
  if(slope){
   // Shear the foot of the clump onto the rendered triangle. Vertical
   // stems stay upright even on the flanks of a mountain.
   const e=tmp.matrix.elements;
   e[1]=e[0]*slope[0]+e[2]*slope[1];e[9]=e[8]*slope[0]+e[10]*slope[1]
  }
  list.push(...tmp.matrix.elements)
 }
 if(!list.length)return null;
 const zone=realm(b,(I+.5)*side,(J+.5)*side);
 const alt=!grassOnly&&rand(Math.imul(I,187169)+Math.imul(J,281947)+b.id*7919+89611)()<zone.power*.78;
 const kind=zone.play>.48?'candy':zone.dark>.39?'thorn':'gem';
 const icy=REAL&&icyLand(b),arid=REAL&&aridLand(b);
 // Alternate branching templates between stands without changing
 // placement, instance count, or the choice on a detail transition.
 const variant=REAL||grassOnly||alt||!['forest','town','sakura','sky','savanna','marsh','cloudwood'].includes(b.biome)?0:Math.abs(I*7+J*11+b.id)%3;
 const key=slope?b.biome+":"+b.style+":under"+patch+":"+icy+":"+arid:alt?kind+level+(icy?'ice':arid?'dry':''):b.biome+':'+b.style+':'+level+':'+variant+(icy?'ice':arid?'dry':'');
 if(REAL&&!orchard.has(key)){
  const near=level===2,g=alt&&icy&&kind!=='thorn'?photoTree('pine',61,near,{size:.86,snow:true,tint:'#c9dcd8'}):alt?(kind==='thorn'?photoTree('bare',91,near,{size:.95}):kind==='candy'?photoTree('blossom',37,near,{size:1.05}):arid?photoTree('spread',53,near,{size:.8,tint:[.50,.56,.36],dye:true,flat:.42}):photoTree('ash',53,near,{size:.95,tint:bluegum,dye:true})):
   grassOnly?realGrass(b,patch):realTree(b.biome,b.style,near,icy);
  if(g)orchard.set(key,g)
 }
 if(!orchard.has(key))orchard.set(key,alt?strangeTree(kind,level===2):grassOnly?grass(b,rand(571)):flora(b.biome,b.style,rand(159+b.style),level===2,variant));

 const geo=orchard.get(key),m=new T.InstancedMesh(geo,geo.userData.solidPlant?solidPlant:geo.userData.photo?sprigs:geo.attributes.uv?painted(leaves):leaves,list.length/16);m.instanceMatrix.array.set(list);
 m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(tones),3);
 m.castShadow=level===2;m.receiveShadow=level>=2;return m
}
// 133 · Solid exactly where the rock you see comes out of the grass, not in a wide circle around it.
// Between two spokes the edge is looked up once more, so no notch is left that a captain could catch in.
function footOf(b,X,Z,W,rings){
 const N=rings[0].length,edge=[],out=[];
 for(let k=0;k<N*2;k++){
  const p=rings.map(ring=>{const q=ring[k>>1],w=ring[((k>>1)+(k&1))%N];return [(q[0]+w[0])/2,(q[1]+w[1])/2,(q[2]+w[2])/2]});
  const over=p.map(([x,y,z])=>y-elevation(b,x,z)-1.5);let at=p[0];
  for(let j=1;j<p.length;j++)if(over[j]>0){const f=over[j-1]>0?0:over[j-1]/(over[j-1]-over[j]);at=[0,0,0].map((_,i)=>p[j-1][i]+(p[j][i]-p[j-1][i])*f);break}
  edge.push([at[0]-X,at[2]-Z,hypot(at[0]-X,at[2]-Z)||1])
 }
 // How far a spot inside lies from the edge line.
 const room=(u,v)=>{let d=1e9;for(let i=0;i<edge.length;i++){const [a,c]=edge[i],[p,q]=edge[(i+1)%edge.length],x=p-a,z=q-c,t=clamp(((u-a)*x+(v-c)*z)/(x*x+z*z||1),0,1);d=min(d,hypot(u-a-x*t,v-c-z*t))}return d};
 out.push([X,Z,room(0,0)+1]);
 const put=(u,v,nx,nz)=>{// a row of circles going inwards: the first touches the edge from inside, the last reaches the middle
  let to=-.9,last=0;
  for(let n=0;n<6;n++){let r=W*.3;while(r>3&&room(u+nx*(to+r),v+nz*(to+r))<r-1.6)r*=.84;const x=u+nx*(to+r),z=v+nz*(to+r),d=room(x,z);
   if(n&&d<=last)break;last=d;out.push([X+x,Z+z,r]);to+=r*1.5;if(r<=3)break}
 };
 for(let i=0;i<edge.length;i++){
  const [a,c]=edge[i],[p,q]=edge[(i+1)%edge.length],L=hypot(p-a,q-c);if(L<.5)continue;
  const s=a*q-c*p>0?1:-1,nx=-(q-c)/L*s,nz=(p-a)/L*s,m=Math.max(1,Math.ceil(L/22));
  for(let k=0;k<m;k++)put(a+(p-a)*(k+.5)/m,c+(q-c)*(k+.5)/m,nx,nz)
 }
 return out
}
// Distinctive skylines above the tree line. Small, rocky islands have fewer spires.
function pinnacles(b){
 const blocks=[],B=new Batch(),r=rand(61811+b.id*7919);
 const cold=['snow','crystal','pine'].includes(b.type);
 const [base,side,crown]=cold?['#405684','#6a9fbe','#f6fdff']:
  b.type==='desert'||b.type==='cactus'?['#994537','#db6b3d','#ffbe61']:
  b.type==='volcano'||b.type==='ridge'?['#4d2b49','#973947','#ef6436']:
  b.type==='spore'?['#362c56','#7a4c74','#fa8588']:
  b.type==='sakura'?['#3d4564','#658598','#ffcbd3']:['#26485a','#487974','#8ec147'];
 const n=b.relief==='lagoon'?5:b.relief==='karst'?23:14;
 for(let i=0;i<n;i++){
  const a=i*2.4+b.id*.37,R=.21+r()*.61;
  let X=cos(a)*b.w*R,Z=sin(a)*b.h*R;
  if(!i){X=-min(451,b.w*.23);Z=-min(874,b.h*.31)}
  const d=coastDistance(b,X,Z);
  if(d<270||b.sites.some(s=>hypot(X-s.x,Z-s.z)<450)||roadDistance(b,X,Z)<360)continue;
  const h=min(d*.95,(i?185+r()*416:526)*(b.relief==='dunes'?.48:1));
  // Sections follow one continuous eroded surface. The displaced summit,
  // branching spurs and snow line share the same coordinates at every seam.
  const kind=b.type==='volcano'&&i%3===0?'caldera':
   ['table','badlands','dunes'].includes(b.relief)?'mesa':
   ['karst','limestone','ravine'].includes(b.relief)?'tower':
   ['glacier','alpine','cordillera'].includes(b.relief)?'horn':
   ['dome','spine','horn','dome','tower'][(i+b.id)%5];
  const ice=cold||b.biome==='tundra'||(kind==='horn'&&h>470&&b.relief==='cordillera');
  const W=min(roadDistance(b,X,Z)*.74,d*.72,...b.sites.map(s=>(hypot(X-s.x,Z-s.z)-(s.kind==='capital'?275:165))*.72),h*({caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[kind]));
  const phase=r()*tau,lean=r()*.44-.22,turn=r()*tau;
  const top=elevation(b,X,Z)+h*.9;
  const profile={
   caldera:[1,.81,.58,.38,.22,.17,.12,0],
   mesa:[1,.81,.65,.61,.59,.53,.27,0],
   tower:[1,.74,.6,.53,.48,.39,.25,0],
   horn:[1,.78,.52,.36,.22,.14,.07,0],
   spine:[1,.77,.59,.48,.41,.31,.17,0],
   dome:[1,.93,.8,.7,.54,.41,.24,0]
  }[kind];
  const rings=[],N=18;
  for(let j=0;j<profile.length;j++){
   const ring=[],t=[0,.15,.36,.56,.75,.9,.97,1][j];
   for(let k=0;k<N;k++){
    const a=k*tau/N,spur=.14*sin(5*a+phase+t)+.095*cos(8*a-2*t)+.11*sin(3*a+phase);
    const R=profile[j]*(.94+spur+.05*r()),u=W*(R*cos(a)+t*lean),v=W*R*sin(a)*(kind==='spine'?.5:.87);
    const x=X+u*cos(turn)-v*sin(turn),z=Z+v*cos(turn)+u*sin(turn);
    let y=top-h*(1-t)*.93;
    if(!j)y=Math.min(y,elevation(b,x,z))-32;
    else if(j<7)y+=h*((r()-.5)*.072+.09*spur+.038*sin(4*a+phase));
    if(kind==='caldera'&&j>5)y-=h*(j===6?.17:.26);
    ring.push([x,y,z])
   }
   rings.push(ring)
  }
  blocks.push(...footOf(b,X,Z,W,rings));
  for(let j=1;j<rings.length;j++)for(let k=0;k<N;k++){
   const l=(k+1)%N,A=rings[j-1][k],C=rings[j-1][l],D=rings[j][l],E=rings[j][k];
   const layer=j/7,face=.5+.5*cos(5*k+phase),tone=tint(base).clone().lerp(tint(side),.24+.46*layer+.25*face);
   if(kind==='mesa')tone.multiplyScalar(j%2?.97:.71);
   if(ice)tone.lerp(tint('#f1f9ff'),smooth((layer-.53+.23*cos(3*k+phase)) *3.8));
   else if(kind==='caldera'&&j>5)tone.lerp(tint('#ff6225'),j===7?.94:.35);
   else if(kind!=='horn'&&kind!=='spine')tone.lerp(tint(crown),smooth((layer-.72)*3.9)*.84);
   B.tri(A,E,C,tone);if(j<7)B.tri(C,E,D,tone)
  }

 }
 if(!B.p.length)return null;
 const mesh=B.finish(stoneFace);mesh.userData.blocks=blocks;mesh.castShadow=false;return mesh
}
// Small paved streets connect doorways, with parallel stone gutters and
// painted paving blocks. Sample the ground along both axes on hillsides.
function plaza(B,x,z,at,b){
 const [cobble,light,trim]=b.alien?['#323349','#424659','#93724b']:[
  b.cold?['#a6b2c8','#c9d6de','#676f87']:['#be905f','#c39664','#ad8056'],
  ['#e3b568','#efc882','#b6783c'],
  b.culture==='loft'?['#706776','#988a85','#423f4b']:['#aba79d','#d4cec2','#787069'],
  ['#af6735','#cf9256','#693f30']
 ][b.paving];
 const planks=b.paving===3,rows=planks?52:26,span=130/rows,cols=planks?2:b.paving===0?1:6,w=12/cols;
 for(let turn=0;turn<2;turn++){
  const pt=(u,v)=>{
   const a=x+(turn?u:v),c=z+(turn?v:u);return [a,at(a,c)+.105,c]
  };
  for(let j=-rows/2;j<rows/2;j++){
   const u=j*span;
   if(turn&&abs(u+span/2)<5)continue;
   for(let k=0;k<cols;k++){
    const a=k*w-6,d=cols>2&&(k===0||k===cols-1)?trim:(k+j)%3?cobble:light;
    const end=u+span-(planks?.15:.04);
    const p=pt(u,a),q=pt(end,a),v=pt(end,a+w-.04),last=pt(u,a+w-.04);
    B.tri(p,q,v,d);B.tri(v,last,p,d)
   }
  }
 }
}
function district(b,s,i,detail){
 const B=new Batch(),r=rand(b.id*7919+i*3517+6931),at=(x,z)=>elevation(b,x,z);
 B.blocks=[];
 if(s.kind==='center'){
  const x=b.id?0:-24,z=b.id?0:-74,y=at(x,z);
  if(b.alien)alienMonument(B,b,x,y,z);
  else if(!wonder(B,b,x,y,z,r,detail))monument(B,b,x,y,z,r);
  if(b.culture&&b.sites.length===1&&coastDistance(b,60,32)>24){
   building(B,b,60,at(60,32),32,0,.86,detail);
   B.blocks.push([60,32,10])
  }
  // The big ports are built around a processional avenue. Radiating
  // streets leave long views toward the beacon or the central cascade.
  if(['town','canal','desert','sakura'].includes(b.type)){
   const extent=b.type==='sakura'?2:3;
   for(const sign of [-1,1])for(let j=0;j<extent;j++){
    const X=sign*(87+(b.type==='canal'?24:0)),Z=(j-1)*119;
    if(coastDistance(b,X,Z)<134)continue;
    settlement(B,b,X,Z,at,rand(32191+b.id*179+j*691+sign),detail);
    if(detail)plaza(B,X,Z,at,b)
   }
  }
  if(b.type==='sakura'&&detail){
   for(let j=0;j<2;j++){
    const Z=37-36*j;
    for(let i=-10;i<10;i++){
     const X=i*2,Y=y+22+.032*X*X;
     B.bar('#623944',[X,Y,Z],[X+2,y+22+.032*(X+2)**2,Z],.083);
     if(i%2===0){
      B.part('round',i%4?'#f73929':'#ff9d30',X,Y-1.3,Z,.8,1.17,.8);
      for(const sign of [-1,1])B.part('cylinder','#722934',X,Y-1.3+sign,Z,.45,.33,.45);
      B.part('cone','#ffc960',X,Y-2.86,Z,.17,.94,.17)
     }
    }
   }
  }
 }else if(['port','capital','manor','farm'].includes(s.kind)){
  buildDistrict(B,b,s,at,r,detail,settlement,plaza)
 }else if(s.kind==='ward'){
  wardBuildings(B,b,s,at,detail)
 }else if(s.kind==='rust-keep'){buildRustKeep(B,s,at,detail)
 }else if(s.kind==='castle'){buildCastle(B,b,s,at,detail)
 }else if(s.kind==='stage'){buildStage(B,b,s,at,detail)
 }else if(s.kind==='fortress-port'){
  B.crags=new Batch();
  buildFortressPort(B,s,at,detail,B.crags);
  const wood='#706157',brace='#51443b';
  for(let v=125;v<185;v+=2){
   const z=s.z+s.sign*v;B.part('box',wood,s.x,2.16,z,14,.58,1.95);
   if(v%8===5)for(const u of [-6.3,6.3])B.part('cylinder',brace,s.x+u,-.66,z,.38,6.7,.38);
  }
 }else if(s.kind==='marine-hq'){marineHQArt(B,globalThis.pirateMarineHQ,at,detail)
 }else if(s.kind==='fort'){buildFort(B,b,s,at,detail)
 }else if(s.kind==='town'){
  if(!academy(B,b,s,at,detail)){settlement(B,b,s.x,s.z,at,r,detail);
  if(detail)plaza(B,s.x,s.z,at,b)}
 }
 else wonderSite(B,b,s.x,s.z,at,r,detail,s.kind);
 const m=B.finish(scenery);m.userData.blocks=B.blocks;
 if(REAL)plantPhotos(m,B,detail);
 if(s.kind==='marine-hq'){
  const gate=new Batch();marineHQGate(gate,globalThis.pirateMarineHQ);
  m.userData.hqGate=gate.finish(scenery);m.add(m.userData.hqGate);
 }
 if(s.kind==='fortress-port'){
  m.userData.fleet=[];
  m.add(B.crags.finish(stoneFace));
  for(const {u,v,heading,id,size} of greyglassFleet){
   const hull=fleetModel(Batch,T,id);
   hull.position.set(s.x+u,0,s.z+s.sign*v);
   hull.rotation.y=heading;
   hull.scale.setScalar(size);
   m.add(hull);m.userData.fleet.push(hull);
  }
 }
 if(s.kind==='port'){
  m.userData.fleet=[];
  for(const dir of [-1,1]){
   const hull=new Batch();
   if(!berth(hull,b,s,dir))continue;
   const boat=hull.finish(scenery);
   boat.castShadow=detail;m.add(boat);m.userData.fleet.push(boat)
  }
 }
 if(B.rotor){
  const rotor=B.rotor.finish(scenery);
  rotor.position.set(s.x,at(s.x,s.z)+62,s.z+24);
  rotor.castShadow=detail;m.add(rotor);
  m.userData.rotor=rotor
 }
 m.castShadow=m.receiveShadow=detail;return m
}
// Only build beach detail in nearby cells. Sand, shingle and ice collect
// in irregular patches, leaving a clear landing corridor along every pier.
function littoral(b,I,J){
 const B=new Batch(),r=rand(Math.imul(I,32179)+Math.imul(J,91081)+b.id*359381);
 const ice=b.cold,lava=b.type==='volcano'||b.type==='ridge';
 const rock=ice?'#7498b9':lava?'#4f3b4a':b.dry?'#bc7052':'#757983';
 for(let j=0;j<96;j++){
  const X=(I+r())*144,Z=(J+r())*144,d=coastDistance(b,X,Z);
  if(d<1||d>68||b.port&&abs(X-b.port.x)<26&&abs(Z-b.port.shore)<130||roadDistance(b,X,Z)<14)continue;
  const h=elevation(b,X,Z),zone=realm(b,X,Z),field=sin(X*.044+b.id)+cos(Z*.059);
  if(field>.73||ice&&r()<.37){
   const k=.45+r()*1.34;
   for(let i=0;i<5;i++){
    const x=X+sin(i*2.4)*i*k,z=Z+cos(i*2.4)*i*k,y=elevation(b,x,z),w=(2.1-.39*i)*k;
    B.part('ball',i%2?'#807976':rock,x,y-.16,z,w,.58*w,.74*w,i);
    if(ice)B.part('ball','#e5faff',x,y+.19*w,z,w*.95,.46*w,.72*w,i)
   }
  }else if(d>27&&!ice&&!lava){
   if(d>42&&r()<.15&&['palm','coral'].includes(b.biome)){
    if(REAL){
     (B.photo??=[]).push(['coconut',X,h,Z,.56,field*4]);
     for(let n=0;n<10;n++)r(); // match palm's placement stream
    }else palm(B,X,h,Z,.72,r)
   }
   if(REAL)(B.photo??=[]).push([b.wet?'rush':'dune',X,h,Z,.82+field*.09,X+Z]);
   const reeds=b.wet?'#468951':b.dry?'#c9943d':'#99ab54';
   for(let i=0;i<22;i++){
    const a=i*2.4,x=X+2.8*sin(a)*r(),z=Z+2.8*cos(a)*r(),y=h+1+r()*2.2;
    if(!REAL)B.tri([x-.26,h-.52,z],[x+.21,h-.5,z+.15],[x+2*sin(a),y,z+cos(a)],i%4?reeds:'#ead88b')
   }
   if(zone.magic>.38)for(let i=0;i<3;i++)B.part('ball',zone.glow,X+sin(i*3)*2,h+2.16,Z+cos(i*3)*2,.46,.44,.42)
  }else if(d>10&&!ice&&r()<.16){
   B.bar('#9a7550',[X-3,h+.04,Z-1],[X+3,h+.19,Z+1],.43);
   B.bar('#bb9465',[X,h+.21,Z],[X-1,h+.54,Z+2],.25)
  }else if(d<26&&!ice){
   const c=r()<.5?'#ff8958':'#ffd8bd';
   for(let j=0;j<5;j++){
    const a=j*tau/5;
    B.tri([X-.19*cos(a),h+.1,Z+.19*sin(a)],[X+.19*cos(a),h+.12,Z-.19*sin(a)],[X+sin(a)*.85,h+.11,Z+cos(a)*.85],c)
   }
   B.part('ball',c,X,h+.09,Z,.33,.18,.33)
  }
 }
 if(!B.p.length&&!B.photo)return null;
 const m=B.finish(scenery);if(REAL)plantPhotos(m,B,false);m.castShadow=false;return m
}
function districtCache(scene,settings){
 const nearby=new Map();
 let lx=-1e6,lz=0;
 function discard(o){
  if(!o)return;
  scene.remove(o);
  if(o.isInstancedMesh)o.dispose();else o.traverse(m=>{
   if(!m.isMesh)return;
   if(m.material.userData.routes){m.material.userData.routes.dispose();m.material.dispose()}
   if(m.isInstancedMesh)m.dispose();else m.geometry.dispose()
  })
 }
 function stream(x,z,force=false){
  if(!force&&hypot(lx-x,lz-z)<20)return;
  lx=x;lz=z;
  for(const b of worlds){
   const X=x-b.x,Z=z-b.y,old=nearby.get(b);
   if(abs(X)>1.25*b.w+2900||abs(Z)>1.25*b.h+2900){
    if(old){for(const o of old.parts.values())discard(o);nearby.delete(b)}
    continue
   }
   planRoads(b);
   const state=old||{parts:new Map(),blocks:[]},parts=state.parts,used=new Set();
   state.rotors=[];state.fleet=[];state.hqGates=[];
   state.blocks=[];state.near=[];state.groves=[];nearby.set(b,state);
   function use(key,f){
    if(!parts.has(key)){
     const obj=f();parts.set(key,obj);
     if(obj){obj.position.set(b.x,0,b.y);scene.add(obj)}
    }
    used.add(key);return parts.get(key)
   }
   const cliffs=use('p',()=>pinnacles(b));
   if(cliffs)for(const block of cliffs.userData.blocks)if(abs(X-block[0])<510&&abs(Z-block[1])<510)state.blocks.push(block);
   for(let i=0;i<b.districts.length;i++){
    const s=b.districts[i],d=hypot(X-s.x,Z-s.z);
    if(d>(s.kind==='ward'?1320:2300))continue;
    const near=d<(s.kind==='capital'?525:390);
    const m=use('s'+i+':'+near+(isAcademy(b,s)?verdict():''),()=>district(b,s,i,near));
    if(near){state.blocks.push(...m.userData.blocks);state.near.push(m)}
    if(m.userData.fleet)state.fleet.push(...m.userData.fleet);
    if(m.userData.rotor)state.rotors.push(m.userData.rotor);
    if(m.userData.hqGate)state.hqGates.push(m.userData.hqGate)
   }
   function tiles(size,range,fn){
    const l=Math.floor((X-range)/size),u=Math.floor((X+range)/size),top=Math.floor((Z-range)/size),bottom=Math.floor((Z+range)/size);
    for(let i=l;i<=u;i++)for(let j=top;j<=bottom;j++){
     const a=(i+.5)*size,c=(j+.5)*size,d=hypot(a-X,c-Z);
     if(d>range||abs(a)>1.25*b.w+size||abs(c)>1.25*b.h+size)continue;
     fn(i,j,d)
    }
   }
   tiles(tileSize,2620,(i,j,d)=>{const fine=d<645;use('g'+i+':'+j+':'+fine,()=>terrainTile(b,i,j,fine))});
   const lite=settings.mode==='lite',ultra=settings.mode==='ultra';
   tiles(144,lite?650:ultra?1030:870,(i,j,d)=>{const level=d<(lite?105:ultra?225:160)?2:0;const m=use('t'+i+':'+j+':'+level,()=>grove(b,i,j,level));if(m&&d<165)state.groves.push(m)});
   if(abs(coastDistance(b,X,Z))<510)tiles(144,335,(i,j)=>use('beach'+i+':'+j,()=>littoral(b,i,j)));
   tiles(48,lite?74:ultra?142:113,(i,j)=>use('f'+i+':'+j,()=>grove(b,i,j,3)));
   for(const [key,o] of parts)if(!used.has(key)){discard(o);parts.delete(key)}
  }
 }
 return {nearby,stream}
}
const vertexShader=`
varying vec3 world;
void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
// One moving cast, reused as the player crosses climates.
function wildlife(scene){
 const mantas=skyMantaSchool(scene);
 const grazer=new T.Group(),body=new ActorBatch(),neck=new ActorBatch();
 body.part('round','#47a085',0,7,0,7.4,5,4.3);
 body.part('round','#f8d58e',0,5.6,0,6.8,3.8,4.4);
 for(const s of [-1,1])for(const j of [-1,1])body.part('cliff','#318579',4*s,3,2.35*j,1.63,8,1.54);
 for(let i=0;i<8;i++){
  body.part('ball','#47a085',6+i*1.85,7-i*.45,0,3,3-i*.32,3-i*.32);
  body.part('cone','#ff945f',i*2,12-i*.85,0,1.6-i*.14,4-i*.25,1)
 }
 neck.bar('#47a085',[0,0,0],[-4,15,0],2);
 neck.part('round','#5fc9a6',-6,15,0,4.5,3,3);
 neck.part('round','#ffe3ad',-8,14,0,3.5,1.75,2.8);
 for(const s of [-1,1]){
  neck.part('round','#173345',-6.7,15.7,s*2.73,.64,.84,.45);
  neck.part('ball','#fffafa',-6.95,16.02,s*3.05,.24,.3,.2);
  neck.bar('#ffc86c',[-5,17,s],[-3,20,3*s],.63)
 }
 const head=neck.finish();head.position.set(-4,8,0);grazer.add(body.finish(),head);scene.add(grazer);
 const animalPaint=castMaterial.clone();
 grazer.traverse(o=>{if(o.isMesh)o.material=animalPaint});
 const seeds=rand(4841),count=430,flakes=new T.BufferGeometry(),coords=new T.BufferAttribute(new Float32Array(3*count),3);
 const motes=Array.from({length:count},()=>[seeds()*86,seeds()*48,seeds()*86]);
 flakes.setAttribute('position',coords);
 const dust=new T.Points(flakes,new T.PointsMaterial({size:.37,transparent:true,opacity:.88,depthWrite:false}));
 dust.material.onBeforeCompile=shader=>{
  // A mote crossing the lens must stay a speck, not bloom over the captain.
  shader.vertexShader=shader.vertexShader.replace('#include <logdepthbuf_vertex>','gl_PointSize=min(gl_PointSize,5.);\n#include <logdepthbuf_vertex>');
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)
 };
 dust.frustumCulled=false;scene.add(dust);
 const palette={snow:0xffffff,crystal:0xbdffff,sakura:0xffb5cd,volcano:0xff8125,spore:0xffec88,forest:0xfffb8b,coral:0xb3ffff,sky:0xfffabf};
 const wrap=(n,d)=>n-d*Math.floor(n/d)-d*.5;
 let ax=-9999,az=0,seaLevel=false;
 return Object.assign((t,b,x,y,z,m,influence)=>{
  const power=m.power*influence;
  animalPaint.color.setRGB(1,1,1).lerp(m.stone,.73*power);
  animalPaint.emissive.copy(m.glow).multiplyScalar(.057*power);
  const type=b?.type;
  grazer.visible=['pine','forest','spore','cactus'].includes(type);
  if(grazer.visible){
   const a=t*.21,X=22+4*cos(a),Z=103+4*sin(a);
   grazer.position.set(b.x+X,elevation(b,X,Z),b.y+Z);grazer.rotation.y=.28+.15*sin(a);
   head.rotation.z=.24+.36*sin(t*.8);head.rotation.x=.17*cos(a)
  }
  // Keep the ray's circuit fixed in world space as the boat passes it.
  if(hypot(x-ax,z-az)>330){ax=x;az=z;seaLevel=!b}
  const a=t*.19,X=ax+sin(a)*84,Z=az-(seaLevel?142:34)-cos(a)*56;
  const ground=islandAt(X,Z);
  const clearance=1-smooth((hypot(X-x,Z-z)-58)/48);
  const h=seaLevel?4+8*sin(2*a)+clearance*(y+52):y+55+13*sin(a);
  mantas.group.position.set(X,max(h+15,ground?elevation(ground,X-ground.x,Z-ground.y)+47:15),Z);
  mantas.group.rotation.set(.05*cos(2*a),-PI/2-a,.09*sin(a),'YXZ');
  mantas.update(t,(x,z)=>{const island=islandAt(x,z);return island?elevation(island,x-island.x,z-island.y)+35:4});
  dust.visible=!!palette[type]||power>.015;if(!dust.visible)return;
  dust.material.opacity=palette[type]?.84:power*.83;
  dust.material.size=.33+.24*m.magic*influence;
  dust.material.color.setHex(palette[type]||0xffedac).lerp(m.glow,power);
  const fall=['snow','sakura','sky','crystal'].includes(type);
  for(let i=0;i<count;i++){
   const [a,c,d]=motes[i];
   const spin=1.2+power*3.4;
   coords.setXYZ(i,x+wrap(a-x+sin(t+i)*spin+t*2,86),
    y+14+wrap(c-y+t*(fall?-3:2)+power*sin(t*.81+i)*3,48),
    z+wrap(d-z+cos(t+i)*spin,86))
  }
  coords.needsUpdate=true
 },{grazer})
}
const horizon=`
uniform float t,dusk,night,storm,curtain,bow,veil,fogfall,gloom,spell,ember,joy,shadowDim;
uniform vec3 realmSky,solar,luna;
uniform vec3 horizonTint,zenith;
float hash21(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float brush(vec2 p){
 vec2 u=fract(p),i=floor(p);u=u*u*(3.-2.*u);
 return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),u.x),mix(hash21(i+vec2(0.,1.)),hash21(i+1.),u.x),u.y);
}
`;
const skyShader=horizon+`
uniform sampler2D grain,cloudRoll;
varying vec3 world;
void main(){
 vec3 rd=normalize(world-cameraPosition);
 float h=max(.0,rd.y);
 vec3 disk=solar;
 float sun=max(dot(rd,disk),0.);
 vec3 blue=mix(vec3(.13,.59,.94),vec3(.042,.24,.66),smoothstep(.18,.88,h));
 vec3 pink=mix(vec3(.98,.40,.42),vec3(.20,.16,.52),smoothstep(.07,.52,h));
 vec3 sky=mix(mix(blue,pink,dusk),vec3(.028,.048,.16),night);
 vec3 col=mix(horizonTint,mix(sky,zenith,veil),smoothstep(-.05,.38,h));
 // Broad twilight belt and a warmer strip below the clouds.
 float facing=max(0.,dot(normalize(rd.xz+vec2(.00001)),normalize(solar.xz)));
 float belt=exp(-6.2*abs(rd.y-.055));
 vec3 twilight=mix(vec3(.89,.37,.54),vec3(1.,.73,.29),pow(facing,6.));
 col=mix(col,twilight,belt*dusk*.89*(1.-storm));
 vec2 dome=rd.xz/(1.+h);
 if(night>.005){
  // The dust lane drifts with the star field, behind the cloud deck.
  float a=t*.0016;
  vec2 st=mat2(cos(a),sin(a),-sin(a),cos(a))*dome;
  vec4 dust=texture2D(grain,st*.87);
  float band=st.x+.38*st.y-.11+.092*(dust.x-.5);
  float nebula=exp(-18.*abs(band))*(.18+dust.y*.53+dust.z*.26);
  vec2 uv=st*168.;
  vec2 id=floor(uv);
  float f=hash21(id);
  vec2 star=fract(uv)-.2-.6*vec2(hash21(id+2.),hash21(id+8.));
  float dotLight=step(.981-.16*nebula,f)*(1.-smoothstep(.0,.155,length(star)));
  float sparkle=step(.9986,f)*exp(-31.*(min(abs(star.x),abs(star.y))+dot(star,star)*.41));
  vec3 glow=mix(vec3(.41,.79,1.),vec3(1.,.81,.54),hash21(id+20.));
  vec3 field=glow*(dotLight+.85*sparkle)*(.82+.18*sin(f*500.+t*2.));
  field+=nebula*mix(vec3(.13,.26,.51),vec3(.45,.16,.42),dust.x);
  float flight=mod(t,17.)*.85;
  vec2 trail=st-vec2(.35-hash21(vec2(floor(t/17.),4.))*.55,-.49);
  trail=mat2(.87,.49,-.49,.87)*trail;
  float along=.29*flight-trail.x;
  field+=vec3(.71,.92,1.)*(1.-smoothstep(.65,1.,flight))*smoothstep(.0,.19,flight)*
   step(0.,along)*exp(-max(0.,along)*23.-abs(trail.y)*650.);
  col+=night*(1.-veil)*smoothstep(.035,.25,h)*field;
  float lunar=length(rd-luna);
  vec2 face=(rd.xy-luna.xy)*5.;
  float maria=dot(texture2D(grain,face),vec4(.48,.3,.17,.05));
  float lightSide=smoothstep(.046,.052,length(rd-luna+vec3(.047,-.014,0.)));
  vec3 rock=mix(vec3(.16,.24,.37),vec3(.99,.975,.86),lightSide)*(.78+.41*maria);
  float moonlight=night*(1.-storm)*(1.-gloom);
  col+=vec3(.38,.6,.91)*exp(-12.*lunar)*moonlight;
  col=mix(col,rock,moonlight*(1.-smoothstep(.056,.059,lunar)));
 }
 if(curtain>.005){
  // Folded luminous ribbons in the polar sky.
  vec2 u=rd.xz/max(.13,h+.16);
  float w=u.x+.75*u.y;
  float b=h-.26-.095*sin(2.*w+t*.24)-.04*sin(4.8*w-t*.16);
  float glow=smoothstep(-.018,.02,b)*exp(-7.*max(.0,b))+.32*smoothstep(.1,.14,b)*exp(-5.*max(.0,b-.14));
  col+=curtain*smoothstep(.045,.2,h)*glow*mix(vec3(.02,.98,.74),vec3(.54,.13,.8),smoothstep(.02,.19,b))*(.48+.47*brush(vec2(56.*w+t,t*.2)));
 }
 // Wind-sheared cirrus above lower sunlit cloud banks. Two displaced
 // samples shade the leeward edges without a per-pixel volume march.
 vec2 proj=rd.xz/(h+.17);
 vec2 high=proj*vec2(.11,.64)+t*vec2(.0027,.001);
 vec4 silk=texture2D(grain,high);
 float haze=smoothstep(.49,.78,dot(silk,vec4(.4,.3,.2,.1)))*smoothstep(.05,.43,h);
 col=mix(col,mix(vec3(1.,.96,.93),horizonTint,night),haze*.53);
 vec2 q=proj*vec2(.144,.17)+t*vec2(.0011,.00034)+cameraPosition.xz*.000055;
 vec4 cells=texture2D(grain,q);
 q+=.029*(cells.gb-.5);
 vec4 mass=texture2D(grain,q),rim=texture2D(grain,q+vec2(.006,-.008));
 vec4 weights=vec4(.51,.27,.15,.07);
 vec4 fine=texture2D(grain,q*5.3+vec2(t*.00051,0.));
 float lace=dot(fine-.5,vec4(.09,.06,.05,.04));
 float density=lace+dot(mass,weights)+storm*.31+.08*(1.-h)-.085*h;
 float cover=smoothstep(.527,.555,density)*smoothstep(.02,.145,h);
 float shadow=smoothstep(.53,.85,density+dot(rim-mass,weights)*1.42+.5*lace);
 vec3 white=mix(vec3(1.,.994,.946),vec3(1.,.68,.46),dusk);
 vec3 grey=mix(vec3(.64,.79,.92),vec3(.54,.36,.58),dusk);
 // Three paint values for the tall sun-facing banks and cool lower shelf.
 shadow=.41*shadow+.32*smoothstep(.18,.26,shadow)+.27*smoothstep(.59,.68,shadow);
 vec3 vapor=mix(white,grey,shadow);
 vapor+=vec3(.09,.058,.019)*smoothstep(.61,.83,fine.r)*(1.-night);
 vapor=mix(vapor,vec3(.27,.37,.51)+.33*(1.-shadow),storm);
 vapor=mix(vapor,vec3(.12,.16,.29)+.12*(1.-shadow),night);
 vapor+=vec3(.22,.15,.08)*pow(sun,6.)*(1.-storm)*(1.-night)*(1.-shadow);
 vec3 warm=mix(vec3(1.,.94,.74),vec3(1.,.51,.18),dusk);
 float beam=length(rd-solar);
 float falloff=(1.-storm)*(1.-night);
 float silver=smoothstep(.48,.55,density)*(1.-smoothstep(.55,.64,density));
 vapor+=warm*(.08+.48*dusk)*silver*pow(sun,3.)*falloff;
 vapor=mix(vapor,vec3(.92,.29,.29)+.24*shadow,dusk*(1.-storm)*.41*(1.-h));
 col=mix(col,vapor,cover*.98);
 // A lower layer of cumulus rises out of the haze. The azimuth wraps
 // without a seam and the view is independent of the camera's pitch.
 if(h<.53){
  float az=atan(rd.x,rd.z)*.15915494+.5;
  vec2 coord=vec2(az+t*.00086,(h+.036)*1.81);
  vec4 bank=textureLod(cloudRoll,coord+vec2(.0017,.005)*(fine.rg-.5),.45);
  float shade=bank.r;
  vec3 under=mix(vec3(.51,.69,.89),vec3(.98,1.,.99),shade);
  under+=vec3(.09,.064,.032)*bank.g;
  under=mix(under,mix(vec3(.45,.28,.55),vec3(1.,.76,.54),shade),dusk);
  under=mix(under,mix(vec3(.16,.24,.39),vec3(.57,.67,.77),shade),storm);
  under=mix(under,mix(vec3(.075,.105,.231),vec3(.3,.41,.64),shade),night);
  under=mix(under,horizonTint,1.-smoothstep(.01,.15,h));
  col=mix(col,under,bank.a*smoothstep(.005,.09,h)*(.88-.3*night));
 }
 vec2 shaftUV=(dome-solar.xz/(1.+solar.y))/max(.018,beam);
 float shafts=dot(texture2D(grain,shaftUV*vec2(.96,.32)+t*.002),vec4(.48,.3,.15,.07));
 col+=warm*falloff*((.35+.3*dusk)*exp(-beam*4.)+.16*shafts*shafts*pow(sun,3.))*(1.-.88*cover);
 float diskEdge=1.-smoothstep(.04,.044,beam);
 col=mix(col,vec3(1.,.98,.81),falloff*diskEdge*(1.-.86*cover));
 if(bow>.001){
  float arc=length(rd-vec3(.05,-.14,-.98));
  vec3 spectrum=.51+.48*cos((arc-.58)*47.+vec3(0.,2.1,4.2));
  col+=bow*.28*spectrum*(1.-smoothstep(.03,.061,abs(arc-.54)))*smoothstep(-.1,.12,h);
 }
 float aura=clamp(gloom*.88+spell*.54,0.,.95);
 vec3 shaded=mix(horizonTint,realmSky,smoothstep(.0,.58,h));
 col=mix(col,shaded*(.79+.31*shadow+.25*cover),aura);
 if(spell>.01){
  vec2 stars=rd.xz/(h+1.)*92.;
  float sparkle=hash21(floor(stars));
  vec2 p=abs(fract(stars)-.5);
  float star=1.-smoothstep(.0,.024,p.x*p.y+.065*length(p));
  col+=spell*smoothstep(.1,.39,h)*step(.967,sparkle)*star*(.65+.35*sin(t*1.4+sparkle*400.));
  float wave=h-.39-.08*sin(rd.x*6.+t*.14)-.12*rd.z;
  col+=spell*exp(-abs(wave)*17.)*mix(vec3(.05,.36,.26),vec3(.4,.12,.31),joy);
 }
 float moon=length(rd-normalize(vec3(-.42,.38,-.83)));
 float eclipse=smoothstep(.078,.083,moon)*(1.-smoothstep(.084,.09,moon));
 col=mix(col,vec3(.105,.04,.086),gloom*(1.-smoothstep(.076,.083,moon)));
 col+=gloom*mix(vec3(.34,.72,.68),vec3(1.,.28,.07),ember)*(eclipse+.32*exp(-22.*abs(moon-.085)))*(1.-.74*cover);
 gl_FragColor=vec4(col*(1.-.65*shadowDim),1.);
}`;
const realLook=REAL?{sky:realSky(horizon),sea:realSea(horizon)}:null;
// Denser geometry under the hull, long cells out at the horizon.
// The long swell, for the sea and for every hull on it: how it runs (x, z), how fast, how high. All with the wind, as deep water does.
const SWELL=[[.0560,.0419,1.02,.24],[.0905,.0389,1.22,.15],[.0813,.1093,1.44,.085]];
const swellAt=(x,z,t)=>SWELL.reduce((h,[u,w,s,a])=>h+a*sin(u*x+w*z-s*t),0);
const waterVertex=`
attribute vec2 breaker;
varying float surfLip;
uniform float t,storm;
uniform vec2 base;uniform vec3 lens,phase;
varying vec3 world,rel;
// The islands lie hundreds of thousands of units from the middle of the world. A phone rounds such numbers off, and the sea
// twitches. So everything here is counted from the captain: rel from the eye, world from a buoy that moves only rarely.
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 vec2 q=vec2(p.x,-p.y);
 float waves=dot(vec3(${SWELL.map(w=>`sin(dot(q,vec2(${w[0].toFixed(5)},${w[1].toFixed(5)}))+phase.${'xyz'[SWELL.indexOf(w)]})`).join(',')}),vec3(${SWELL.map(w=>w[3].toFixed(3)).join(',')}));
 surfLip=breaker.y;
 float h=breaker.x+waves*(1.+.9*storm)*(1.-smoothstep(38.,125.,length(q)));
 world=vec3(q.x+base.x,h,q.y+base.y);rel=vec3(q.x,h,q.y)-lens;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p.xy,h,1.);
}`;
const oceanShader=horizon+seaCount+`
uniform vec3 seaTone;
// The same patches as brush, but the patch keeps its number when the buoy moves.
float seaBrush(vec2 q,float k){
 vec2 rest=home*k,whole=floor(rest),p=q*k+fract(rest),u=fract(p),i=floor(p)+whole;u=u*u*(3.-2.*u);
 return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),u.x),mix(hash21(i+vec2(0.,1.)),hash21(i+1.),u.x),u.y);
}
varying vec3 rel;
uniform sampler2D grain;
varying vec3 world;
void main(){
 vec2 p=world.xz;
 float dist=length(rel);
 vec3 view=normalize(rel);
 float rim=pow(max(0.,1.+view.y),4.);
 float glare=max(0.,dot(view,reflect(mix(solar,luna,night),vec3(0.,1.,0.))));
 // Every wave runs with the wind, the long ones faster than the short ones, and they bend round each other instead of boiling on the spot.
 float swell=sin(way(p,vec2(.056,.042))-t*1.02)+cos(way(p,vec2(.034,.071))-t*1.1);
 vec2 bent=p+vec2(1.9,-2.3)*sin(way(p,vec2(-.061,.083))-t*.42)+vec2(-1.2,1.5)*sin(way(p,vec2(.13,-.05))+t*.31);
 float v=sin(way(bent,vec2(.24,.13))-t*1.5)+sin(way(bent,vec2(.31,.55))-t*2.1+.7*swell)+sin(way(bent,vec2(.93,.42))-t*2.7);
 float band=seaBrush(p-vec2(2.125,1.5625)*t,.016);
 vec3 col=mix(vec3(.01,.36,.67),vec3(.02,.85,.83),.17+band*.67+v*.021+.067*swell);
 col=mix(col,vec3(.18,.48,.73),rim*.59);
 col=mix(col,vec3(.38,.28,.54)+.04*v,dusk*.8);
 col=mix(col,vec3(.014,.11,.27)+.027*v,night);
 col=mix(col,col*vec3(.58,.6,.78),storm);
 col=mix(col,realmSky*(.53+.55*band),min(.82,gloom*.76+spell*.33));
 // Broken paths of reflected light follow the same sun and moon as the sky.
 vec2 bearing=normalize(view.xz+vec2(.00001));
 float alignDay=max(0.,dot(bearing,normalize(solar.xz)));
 float alignNight=max(0.,dot(bearing,normalize(luna.xz)));
 float stripe=mix(pow(alignDay,52.),pow(alignNight,68.),night);
 float chop=smoothstep(.15,1.74,v+.4*swell);
 vec3 reflection=mix(mix(vec3(1.,.89,.6),vec3(1.,.43,.12),dusk),vec3(.47,.75,1.),night);
 col=mix(col,horizonTint,.24*rim);
 col+=reflection*stripe*(.1+.86*chop)*(.41+.54*dusk+.18*night)*(1.-.8*storm)*(1.-.7*gloom);
 col+=vec3(.11,.25,.24)*clamp(world.y,0.,1.)*(.9-.68*night);

 float crest=sin(way(bent,vec2(.17,.23))+1.25*swell-t*1.4);
 float streak=smoothstep(.978,.998,crest)*smoothstep(.43,.76,band+.18*swell);
 float glitter=smoothstep(2.47-pow(glare,12.)*.95,2.87,v);
 col+=vec3(.78,.99,1.)*(glitter+.38*streak)*(.94-.28*night-.32*storm)*(1.-smoothstep(80.,360.,dist));
 vec2 shoal=vec2(way(p,vec2(.36,0.)),way(p,vec2(0.,.36)))+.36*vec2(.31*sin(way(p,vec2(0.,.37))+t),.37*cos(way(p,vec2(.5,0.))-t));
 float lattice=sin(shoal.x+cos(shoal.y+t*.43))+sin(shoal.y+sin(shoal.x-.31*t));
 float caustic=(1.-smoothstep(.0,.095,abs(lattice)))*smoothstep(.41,.76,band)*(1.-smoothstep(24.,88.,dist));
 col+=vec3(.34,.68,.73)*caustic*.51*(1.-night);
 vec2 waveUV=lay(p,vec2(.008,.017))-vec2(.013,.02)*t;
 vec4 curls=texture2D(grain,waveUV+.013*swell);
 float ribbons=dot(curls,vec4(.54,.29,.13,.04));
 float ice=1.-smoothstep(.003,.021,abs(ribbons-.64));
 float lace=ice*smoothstep(.31,.75,band+.19*swell);
 float shallows=1.-smoothstep(90.,315.,dist);
 col*=mix(seaTone,vec3(1.),.45*night);
 col=mix(col,vec3(.05,.94,.85),smoothstep(.56,.69,ribbons)*.35*shallows*(1.-night)*(1.-storm));
 col=mix(col,vec3(.84,1.,1.),lace*shallows*(.72-.42*night));
 col+=vec3(.26,.32,.38)*smoothstep(.7,.95,curls.a)*smoothstep(.54,.7,curls.g)*shallows;

 col=mix(col,horizonTint,1.-exp(-pow(dist*fogfall,2.)));
 gl_FragColor=vec4(col,1.);
}`;
// Sea haze, upper sky, veil strength, rain and extinction density by climate.
const fronts={
 clear:[0xd6f3f8,0x2c9bea,0,0,.00057],
 squall:[0x7e99ad,0x263750,.94,1,.00145],
 rain:[0xa8cae4,0x49698e,.76,.68,.00096],
 mist:[0xdde9e4,0x6992ad,.55,0,.0023],
 snow:[0xe0f6ff,0x8caaca,.59,0,.00118],
 aurora:[0x7acfd9,0x132962,.7,0,.00061],
 dust:[0xf8bc73,0xce743d,.63,0,.00153],
 ember:[0xfba774,0x8f354c,.68,0,.00109],
 bloom:[0xffe2eb,0xb675ce,.38,0,.00064]
};
function rainfall(scene){
 // Fixed seed positions wrap around the player on the GPU.
 const geo=new T.BufferGeometry(),positions=[],seeds=rand(52);
 for(let i=0;i<1100;i++){
  const x=seeds()*120,y=seeds()*75,z=seeds()*120;
  positions.push(x,y,z,x,y,z)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 const uniforms={clock:{value:0},force:{value:0}};
 const rain=new T.LineSegments(geo,new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,
  vertexShader:`
   uniform float clock,force;
   varying float alpha;
   void main(){
    vec3 limits=vec3(120.,75.,120.);
    vec3 speed=vec3(9.+force*19.,-87.,5.);
    vec3 p=mod(position+clock*speed-cameraPosition,limits)-limits*.5;
    alpha=.45*force*smoothstep(1.,6.,length(p))*(1.-smoothstep(38.,60.,length(p)));
    p+=float(gl_VertexID%2)*.035*speed;
    gl_Position=projectionMatrix*viewMatrix*vec4(p+cameraPosition,1.);
   }`,
  fragmentShader:`varying float alpha;
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`
 }));
 rain.frustumCulled=false;scene.add(rain);
 return (time,force)=>{
  rain.visible=force>.01;
  uniforms.clock.value=time;uniforms.force.value=force
 }
}
window.pirateCutlassClock=()=>new AttackTimeline();
window.pirateWeapons={profiles:WEAPONS,profile:weaponProfile,attacks:weaponAttacks};
window.pirateKnockseed={make:knockseed,config:KNOCKSEED};
window.makeVista=function(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance'});
 lighting.setMode('balanced');
 renderer.shadowMap.enabled=lighting.state.shadows;renderer.shadowMap.type=REAL?T.PCFSoftShadowMap:T.PCFShadowMap;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(61,1,.34,6500);
 const fadeCloth=sailSightline(),dryCutter=cutterExteriorClip();let dryTestDisabled=false,dryFast=false;
 scene.fog=new T.FogExp2(0xcde9f4,.00057);
 const light=new T.DirectionalLight(0xffeed0,2.05);light.castShadow=true;
 light.shadow.mapSize.set(1024,1024);
 Object.assign(light.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520});
 // The step between two shadow texels decides how far a surface must stand off its own shadow, or it gets fine stripes.
 const shadowStand=()=>{light.shadow.normalBias=188/light.shadow.mapSize.x*1.9;light.shadow.bias=-.0006};shadowStand();
 const ambient=new T.HemisphereLight(0xfffdff,0x9bb9ca,1.85);
 // A short, shadowless pool of warm light keeps paths legible at night.
 let indoorGlow=0,indoorAt=null,indoorLamp=null;
 const lantern=new T.PointLight(0xffc681,0,47,1.5),holdLamp=new T.PointLight(0xffd098,0,19,1.6);
 scene.add(light,light.target,ambient,lantern,holdLamp);
 let holdView=0;const holdEye=new T.Vector3(),holdAim=new T.Vector3(),holdLocalEye=new T.Vector3();
 const dusk={value:0},night={value:0},animate=wildlife(scene);
 const other={value:0},illustrate=(REAL?photoFrame:paintFrame)(renderer,scene,cam,dusk,night,other,lighting);
 const dayFog=color(REAL?0xc3d3dd:0xcde9f4),rose=color(REAL?0xe0a582:0xffaa7a),indigo=color(REAL?0x26324f:0x384f89),tone=new T.Color();
 const sunlight=color(0xffeed0),moonlight=color(0x91cfff),evening=color(0xff9751);
 const rainFX=rainfall(scene),atmosphere={grain,surfaces,reliefs,cloudRoll:cloudStrip(rand(819)),solar:{value:vec()},luna:{value:vec()},
  shadowDim:{value:0},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:color(0xffffff)},
  t:{value:0},dusk,night,horizonTint:{value:color(0xffffff)},zenith:{value:color(0xffffff)},
  veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:fronts.clear[4]},seaTone:{value:new T.Vector3(1,1,1)}
 };
 // Cold water is slate and milk, under a volcano it's bottle green, by the sand jade. Near an island the sea takes its colour.
 const seaTones={clear:[1,1,1],squall:[.8,.78,.76],rain:[.9,.84,.88],mist:[1.05,.84,.74],snow:[1.12,.76,.7],aurora:[1.1,.8,.98],dust:[1.3,1.12,.62],ember:[1.3,.8,.46],bloom:[1.2,.98,1.02]};let seaNow=0;
 const sky=new T.Mesh(new T.SphereGeometry(5260,42,24),new T.ShaderMaterial({side:T.BackSide,vertexShader,fragmentShader:REAL?realLook.sky:skyShader,uniforms:atmosphere,depthWrite:false}));
 const surf=`
 float froth=texture2D(grain,lay(world.xz,vec2(.017))+t*.017).r+.5*texture2D(grain,lay(world.xz,vec2(.072))).b;
 float veins=sin(way(world.xz,vec2(.4,.14))+6.*froth)+.4*sin(way(world.xz,vec2(1.3,0.)));
 float wash=texture2D(grain,vec2(dot(world.xz,vec2(.038,.012))+fract(dot(home,vec2(.038,.012))),world.y*.02+t*.18)).r;
 float flow=smoothstep(.68,.9,wash*.6+froth*.52+.08*veins);
 vec3 face=mix(vec3(.02,.16,.28),vec3(.10,.81,.69),smoothstep(.16,.94,surfLip+.065*veins));
 face+=vec3(.16,.24,.19)*flow+vec3(.12,.18,.13)*smoothstep(.5,.84,surfLip);
 float toe=(1.-smoothstep(.09,.28,abs(surfLip-.18)));
 col=mix(col,face,smoothstep(.8,5.,world.y)*.9);
 col=mix(col,vec3(.89,.98,1.),smoothstep(.80,.99,surfLip+.05*veins+.22*(froth-.85))*(.68+.3*froth));
 col+=vec3(.5,.68,.7)*toe*flow*smoothstep(.8,4.,world.y);
 col+=vec3(.09,.16,.17)*smoothstep(1.04,1.27,froth)*smoothstep(1.,5.,world.y);
 col=mix(col,horizonTint,smoothstep(360.,730.,dist)*smoothstep(1.,5.,world.y));
 `;
 // There is one sea mesh. The old height-only early return gave a dark
 // colour to every ordinary swell above .8, even during the clearing.
 // Blend the breaker face over the ordinary water using the actual crest
 // attribute: clearing swells carry zero lip, so never enter this pass.
 const facePass='if(surfLip>.045){vec3 ordinary=col;col=vec3(.018,.17,.31);'+surf+'col=mix(ordinary,col,smoothstep(.045,.32,surfLip)*smoothstep(.4,4.,world.y));}';
 const marker='gl_FragColor=vec4(col,1.);';
 const stormSea='varying float surfLip;\n'+(REAL?realLook.sea:oceanShader).replace(marker,facePass+marker);
 const buoy=new T.Vector2(1e9,0);
 const sea=new T.Mesh(new T.PlaneGeometry(2,2,96,96),new T.ShaderMaterial({vertexShader:waterVertex,fragmentShader:stormSea,uniforms:Object.assign(atmosphere,{home:{value:buoy},base:{value:new T.Vector2()},lens:{value:new T.Vector3()},phase:{value:new T.Vector3()}})}));
 // Sample the same function as the hull at the projected vertex positions.
 const mesh=sea.geometry,grid=mesh.attributes.position,breakers=new T.BufferAttribute(new Float32Array(grid.count*2),2);
 mesh.setAttribute('breaker',breakers);
 const nearSea=[],span=v=>v*(135+4165*v*v);
 for(let i=0;i<grid.count;i++){
  const dx=span(grid.getX(i)),dz=-span(grid.getY(i));
  if(dx*dx+dz*dz<760*760)nearSea.push({i,dx,dz,fade:1-smooth((hypot(dx,dz)-520)/240)})
 }
 let hadStorm=false;
 sea.frustumCulled=false;sea.rotation.x=-PI/2;scene.add(sky,sea);
 const r=rand(905);
 // Streaming foam behind the moving hull.
 const wakeGeo=new T.BufferGeometry(),foam=[];
 for(let i=0;i<120;i++)foam.push((r()<.5?1:-1)*(1+r()*2),r(),r());
 wakeGeo.setAttribute('position',new T.Float32BufferAttribute(foam,3));
 const wake=new T.Points(wakeGeo,new T.PointsMaterial({size:.56,color:0xebffff,transparent:true,opacity:.82}));
 wake.frustumCulled=false;scene.add(wake);
let hullWater=null;const bowPoint=new T.Vector3();
let stagModel=null,stagTines=null;
const bearTransition={form:0,at:-Infinity},stagTransition={form:0,at:-Infinity},cloudTransition={form:0,at:-Infinity};
const eightTransition={form:0,at:-Infinity},giantTransition={form:0,at:-Infinity};
 let copperFX=null,bearModel=null,bearHybrid=null,bearHero=null,bearFX=null,bearWas=false,halfNow=null,knockFX=[],knockDebris=[];
 const stillFX=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
 const hero=character(ActorBatch,{Group:T.Group});
 let boat=ship(Batch,{Group:T.Group},true),shipFitKey=0;
 scene.add(hero.group,boat);
 const disposeShip=model=>{
  model.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.material?.map)o.material.dispose()}});
  for(const texture of model.userData.flagTextures||[])texture.dispose()
 };
 function updateShipFit(){
  const key=Play.shipyard?.key()||0;if(key===shipFitKey)return;
  const model=ship(Batch,{Group:T.Group},true,Play.shipyard.fit(key));
  for(const crew of sailors.values())model.add(crew);
  model.position.copy(boat.position);model.quaternion.copy(boat.quaternion);model.scale.copy(boat.scale);model.visible=boat.visible;
  model.userData.fit(Play.save.gear);model.userData.paintColours(Play.save);
  scene.remove(boat);disposeShip(boat);scene.add(model);boat=model;shipFitKey=key;
 }
 const boards=new Batch();
 for(let i=0;i<22;i++)boards.part('box',i%2?'#c98949':'#ac6436',0,0,(i+.5)/22-.5,3.8,.35,.044);
 for(const side of [-1,1]){
  for(let j=0;j<=5;j++)boards.part('box','#754324',side*1.85,.82,j/5-.5,.14,1.95,.01);
  boards.part('box','#ffc957',side*1.85,1.78,0,.14,.15,1)
 }
 const plank=boards.finish(),helmPos=new T.Vector3(),pier=new T.Vector3(),deck=new T.Vector3(),plankWay=new T.Vector3(),plankSide=new T.Vector3(),plankUp=new T.Vector3(),plankTurn=new T.Matrix4(),ride0={y:0,pitch:0,roll:0};
 scene.add(plank);plank.visible=false;
 // Sailcloth and planks for the ship.
 if(REAL)boat.traverse(o=>{if(o.isMesh&&o.geometry.attributes.mat){o.material=solid.clone();o.material.defaultAttributeValues={awning:[0]};o.material.onBeforeCompile=real.built(true);o.material.customProgramCacheKey=()=>'real-boat'}});
 // Distant, non-landable sky gardens catch the light above the cloud bank.
 const gardens=new Batch();
 for(let i=0;i<4;i++){
  const a=i*1.53+.32,X=sin(a)*781,Z=cos(a)*781,Y=125+i*20;
  gardens.part('ball','#776355',X,Y,Z,58,32,49);
  gardens.part('cylinder','#88bd4a',X,Y+20,Z,44,7,44);
  for(let j=0;j<7;j++){
   gardens.part('round','#fffdfa',X+cos(j)*31,Y-9,Z+sin(j)*31,26,12,24);
   gardens.part('cone','#317b4c',X+cos(j)*26,Y+33,Z+sin(j)*26,8,26,8)
  }
  gardens.part('cylinder','#ffdf9d',X,Y+38,Z,10,31,10);
  gardens.part('cone','#198287',X,Y+66,Z,13,29,13)
 }
 const garden=gardens.finish();scene.add(garden);
 // Lanterns are tied to each festival district, so walking under them
 // reveals the warm lattice underneath instead of a fixed sky layer.
 const floaters=new Batch();
 for(let i=0;i<45;i++){
  const a=i*2.4,d=69+r()*270,h=38+r()*117,u=sin(a)*d,v=cos(a)*d;
  floaters.part('round',i%3?'#ff6b32':'#ffb44e',u,h,v,1.65,2.7,1.65);
  floaters.part('cylinder','#77333d',u,h-2,v,1.27,.42,1.27);
  floaters.part('ball','#fff3ad',u,h-2.3,v,.74,.85,.74);
  floaters.part('box','#e34530',u,h-3.61,v,.25,2,.13)
 }
 const lanterns=floaters.finish(scenery);lanterns.castShadow=false;scene.add(lanterns);
 const flock=[];
 for(let i=0;i<9;i++){
  const gull=new T.Group();
  for(let s of [-1,1]){
   const wing=new Batch();wing.tri([0,0,0],[s*2,.5,0],[0,0,1.1],'#fffefa');wing.tri([s*2,.5,0],[s*3.4,.22,.6],[0,0,1.1],'#fffbec');gull.add(wing.finish())
  }
  flock.push(gull);scene.add(gull)
 }
 const settings={mode:'balanced'};
 const speedMeter=createSpeedMeter(location.search,renderer,REAL,lighting,()=>settings.mode);
 const {nearby,stream}=districtCache(scene,settings);
 const exhibit=technology(scene,Batch,elevation);
 const spirits=pageant(scene,ActorBatch,elevation);
 const legends=bestiary(scene,ActorBatch,elevation,worlds,climateAt,swellAt,(g,name)=>dressWhileSeen(g,name,!REAL));globalThis.pirateLegends=legends;
 const visitors=travelers(scene,ActorBatch,elevation,worlds);
 let brawlAt=-99,brawlFrom=-99,brawlView=0;
 const residents=streetLife(scene,ActorBatch,elevation);
 const roam=encounters(scene,ActorBatch,elevation);
 const fauna=regionalWildlife(ActorBatch,scene,elevation,nearby),walls=solidWorld(nearby,(b,x,z)=>elevation(b,x,z)+castleLift(b,b.x+x,b.y+z));
 // Use each recruit's own island look, with a fixed station on the moving deck.
 const stations=[[-1.6,5.62,-5.6,-.45],[1.42,5.62,-7.75,.7],[-1.5,2.06,-2,-1.2],
  [1.15,2.35,4.4,.4],[.35,2.51,5.5,-.55],[1.5,1.95,.85,1.25],
  [-1.6,1.95,.6,-.35],[-1.35,5.62,-7.75,-.9],[1.55,5.62,-5.46,.35],[0,2.85,6.75,0]];
 const sailors=new Map();
 function manDeck(t){
  boat.userData.fit(Play.save.gear);
  const crew=Play.save.crew;
  for(const [key,g] of sailors)g.visible=crew.includes(key);
  for(let i=0;i<crew.length&&i<stations.length;i++){
   const key=crew[i],c=Play.crew[key];if(!c)continue;
   let g=sailors.get(key);
   if(!g){
    const people=Play.tales[c.from]?.people||{};
    const look=(people[key]||Object.values(people).find(o=>o.name===c.name))?.look;
    const seed=look?.seed??i+1;
    const actor=resident(ActorBatch,seed,Play.isle(c.from)||worlds[0],'human',look,{kind:'town',x:seed*3,z:seed},'balanced');
    g=new T.Group();g.scale.setScalar(1/deckLayout.CUTTER.scale);g.add(actor);boat.add(g);sailors.set(key,g)
   }
   const [x,y,z,face]=stations[i],u=t+i*2.3;
   g.position.set(x,y,z);g.rotation.set(.025*sin(u*1.5),face+.18*sin(.88*u),-.28*boat.rotation.z);
   g.children[0].userData.move?.(u,0,0)
  }
 }
 // Solve each arm as two rigid links in chest coordinates. The target is
 // just behind the rim, so fingers wrap past it even with the wheel turned.
 const target=new T.Vector3(),bend=new T.Vector3(),boneAxis=new T.Vector3(),joint=new T.Vector3(),inverse=new T.Quaternion();
 function holdWheel(){
  const bones=hero.group.userData.bones;if(!bones)return;
  const wheel=boat.userData.helm;
  for(const side of [-1,1]){
   const suffix=side<0?'-':'+',arm=bones['upper'+suffix],fore=bones['forearm'+suffix],hand=bones['hand'+suffix];
   target.set(side*.866,.5,-.13);wheel.localToWorld(target);bones.chest.worldToLocal(target);target.sub(arm.position);
   const a=fore.position.length(),b=hand.position.length(),d=clamp(target.length(),.25,a+b-.005);
   const along=(a*a+d*d-b*b)/(2*d);
   target.normalize();bend.set(side*.55,-1,-.2);
   bend.addScaledVector(target,-bend.dot(target)).normalize();
   joint.copy(target).multiplyScalar(along).addScaledVector(bend,Math.sqrt(max(0,a*a-along*along)));
   arm.quaternion.setFromUnitVectors(boneAxis.copy(fore.position).normalize(),joint.normalize());
   target.multiplyScalar(d).addScaledVector(joint,-a).applyQuaternion(inverse.copy(arm.quaternion).invert());
   fore.quaternion.setFromUnitVectors(boneAxis.copy(hand.position).normalize(),target.normalize());
   hand.rotation.set(.2,side*.3,0)
  }
 }
 const theater=stage(scene,ActorBatch,Batch,groundAt,islandAt,hero);
 let rollOutfit=hero.group;prepareRollPose(rollOutfit);
 function rollPrepare(){if(rollOutfit!==hero.group){rollOutfit=hero.group;prepareRollPose(rollOutfit)}}
 const bridge=movementBlend();
 const airPose=()=>movementAirPose(hero.group,Play.motion,Play.airMotion?.(),lastAngle,Play.time-(Play.motion?.at??-Infinity));
 function finishMotion(y,grounded=false){
  const g=hero.group,blend=bridge.apply(g,Play.motion,Play.time);
  if(grounded||blend)groundPose(g,y);
  bridge.capture(g)
 }
 function drawRoll(x,y,z,lift){
  if(Play.dodge.entry>0){airPose();finishMotion(y+lift,true);return}
  lastAngle=PI/2-Play.dodge.a;rollPose(hero.group,Play.dodge,x,y,z);
  finishMotion(y)
 }
 const foot=new T.Vector3();
 render.motionSample=()=>{
  const g=hero.group,b=g.userData.bones;
  return {root:g.quaternion.toArray(),joints:Object.values(b).map(k=>k.quaternion.toArray()),
   hips:b.hips.getWorldPosition(foot).toArray(),feet:['-','+'].map(k=>b['foot'+k].getWorldPosition(foot).toArray())}
 };
 // A cave, a hold or a crypt is drawn alone: everything of the open world rests until you're out.
 let resting=null,belowView=0,belowAt=0;
 function under(time,yaw,pitch,eyes){
  if(lighting.compiled)lighting.rain.value=0;
  const t=time/1000,c=Play.cave,x=c.x,z=c.z,b=theater.below;
  if(!resting){
   resting=scene.children.filter(o=>o.visible&&!o.isLight&&o!==theater.group&&o!==theater.points&&o!==b.g&&o!==hero.group&&o!==light.target);
   for(const o of resting)o.visible=false
  }
  // Visitor decks are open to the sky; use the current hour's sky colors instead of a dark hold backdrop.
  const backdrop=c.plan?.boarding?atmosphere.horizonTint.value.clone().lerp(atmosphere.zenith.value,.45):b.color;
  scene.background=backdrop;scene.fog.color.copy(backdrop);scene.fog.density=c.ownShip?.0025:.0085;if(b.water)b.water.material.uniforms.clock.value=t;
  light.intensity=.35;light.color.copy(moonlight);light.position.set(x+40,90,z+60);light.target.position.set(x,0,z);
  ambient.intensity=c.plan?.boarding?.95:c.ownShip?.85:c.dark?.28:.85;ambient.color.set(c.plan?.boarding?0xaacddd:c.ownShip?0xffe5d1:b.lampc);
  lantern.color.set(0xffd9a0);lantern.position.set(x,6.5,z);lantern.intensity=c.ownShip?45:c.dark?70:120;
  rollPrepare();hero.group.userData.tick(t,walking,gait,groundSpeed);
  if(Play.cutlassPose?.()||Play.swing&&!(walking&&Play.swing>.6))lastAngle=Play.attackAngle;else if(walking||Play.facing>Play.time)lastAngle=PI/2-dir;
  // One ship in one piece (c.interior): the captain stands on deck, stairs or hold floor, and the camera goes down with him.
  const I=c.interior,base=I?c.y:0,dt=min(.1,max(0,t-belowAt));belowAt=t;
  const depth=!I||I.open?0:c.level==='hold'?1:c.level==='stairs'?I.stairAt(z).t:0;belowView+=(min(1,depth*1.5)-belowView)*(1-Math.exp(-dt*9));if(belowView<.004&&!depth)belowView=0;
  const lift=jumpHeight();
  hero.group.visible=!eyes;boat.visible=plank.visible=wake.visible=false;
  hero.group.position.set(x,base+lift+(walking?.19*abs(sin(gait)):0),z);hero.group.rotation.set(0,lastAngle,0);
  if(!Play.dodge){const inAir=airPose(),cut=cutlassLook(base+lift);finishMotion(base+lift,inAir&&!cut)}
  Play.pose(t,theater);
  if(Play.dodge)drawRoll(x,base,z,lift);
  // From above and behind, over the tops of the walls: you see the room, not the stone.
  const compact=c.plan?.flag==='needlefin',blueDeck=c.plan?.flag==='bluecant'&&c.plan.boarding;
  const broadDeck=c.plan?.visitor&&c.plan.boarding&&['hearthbell','patchwake','crownhold'].includes(c.plan.flag);
  const P=blueDeck?max(.48,min(1.24,pitch+.20)):broadDeck?max(.48,min(1.22,pitch+.17)):compact?max(.76,min(1.29,pitch+.43)):c.plan?.boarding?max(.88,min(1.34,pitch+.53)):c.ownShip?max(.94,min(1.3,pitch+.61)):max(.74,min(1.3,pitch+.45));
  // A sailing overview at minimum zoom should not turn a visiting captain
  // into a speck on a deck. Keep the local orbit adjustable, just closer.
  const dist=(blueDeck?22+(cam.aspect<1?4:0):broadDeck?23+(cam.aspect<1?3:0):compact?(c.plan.boarding?21:17)+(cam.aspect<1?3:0):c.plan?.boarding?35:c.ownShip?27:30)/(broadDeck?max(.80,zoom):zoom),lead=blueDeck?2:broadDeck?2:compact?1.2:3;
  if(eyes){const e=base+(I?4.9:5.5)+lift;cam.position.set(x,e,z);cam.lookAt(x+sin(yaw),e+Math.tan(.28-pitch),z-cos(yaw))}
  else{cam.position.set(x-sin(yaw)*dist*cos(P),base+3+sin(P)*dist,z+cos(yaw)*dist*cos(P));cam.lookAt(x+sin(yaw)*lead,base+2.5,z-cos(yaw)*lead)}
  if(I)belowCamera(c,base,lift,yaw,pitch,eyes,depth);
  transitionCamera(eyes?'eyes':'cave',time,null,eyes);
  b.detail?.view(cam.position,eyes,t);b.walk?.view(c,cam.position,belowView,eyes,dt);
  if(I){const k=belowView;ambient.intensity=.95-.5*k;light.intensity=.35-.2*k;lantern.intensity*=1-.75*k;lantern.position.y=base+6.5-2.3*k;if(k>.5)ambient.color.set(0xd6cdbf);lantern.color.set(k>.5?0xffe6c8:0xffd9a0)}
  watch.value.y=-10000;focus.value.set(x,3,z);dusk.value=0;night.value=.4;wind.value=t;illustrate()
 }
 // Below deck the camera follows close behind, inside the planking and under the beams.
 const belowEye=new T.Vector3(),belowAim=new T.Vector3(),belowLook=new T.Vector3();
 function belowCamera(c,base,lift,yaw,pitch,eyes,depth){
  const I=c.interior,k=belowView,x=c.x,z=c.z;
  if(!eyes&&k>0){
   const r=max(5.4,8.6/zoom)*(cam.aspect<1?1.12:1),a=clamp(pitch-.2,-.12,.24);
   belowEye.set(x-sin(yaw)*r*cos(a),base+4.2+sin(a)*r,z+cos(yaw)*r*cos(a));belowAim.set(x+sin(yaw)*1.6,base+2.9,z-cos(yaw)*1.6);
   cam.getWorldDirection(belowLook).multiplyScalar(max(8,r)).add(cam.position);cam.position.lerp(belowEye,k);belowLook.lerp(belowAim,k);cam.lookAt(belowLook)
  }
  if(!I.open&&(c.level==='hold'||depth>.72)){
   const q=I.cabinEye(cam.position.x,cam.position.y,cam.position.z,c.level==='stairs');
   if(eyes){belowLook.copy(cam.position);cam.getWorldDirection(belowAim);cam.position.set(q.x,q.y,q.z);cam.lookAt(belowLook.copy(cam.position).add(belowAim))}
   else{cam.position.set(q.x,q.y,q.z);cam.lookAt(belowAim)}
  }
 }
 function cutlassLook(floor){
  const punch=Play.haganFight?.punchPose(),B=hero.group.userData.bones;
  if(punch!=null&&B){const k=sin(PI*punch),f=sin(PI*min(1,punch/.76));
   B.chest?.rotateY(-.32*k);B['upper+']?.rotation.set(-1.52*f,.18*k,.13);B['forearm+']?.rotation.set(-.85*(1-f),0,0);B['upper-']?.rotation.set(-.46,0,-.20);B['forearm-']?.rotation.set(-1.06,0,0);
   groundPose(hero.group,floor);return true}
  const pose=Play.cutlassPose?.();
  if(pose){
   if(movementAttackPose(hero.group,pose,lastAngle)){groundPose(hero.group,floor);return true}
   combatPose(hero.group,pose.index,pose.elapsed,{...pose,running:walking});return true
  }
  if(Play.cutlassGuard?.()){const s=Play.cutlassGuardState?.(),weapon=Play.weaponId?.();cutlassGuardPose(hero.group,{held:s?.held,hit:s?.hit,walking,weapon});weaponHoldPose(hero.group,weapon);if(!walking){groundPose(hero.group,floor);return true}return}
  const flinch=Play.cutlassFlinch;
  if(flinch&&Play.time-flinch.at<.31)cutlassReaction(hero.group,Play.time-flinch.at,false,flinch.side)
 }
 render.cutlassSweep=(index,phase,flags)=>{
  const weapon=flags.weapon||Play.weaponId?.()||'cutlass',attack=weaponAttacks(weapon)[index],m=Play.me(),g=hero.group,base=Play.ground(m.x,m.z)+jumpHeight(),edges=[];
  for(const f of [-.13,-.065,0,.065,.13]){
   g.position.set(m.x,base,m.z);g.rotation.set(0,Play.attackAngle,0);
   g.userData.tick(Play.time,walking,gait,groundSpeed);
   const sample=clamp(phase+f,0,1);
   const special=movementAttackPose(g,{...flags,phase:sample},Play.attackAngle);
   if(special){bridge.apply(g,Play.motion,Play.time);groundPose(g,base)}
   if(special||combatPose(g,index,attack.seconds*sample,{...flags,running:walking})){
    edges.push(...combatBlades(g,weapon))
   }
  }
  return edges.sort((a,b)=>a.side.localeCompare(b.side));
 };
 render.cutlassReaches=(m,foe,edges)=>bladeContact(m,foe,edges,
  (x,z)=>Play.cave?Play.cave.solid(x,z):render.walled(x,z,.23),Play.ground,Play.airy?.has(foe.kind));
 render.plankUp=()=>{const u=new T.Vector3(0,1,0).applyQuaternion(plank.quaternion),r=new T.Vector3(1,0,0).applyQuaternion(plank.quaternion);return {y:u.y,tilt:r.y}};
 // Project with the actual rendered camera, not yaw alone. For a point
 // behind the eye, use the rear hemisphere's signed ground bearing instead
 // of the inverted perspective projection.
 const threatPoint=new T.Vector3(),threatView=new T.Vector3();
 render.threatProjection=(f,heading)=>{
  const m=Play.me(),base=Play.ground(f.x,f.z)+(f.lowstarLift||0),r=Math.max(.8,f.size||1),points=[];
  cam.updateMatrixWorld();
  for(const lift of [0,2.6*r,5.6*r]){
   threatPoint.set(f.x,base+lift,f.z);threatView.copy(threatPoint).applyMatrix4(cam.matrixWorldInverse);
   if(threatView.z>=-.1)continue;
   threatPoint.project(cam);points.push({x:threatPoint.x,y:threatPoint.y})
  }
  if(!points.length){
   const a=Play.turn(heading,Math.atan2(f.x-m.x,m.z-f.z));
   return {x:1.4*sin(a),y:-1.4*Math.max(.35,-cos(a)),visible:false}
  }
  const p=points[Math.floor(points.length/2)],left=Math.min(...points.map(q=>q.x)),right=Math.max(...points.map(q=>q.x)),low=Math.min(...points.map(q=>q.y)),high=Math.max(...points.map(q=>q.y));
  return {...p,visible:left<=1.06&&right>=-1.06&&low<=1.06&&high>=-1.06}
 };
 render.sharpness=()=>[ratio,sharp];
 render.deckHeight=()=>hero.group.position.y;
 render.dryCutterProbe=()=>dryCutter.probe();
 render.dryCutterTest=(off=false)=>{dryTestDisabled=off};
 render.dryCutterAuditFast=(on=false)=>{dryFast=on};
 render.dryCutterLocal=(x,y,z)=>inProtectedHull(...boat.worldToLocal(vec(x,y,z)).toArray());
 // Diagnostic only: render a small frozen-frame pair directly to an offscreen
 // target. Purple is a sentinel for a visible exterior fragment inside the
 // moving protected volume. The normal pass must contain zero sentinels.
 // Compare the actual RGB buffers (same camera/time; no postprocessing).
 let dryAuditTarget;
 render.dryCutterAudit=()=>{
  const prevTarget=renderer.getRenderTarget(),width=160,height=Math.max(64,Math.round(160/cam.aspect));
  if(!dryAuditTarget)dryAuditTarget=new T.WebGLRenderTarget(width,height,{depthBuffer:true});
  dryAuditTarget.setSize(width,height);const before=new Uint8Array(width*height*4),after=new Uint8Array(before.length);
  const draw=debug=>{
   renderer.setRenderTarget(dryAuditTarget);dryCutter.debug(debug);
   dryCutter.begin(scene,boat,cam,renderer,[hero.group,bearModel?.group,stagModel?.root,plank,sky],true);
   try{renderer.render(scene,cam);renderer.readRenderTargetPixels(dryAuditTarget,0,0,width,height,debug?before:after)}
   finally{dryCutter.end()}
  };
  try{draw(true);draw(false)}finally{dryCutter.debug(false);renderer.setRenderTarget(prevTarget)}
  let intrusive=0,remaining=0,changed=0;
  const marker=(p,i)=>p[i]>248&&p[i+1]<7&&p[i+2]>248;
  for(let i=0;i<before.length;i+=4){if(marker(before,i))intrusive++;if(marker(after,i))remaining++;if(Math.abs(before[i]-after[i])+Math.abs(before[i+1]-after[i+1])+Math.abs(before[i+2]-after[i+2])>24)changed++}
  return {width,height,intrusive,remaining,changed};
 };
 // Developer-only same-frame comparison; does not change camera, collision or save.
 if(new URLSearchParams(location.search).has('awningtest')){
  render.awningAudit=()=>{scene.updateMatrixWorld(true);const eye=cam.position.toArray(),heroAt=focus.value.toArray(),foeAt=awningFoeOn.value?awningFoe.value.toArray():null;let panels=0,near=0,cut=0,peak=0,untagged=0;const v=new T.Vector3();
   scene.traverse(o=>{const a=o.geometry?.attributes.awning,p=o.geometry?.attributes.position;if(!o.visible||!a||!p)return;for(let i=0;i<a.count;i+=3){if(!a.getX(i)){untagged++;continue}panels++;if(!a.getX(i+1)||!a.getX(i+2))throw Error('mixed cloth triangle');for(const j of [0,1,2,3]){if(j===3)v.set((p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3);else v.fromBufferAttribute(p,i+j);v.applyMatrix4(o.matrixWorld);if(v.distanceTo(cam.position)>70)continue;near++;const q=Math.max(clothRay(eye,v.toArray(),heroAt),foeAt?clothRay(eye,v.toArray(),foeAt):0);if(q>.05)cut++;peak=Math.max(peak,q)}}});
   return {panels,near,cut,peak,untagged,on:awningOn.value,foe:!!foeAt,eye,heroAt};
  };
  render.awningPicture=(on)=>{const saved=awningOn.value;awningOn.value=on?1:0;try{illustrate()}finally{awningOn.value=saved}};
 }
 render.deckLocal=()=>boat.worldToLocal(hero.group.getWorldPosition(new T.Vector3())).toArray();
 render.cameraProbe=()=>({eye:cam.position.toArray(),hero:hero.group.position.toArray(),direction:cam.getWorldDirection(new T.Vector3()).toArray(),landBoom:landBoomProbe,fov:cam.fov,aspect:cam.aspect,hold:Play?.ship?.deck?.level==='hold'?{eye:boat.worldToLocal(cam.position.clone()).toArray(),shell:boat.userData.cutterCutaway?.filter(p=>p.kind==='shell'||p.kind==='roof').every(p=>p.mesh.material.opacity===1)}:null});
 // A test-only camera probe: can every sampled first-person ray hit solid
 // ship geometry rather than the surrounding sea/sky? No per-frame cost.
 render.holdRayProbe=()=>{
  cam.updateMatrixWorld();boat.updateMatrixWorld(true);
  const ray=new T.Raycaster(),hits=[];
  for(const y of [.92,.52,0,-.52,-.92])for(const x of [-.92,-.52,0,.52,.92]){
   ray.setFromCamera(new T.Vector2(x,y),cam);
   const h=ray.intersectObject(boat,true).find(a=>a.object.visible&&a.object.material?.opacity>=.995);
   const p=h&&boat.worldToLocal(h.point.clone()),col=h?.object.geometry?.attributes?.color;
   hits.push({x,y,hit:!!h,liner:!!h?.object.userData.cutterLiner,point:p?.toArray(),color:col&&h?.face?[col.getX(h.face.a),col.getY(h.face.a),col.getZ(h.face.a)]:null});
  }return hits
 };
 render.shoulderProbe=(foes=[])=>{
  cam.updateMatrixWorld();hero.group.updateMatrixWorld(true);
  const project=(x,y,z)=>{const v=new T.Vector3(x,y,z),d=v.clone().applyMatrix4(cam.matrixWorldInverse).z;v.project(cam);return {x:v.x,y:v.y,front:d<-.1}};
  const h=hero.group.position,head=hero.group.userData.bones?.head?.getWorldPosition(new T.Vector3()),top=(head?.y??h.y+5.3)+.65;
  const a=project(h.x,h.y+.12,h.z),b=project(head?.x??h.x,top,head?.z??h.z);
  const points=foes.map(f=>{const y=Play.ground(f.x,f.z),size=Math.max(.8,f.size||1);return {feet:project(f.x,y,f.z),head:project(f.x,y+size*5.6,f.z)}});
  return {feet:a,head:b,foes:points,horizon:project(cam.position.x+cam.getWorldDirection(new T.Vector3()).x*1000,cam.position.y,cam.position.z+cam.getWorldDirection(new T.Vector3()).z*1000).y,profile:closeFrame,faded:theater.fadeProbe?.()||[],eye:cam.position.toArray(),direction:cam.getWorldDirection(new T.Vector3()).toArray(),boom:landBoomProbe};
 };
 render.moor=(x,z)=>buoy.set(x,z);// for the test: the same water, counted from somewhere else
 // A sheet of moving water laid over the land: rows of [number, x, z, heading, half width, how full].
 const flowRows=40,flowCols=9,flowGeo=new T.BufferGeometry(),flowAt=new Map(),flowPos=new Float32Array(flowRows*flowCols*3),flowCol=new Float32Array(flowRows*flowCols*3);
 {const ix=[];for(let i=0;i<flowRows-1;i++)for(let j=0;j<flowCols-1;j++){const a=i*flowCols+j;ix.push(a,a+1,a+flowCols,a+1,a+flowCols+1,a+flowCols)}flowGeo.setIndex(ix);flowGeo.setAttribute('position',new T.BufferAttribute(flowPos,3));flowGeo.setAttribute('color',new T.BufferAttribute(flowCol,3))}
 const flowMesh=new T.Mesh(flowGeo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.9,emissive:0x0b3340,emissiveIntensity:.45}));flowMesh.frustumCulled=false;flowMesh.visible=false;scene.add(flowMesh);
 const flowDeep=new T.Color(),flowFoam=new T.Color('#f4feff'),flowMix=new T.Color();
 render.flow=(rows,t,color='#4fc3dc',reflection=null)=>{
  flowMesh.visible=!!rows&&rows.length>1;if(!rows){flowAt.clear();return}
  flowMesh.material.opacity=reflection?.opacity??.9;
  flowDeep.set(color).multiplyScalar(.62);const n=min(rows.length,flowRows);
  for(let i=0;i<n;i++){const [k,x,z,a,w,full]=rows[i],key=k%97;let h=flowAt.get(key);
   if(!reflection&&(!h||h.k!==k)){h={k,y:[]};for(let j=0;j<flowCols;j++){const o=(j/(flowCols-1)*2-1)*24,X=x+cos(a)*o,Z=z-sin(a)*o;h.y.push(groundAt(islandAt(X,Z),X,Z))}
    // Water lies level from bank to bank as far as the slope lets it.
    const top=max(...h.y);h.y=h.y.map(y=>max(y,top-3.5));flowAt.set(key,h)}
   for(let j=0;j<flowCols;j++){const e=j/(flowCols-1)*2-1,q=(i*flowCols+j)*3,side=abs(e);
    flowPos[q]=x+cos(a)*w*e;flowPos[q+2]=z-sin(a)*w*e;
    const wave=.5*sin(k*.9-t*7+j)+.35*sin(j*2.3+t*3);
    flowPos[q+1]=reflection?reflection.level+.19*wave-(side>.99?.35:0):h.y[j]+(1.5+wave)*min(1,full*1.6)-(side>.99?1.6:0);
    const f=max(smooth((side-.7)/.25)*.9,smooth((sin(k*1.7-t*9+j*1.9+sin(j*5+k*.3))-.72)/.2)*.7,(1-full)*.8);
    flowMix.copy(flowDeep).lerp(flowFoam,f);flowCol[q]=flowMix.r;flowCol[q+1]=flowMix.g;flowCol[q+2]=flowMix.b}}
  flowGeo.setDrawRange(0,(n-1)*(flowCols-1)*6);flowGeo.attributes.position.needsUpdate=flowGeo.attributes.color.needsUpdate=true;flowGeo.computeVertexNormals()
 };
 render.flowTop=k=>{const i=Math.floor(k),j=Math.ceil(k),a=flowAt.get(i%97),b=flowAt.get(j%97);return a?.k===i&&b?.k===j?1.5+a.y[4]+(b.y[4]-a.y[4])*(k%1):null};
 // What stands in the way far ahead, before it is drawn: trunks of a square of 144, and the great rocks. [x, z, radius] in the island's own places.
 const forests=new Map();
 render.trunks=(b,x,z)=>{
  const i=Math.floor((x-b.x)/144),j=Math.floor((z-b.y)/144),k=b.id+':'+i+':'+j;
  if(!forests.has(k)){const m=grove(b,i,j,0);forests.set(k,m?readGrove(m):[]);m?.dispose?.();if(forests.size>240)forests.delete(forests.keys().next().value)}
  return forests.get(k)
 };
 render.rocks=b=>nearby.get(b)?.parts.get('p')?.userData.blocks||[];
 render.rockMesh=b=>nearby.get(b)?.parts.get("p")||null;
 render.uniformRank=()=>hero.group.userData.marineRank;
 render.facing=()=>new T.Vector3(0,0,1).applyQuaternion(hero.group.quaternion);
 render.stage=theater;render.folk=population;
 let sharp=1,steady=0,fell=0,tries=0;
 let lastAngle=PI,lastDir=null,ratio=1,prev=0,frameCount=0,interval=0,deckCameraFoot=1,helmCamera=null;
 const cameraRay=new T.Raycaster(),cameraRayDown=vec(0,-1,0),cameraRayStart=vec();
 let cameraRoofDistricts,cameraRoofMeshes=[],cameraRoofs=new Map(),airCameraLift=0;
 function cameraDistrictMeshes(b){
  const districts=nearby.get(b)?.near;
  if(!districts?.length)return [];
  if(cameraRoofDistricts!==districts){
   cameraRoofDistricts=districts;cameraRoofs.clear();cameraRoofMeshes=[];
   for(const district of districts){
    district.updateMatrixWorld(true);
    district.traverse(object=>{if(object.isMesh&&!object.isInstancedMesh&&object.visible){
      if(!object.geometry.boundingBox)object.geometry.computeBoundingBox();
      cameraRoofMeshes.push(object);
    }});
   }
  }
  return cameraRoofMeshes
 }
 function cameraRoof(b,x,z){
  const meshes=cameraDistrictMeshes(b);if(!meshes.length)return -Infinity;
  const size=.75,i=Math.floor(x/size),j=Math.floor(z/size),key=i*1048576+j;
  if(cameraRoofs.has(key))return cameraRoofs.get(key);
  // Read the actual roof triangles, including flat caps over empty rooms.
  // This probe belongs only to the camera. The explorer still uses normal collision.
  const ground=groundAt(b,x,z);
  cameraRay.set(cameraRayStart.set(x,ground+220,z),cameraRayDown);
  cameraRay.near=0;cameraRay.far=222;
  const hit=cameraRay.intersectObjects(meshes,false)[0];
  const top=hit?.point.y??-Infinity;
  if(cameraRoofs.size>384)cameraRoofs.clear();
  cameraRoofs.set(key,top);return top;
 }
 // Separate state from flight lift and ship framing. Geometric ray is
 // nominated only by nearby building footprints or an architectural site.
 // No ray through open landscape, and a tiny dead-zone avoids recasting while
 // a stationary camera shakes/breathes by a fraction of a world unit.
 const boomOrigin=vec(),boomDirection=vec(),boomGoal=vec(),boomResolved=vec(),firstCameraHit=cameraHitSolver();
 let boomHigh=0,landBoom=null,landBoomProbe=null,boomCache=null,closeFrame=null,closeLock=null,closeSide=1;
 // Blend configuration changes in captain-relative space, not across world
 // coordinates (caves and chart travel can use entirely different origins).
 // Normal movement and the collision-retracted close camera stay responsive.
 const transitionOffset=vec(),transitionFrom=vec(),transitionPose=vec(),
  transitionRotation=new T.Quaternion(),transitionFromRotation=new T.Quaternion();
 let transitionMode=null,transitionAge=1,transitionTime=0,transitionFov=60,transitionFromFov=60;
 function transitionCamera(mode,time,land,eyes){
  const h=hero.group.position,elapsed=transitionTime?clamp((time-transitionTime)/1000,0,.1):0;
  transitionTime=time;
  if(mode!==transitionMode){
   // First person and a newly entered separate room use their own immediate
   // framing; a cave exit eases toward the outdoor camera at the new origin.
   const blend=transitionMode&&!eyes&&transitionMode!=='eyes'&&mode!=='cave'&&
      (mode==='close'||transitionMode==='close'||mode==='deck'||transitionMode==='deck'||transitionMode==='cave'||mode==='flight'||transitionMode==='flight');
   transitionAge=blend?0:1;
   if(blend){transitionFrom.copy(transitionOffset);transitionFromRotation.copy(transitionRotation);transitionFromFov=transitionFov}
   transitionMode=mode;
  }
  if(transitionAge<1){
   transitionAge=min(1,transitionAge+elapsed/.52);
   // smoothstep has zero velocity at both endpoints; no sudden mode switch.
   const k=transitionAge*transitionAge*(3-2*transitionAge);
   transitionPose.copy(cam.position).sub(h).lerp(transitionFrom,1-k).add(h);
   if(land&&mode==='close'){
    // Retest the interpolated eye against outdoor geometry, not just the
    // destination eye. A wall can shorten the move rather than be crossed.
    transitionPose.y=max(transitionPose.y,groundAt(islandAt(transitionPose.x,transitionPose.z),transitionPose.x,transitionPose.z)+2);
    // Raw close-profile calculation already updated the boom length.
    // Reset the length for the interpolated pose; its geometry still casts
    // normally. Otherwise a second spring retracts the old long pose
    // instantaneously on cave/flight exit, defeating the transition.
    clearLandBoom();
    cam.position.copy(cameraLandBoom(land,h.x,h.y+4.25,h.z,transitionPose.x,transitionPose.y,transitionPose.z,elapsed));
   }else cam.position.copy(transitionPose);
   cam.quaternion.slerp(transitionFromRotation,1-k);
   const f=cam.fov*k+transitionFromFov*(1-k);if(abs(cam.fov-f)>.05){cam.fov=f;cam.updateProjectionMatrix()}
  }
  transitionOffset.copy(cam.position).sub(h);transitionRotation.copy(cam.quaternion);transitionFov=cam.fov
 }

 function clearLandBoom(){boomHigh=0;landBoom=null;landBoomProbe=null;boomCache=null}
 function cameraLandBoom(b,tx,ty,tz,cx,cy,cz,dt){
  const desired=boomDirection.set(cx-tx,cy-ty,cz-tz).length();
  if(desired<.001){clearLandBoom();return boomResolved.set(cx,cy,cz)}
  boomDirection.multiplyScalar(1/desired);
  const e=nearby.get(b);
  // 133: a mountain counts too, now that a captain can stand with his back right against it.
  const rock=e?.parts.get('p'),byRock=!!rock?.userData.blocks?.length&&rock.userData.blocks.some(([u,v,r])=>boomNearCircle(tx,tz,cx,cz,b.x+u,b.y+v,r+2.1));
  const near=byRock||e?.near?.length&&(
   e.blocks.some(([u,v,r,low])=>!low&&r>=3&&boomNearCircle(tx,tz,cx,cz,b.x+u,b.y+v,r+2.1))||
   b.sites.some(s=>['fort','castle','stage','fortress-port','capital','manor','marine-hq'].includes(s.kind)&&boomNearCircle(tx,tz,cx,cz,b.x+s.x,b.y+s.z,['fortress-port','marine-hq'].includes(s.kind)?300:155))
  );
  let clear=desired,hit=null,castMs=0,cast=false;
  if(near){
   const c=boomCache;
   if(c&&c.districts===e.near&&abs(c.tx-tx)+abs(c.ty-ty)+abs(c.tz-tz)<.18&&abs(c.cx-cx)+abs(c.cy-cy)+abs(c.cz-cz)<.18){
    clear=Math.min(desired,c.clear);hit=c.hit;
   }else{
    const start=performance.now(),meshes=byRock?[...cameraDistrictMeshes(b),rock]:cameraDistrictMeshes(b);
    const h=firstCameraHit(meshes,boomOrigin.set(tx,ty,tz),boomDirection,desired);
    // Keep the camera slightly in front of the encountered surface.
    if(h!==null){hit=h;clear=Math.max(.35,hit-1.15)}
    castMs=performance.now()-start;cast=true;
    boomCache={districts:e.near,tx,ty,tz,cx,cy,cz,clear,hit}
   }
  }else boomCache=null;
  const reset=!landBoom||landBoom.b!==b||Math.hypot(tx-landBoom.x,tz-landBoom.z)>10;
  const length=boomLength(landBoom?.length,desired,clear,dt,reset);
  landBoom={b,x:tx,z:tz,length};
  landBoomProbe={desired,clear,length,hit,cast,castMs};
  boomResolved.copy(boomGoal.set(tx,ty,tz)).addScaledVector(boomDirection,length);
  // 199 · With a wall right behind him the lens would end in his coat. It climbs up the wall instead and looks down over
  // his hat, as far as the ceiling lets it. At ROOMY both places are the same, so nothing jumps.
  const ROOMY=7.2,c=boomCache;boomHigh=0;
  if(c&&length<ROOMY&&desired>ROOMY){
   // It hangs on the length the boom really has, so it comes down gently too when he turns to open ground.
   const base=Math.min(clear,length);
   if(c.lift===undefined||abs(c.base-base)>.06){const X=boomDirection.x*base,Z=boomDirection.z*base,ease=clamp((ROOMY-base)/1.6,0,1),low=boomDirection.y*base,up=low+(Math.sqrt(Math.max(0,ROOMY*ROOMY-X*X-Z*Z))-low)*ease;c.base=base;c.lift=new T.Vector3(X,up,Z);const far=c.lift.length();c.lift.multiplyScalar(1/far);
    const h=firstCameraHit(byRock?[...cameraDistrictMeshes(b),rock]:cameraDistrictMeshes(b),boomOrigin.set(tx,ty,tz),c.lift,far);c.reach=h===null?far:Math.max(.35,h-1.15)}
   if(c.reach>length+.01){boomResolved.copy(boomGoal.set(tx,ty,tz)).addScaledVector(c.lift,c.reach);boomHigh=clamp((boomResolved.y-ty)/ROOMY,0,1)*clamp((ROOMY-length)/2,0,1)}
  }
  return boomResolved
 }
 function resize(){
  const lite=settings.mode==='lite',ultra=settings.mode==='ultra';
  const budget=lite?820000:ultra?4000000:1850000;
  ratio=Math.min(ultra?max(1.35,devicePixelRatio||1):devicePixelRatio||1,lite?.87:ultra?2.35:1.55,sqrt(budget/(innerWidth*innerHeight)));
  sharp=ratio;steady=tries=0;
  renderer.setPixelRatio(ratio);renderer.setSize(globalThis.pirateViewport?.width||innerWidth,globalThis.pirateViewport?.height||innerHeight,false);
  cam.aspect=(globalThis.pirateViewport?.width||innerWidth)/(globalThis.pirateViewport?.height||innerHeight);cam.fov=cam.aspect<.8?74:60;cam.updateProjectionMatrix()
 }
 resize();addEventListener('resize',resize);
 const dressRivet=rivetWardrobe(), dressEmber=emberCostume(),dressDusk=emberCostume(true), woundCutout=elementCutout();
 let eightRig=null,shadowPools=null;
 const drawCopperReform=copperReformArt(),dressRime=rimewardCaptain(),dressHighreach=highreachCostume(),sandCostume=driftgrainCostume();
 // hour: where the sun stands, an island may hold it still. time: what passes, for everything that moves and for the picture's own speed control.
 function render(hour,land,yaw,pitch,eyes,time=hour){
  dressHighreach();
  sandCostume.restore();
  const play=typeof Play!=='undefined'&&(Play.on||Play.roam);
  if(play&&Play.cave&&theater.below){clearLandBoom();shadowPools?.hide();atmosphere.shadowDim.value=0;if(bearModel)bearModel.group.visible=false;if(bearWas){bearHybrid?.show(false);bearWas=false}if(copperFX){copperFX.restore();copperFX.mesh.visible=false}under(time,yaw,pitch,eyes);speedMeter?.sample(performance.now());return}
  if(resting){for(const o of resting)o.visible=true;resting=null;scene.background=null;lantern.color.set(0xffc681)}
  const eight=play&&land&&Play.save.stray?.id==='eightwake'?Play.eightwake:null;
  const traverse=eight?.getTravel(),rimeRide=play&&Play.rimeIceRide;
  const offset=traverse||rimeRide?.offset;
  const x=player.x+(offset?.x||0),z=player.y+(offset?.z||0),t=time/1000;
  const aloft=play&&!!Play.air?.over;// on wide wings between two islands
  const wading=land&&!aloft&&Play.wade?.(x,z);
  const y=rimeRide&&!islandAt(x,z)?max(.38,(Play.sea?.wave?.(x,z,rimeRide.at)?.h||0)+.42):aloft?0:play&&Play.air?.on?Play.air.y-Play.air.h:traverse?render.walkHeight(player.x,player.y)+traverse.lift:wading?-min(1.85,.2-coastDistance(land,x-land.x,z-land.y)*.24):render.walkHeight(x,z);

  // Six-minute solar cycle and a coast-to-offshore blend of the nearest front.
  const {weather,strength:k,offshore,coast}=land&&!aloft?{weather:land.weather,strength:1}:climateAt(x,z);
  const [haze,zenith,veil,rain,density]=fronts[weather]||fronts.clear;
  const squall=play&&!land?Play.sea.storm:0,wet=max(rain*k,squall),polar=weather==='aurora'?k:0;
  if(lighting.compiled)lighting.rain.value=clamp(wet,0,1);
  const altitude=cos(hour/1000*tau/360),n=night.value=smooth((.08-altitude)*2.3),d=dusk.value=smooth(1-abs(altitude-.08)*2.1);
  const phase=hour/1000*tau/360;
  const sun=atmosphere.solar.value.set(.47-.38*sin(phase),.41*altitude+.044,-.88).normalize();
  const moon=atmosphere.luna.value.set(-.36+.4*sin(phase),-.42*altitude+.03,-.9).normalize();
  light.intensity=(2.32-n*1.16)*(1-wet*.61);
  light.color.copy(sunlight).lerp(evening,d).lerp(moonlight,n);
  ambient.intensity=1.91-.97*n-.31*d;render.night=n;
  ambient.color.setHex(0xfffdff).lerp(moonlight,n).lerp(tint(haze),k*.25);
  scene.fog.color.copy(dayFog).lerp(tint(haze),k).lerp(rose,d*.91).lerp(indigo,n*.94);
  scene.fog.density=fronts.clear[4]+(density-fronts.clear[4])*k;
  const zone=land||coast;
  const mood=zone?realm(zone,x-zone.x,z-zone.y):wild;
  const influence=land?1:1-smooth(offshore/650);
  const dark=mood.dark*influence,magic=mood.magic*influence,power=mood.power*influence;
  lantern.color.set(0xffc681);lantern.distance=47;
  lantern.position.set(x,y+6,z);
  lantern.intensity=(3+41*n)*dark;
  // 197 · Under a roof of the headquarters the lamps of that room light it, and the light comes up as you step in.
  {const L=globalThis.pirateMarineHQ,b=play&&land?land:null,dt=clamp(t-(indoorAt??t),0,.1);indoorAt=t;let q=null;
   if(b?.marineHQ&&L?.indoor){const a=L.indoor(...L.local(player.x,player.y,b));if(a)q={x:b.x+L.HQ.x+a.u,z:b.y+L.HQ.shore+L.HQ.sign*a.v,y:L.Y.terrace+a.h,far:a.far,power:a.power}}
   if(b&&!q)for(const s of b.sites){const a=s.kind==='capital'&&palaceIndoor(s,player.x-b.x-s.x,player.y-b.y-s.z);if(a){q={x:b.x+s.x+a.u,z:b.y+s.z+a.v,far:a.far,power:a.power};q.y=groundAt(b,q.x,q.z)+a.h}}
   indoorGlow=b?indoorGlow+((q?1:0)-indoorGlow)*(1-Math.exp(-dt*5)):0;if(q)indoorLamp=q;
   if(indoorGlow>.02&&indoorLamp){lantern.position.set(indoorLamp.x,indoorLamp.y,indoorLamp.z);lantern.color.set(0xffc98a);lantern.distance=indoorLamp.far;lantern.intensity=Math.max(lantern.intensity,indoorLamp.power*indoorGlow)}}
  animate(t,land,x,y,z,mood,influence);
  atmosphere.gloom.value=dark;atmosphere.spell.value=magic;
  atmosphere.joy.value=mood.play*influence;atmosphere.ember.value=mood.red*influence;
  atmosphere.realmSky.value.copy(mood.sky).lerp(tint(0x8fa3b5),REAL?.45:0).multiplyScalar(1-.83*n).convertLinearToSRGB();
  (REAL?scene.fog.color.lerp(tone.copy(mood.fog).lerp(tint(0xaebcc6),.5),power*.72):scene.fog.color.lerp(mood.fog,power*.89)).multiplyScalar(1-power*.66*n);
  scene.fog.density+=mood.mist*influence;
  light.intensity*=1-.63*dark+.17*magic;
  light.color.lerp(mood.glow,power*.31);
  ambient.color.lerp(mood.fog,power*.48);
  ambient.intensity*=1-.41*dark+.15*magic;
  atmosphere.horizonTint.value.copy(scene.fog.color).convertLinearToSRGB();
  atmosphere.zenith.value.copy(tint(zenith)).multiplyScalar(1-n*.92).convertLinearToSRGB();
  atmosphere.fogfall.value=scene.fog.density;
  atmosphere.veil.value=k*veil;
  atmosphere.storm.value=wet;
  atmosphere.t.value=t;
  {const s=seaTones[weather]||seaTones.clear,v=atmosphere.seaTone.value,q=seaNow&&abs(t-seaNow)<2?min(1,abs(t-seaNow)*.7):1;seaNow=t;v.set(v.x+(1+(s[0]-1)*k-v.x)*q,v.y+(1+(s[1]-1)*k-v.y)*q,v.z+(1+(s[2]-1)*k-v.z)*q)}
  atmosphere.curtain.value=polar*(.56+.44*n);
  atmosphere.bow.value=(1-dark)*(weather==='bloom'||weather==='rain'?k:0)*(1-n);
  other.value=zone?.alien?influence:0;
  if(other.value){
   lightShore(zone.alien,influence,scene,ambient,light,atmosphere,n);
   atmosphere.horizonTint.value.copy(scene.fog.color).convertLinearToSRGB();
   atmosphere.fogfall.value=scene.fog.density
  }
  const clearing=play&&!land?Play.sea.clearing:0,swelling=squall||clearing||(play&&!land&&Play.sea.swell>.02);
  if(clearing){
   atmosphere.bow.value=max(atmosphere.bow.value,clearing);
   light.color.lerp(tint(0xffcf87),clearing*.6);
   light.intensity+=clearing*.75
  }
  if(squall){
   atmosphere.bow.value=0;atmosphere.veil.value=max(atmosphere.veil.value,squall);
   atmosphere.horizonTint.value.lerp(tint(0x8eafc2),squall);
   atmosphere.zenith.value.lerp(tint(0x365371),squall);
   const glint=Play.sea.flash;
   atmosphere.horizonTint.value.lerp(tint(0xdffaff),glint);
   atmosphere.zenith.value.lerp(tint(0xb1ceef),glint*.7)
  }
  if(swelling){
   for(const v of nearSea){
    const i=2*v.i,fade=v.fade;
    breakers.array[i]=Play.sea.waveHeight(x+v.dx,z+v.dz,Play.time,breakers.array,i)*fade;
    breakers.array[i+1]*=fade
   }
   breakers.needsUpdate=true;hadStorm=true
  }else if(hadStorm){breakers.array.fill(0);breakers.needsUpdate=true;hadStorm=false}
  rainFX(t,wet);
  stream(x,z);
  watch.value.y=-10000;
  const scare=play&&Play.scatterCrowd,alarm=scare&&Play.time-scare.at<2.4?{...scare,age:Play.time-scare.at}:null;
  residents(t,land,x,z,settings.mode,watch.value,alarm,(a,b)=>islandAt(a,b)===land&&!render.solid(a,b,1.1));
  render.visitor=visitors.update(t,land,x,z,settings.mode);
  legends(t,land,x,y,z);
  spirits(t,land,x,z,play&&land?.name==='Wind Harp'&&Play.tale.current?.step?.holdsKiriLine?.());
  render.action=exhibit(t,land,x,z);
  for(const entry of nearby.values())entry.fleet.forEach((ship,i)=>ship.position.y=.26*sin(t*1.6+i*2));
  fauna(t,land,x,z,mood,settings.mode);
  roam(t,land,x,z,n,dir,offshore);
  // In a fight you must see the fight: passers-by run home, animals keep away, and the eye steps back a little.
  const brawl=play&&!!land&&!!Play.fighting?.();if(brawl){if(t-brawlAt>4)brawlFrom=t;brawlAt=t}
  const fray=play&&!!land&&t>=brawlAt&&t-brawlAt<2.5&&t-brawlFrom>.25;
  brawlView+=((brawl?1:0)-brawlView)*min(1,.05);
  if(fray){for(const g of residents.people())if(g.visible&&hypot(g.position.x-x,g.position.z-z)<42)g.visible=false}
  // The legends and the big animals: never between the eye and the captain, and well away from a fight.
  for(const g of [...fauna.all(),...legends.beasts()])if(g?.visible){
   const h=land?.marineHQ;if(h&&abs(g.position.x-land.x-h.x)<155&&abs(g.position.z-land.y-h.shore)<280){g.visible=false;continue}
   const X=g.position.x-x,Z=g.position.z-z,ex=cam.position.x-x,ez=cam.position.z-z,l=ex*ex+ez*ez||1,k=max(0,min(1.3,(X*ex+Z*ez)/l)),off=hypot(X-ex*k,Z-ez*k);
   if(k>.15&&off<8&&g.position.y-y<16||fray&&hypot(X,Z)<46&&g.position.y-y<26)g.visible=false}
  for(const entry of nearby.values())for(const rotor of entry.rotors)rotor.rotation.z=t*.44;
  for(const [b,entry] of nearby)for(const gate of entry.hqGates||[]){
   const S=typeof Play!=='undefined'&&Play.ship,L=globalThis.pirateMarineHQ,[u,v]=L.local(player.x,player.y,b);
   gate.position.y=S?.aboard&&S.hqGateOpen&&Math.abs(u)<42&&v<335?18:0
  }
  sea.position.set(x,0,z);
  sky.position.set(x,y,z);
  garden.position.set(x,max(y+40,land?.type==='sky'?525:154)+sin(t*.3)*6,z);
  lanterns.visible=!!land&&['spore','sakura','town'].includes(land.type);
  if(lanterns.visible)lanterns.position.set(land.x+sin(t*.13)*21,23+sin(t*.31)*7,land.y+cos(t*.11)*19);
  garden.visible=land?.type==='sky'||(weather==='bloom'&&k>.45);
  light.target.position.set(x,y,z);
  light.position.copy(sun).lerp(moon,n);
  light.position.y=max(.33,light.position.y);
  light.position.setLength(250);
  if(lighting.state.steady){
   const [ox,oy,oz]=shadowOffset(x,y,z,light.position.x,light.position.y,light.position.z,188/light.shadow.mapSize.x);
   light.target.position.set(x+ox,y+oy,z+oz);
  }
  light.position.add(light.target.position);
  for(let i=0;i<flock.length;i++){
   const g=flock[i],a=t*.11+i*.74;
   g.position.set(x+sin(a)*(90+12*i),38+y+sin(i*5)*12,z+cos(a)*131);
   g.rotation.y=a;g.children[0].rotation.z=sin(t*4+i)*.4;g.children[1].rotation.z=-g.children[0].rotation.z
  }
  const vessel=typeof Play!=='undefined'&&Play.ship,trip=vessel?.trip,sailing=vessel?.aboard&&!trip;
  if(play)updateShipFit();
  wind.value=t;rollPrepare();hero.group.userData.tick(t,walking&&!sailing,gait,groundSpeed);boat.userData.tick(t,walking);
  if(play&&(Play.cutlassPose?.()||Play.swing&&!(walking&&Play.swing>.6)))lastAngle=Play.attackAngle;else if(play&&land&&Play.air?.on){const w=PI/2-dir;lastAngle+=atan2(sin(w-lastAngle),cos(w-lastAngle))*(1-Math.exp(-min(.1,Math.abs(time-prev)/1000)*(Play.facing>Play.time?26:13)))}
  // Whatever turns him, a step, a dash or a slide: the body follows. In the air it swings round instead of jumping.
  else if(walking||dir!==lastDir||dir===-PI/2||play&&Play.facing>Play.time)lastAngle=PI/2-dir;
  lastDir=dir;
  // At a high frontal camera angle the captain follows the viewer's gaze.
  // Rotate the skull and its fitted hat around the same neck joint.
  if(!walking&&hero.group.userData.bones){
   const front=max(0,cos(lastAngle+yaw));
   hero.group.userData.bones.head.rotation.x-=front*min(.21,max(0,pitch-.11)*.54)
  }
  hero.group.visible=!!land&&!eyes;boat.visible=!land&&!eyes;
  const lift=land&&typeof jumpHeight==='function'?jumpHeight():0;
  const stepSupport=play&&land&&!sailing&&!trip&&!jumpTime?Play.bulwark?.top(x,z)||0:0;
  hero.group.position.set(x,y+lift+stepSupport+(walking?.19*abs(sin(gait)):0),z);hero.group.rotation.set(0,lastAngle,0);
  for(let j=0;j<2;j++){const f=walking?sin(gait+j*PI):0;hero.legs[j].rotation.x=f*.69+lift*(j?.15:-.2);hero.arms[j].rotation.x=-f*.52-lift*.26}
  const vessel0=typeof Play!=='undefined'?Play.ship:null;
  // A hull takes the swell slowly, and the faster she runs the less of it: otherwise she'd shake, and the eye with her.
  const since=min(.1,Math.abs(time-prev)/1000),calmer=1/(1+(vessel0?.speed||0)/70),ease=1-Math.exp(-since*2.6);
  const keel=deckLayout.CUTTER.scale*7.5,beam=deckLayout.CUTTER.scale*2.85;
  const along0=[cos(vessel0?.course||0),sin(vessel0?.course||0)],bowAt=swellAt(x+along0[0]*keel,z+along0[1]*keel,t),sternAt=swellAt(x-along0[0]*keel,z-along0[1]*keel,t),leftAt=swellAt(x+along0[1]*beam,z-along0[0]*beam,t),rightAt=swellAt(x-along0[1]*beam,z+along0[0]*beam,t);
  ride0.y+=((bowAt+sternAt)*.5*calmer*(1+.9*wet)-ride0.y)*ease;ride0.pitch+=((sternAt-bowAt)/(2*keel)*1.6*calmer-ride0.pitch)*ease;ride0.roll+=((leftAt-rightAt)/(2*beam)*1.2*calmer-ride0.roll)*ease;
  const heave=ride0.y;
  boat.position.set(x,.16+heave,z);boat.rotation.set(.03*sin(t),lastAngle,.055*sin(1.5*t),'YXZ');
  for(let j=0;j<2;j++){const f=walking?sin(gait+j*PI):0,air=Play.knockPerch?0:min(lift,3.4);hero.legs[j].rotation.x=f*.69+air*(j?.15:-.2);hero.arms[j].rotation.x=-f*.52-air*.26}
  if(play&&Play.ride?.hang&&hero.group.userData.bones){// both hands on the bar overhead, legs trailing
   const o=hero.group.userData.bones;for(const k of ['-','+']){o['upper'+k]?.rotation.set(-2.95,0,k==='+'?-.16:.16);o['forearm'+k]?.rotation.set(-.12,0,0)}
   hero.group.rotation.set(.3,lastAngle,-(Play.ride.side||0)*.011,'YXZ')
  }else hero.group.rotation.order='XYZ';
  // A power may carry the captain up a wall or lay them flat: {lift, roll, tilt, turn}.
  if(play&&Play.vault?.wall&&hero.group.userData.bones){// up a wall hand over hand, and down behind it with the arms still high
   const o=hero.group.userData.bones,t=Play.vault.t,up=t<.45;for(const [k,j] of [['-',0],['+',1]]){const q=sin(t*46+j*PI);o['upper'+k]?.rotation.set(up?-2.5+.6*q:t<.74?-.8*q:-2.2,0,up?0:j?-.3:.3);o['forearm'+k]?.rotation.set(up?-.5-.4*q:-.3,0,0);o['thigh'+k]?.rotation.set(up?-.95-.6*q:t<.74?.7*q:-.3+j*.6,0,0);o['shin'+k]?.rotation.set(up?1.15+.45*q:t<.74?.35:.5,0,0)}
  }
  let onDeck=0;
  plank.visible=false;
  if(vessel&&(vessel.gangway||vessel.aboard)){
   const s=vessel;
   boat.visible=(!eyes||!sailing||!!s.deck)&&hypot(x-s.x,z-s.y)<1700;
   boat.scale.setScalar(deckLayout.CUTTER.scale);
   boat.position.set(s.x,.16+(sailing?heave:.6*swellAt(s.x,s.y,t)),s.y);
   boat.rotation.set((sailing?ride0.pitch:0)+.012*sin(t*.8),PI/2-s.course,(sailing?ride0.roll:0)+.014*sin(1.1*t)+s.heel,'YXZ');
   if(swelling){
    // Read the contact patch under the keel, not only the tangent at its centre.
    const along=cos(s.course),across=sin(s.course);
    const sample=(u,v)=>Play.sea.waveHeight(x+along*u-across*v,z+across*u+along*v,Play.time);
    const bow=sample(keel,0),stern=sample(-keel,0),left=sample(0,-beam),right=sample(0,beam),mid=sample(0,0);
    boat.position.y+=max((bow+stern)*.5,mid-.28);
    boat.rotation.x-=atan2(bow-stern,2*keel);
    boat.rotation.z-=atan2(right-left,2*beam);
    if(squall){
     lantern.position.set(x-along*17,boat.position.y+17,z-across*17);
     lantern.intensity=54*squall;
     if(mid>10&&t>(s.sprayAt||0)){
      s.sprayAt=t+.11;
      theater.burst(x+along*14,bow+4,z+across*14,9,'#dcffff',10,13,.93)
     }
    }
   }
   if(boat.visible)manDeck(t);
   boat.userData.helm.rotation.z=clamp(-s.heel*3,-.52,.52);
   boat.localToWorld(helmPos.set(0,5.62,-6.15));
   if((!sailing||s.moor&&s.moor.t>.8)&&s.gangway&&boat.visible){
    const g=s.gangway;
    pier.set(g.x,max(0,groundAt(islandAt(g.x,g.y),g.x,g.y))+.25,g.y);
    boat.localToWorld(deck.set(0,5.62,-8.6));
    plank.visible=true;plank.position.lerpVectors(pier,deck,.5);plank.scale.z=pier.distanceTo(deck);
    // Its boards lie flat, whichever way it leads: only the slope tilts it.
    plankWay.copy(deck).sub(pier).normalize();plankSide.set(plankWay.z,0,-plankWay.x).normalize();plankUp.crossVectors(plankWay,plankSide);
    plank.quaternion.setFromRotationMatrix(plankTurn.makeBasis(plankSide,plankUp,plankWay));
   }
   if(trip||sailing){
    hero.group.visible=!eyes;
    onDeck=trip?(trip.up?trip.t:1-trip.t):1;
    if(trip){
     const f=onDeck*onDeck*(3-2*onDeck);
     const start=trip.up?trip.start:trip.end;
     const foot=new T.Vector3(start.x,groundAt(islandAt(start.x,start.y),start.x,start.y),start.y);
     if(trip.walked){const k=max(0,1-trip.t*7);hero.group.position.lerpVectors(pier,deck,min(1,trip.t/.93));if(trip.t>.93){const q=trip.fromDeck;helmPos.set(q?.x??0,q?.y??5.62,q?.z??-7.9);boat.localToWorld(helmPos);hero.group.position.lerp(helmPos,(trip.t-.93)/.07)}hero.group.position.x+=trip.off.x*k;hero.group.position.z+=trip.off.y*k}
     else if(f<.18)hero.group.position.lerpVectors(foot,pier,f/.18);
     else if(f<.85)hero.group.position.lerpVectors(pier,deck,(f-.18)/.67);
     else hero.group.position.lerpVectors(deck,helmPos,(f-.85)/.15)
    }else if(s.deck){
     boat.localToWorld(deck.set(s.deck.x,s.deck.y,s.deck.z));hero.group.position.copy(deck);hero.group.rotation.set(boat.rotation.x,PI/2-s.deck.face,boat.rotation.z,'YXZ');
     if(s.deck.climb&&hero.group.userData.bones){
      const bones=hero.group.userData.bones,phase=s.deck.y*7.4;
      for(let j=0;j<2;j++){
       const k=j?'+':'-',swing=sin(phase+j*PI);
       bones['upper'+k]?.rotation.set(-2.25+.43*swing,0,j?-.20:.20);
       bones['forearm'+k]?.rotation.set(-.58-.26*swing,0,0);
       bones['thigh'+k]?.rotation.set(-.34-.29*swing,0,0);
       bones['shin'+k]?.rotation.set(.58+.30*swing,0,0)
      }
     }
    }else{hero.group.position.copy(helmPos);hero.group.quaternion.copy(boat.quaternion);holdWheel()}
   }
  }
  const high=play&&land&&!sailing&&!trip?Play.highreach:null,giant=!!high?.giant;
  const B=play&&land&&!sailing&&!trip?Play.crownback:null,form=B?.form||0;
  // One body at a time: whatever is worn goes off before the next one is built or shown, for a body measures the captain as he stands.
  const wantHalf=play&&land&&!sailing&&!trip&&({cloudkeel:Play.cloudkeel?.form===1&&'albatross',lanternstag:Play.halfShapes?.lanternstag?.on&&!Play.lanternstag?.form&&'stag',eightwake:Play.halfShapes?.eightwake?.on&&'octopus'})[Play.save.stray?.id]||null;
  if(halfNow&&(halfNow.kind!==wantHalf||halfNow.hero!==hero.group)){halfNow.body?.show(false);halfNow=null}
  if(bearWas&&(form!==1||bearHero!==hero.group)){bearHybrid?.show(false);bearWas=false}
  if(form===1&&(bearHero!==hero.group||bearHybrid?.gone)){bearHero=hero.group;bearHybrid=halfBeast(hero.group,'bear',!REAL);if(bearHybrid)sculpted(bearHybrid,'bear',!REAL);bearWas=true}
  if(form===1&&!bearWas){bearHybrid.show(true);bearWas=true}
  if(wantHalf&&!halfNow&&!bearWas){const map=hero.group.userData.halves||={};if(!map[wantHalf]||map[wantHalf].gone){map[wantHalf]=halfBeast(hero.group,wantHalf,!REAL);if(map[wantHalf])sculpted(map[wantHalf],wantHalf,!REAL)}map[wantHalf]?.show(true);halfNow={kind:wantHalf,hero:hero.group,body:map[wantHalf]}}
  if(form===2&&!bearModel){bearModel=poseCrownback(makeCrownback(!REAL),'idle',0);dressModel(bearModel.group,'bigbear',!REAL);scene.add(bearModel.group)}
  if(bearModel)bearModel.group.visible=form===2&&!eyes;
  const bearPose=form?beastPerformance(Play,{walking,speed:groundSpeed,time:t,lift,form,previous:bearTransition}):null;
  if(!form){bearTransition.form=0;bearTransition.at=-Infinity}
  if(form===2){
   hero.group.visible=false;
   bearModel.group.position.set(x,y+lift,z);
   bearModel.group.rotation.set(0,lastAngle,0);
   const kind=B.action||bearPose.kind;
   const phase=B.action?B.phase:kind==='run'||kind==='walk'?B.gait:bearPose.phase;
   poseCrownback(bearModel,kind,phase,t);
   if(kind==='roll')rollBeast(bearModel.group,bearPose,y);
   const q=Play.strayPose?.();if(q){bearModel.group.position.y+=q.lift||0;bearModel.group.rotation.x+=q.tilt||0}
  }
  if(form===1&&!Play.strayBusy?.()){
   if(!B.action&&!Play.dodge){const inAir=airPose(),cut=cutlassLook(y+lift);finishMotion(y+lift,inAir&&!cut)}
   hybridMotion(hero.group,walking&&groundSpeed>25,B.action?B.phase:B.gait,B.action,bearPose);
  }
  const stag=play&&land&&!sailing&&!trip?Play.lanternstag:null;
  if(stag?.form&&!stagModel){stagModel=makeStag(!REAL);sculpted(stagModel,'wholestag',!REAL);scene.add(stagModel.root)}
  if(stagModel)stagModel.root.visible=!!stag?.form&&!eyes;
  if(stag?.form){
   hero.group.visible=false;
   const pose=beastPerformance(Play,{walking,speed:groundSpeed,time:t,lift,form:1,previous:stagTransition});
   stagModel.root.position.set(x,y+lift,z);
   stagModel.root.rotation.set(0,stag.action?PI-stag.action.bearing:lastAngle,0);
   poseStag(stagModel,t,walking,stag.action,pose,Play.strayPose?.());
   if(pose.kind==='roll')rollBeast(stagModel.root,pose,y);
  }else stagTransition.form=0;
  const head=hero.group.userData.bones?.head;
  if(stag?.spark&&head&&!stag?.form&&!eyes&&!halfNow){
   if(!stagTines)stagTines=lanternTines();
   if(stagTines.parent!==head)head.add(stagTines);
   stagTines.position.set(0,1.13,-.07);
   stagTines.visible=true;
  }else if(stagTines)stagTines.visible=false;
  const bird=play&&Play.cloudkeel?.form===2,flight=play&&Play.cloudkeel?.flight;
  const ice=play&&Play.rimeward?.active,rimeGlide=ice?.mode==='glide';
  const dist=onDeck?max(18,(24+13*onDeck)/zoom)*(play&&Play.monsters?.view||1):land?giant?max(39,min(75,51/zoom)):form===2?max(50,min(100,(B.action==='roar'?76:64)/zoom)):stag?.form?max(cam.aspect<1?38:31,min(68,36/zoom)):bird?max(41,min(88,53/zoom)):max(12,(form===1||halfNow?27:rimeGlide?30:play&&Play.ride?30:20.5+6*brawlView+9*(play&&Play.focus?.back||0))/zoom):42/zoom;
  const dy=land?(giant?(eyes?17:12):form===2?(eyes?17:13):stag?.form?(eyes?11:8.6):form===1||halfNow?7:5.5)+lift*(eyes||flight||play&&(Play.air?.on||Play.ride||Play.knockPerch||Play.vault?.wall||high?.action?.mode==='leap')?1:.32):9;
  wake.visible=(walking||!!(vessel?.deck&&vessel.speed>1))&&(!land||!!wading)&&!(vessel?.aboard&&!trip);// a ship has her own road and bow wave: ship-water.mjs
  if(wake.visible){
   wake.material.size=wading?.16:.56;wake.material.opacity=wading?.58:.82;
   wake.scale.setScalar(wading?.22:1);wake.position.set(x,wading?.2:swelling?boat.position.y:0,z);wake.rotation.y=lastAngle;
   const p=wakeGeo.attributes.position;
   for(let i=0;i<120;i++){
    const f=(foam[i*3+2]+t*1.3)%1;
    p.setXYZ(i,foam[i*3]*(1+f*1.9),.15+foam[i*3+1]*(1-f),-3-23*f)
   }
   p.needsUpdate=true
  }
  if(play&&land&&!sailing&&!trip&&!Play.dodge&&!form){
   const inAir=airPose(),cut=cutlassLook(y+lift);finishMotion(y+lift,inAir&&!cut)
  }
  const giantCue=giant?beastPerformance(Play,{walking,speed:groundSpeed,time:t,lift,form:1,previous:giantTransition}):null;
  if(!giant)giantTransition.form=0;
  // A power's own posture has the last word over the captain's body.
  const strayPose=play&&land&&(Play.air?.pose?.()||Play.strayPose?.());
  if(strayPose){hero.group.position.y+=strayPose.lift||0;hero.group.rotation.set(strayPose.tilt||0,strayPose.turn??lastAngle,strayPose.roll||0,'YXZ');if(strayPose.hide)hero.group.visible=false;if(strayPose.arms&&hero.group.userData.bones){const o=hero.group.userData.bones;for(const [k,q] of [['-',strayPose.arms[0]],['+',strayPose.arms[1]]])if(q){o['upper'+k]?.rotation.set(q[0],q[1]||0,q[2]||0);o['forearm'+k]?.rotation.set(q[3]||0,0,0)}}}
  if(strayPose?.legs)for(const [i,angle] of strayPose.legs.entries())hero.legs[i].rotation.x=angle;
  const emberEngine=play&&land&&Play.strayPlug?.(),emberCue=emberEngine?.emberCue?.(),duskCue=play&&land?Play.strayMore?.()?.duskCue?.():null;
  render.copperSplit=emberEngine?.copperReform?.()||0;
  drawCopperReform(hero.group,render.copperSplit);
  const sandWounds=emberEngine?.sandWounds?.(),iceWound=emberEngine?.iceWound?.();
  render.elementHoles=woundCutout(hero.group,sandWounds?.length?sandWounds:emberCue?.wound||duskCue?.wound||iceWound);
  render.elementHole=!!render.elementHoles;
  dressRime(hero.group,play&&land&&Play.save.stray?.id==='rimeward',t);
  const emberCostumeFrame=dressEmber(hero.group,emberCue,t);
  emberEngine?.emberSource?.(emberCostumeFrame.source);
  dressDusk(hero.group,duskCue,t);
  render.emberFlamePieces=emberCostumeFrame.parts;
  render.emberRaisedHand=emberCostumeFrame.source?.raise||0;
  render.rivetArmorPieces=dressRivet(hero.group,play&&land&&Play.strayMore?.()?.armor?.());
  dressHighreach(hero.group,high,giantCue);
  if(eight&&!eightRig)eightRig=makeEightwakeArms();
  if(eightRig){
   if(eight&&eightRig.root.parent!==hero.group)hero.group.add(eightRig.root);
   eightRig.root.visible=!!eight&&!eyes&&!sailing&&!trip&&!(halfNow&&!eight.action);
   if(halfNow?.body?.arms){const cue=beastPerformance(Play,{walking,speed:groundSpeed,time:t,lift,form:1,previous:eightTransition}),k=cue.kind,hit=k==='strikeQuick'||k==='strikeHeavy';halfNow.body.arms.root.visible=!eight.action&&!eyes;halfNow.body.arms.pose({time:t,run:walking,roll:k==='roll',guard:k==='guard',strike:hit?Math.sin(Math.min(1,cue.phase||0)*PI):0,heavy:k==='strikeHeavy'})}
   if(eightRig.root.visible){
    const cue=eight.action?null:beastPerformance(Play,{walking,speed:groundSpeed,time:t,lift,form:1,previous:eightTransition});
    eightRig.pose(eight.arms(t,eight.action),cue,t,!!halfNow);
   }else eightTransition.form=0;
  }
  const cloudForm=play?Play.cloudkeel?.form:0;
  const cloudCue=cloudForm?beastPerformance(Play,{walking,speed:groundSpeed,time:t,lift,form:cloudForm,previous:cloudTransition}):null;
  if(!cloudForm)cloudTransition.form=0;
  if(cloudForm===1&&Play.dodge&&land&&!sailing&&!trip)drawRoll(x,y,z,lift);
  if(cloudCue)cloudCue.wing=Play.cloudkeel?.wing;
  // Water at the hulls: your own ship and the nearest three others.
  {const own=vessel&&boat.visible&&vessel.aboard&&!trip,list=[],up=swelling?(X,Z)=>swellAt(X,Z,t)*(1+.9*squall)+Play.sea.waveHeight(X,Z,Play.time)+.8:(X,Z)=>swellAt(X,Z,t)*.6;
   if(own){boat.updateMatrixWorld();bowPoint.set(0,0,deckLayout.CUTTER.bow);boat.localToWorld(bowPoint);list.push({id:'own',x:vessel.x,z:vessel.y,a:PI/2-vessel.course,speed:vessel.speed,rough:squall,L:deckLayout.CUTTER.scale*deckLayout.CUTTER.bow,B:deckLayout.CUTTER.scale*2.85,bowY:bowPoint.y})}
   if(play&&!land)for(const e of (Play.sea.list?.()||[]).filter(e=>e.k?.ship&&!e.under).sort((a,b)=>Play.far(a.x,a.z)-Play.far(b.x,b.z)).slice(0,3)){const z=(e.k.size||1)*(e.boss?1.35:1);list.push({id:e.id,x:e.x,z:e.z,a:e.rot,speed:Math.hypot(e.vx||0,e.vz||0)*1.4,L:13*z,B:4.2*z})}
   if(list.length||hullWater?.ships.size){hullWater||=shipWater(scene,up);hullWater.height=up;hullWater.update(list,Play.time,1-.62*(render.night||0),(X,Z,Y,o,k)=>{for(const s of [-1,1])theater.burst(X+cos(o.a)*s*o.B*.5,Y+1.5,Z-sin(o.a)*s*o.B*.5,Math.round(9+20*k),REAL?'#dfeaee':'#f1fcff',9+9*k,13+15*k,.95)})}}
  theater.cloudMotion(cloudCue);
  if(halfNow?.body?.wings){const w=Play.cloudkeel?.wing||{},k=cloudCue?.kind;halfNow.body.wings.pose({time:t,air:Play.air.on||w.storm,climb:w.climb||w.storm,dive:w.dive,roll:w.roll||k==='roll',guard:k==='guard',jump:k==='jump',run:walking,strike:k==='strikeHeavy'||k==='strikeQuick'?Math.sin(Math.min(1,cloudCue.phase||0)*Math.PI):w.beat>0?1-w.beat/.4:0,which:k==='strikeQuick'?1:0})}
  if(play)Play.pose(t,theater,{fog:scene.fog,light,ambient,lantern,boat},
    {stow:!!(giant||stag?.form||strayPose?.stow),weaponGlow:!!emberCue?.blade});
  render.emberHotBlades=dressEmber.blades(theater.blades(),emberCue,t);
  render.emberFlamePieces+=render.emberHotBlades;
  if(play&&land&&(Play.cloudkeel?.form===2||Play.rimeward?.active))hero.group.visible=false;
  const sand=play&&land?Play.driftgrain?.form:null;
  if(strayPose?.sand)sandCostume.apply(hero.group,strayPose.phase);
  else if(sand)sandCostume.apply(hero.group,sand.distance/sand.reach);
  const shadow=play&&land&&!sailing&&!trip?Play.duskpool:null;
  const shadowDim=Math.max(shadow?.lightFade?.()||0,play&&Play.strayMore?.()?.dim?.()||0);
  const pit=shadow&&Play.strayMore?.()?.pit?.();if(pit&&!shadowPools)shadowPools=duskpoolShadow(scene);
  if(shadow?.action){
   const depth=shadow.visualDepth?.()??shadow.sink();
   hero.group.position.y-=depth*6.5;
   if(depth>=.99)hero.group.visible=false;
   if(!shadowPools)shadowPools=duskpoolShadow(scene);
  }
  shadowPools?.update(shadow,(x,z)=>islandAt(x,z)===land?groundAt(land,x,z):null,t,pit);
  const copperCastLight=emberEngine?.copperLight?.();
  const castLight=copperCastLight||play&&land&&Play.strayMore?.()?.light?.();
  if(castLight){
   lantern.position.set(castLight.x,castLight.y,castLight.z);
   lantern.color.set(copperCastLight?0xadc9ff:0xffa452);lantern.distance=copperCastLight?28:18;
   lantern.intensity=castLight.intensity*(stillFX?.matches?.55:1);
  }
 if(play&&land&&Play.emberwake?.active){hero.group.visible=false;lantern.position.set(x,y+3.5,z);lantern.color.set(0xff8a39);lantern.intensity=160;lantern.distance=26}
  const wildLight=play&&Play.wild?.light();
  if(wildLight){
   const k=wildLight.strength;
   lantern.color.set(wildLight.kind==='bellreef'?0x79ffe4:wildLight.kind==='glassmoths'?0xb1faff:0xdfff79);
   lantern.position.set(wildLight.x,wildLight.y,wildLight.z);
   lantern.distance=wildLight.kind==='bellreef'?540:wildLight.kind==='glassmoths'?22:16;
   lantern.intensity=(wildLight.kind==='bellreef'?4100:wildLight.kind==='glassmoths'?35:24)*k;
   if(wildLight.kind==='bellreef'){
    light.color.lerp(tint(0xa1fff1),k*.8);light.intensity+=.68*k;
    ambient.color.lerp(tint(0x74cbbc),k*.4);ambient.intensity+=.42*k;
    boat.rotation.z+=.018*k*sin(wildLight.t*4.1)
   }
  }

  if(play&&Play.dodge&&land&&!sailing&&!trip&&form!==2&&!stag?.form&&!cloudForm)drawRoll(x,y,z,lift);
  const closeLand=play&&land&&!eyes&&!sailing&&!onDeck&&!trip&&!giant&&!form&&!halfNow&&!stag?.form&&!bird&&!flight&&!rimeGlide&&!Play.air?.on&&!Play.ride&&!Play.knockPerch&&!(Play.watch?.view>.01)&&!Play.combatOptions?.far;
  const normalFov=cam.aspect<.8?74:60;
  if(closeLand){
   const foe=Play.focus?.lock||Play.focus?.frame?.f||null;
   closeLock=foe;closeSide=1; // one shoulder for every fight: the picture never jumps across him
   const tall=foe?Math.max(1,foe.size||1):1;
   const target=shoulderProfile({aspect:cam.aspect,pitch,zoom,run:walking?Math.min(1,groundSpeed/29):0,fight:Math.max(brawlView,(foe&&!Play.combatOptions?.calm)?1:0),near:Play.combatOptions?.calm?0:Math.min(1,Play.focus?.back||0),tall,side:closeSide,calm:Play.combatOptions?.calm,foeDistance:foe?hypot(foe.x-x,foe.z-z):12});
   closeFrame=easeShoulder(closeFrame,target,since);
   // Small hops retain a stable horizon; over a tall wall the camera follows
   // the captain's true lifted body rather than looking at the ground.
   const trackedLift=lift*.32+Math.max(0,lift-3)*.68;
   const pose=shoulderPose(closeFrame,{x,y:y+trackedLift,z,yaw});
   const q=pose.eye,look=pose.target;
   q.y=max(q.y,2+groundAt(islandAt(q.x,q.z),q.x,q.z));
   // The boom starts on the actual visible body, not the shifted aim point.
   // Existing triangle obstruction solver retracts along the shoulder ray.
   cam.position.copy(cameraLandBoom(land,x,y+4.25+trackedLift,z,q.x,q.y,q.z,since));
   // From up there he looks a little more at the captain himself, so that his feet stay in the picture.
   cam.lookAt(look.x+(x-look.x)*.45*boomHigh,look.y-.8*boomHigh,look.z+(z-look.z)*.45*boomHigh);
   const fov=closeFrame.fov;if(abs(cam.fov-fov)>.05){cam.fov=fov;cam.updateProjectionMatrix()}
  }else{
  closeFrame=null;closeLock=null;closeSide=1;
  if(abs(cam.fov-normalFov)>.05){cam.fov=normalFov;cam.updateProjectionMatrix()}
  if(eyes){
   clearLandBoom();airCameraLift=0;cam.position.set(x,y+dy,z);cam.lookAt(x+sin(yaw),y+dy+Math.tan(.28-pitch),z-cos(yaw))
  }else{
   const iceView=rimeGlide ? .56*min(1,ice.life*6,(ice.max-ice.life)*6) : 0;
   const angle=yaw+iceView;
   const cx=x-sin(angle)*dist*cos(pitch),cz=z+cos(angle)*dist*cos(pitch);
   const floor=islandAt(cx,cz);
   const naturalHeight=max(y+dy+sin(pitch)*dist,2+groundAt(floor,cx,cz));
   if(play&&Play.air?.on){
    const roof=floor?cameraRoof(floor,cx,cz):-Infinity;
    airCameraLift=max(0,roof+1.8-naturalHeight,airCameraLift*Math.exp(-since*8));
   }else airCameraLift=0;
   cam.position.set(cx,naturalHeight+airCameraLift,cz);
   if(giant)cam.lookAt(x+sin(yaw)*5,y+10,z-cos(yaw)*5);
   else if(form===2)cam.lookAt(x+sin(yaw)*10,y+dy*.70,z-cos(yaw)*10);
   else if(bird||flight||play&&Play.air?.on)cam.lookAt(x,y+lift+2.4,z);
   else if(rimeGlide)cam.lookAt(x+sin(yaw)*1.5,y+1.85,z-cos(yaw)*1.5);
   else{
    const targetY=y+dy+(land?min(dist*.135,dist*.42-5.1):dist*.173);
    // Only the ordinary walking/standing camera. The carefully tuned
    // transformation, giant, locked combat, flight, ride, deck and
    // overhead fort cameras keep their existing framing.
    const ordinary=play&&land&&!sailing&&!onDeck&&!trip&&!giant&&!form&&!halfNow&&!stag?.form&&!bird&&!flight&&!rimeGlide&&!Play.air?.on&&!Play.ride&&!Play.knockPerch&&!Play.vault&&!Play.dodge&&!Play.focus?.lock&&!Play.focus?.frame&&!(Play.watch?.view>.01);
    if(ordinary){const safe=cameraLandBoom(land,x,targetY,z,cx,naturalHeight,cz,since);cam.position.copy(safe)}
    else {clearLandBoom();boomHigh=0}
    cam.lookAt(x+sin(angle)*1.2*boomHigh,targetY-.5*boomHigh,z-cos(angle)*1.2*boomHigh)
   }
   if(giant||form===2||bird||flight||play&&Play.air?.on||rimeGlide)clearLandBoom();
  }
  } // end ordinary/special camera selection
  if(onDeck||trip?.walked){
   // Track the visible captain, not the navigation pivot (which is the hull's
   // centre). Blend the shore framing into the deck framing by plank progress.
   // Never orbit over the zenith: that reverses the view at maximum pitch.
   const blend=onDeck*onDeck*(3-2*onDeck),foot=!!(vessel?.deck||trip?.walked);
   deckCameraFoot+=(Number(foot)-deckCameraFoot)*(1-Math.exp(-since*9));
   const high=clamp(pitch+(.26+.12*deckCameraFoot)*blend-.07*((play&&Play.monsters?.view||1)-1),-.42,1.30),side=(8-5*deckCameraFoot)*blend/zoom,
    shoreDist=max(12,(20.5+6*brawlView)/zoom),deckDist=max(18,(37-9*deckCameraFoot)/zoom)*(play&&Play.monsters?.view||1),radius=shoreDist+(deckDist-shoreDist)*blend;
   const hx=hero.group.position.x,hz=hero.group.position.z,hy=hero.group.position.y+5.4;
   if(eyes){
    cam.position.set(hx,hy,hz);cam.lookAt(hx+sin(yaw),hy+Math.tan(.28-pitch),hz-cos(yaw))
   }else{
    cam.position.set(hx-sin(yaw)*radius*cos(high)+side*cos(yaw),hy+sin(high)*radius,hz+cos(yaw)*radius*cos(high)+side*sin(yaw));
    cam.position.y=max(cam.position.y,2+groundAt(islandAt(cam.position.x,cam.position.z),cam.position.x,cam.position.z));
    if(swelling)cam.position.y=max(cam.position.y,Play.sea.waveHeight(cam.position.x,cam.position.z,Play.time)+6);
    const ahead=13-9*deckCameraFoot,landTarget=min(shoreDist*.135,shoreDist*.42-5.1);cam.lookAt(hx+side*cos(yaw)+sin(yaw)*blend*ahead,hy+landTarget*(1-blend)+blend*1.5,hz+side*sin(yaw)-cos(yaw)*blend*ahead)
   }
  }else deckCameraFoot=1;
  // At the helm the open sea, rather than the sail cloth, is the subject.
  // A held broadside uses the real cannon solution; no ownership of yaw,
  // steering or finger input. Ease the sideward look back on release.
  if(play&&Play.helmTouch?.active()&&!eyes){
   const h=hero.group.position,aim=Play.sea.aimView?.(),view=aim&&!Play.combatOptions?.calm,dx=view?aim.x-h.x:sin(yaw),dz=view?aim.z-h.z:-cos(yaw),length=max(.01,hypot(dx,dz)),ux=dx/length,uz=dz/length,d=view?length:0;
   const radius=view?max(42,min(75,d*.28))/zoom:45/zoom,side=view?6:12/zoom,high=view?max(24,min(55,d*.22)):max(19,29+pitch*15)/zoom,lead=view?d*.43:16;
   const target={ex:h.x-ux*radius+uz*side,ey:max(h.y+high,7),ez:h.z-uz*radius-ux*side,lx:h.x+ux*lead,ly:view?3:h.y+5,lz:h.z+uz*lead};
   if(!helmCamera||hypot(helmCamera.hx-h.x,helmCamera.hz-h.z)>100)helmCamera={...target,hx:h.x,hz:h.z};
   else{const k=1-Math.exp(-since*7);for(const key of ['ex','ey','ez','lx','ly','lz'])helmCamera[key]+=(target[key]-helmCamera[key])*k;helmCamera.hx=h.x;helmCamera.hz=h.z}
   cam.position.set(helmCamera.ex,max(helmCamera.ey,swelling?Play.sea.waveHeight(helmCamera.ex,helmCamera.ez,Play.time)+7:5),helmCamera.ez);cam.lookAt(helmCamera.lx,helmCamera.ly,helmCamera.lz);
  }else helmCamera=null;
  const inside=vessel?.aboard&&vessel.deck&&!trip&&['stairs','hold'].includes(vessel.deck.level);
  const depth=inside?(vessel.deck.level==='hold'?1:cutterInterior.stairAt(vessel.deck.z).t):0;
  const targetHold=inside?Math.min(1,depth*1.7):0;
  holdView+=(targetHold-holdView)*(1-Math.exp(-since*11));
  if(holdView<.008&&!inside)holdView=0;
  if(holdView>0&&vessel?.aboard&&!eyes){
   const h=hero.group.position,r=Math.max(4.7,7.6/zoom),a=clamp(pitch,-.15,.22);
   holdEye.set(h.x-sin(yaw)*r*cos(a),h.y+3.65+sin(a)*r,h.z+cos(yaw)*r*cos(a));
   holdAim.set(h.x+sin(yaw)*1.35,h.y+2.9,h.z-cos(yaw)*1.35);
   const ordinaryAim=cam.getWorldDirection(new T.Vector3()).multiplyScalar(Math.max(7,r)).add(cam.position);
   cam.position.lerp(holdEye,holdView);ordinaryAim.lerp(holdAim,holdView);cam.lookAt(ordinaryAim)
  }
  holdLamp.intensity=0;
  if(inside){
   const z=vessel.deck.z,at=[-4.1,-.18,3.33].reduce((a,b)=>Math.abs(a-z)<Math.abs(b-z)?a:b);
   boat.localToWorld(holdLamp.position.set(.88,1.36,at));
   holdLamp.intensity=32*(.45+.55*holdView)
  }
  // Intervening shell/roof/beam sections alone fade. Distant sections
  // remain solid and original material and shadow states restore.
  if(boat.userData.cutterCutaway){
   boat.worldToLocal(holdLocalEye.copy(cam.position));
   const q=vessel?.deck,hi=q?Math.max(q.z,holdLocalEye.z)+.8:0,lo=q?Math.min(q.z,holdLocalEye.z)-.8:0;
   for(const p of boat.userData.cutterCutaway){
    const cross=(p.kind==='beam'||p.kind==='bulkhead'||p.kind==='lantern')&&p.z>=lo&&p.z<=hi;
    const solid=p.kind==='shell'||p.kind==='roof',goal=inside&&!eyes&&cross?1-.78*holdView:1,m=p.mesh.material,alpha=solid?1:m.opacity+(goal-m.opacity)*(1-Math.exp(-since*13));
    if(alpha>.995){m.opacity=1;m.transparent=false;m.depthWrite=true;p.mesh.castShadow=true}
    else{m.opacity=alpha;m.transparent=true;m.depthWrite=false;p.mesh.castShadow=false}
   }
  }
  // Inside a guarded base the walls would hide the watch: the camera climbs and looks down over them.
  const over=play&&land&&!onDeck&&!eyes&&!sailing&&!trip?Play.watch?.view||0:0;
  if(over>.01){
   const e=over*over*(3-2*over),high=pitch+(max(pitch,1)-pitch)*e,r=dist*(1+.45*e);
   cam.position.set(x-sin(yaw)*r*cos(high),y+dy+sin(high)*r,z+cos(yaw)*r*cos(high));
   cam.lookAt(x+sin(yaw)*5*e,y+dy+dist*.12*(1-e),z-cos(yaw)*5*e)
  }
  const viewMode=eyes?'eyes':closeLand?'close':onDeck||trip?'deck':play&&Play.helmTouch?.active()?'helm':bird||flight||play&&Play.air?.on?'flight':'other';
  if(play)transitionCamera(viewMode,time,land,eyes);
  if(play&&Play.tilt)cam.rotateZ(Play.tilt);
  if(play&&Play.lowstar?.action?.mode==='tilt'){
   const a=Play.lowstar.action;cam.rotateZ(Play.lowstar.bank()*Math.sin(PI*a.time/a.duration));
  }
  if(play&&!Play.combatOptions?.calm&&Play.shake>0){cam.position.x+=(Math.random()-.5)*Play.shake;cam.position.y+=(Math.random()-.5)*Play.shake}
  // Hold camera may never see through the hull or above its ceiling.
  // In the stair opening follow the descending captain before entering
  // the enclosed room; in first person retain the original look direction.
  if(inside&&(vessel.deck.level==='hold'||depth>.74)){
   const local=boat.worldToLocal(cam.position.clone()),dir=cam.getWorldDirection(new T.Vector3());
   const q=cutterInterior.cabinEye(local.x,local.y,local.z,vessel.deck.level==='stairs');
   boat.localToWorld(cam.position.set(q.x,q.y,q.z));
   if(!eyes){cam.lookAt(holdAim);}else{cam.lookAt(cam.position.clone().add(dir));}
  }
  const sightTargets=[];awningOn.value=closeLand?1:0;awningFoeOn.value=0;
  if(closeLand){sightTargets.push(vec(x,y+1.9+lift*.32,z),vec(x,y+4.6+lift*.32,z));const f=Play.focus?.lock||Play.focus?.frame?.f;if(f&&Number.isFinite(f.x)&&Number.isFinite(f.z)){const gy=Play.ground(f.x,f.z),h=Math.max(1,f.size||1)*4.8;sightTargets.push(vec(f.x,gy+h*.6,f.z),vec(f.x,gy+h,f.z));awningFoe.value.set(f.x,gy+h*.6,f.z);awningFoeOn.value=1}}
  theater.foregroundFade?.(cam,sightTargets,since,closeLand?new Set(Play.foes.filter(f=>!f.hidden&&f.hp>0).map(f=>f.id)):null);
  if(boat.userData.sightCloth){
   const foes=play&&sailing&&!eyes&&boat.visible?Play.sea?.list?.()||[]:[];
   const h=hero.group.position,crewView=onDeck&&!eyes&&vessel?.deck&&!vessel.deck.wheel;
   fadeCloth(cam,boat.userData.sightCloth,foes,vessel,since,crewView?[vec(h.x,h.y+2.6,h.z),vec(h.x,h.y+4.9,h.z)]:[]);
  }
  if(hypot(x-buoy.x,z-buoy.y)>4096)buoy.set(Math.round(x/64)*64,Math.round(z/64)*64);// whole steps, so the shader gets exactly this number
  atmosphere.base.value.set(x-buoy.x,z-buoy.y);atmosphere.lens.value.copy(cam.position).sub(sea.position);
  atmosphere.phase.value.fromArray(SWELL.map(([u,w,s])=>(u*x+w*z-s*t)%(2*PI)));
  parting.value+=((play&&Play.ride?1:0)-parting.value)*min(1,Math.abs(time-prev)*.004);
  if(B?.impact&&!bearFX)bearFX=crownbackImpact(T,scene);
  if(bearFX)bearFX.update(B?.impact,Play.time,(x,z)=>groundAt(islandAt(x,z),x,z),(x,z)=>islandAt(x,z)===land&&!render.solid(x,z,.45));
  const bumps=play&&Play.knockImpacts||[];
  for(let i=0;i<bumps.length;i++)if(!knockFX[i]){knockFX[i]=crownbackImpact(T,scene);knockDebris[i]=knockseedImpact(T,scene)}
  for(let i=0;i<knockFX.length;i++){const ground=(x,z)=>groundAt(islandAt(x,z),x,z),clear=(x,z)=>!!islandAt(x,z)&&!render.solid(x,z,.45);knockFX[i].update(bumps[i],Play.time,ground,clear);knockDebris[i].update(bumps[i],Play.time,ground,clear)}
  const C=play&&land?Play.copperflash:null;
  if(C?.flashAt&&C.flash>0){
   const p=C.flashAt,blink=stillFX?.matches?0:clamp((C.blackout-.027)/.063,0,1);
   light.intensity*=1-.49*blink;
   ambient.intensity*=1-.55*blink;
   lantern.position.set(p.x,groundAt(islandAt(p.x,p.z),p.x,p.z)+4.1,p.z);
   lantern.color.set(0xaedcff);lantern.distance=C.large?42:24;
   lantern.intensity=(C.large?590:206)*clamp(C.flash/.15,0,1)*(1-.72*blink)*(stillFX?.matches?.64:1);
  }
  if(C?.available&&!copperFX)copperFX=copperLight(scene);
  if(copperFX)render.copperVisual=copperFX.update(C,hero.group,cam,t,(x,z)=>groundAt(islandAt(x,z),x,z),(x,z)=>render.solid(x,z,.2));
  atmosphere.shadowDim.value=shadowDim;
  if(shadowDim>0){
   ambient.intensity*=1-shadowDim*.46;
   light.intensity*=1-shadowDim*.63;
   lantern.intensity*=1-shadowDim*.91;
   lanterns.visible=false;
  }
  focus.value.set(x,y+(lift||0)+3,z);
  const dry=!!(vessel&&boat.visible&&boat.userData.cutterCutaway&&(vessel.aboard||vessel.gangway)&&hypot(x-vessel.x,z-vessel.y)<100&&!dryTestDisabled);
  const draw=()=>{dryCutter.begin(scene,boat,cam,renderer,[hero.group,bearModel?.group,stagModel?.root,plank,sky],dry);try{if(!dryFast)illustrate()}finally{dryCutter.end()}};
  draw();
  const dt=time-prev;prev=time;
  // Loading an island makes single long pictures. They say nothing about the phone, so they don't count.
  if(dt>0&&dt<140){interval+=dt;if(++frameCount===25){
   const mean=interval/25;
   if(settings.mode!=='ultra'&&mean>32&&ratio>.77){ratio*=.83;fell=time;steady=0;tries++;renderer.setPixelRatio(ratio);draw()}// resizing wipes the picture: draw it again at once
   // Running smoothly for a while: sharp again, step by step. A phone that has to step down again and again is left alone.
   else if(mean<21&&ratio<sharp-.01&&tries<4){if(++steady>=12&&time-fell>8000){ratio=min(sharp,ratio/.83);steady=0;renderer.setPixelRatio(ratio);draw()}}
   else if(mean>=21)steady=0;
   interval=frameCount=0
  }}
  speedMeter?.sample(performance.now());
 }
 // Rock triangles are shared by the visible mountain and the air/enemy contact test.
 // Only the streamed mesh contributes. Heights are relative to the ground used by flight.
 const rockTop=(b,x,z,r=.8)=>{
  const g=nearby.get(b)?.parts.get('p')?.geometry;
  if(!g)return 0;
  return rockContact(g,x-b.x,z-b.y,r,()=>groundAt(b,x,z));
 };
 render.rockTop=(x,z,r=.8)=>{const b=islandAt(x,z);return b?rockTop(b,x,z,r):0};
 // Keep exact chart coordinates unless they would land inside solid scenery.
 render.grade=(b,x,z,u,v)=>Math.abs(groundAt(b,x+u*10,z+v*10)-groundAt(b,x,z))*.1;
 render.landAt=p=>{
  const b=islandAt(p.x,p.y);if(!b)return;
  stream(p.x,p.y,true);
  if(p.fortressDeck&&fortressLift(b,p.x,p.y)>0&&!fortressSolid(b,p.x,p.y,.8))return;
  walls.work(b);
  const blocks=nearby.get(b).blocks.slice();
  if(b.type==='ridge')for(const [other,entry] of nearby){
   if(other!==b&&other.type==='ridge')for(const [u,v,r] of entry.blocks)blocks.push([u+other.x-b.x,v+other.y-b.y,r])
  }
  const clear=(x,z)=>!(typeof Play!=='undefined'&&Play.bulwark?.walkBlock(x,z,1.4))&&!fortHit(b,x,z,1.4)&&!rockTop(b,x,z,1.4)&&!blocks.some(([u,v,r])=>(x-b.x-u)**2+(z-b.y-v)**2<r*r)&&!walls.hit(b,x-b.x,z-b.y,1.4);
  if(clear(p.x,p.y))return;
  for(let d=3;d<max(b.w,b.h);d+=3)for(let j=0;j<36;j++){
   const x=p.x+sin(j*tau/36)*d,z=p.y+cos(j*tau/36)*d;
   if(clear(x,z)&&islandAt(x,z)===b){p.x=x;p.y=z;return}
  }
 };
 const pirateGate=()=>typeof Play!=='undefined'&&Play.on&&Play.save.side==='pirate';
 const hqHit=(b,x,z,r)=>{const L=globalThis.pirateMarineHQ;if(!b?.marineHQ||!L)return false;const [u,v]=L.local(x,z,b);return L.stone(u,v,r,...L.local(player.x,player.y,b))};
 // Opponents on the decks of the headquarters stand on their own level, whatever level the captain is on. null: not there.
 render.levelBlock=(fx,fz,x,z,r=.8)=>{const b=islandAt(fx,fz),L=globalThis.pirateMarineHQ;if(!b?.marineHQ||!L)return null;const [fu,fv]=L.local(fx,fz,b),[u,v]=L.local(x,z,b);if(!L.deck(fu,fv)&&!L.deck(u,v))return null;
  return Math.abs(groundAt(b,x,z)-groundAt(b,fx,fz))>L.STEP||L.stone(u,v,r,fu,fv)||L.deckSolid(u,v,r)};
 const fortHit=(b,x,z,r=0)=>hqHit(b,x,z,r)||fortressSolid(b,x,z,r)||fortSolid(b,x,z,r,pirateGate(),typeof Play!=='undefined'&&Play.fort?.cellOpen());
 render.fortLocal=(x,z)=>fortLocal(islandAt(x,z),x,z);
 render.fortHit=(x,z,r=0)=>fortHit(islandAt(x,z),x,z,r);
 // Only the apron at the foot of the ramp connects the two levels.
 const roadLift=(x,z)=>fortressLift(islandAt(x,z),x,z);
 const stepLift=(x,z)=>{
  const to=roadLift(x,z);
  return (player.fortressDeck&&roadLift(player.x,player.y)>0)||to<=2.8?to:0;
 };
 render.walkHeight=(x,z)=>groundAt(islandAt(x,z),x,z)+stepLift(x,z);
 render.moveLevel=(x,z)=>{player.fortressDeck=stepLift(x,z)>0};
 render.flightDeck=(x,z)=>{
  const lift=roadLift(x,z);
  return lift>0?groundAt(islandAt(x,z),x,z)+lift:null;
 };
 render.blocked=(x,z)=>{
  const b=islandAt(x,z),entry=nearby.get(b);
  if(!entry)return false;
  if(typeof Play!=='undefined'&&(Play.bulwark?.walkBlock(x,z)||Play.watch?.blocked(x,z,.9)))return true;
  const castleStep=castleStepBlocked(b,x,z,player.x,player.y);
  if(castleStep!==null)return castleStep;
  if(b.marineHQ&&(hqDeck(b,x,z)||hqDeck(b,player.x,player.y))){const L=globalThis.pirateMarineHQ,[u,v]=L.local(x,z,b),[fu,fv]=L.local(player.x,player.y,b);
   return Math.abs(groundAt(b,x,z)-groundAt(b,player.x,player.y))>L.STEP||L.deckSolid(u,v,.8)&&!L.deckSolid(fu,fv,.8)}
  if(b.fortressPort){
   const from=player.fortressDeck?roadLift(player.x,player.y):0,to=stepLift(x,z);
   if(abs(to-from)>2.8)return true;
   // The road deck and its rails are a separate walking surface.
   // Columns below it still collide on the apron, not on the deck above.
   if(to>0&&(from>0||to<=2.8))return fortressSolid(b,x,z,.8);
  } // The raised castle walk has its own edge and tread collision.
  if(!fortHit(b,player.x,player.y,.8)&&fortHit(b,x,z,.8))return true;
  function hitBlock(isle,data){
   return data.blocks.some(([u,v,r])=>{
   const X=isle.x+u,Z=isle.y+v;
   // Let an explorer starting inside a solid move out of it.
   const d=(x-X)**2+(z-Z)**2;
   return d<r*r&&d<(player.x-X)**2+(player.y-Z)**2
   })
  }
  if(hitBlock(b,entry))return true;
  // Never hold on to somebody who is already inside something.
  // Whoever is already too close to a wall may come away from it, but not go on through it.
  for(const r of [1,.3])if(!walls.hit(b,player.x-b.x,player.y-b.y,r)){if(walls.hit(b,x-b.x,z-b.y,r))return true;break}
  if(b.type==='ridge')for(const [other,data] of nearby){
   if(other!==b&&other.type==='ridge'&&hitBlock(other,data))return true
  }
  return false
 };
 render.free=(x,z)=>{const b=islandAt(x,z),e=nearby.get(b);return !!e&&!fortHit(b,x,z,1.8)&&!rockTop(b,x,z,1.8)&&!e.blocks.some(([u,v,r])=>(x-b.x-u)**2+(z-b.y-v)**2<(r+1.5)**2)&&!walls.hit(b,x-b.x,z-b.y,1.8)};
 // What a captain would have to do to get from here to there: hop so high (lift), or climb a wall as high as top between the
 // parts `from` and `to` of the way. Nothing where nobody can: towers, trees, rocks.
 // Read the heights around here on for some milliseconds.
 render.measure=ms=>{const b=islandAt(player.x,player.y);if(b)walls.measure(b,ms)};
 // How high the thing is that somebody stands in or on here.
 render.standing=(x,z)=>{const b=islandAt(x,z);return b?Math.max(walls.top(b,x-b.x,z-b.y,.2),rockTop(b,x,z,.8)):0};
 render.climb=(x,z,u,v,inside=false)=>{// `inside`: what he is stuck in already doesn't count, whatever comes after it does.
  const b=islandAt(x,z),e=nearby.get(b);if(!e)return null;
  const D=Math.hypot(u-x,v-z),n=Math.ceil(D/.6);let lift=0,top=0,from=1,to=0,out=!inside;
  for(let i=1;i<n;i++){const f=i/n,X=x+(u-x)*f,Z=z+(v-z)*f;if(fortHit(b,X,Z,.8)||Play.bulwark?.walkBlock(X,Z,.8))return null;
   // A round block stands for whatever is drawn in it: a piece of wall can be climbed, a house or a rock can't.
   let h=walls.top(b,X-b.x,Z-b.y,.6);for(const [p,q,r,low] of e.blocks)if(!low&&(X-b.x-p)**2+(Z-b.y-q)**2<r*r)h=Math.max(h,r>9?99:walls.top(b,p,q,r*.7)||99);
   if(!h){out=true;continue}if(!out)continue;if(h>30)return null;
   // A hop starts and ends slowly, so its height at this place follows from the moment it passes.
   const t=.5-Math.sin(Math.asin(1-2*f)/3);lift=Math.max(lift,h/(4*t*(1-t)));
   top=Math.max(top,h);from=Math.min(from,f);to=Math.max(to,f)}
  return {lift,top,from:Math.max(0,from-.9/D),to:Math.min(1,to+.9/D)}
 };
 // Everybody who stands or walks near you, as circles. Those who fly are left out.
 render.bodies=()=>{
  const out=[],here=islandAt(player.x,player.y);if(here)walls.work(here,4);
  for(const g of residents.people())if(g.visible)out.push([g.position.x,g.position.z,1.1*g.scale.x]);
  for(const [g,r] of fauna.bodies())out.push([g.position.x,g.position.z,r]);
  if(animate.grazer.visible)out.push([animate.grazer.position.x,animate.grazer.position.z,6]);
  return out
 };
 render.strayFit=(x,z,r)=>{
  const b=islandAt(x,z),e=nearby.get(b);return !!e&&!fortHit(b,x,z,r)&&!e.blocks.some(([u,v,q])=>(x-b.x-u)**2+(z-b.y-v)**2<(r+q)**2)&&!walls.hit(b,x-b.x,z-b.y,r)
 };
 // A wall between two fighters stops a blade; a trunk, a post or a lamp doesn't: only what goes on to both sides counts.
 render.folk=()=>residents.people().filter(g=>g.visible);
 render.walled=(x,z,r)=>{const b=islandAt(x,z);if(!b)return false;const at=(u,v,q)=>walls.hit(b,u-b.x,v-b.y,q,7,false);
  return fortHit(b,x,z,r)||at(x,z,r)&&[[2.8,0],[2,2],[0,2.8],[-2,2]].some(([u,v])=>at(x+u,z+v,.4)&&at(x-u,z-v,.4))||typeof Play!=='undefined'&&!!Play.bulwark?.walkBlock(x,z,r)};
 render.solid=(x,z,r,at)=>{const b=islandAt(x,z);return !!b&&(fortHit(b,x,z,r)||rockTop(b,x,z,r??1)>0||walls.hit(b,x-b.x,z-b.y,r,at)||typeof Play!=='undefined'&&(at===undefined&&!!Play.bulwark?.walkBlock(x,z,r)||!!Play.watch?.blocked(x,z,Math.min(r,.9))))};
 // Only a real broad, almost horizontal district surface can hold a seed leap.
 // Called on a handful of candidate positions during a cast, not in the render loop.
 const roofRay=new T.Raycaster(),roofNormal=new T.Matrix3(),roofDown=new T.Vector3(0,-1,0),roofV=new T.Vector3();
 render.roofAt=(x,z)=>{
  const b=islandAt(x,z),e=nearby.get(b);if(!e||!e.near.length||render.free(x,z))return null;
  const sample=(u,v)=>{
   const floor=groundAt(b,u,v);roofRay.set(roofV.set(u,floor+60,v),roofDown);roofRay.far=60;
   const h=roofRay.intersectObjects(e.near,true)[0];if(!h?.face||!h.object.isMesh||h.object.isInstancedMesh)return null;
   const n=h.face.normal.clone().applyMatrix3(roofNormal.getNormalMatrix(h.object.matrixWorld)).normalize();
   return n.y>.91&&h.point.y-floor>4.5&&h.point.y-floor<13? h.point.y:null
  };
  for(const m of e.near)m.updateMatrixWorld(true);
  const y=sample(x,z);if(y===null)return null;
  // A two-metre stance, not a chimney, antenna, narrow ridge or balcony edge.
  for(const [a,c] of [[2,0],[-2,0],[0,2],[0,-2],[1.4,1.4],[-1.4,-1.4]]){const h=sample(x+a,z+c);if(h===null||Math.abs(h-y)>.52)return null}
  return {y,h:y-groundAt(b,x,z)}
 };
 render.height=(x,z)=>groundAt(islandAt(x,z),x,z);
 render.legend=legend;render.sightings=legends.sites;
 render.quality=(mode)=>{
  if(!['lite','balanced','ultra'].includes(mode)||mode===settings.mode)return;
  settings.mode=mode;interval=frameCount=0;cost.value=mode==='lite'?0:1;
  const size=mode==='ultra'?2048:mode==='lite'?512:1024;
  light.shadow.mapSize.set(size,size);shadowStand();
  if(light.shadow.map){light.shadow.map.dispose();light.shadow.map=null}
  renderer.shadowMap.enabled=lighting.setMode(mode).shadows;
  resize();stream(player.x,player.y,true)
 };
 if(speedMeter){render.lightDiagnostic=()=>({mode:settings.mode,features:{...lighting.state},...speedMeter.stats.summary(),triangles:renderer.info.render.triangles,calls:renderer.info.render.calls});}
 render.operate=exhibit.activate;
 render.skySpecies=skySpecies;
 render.visitors=visitors;
 render.population=b=>[peopleName(b),legend(b)].filter(Boolean).join(' · ');
 render.realm=realm;render.routeNames=routeNames;
 // One preview for the whole game. A browser gives a page only a few 3D canvases and drops the oldest when they run out: ours.
 let yardView=null;
 render.shipyardPreview=slot=>{
  if(yardView&&!yardView.lost()){slot.replaceWith(yardView.canvas);return yardView}
  const canvas=slot,view=new T.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:true});
  view.setPixelRatio(Math.min(devicePixelRatio,1.5));
  const stage=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.5,125);
  stage.background=color('#173d46');
  const keyLight=new T.DirectionalLight(0xffe2b7,2.75);keyLight.position.set(9,16,12);
  stage.add(new T.HemisphereLight(0xe5f3ff,0x75808d,1.65),keyLight);
  let current=null,fitKey=-1,width=0,height=0;
  return yardView={canvas,lost:()=>view.getContext().isContextLost(),
   show(fit,angle,save){
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
    if(fit.key!==fitKey){
     if(current){stage.remove(current);disposeShip(current)}
     current=ship(Batch,{Group:T.Group},true,fit,true);
     current.userData.fit(save.gear);current.userData.paintColours(save);stage.add(current);fitKey=fit.key
    }
    if(w!==width||h!==height){width=w;height=h;view.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
    const d=camera.aspect<1?50:42;
    camera.position.set(d*sin(angle),24,d*cos(angle));camera.lookAt(0,9.6,0);
    view.render(stage,camera)
   },
   close(){if(current){stage.remove(current);disposeShip(current)}current=null;fitKey=-1;width=height=0;view.setSize(1,1,false)}
  }
 };
 return render
}
