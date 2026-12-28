'use strict';
// Residents beyond Breakwater's gate. The watch and its ranks stay in watch.js.
{
 const P=Play;
 const posts=[
  {id:'dye',from:[-10.1,126],to:[-12,142],pace:.32,seed:851,hair:'#55372a',shirt:'#a8674f'},
  {id:'baskets',from:[10.9,150],to:[10.1,158],pace:.28,seed:657,hair:'#382622',shirt:'#678584'},
  {id:'home',from:[-11.3,175],to:[-13.1,182],pace:.23,seed:729,hair:'#574831',shirt:'#ba9c58'},
  {id:'east',from:[10.5,187],to:[10.5,187],pace:0,seed:304,hair:'#3f3332',marine:true},
  {id:'west',from:[-10.5,188.5],to:[-10.5,188.5],pace:0,seed:318,hair:'#54402e',marine:true}
 ];
 function people(time){
  if(!P.fort?.active||P.cave||P.ship?.aboard)return [];
  return posts.map(({id,from,to,pace,seed,hair,shirt,marine},i)=>{
   const t=time*pace+i*2.17,progress=(1-Math.cos(t))/2;
   const x=P.fort.x+from[0]+(to[0]-from[0])*progress,z=P.fort.z+from[1]+(to[1]-from[1])*progress;
   const rot=marine?0:Math.atan2(to[0]-from[0],to[1]-from[1])+(Math.sin(t)<0?Math.PI:0);
   const look=marine?{seed,marine:true,marineRank:0,coat:'#e5e9e1',hair,body:'human'}:{seed,hair,coat:shirt,style:i+8,body:'human'};
   return {id:'garrison-street-'+id,kind:'person',x,z,rot,look,move:pace?Math.abs(Math.sin(t))*.62:0};
  });
 }
 const bodies=P.bodies;
 P.bodies=()=>{const all=bodies();for(const p of people(P.time))if(P.far(p.x,p.z)<48)all.push([p.x,p.z,1.1]);return all};
 P.parts.push({draw(items,time){for(const p of people(time))if(P.far(p.x,p.z)<160)items.push(p)}});
}
