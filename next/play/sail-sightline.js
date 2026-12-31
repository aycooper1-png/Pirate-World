import {Raycaster,Vector3} from 'three';

// Compare the actual camera-to-enemy segment with the current, reefed cloth.
// A gunport, rail, mast or another ship never becomes transparent.
export function sailSightline(){
 const ray=new Raycaster(),direction=new Vector3(),target=new Vector3(),screen=new Vector3();
 const blocked=new Set(),visible=[],hits=[];

 return (camera,cloth,foes,vessel,dt,captain=[])=>{
  blocked.clear();visible.length=0;
  if(foes.length||captain.length){
   camera.updateMatrixWorld();
   for(const sail of cloth)if(sail.visible){sail.updateWorldMatrix(true,false);visible.push(sail)}
   const test=p=>{
    screen.copy(p).project(camera);if(Math.abs(screen.x)>1.04||Math.abs(screen.y)>1.04||screen.z< -1||screen.z>1)return;
    direction.copy(p).sub(camera.position);ray.near=.35;ray.far=direction.length();ray.set(camera.position,direction.normalize());
    hits.length=0;ray.intersectObjects(visible,false,hits);for(const hit of hits)blocked.add(hit.object);
   };
   for(const p of captain)test(p);
   for(const foe of foes){
    if(foe.under||foe.k?.peaceful||Math.hypot(foe.x-vessel.x,foe.z-vessel.y)>320)continue;
    const lower=foe.k?.ship?7:2,upper=foe.k?.ship?18:9;
    for(const y of [lower,upper]){
     target.set(foe.x,y,foe.z);screen.copy(target).project(camera);
     if(Math.abs(screen.x)>1||Math.abs(screen.y)>1||screen.z< -1||screen.z>1)continue;
     direction.copy(target).sub(camera.position);
     ray.near=.35;ray.far=direction.length();ray.set(camera.position,direction.normalize());
     hits.length=0;ray.intersectObjects(visible,false,hits);
     for(const hit of hits)blocked.add(hit.object);
    }
   }
  }
  for(const sail of cloth){
   const opacity=sail.material.opacity,want=blocked.has(sail)?.18:1;
   if(opacity===want)continue;
   const eased=want+(opacity-want)*Math.exp(-dt*(want<1?17:6));
   sail.material.opacity=Math.abs(want-eased)<.012?want:eased;
   const transparent=sail.material.opacity<1;
   if(sail.material.transparent!==transparent){
    sail.material.transparent=transparent;sail.material.depthWrite=!transparent;sail.material.needsUpdate=true;
   }
   sail.castShadow=!transparent&&sail.userData.sightShadow;
  }
 };
}
