'use strict';
// 109 · Nobody stays stuck in a wall. A dash, a throw or a shove can leave the captain in a gap no wider than himself.
// Whoever pushes the stick there for half a second and truly can't get out steps to the nearest open ground.
{
const P=Play,STEP=.45,OUT=4.2;let pushing=0;
// Can he walk OUT units away from here at all? Looks round corners, not only straight ahead.
P.boxedIn=()=>{
 if(!vista?.blocked||!P.land()||P.cave)return false;
 const b=P.land(),x0=player.x,z0=player.y,seen=new Set(['0,0']),todo=[[0,0]];
 while(todo.length){const [i,j]=todo.pop();
  for(const [u,w] of [[1,0],[-1,0],[0,1],[0,-1]]){const I=i+u,J=j+w,key=I+','+J;if(seen.has(key))continue;seen.add(key);const x=x0+I*STEP,z=z0+J*STEP;
   if(islandAt(x,z)!==b||vista.blocked(x-u*STEP/2,z-w*STEP/2)||vista.blocked(x,z))continue;
   if(Math.hypot(I,J)*STEP>=OUT)return false;todo.push([I,J])}}
 return true
};
P.parts.push({combat:true,tick(dt){
 if(!P.wallStop||!walking||!vista||!P.land()||P.cave||P.vault||P.air?.on||P.ride||P.dodge||P.busy()||player.fortressDeck||P.ship?.aboard||P.ship?.trip||jumpTime){pushing=0;return}
 pushing+=dt;if(pushing<.5)return;pushing=0;
 if(!P.boxedIn())return;
 const p={x:player.x,y:player.y},b=P.land();vista.landAt(p);
 if(islandAt(p.x,p.y)===b&&Math.hypot(p.x-player.x,p.y-player.y)>.2){P.put(p.x,p.y);P.sound('tap')}
}});
}
