'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),{fortSite,fortRects,fortSolid,buildFort}=require('./marine-fort.js');
class Path2D{lineTo(){}closePath(){}}
const {worlds,coastDistance,planRoads,islandAt}=new Function('Path2D',fs.readFileSync(__dirname+'/seas.js','utf8')+';return {worlds,coastDistance,planRoads,islandAt}')(Path2D);
const b=worlds.find(b=>b.name==='Lark Quay'),s=fortSite(b),x=b.x+s.x,z=b.y+s.z;
assert(s&&b.port&&b.sites.some(q=>q.kind==='town')&&b.sites.some(q=>q.kind==='kites'));
const hit=(u,v,side,r=.9)=>fortSolid(b,x+u,z+v,r,side==='pirate');
const path=(p,side)=>{for(let i=1;i<p.length;i++){const a=p[i-1],c=p[i],n=Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/.25);for(let j=0;j<=n;j++){const t=j/n,u=a[0]+(c[0]-a[0])*t,v=a[1]+(c[1]-a[1])*t;if(hit(u,v,side))return false}}return true};
assert(path([[0,92],[0,50],[25,-10]],'marine'));
assert(!path([[0,92],[0,50]],'pirate'));
assert(path([[-90,3],[-65,3],[-65,12],[-31,12],[-31,2],[25,-10]],'pirate'));
for(const [u,v] of [[72,0],[-72,-20],[0,-66],[-17,66],[0,-29],[47,-39],[-43,-39]])assert(hit(u,v,'marine'),u+','+v);
for(const [u,v] of [[0,0],[25,-10],[7,-23],[0,90],[-91,3]])assert(!hit(u,v,'pirate'),u+','+v);
for(let u=-95;u<=95;u+=10)for(let v=-95;v<=95;v+=10)assert(islandAt(x+u,z+v)===b);
planRoads(b);assert(!b.disconnected);assert(b.roads.some(l=>l.some(([a,c])=>Math.hypot(a-s.x,c-s.z-100)<30)));
let parts=0;const B={blocks:[],tri(){},bar(){},part(k,c,...v){assert(v.every(n=>n===undefined||n?.isQuaternion||Number.isFinite(n)));parts++}};buildFort(B,b,s,()=>1,true);assert(parts>100);
console.log('PASS fort on surveyed dry land, road, distinct gates, legal Marine and Pirate paths, walls/cells, '+parts+' valid parts');
