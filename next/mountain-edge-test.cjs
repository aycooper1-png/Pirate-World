// 133: the solid edge of the mountains lies where the drawn rock comes out of the ground. PW_URL, CHROME, IS=island names.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true});p.on('pageerror',e=>console.log('ERR',e.message));await p.addInitScript(()=>window.requestAnimationFrame=()=>0);await p.goto((process.env.PW_URL||'http://localhost:8765/')+'?test&look=painted');await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:90000,polling:100});
for(const name of (process.env.IS||'Lark Quay,Petalwind,The White Choir,Moondrop,Copperlight').split(',')){const r=JSON.parse(await p.evaluate(name=>{const P=Play,b=P.isle(name);P.fade=m=>m();P.ashore(b);const D={groundAt:(b,x,z)=>vista.walkHeight(x,z)};let ct=2e4;for(let i=0;i<6;i++){ct+=33;frame(ct)}
 const c=vista.rockMesh(b),pos=c.geometry.attributes.position.array,H=new Map(),S=2;
 // rasterise the drawn rock into a height grid
 for(let i=0;i<pos.length;i+=9){const [ax,ay,az,bx,by,bz,cx,cy,cz]=pos.slice(i,i+9);const x0=Math.ceil(Math.min(ax,bx,cx)/S),x1=Math.floor(Math.max(ax,bx,cx)/S),z0=Math.ceil(Math.min(az,bz,cz)/S),z1=Math.floor(Math.max(az,bz,cz)/S),d=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);if(Math.abs(d)<1e-6)continue;
  for(let X=x0;X<=x1;X++)for(let Z=z0;Z<=z1;Z++){const x=X*S,z=Z*S,u=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/d,v=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/d;if(u<0||v<0||u+v>1)continue;const y=u*ay+v*by+(1-u-v)*cy,k=X+','+Z;if(!(H.get(k)>y))H.set(k,y)}}
 const rock=new Set();for(const [k,y] of H){const [X,Z]=k.split(',').map(Number);if(y>D.groundAt(b,b.x+X*S,b.y+Z*S)+1.5)rock.add(k)}
 const solid=new Set();for(const [u,v,r] of c.userData.blocks)for(let X=Math.ceil((u-r)/S);X*S<=u+r;X++)for(let Z=Math.ceil((v-r)/S);Z*S<=v+r;Z++)if((X*S-u)**2+(Z*S-v)**2<r*r)solid.add(X+','+Z);
 const far=(k,set)=>{const [X,Z]=k.split(',').map(Number);for(let r=1;r<25;r++)for(let i=-r;i<=r;i++)for(const [p,q] of [[i,r],[i,-r],[r,i],[-r,i]])if(set.has((X+p)+','+(Z+q)))return r*S;return 99};
 let ghost=0,gw=0,soft=0,sw=0,at='';const land=k=>{const [X,Z]=k.split(',').map(Number);return islandAt(b.x+X*S,b.y+Z*S)===b};const outside=k=>!solid.has(k);
 for(const k of solid)if(!rock.has(k)){ghost++;const f=far(k,rock);if(f>gw){gw=f;at=k}}for(const k of rock)if(!solid.has(k)&&land(k)){soft++;const free=new Set();sw=Math.max(sw,0)}
 // how deep can somebody walk into the rock through what is not solid?
 let deep=0,open=0,seen=new Set(),todo=[];const nb=k=>{const [X,Z]=k.split(',').map(Number);return [[1,0],[-1,0],[0,1],[0,-1]].map(([i,j])=>(X+i)+','+(Z+j))};
 for(const k of rock)if(!solid.has(k)&&nb(k).some(q=>!rock.has(q)&&!solid.has(q)))seen.add(k),todo.push([k,1]);
 while(todo.length){const [k,d]=todo.shift();open++;if(d*S>deep){deep=d*S;at=k}for(const q of nb(k))if(rock.has(q)&&!solid.has(q)&&!seen.has(q))seen.add(q),todo.push([q,d+1])}
 return JSON.stringify({deep,open,rock:rock.size,solidButNothingThere:ghost,share:+(ghost/rock.size).toFixed(2),widest:gw,at,rockNotSolid:soft,circles:c.userData.blocks.length})},name));console.log(name,JSON.stringify(r));if(r.widest>16||r.share>.04||r.deep>16||!r.rock){console.log('FAIL edge',name);process.exitCode=1}}
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)});
