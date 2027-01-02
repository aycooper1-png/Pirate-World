'use strict';

const canvas = document.querySelector('#castle');
const pen = canvas.getContext('2d');
const stone = ['#798a80', '#8e9b8a', '#a3ad96'];
const trim = ['#ad925d', '#c2a874', '#d7bd87'];
const roof = ['#234853', '#315c63', '#3a7175'];
const path = ['#92704a', '#af8f61', '#d2b17b'];
const walls = [
  [-24, 4, 4, 43], [24, 4, 4, 43], [-14, 24, 20, 4], [14, 24, 20, 4],
  [-14.5, -17, 19, 4], [14.5, -17, 19, 4]
];
const towers = [[-24,-17],[24,-17],[-24,24],[24,24]];
const stairs = [[-29,-10,19],[29,20,-9]];
const routes = {
  hall: [[0,.1,-26],[0,.1,-7],[0,.1,8],[-16,.1,8],[0,.1,8],[0,.1,30]],
  wall: [[-29,.1,-10],[-29,6.15,19],[-24,6.15,19],[-24,6.15,24],
    [24,6.15,24],[24,6.15,-9],[29,6.15,-9],[29,.1,20]]
};
const copy = {
  exterior:'The dock approach leads through an open gate into the courtyard. Four towers link the ramparts around a roofed great hall.',
  hall:'Enemy consoles flank the open-sky combat court. Its central aisle leads to the great hall behind.',
  wall:'Two broad stairs connect ground level to the wall walk. Follow the ramparts between towers and descend without backtracking.'
};
let view = 'exterior';
let reverse = false;

function scene() {
  const forms = [];
  const add = (x,y,z,w,h,d,colors) => forms.push({x,y,z,w,h,d,colors});
  add(0,-1.55,9,69,1.5,76,['#24505a','#2d6870','#43847d']);
  add(0,-.7,9,64,.65,70,stone);
  add(0,-.35,-24,8,.3,12,path);
  for (let t=-28;t<=-19;t+=1.2) add(0,-.12,t,7,.11,.08,trim);
  for (const [x,z,w,d] of walls) {
    const cut = view==='hall' && z===-17;
    if(cut) continue;
    add(x,0,z,w,6,d,stone);
    const horizontal=w>d;
    const length=horizontal?w:d;
    for(let t=2;t<length;t+=3.8) {
      const offset=t-length/2;
      if(horizontal) add(x+offset,6,z+(z>0?1.5:-1.5),1.85,1.1,1,trim);
      else add(x+Math.sign(x)*1.5,6,z+offset,1,1.1,1.85,trim);
    }
  }
  for (const [x,z] of towers) {
    const low = view==='hall' && z<0;
    const y = view==='wall'?6:low?1.7:10;
    add(x,0,z,7.2,y,7.2,stone);
    add(x,y,z,7.8,.5,7.8,trim);
    if(low||view==='wall') continue;
    for(const a of [-2.9,0,2.9]) {
      add(x+a,y+.5,z-3.1,1.35,1.35,1.25,trim);
      add(x+a,y+.5,z+3.1,1.35,1.35,1.25,trim);
    }
    for(const a of [-1.8,1.8]) {
      add(x-3.1,y+.5,z+a,1.25,1.35,1.25,trim);
      add(x+3.1,y+.5,z+a,1.25,1.35,1.25,trim);
    }
    add(x,3.6,z-3.66,1,.9,.11,roof);
    add(x,6.8,z-3.66,1,.9,.11,roof);
    if(z<0) {
      add(x,7.7,z-3.74,2.9,.22,.25,trim);
      add(x,5.5,z-3.72,2.1,2.2,.16,roof);
      add(x,6.3,z-3.84,.42,.6,.1,trim);
    }
  }
  if(view!=='hall') {
    for(const x of [-4.8,4.8]) add(x,0,-17,1.2,7,4.5,trim);
    add(0,5.1,-17,10.8,2.1,4.1,trim);
    add(0,6,-19.15,1.85,1.2,.12,roof);
  }
  add(0,0,4,43,.12,36,trim);
  add(0,0,-8,5,.15,17,path);
  add(0,0,34,32,.2,20,path);
  for (const [x,start,end] of stairs) {
    const tread=(end-start)/12;
    for(let step=0;step<12;step++) {
      add(x,0,start+(step+.5)*tread,3.6,(step+1)/2,Math.abs(tread)+.02,trim);
    }
    add(Math.sign(x)*26.5,5.55,end,6.1,.45,3.7,trim);
  }
  const h=view==='exterior'?8:1.4;
  for(const x of [-16,16]) add(x,0,35,1.2,h,22,stone);
  add(0,0,46,32,h,1.15,stone);
  for(const x of [-10,10]) add(x,0,24,12,h,1.15,stone);
  if(view==='exterior') {
    for(let course=0;course<7;course++) add(0,8+course*.53,35,34,.58,24-course*3.15,roof);
    for(const x of [-10,10]) add(x,3.6,23.35,1.3,2.6,.13,roof);
  } else {
    for (const x of [-20,-15,15,20]) {
      for (let i=0;i<10;i++) {
        const z=-12+i*3.45;
        add(x,.15,z,1.7,.75,1.35,roof);
        add(x,.90,z,.85,.13,.73,trim);
      }
    }
    for(let i=-5;i<=5;i++) add(0,.18,34+i*1.3,7,.02,.9,path);
  }
  const captain = view==='hall'?[0,4]:view==='wall'?[-24,12]:[0,-21];
  const foot = view==='wall'?6:0;
  add(captain[0],foot,captain[1],.68,1.32,.6,roof);
  add(captain[0],foot+1.32,captain[1],.51,.54,.48,trim);
  add(captain[0],foot+1.8,captain[1],.92,.15,.73,roof);
  return forms;
}

function draw() {
  const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(2,devicePixelRatio||1);
  canvas.width=Math.round(w*dpr);
  canvas.height=Math.round(h*dpr);
  pen.setTransform(dpr,0,0,dpr,0,0);
  const sky=pen.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'#132c3e');
  sky.addColorStop(1,'#43726e');
  pen.fillStyle=sky;
  pen.fillRect(0,0,w,h);
  const scale=Math.min(w/109,h/67);
  const side=reverse?-1:1;
  const project=([x,y,z])=>[w/2+(x*.88+side*(z-8)*.48)*scale,h*.57+(side*x*.28-(z-8)*.50-y)*scale];
  const depth=(x,z)=>side*x*.48-z*.88;
  const polygon=(vertices,color)=>{
    pen.beginPath();
    vertices.map(project).forEach(([x,y],i)=>i?pen.lineTo(x,y):pen.moveTo(x,y));
    pen.closePath();
    pen.fillStyle=color;
    pen.fill();
    pen.strokeStyle='#16252b';
    pen.lineWidth=.55;
    pen.stroke();
  };
  for(const {x,y,z,w:width,h:height,d,colors} of scene().sort((a,b)=>(a.y<0?0:1)-(b.y<0?0:1)||depth(a.x,a.z)-depth(b.x,b.z))) {
    const l=x-width/2,r=x+width/2,f=z-d/2,b=z+d/2,t=y+height;
    const edge=side===1?r:l;
    polygon([[edge,y,f],[edge,t,f],[edge,t,b],[edge,y,b]],colors[0]);
    polygon([[l,y,f],[r,y,f],[r,t,f],[l,t,f]],colors[1]);
    polygon([[l,t,f],[r,t,f],[r,t,b],[l,t,b]],colors[2]);
  }
  if(routes[view]) {
    pen.beginPath();
    routes[view].map(project).forEach(([x,y],i)=>i?pen.lineTo(x,y):pen.moveTo(x,y));
    pen.lineJoin='round';
    pen.lineWidth=2.4;
    pen.strokeStyle='#ffe098';
    pen.setLineDash([6,4]);
    pen.stroke();
    pen.setLineDash([]);
  }
  const tags=view==='exterior'?[[[0,0,-27],'Dock path'],[[0,8,-17],'Gate'],[[3,14,35],'Great hall']]:
    view==='hall'?[[[0,.2,-12],'Courtyard'],[[0,2,37],'Great hall'],[[18,5,8],'Enemy consoles']]:
    [[[-24,9,24],'Tower'],[[1,7,24],'Rampart'],[[29,1,20],'Stair']];
  pen.font='600 12px system-ui';
  for(const [point,label] of tags) {
    const [x,y]=project(point),span=pen.measureText(label).width+14;
    const left=Math.max(3,Math.min(w-span-3,x-span/2));
    const top=Math.max(3,Math.min(h-23,y-11));
    pen.fillStyle='#162b34';
    pen.fillRect(left,top,span,20);
    pen.fillStyle='#ffebbd';
    pen.fillText(label,left+7,top+14);
  }
  document.querySelector('#detail').textContent=copy[view];
}

document.querySelector('nav').addEventListener('click',event=>{
  const selected=event.target.closest('button');
  if(!selected) return;
  if(selected.id==='turn') reverse=!reverse;
  else if(selected.dataset.view) {
    view=selected.dataset.view;
    for(const button of document.querySelectorAll('[data-view]')) {
      button.setAttribute('aria-pressed',String(button===selected));
    }
  }
  draw();
});
new ResizeObserver(draw).observe(canvas);
draw();
