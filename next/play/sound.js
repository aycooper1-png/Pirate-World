'use strict';
// Every sound is made here, by arithmetic: no files. It wakes at the first tap.
{
const P=Play;let ac,out,sea,windy,tuneGain,verb,next=0,note=0,stepAt=0,droneG,drone;
const start=()=>{
 if(ac){if(ac.state!=='running')ac.resume?.();return}
 const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
 try{ac=new A()}catch{return}
 out=ac.createGain();out.gain.value=P.save.mute?0:.8;out.connect(ac.destination);
 // A small room for the melody: two feedback delays.
 verb=ac.createGain();verb.gain.value=.35;
 for(const d of [.23,.37]){const l=ac.createDelay(1),g=ac.createGain();l.delayTime.value=d;g.gain.value=.42;verb.connect(l);l.connect(g);g.connect(l);g.connect(out)}
 const n=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),v=n.getChannelData(0);let b=0;
 for(let i=0;i<v.length;i++){b=(b+.02*(Math.random()*2-1))/1.02;v[i]=b*3.4}
 P.noise=n;
 const loop=(freq,type)=>{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=n;s.loop=true;f.type=type;f.frequency.value=freq;g.gain.value=0;s.connect(f);f.connect(g);g.connect(out);s.start();return g};
 sea=loop(520,'lowpass');windy=loop(900,'bandpass');
 tuneGain=ac.createGain();tuneGain.gain.value=.5;tuneGain.connect(out);tuneGain.connect(verb);
 drone=ac.createOscillator();const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=180;drone.type='sawtooth';drone.frequency.value=46;droneG=ac.createGain();droneG.gain.value=0;drone.connect(f);f.connect(droneG);droneG.connect(out);drone.start()
};
for(const e of ['pointerdown','touchend','keydown'])addEventListener(e,start,{passive:true});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
P.mute=m=>{P.save.mute=m;if(out)out.gain.setTargetAtTime(m?0:.8,ac.currentTime,.05);P.keep()};
function tone(f,len,vol,type='triangle',to,when=0,dest){
 const t=ac.currentTime+when,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g);g.connect(dest||out);o.start(t);o.stop(t+len+.03)
}
function hiss(len,vol,f,to,when=0,q=1){
 const t=ac.currentTime+when,s=ac.createBufferSource(),k=ac.createBiquadFilter(),g=ac.createGain();s.buffer=P.noise;k.type='bandpass';k.Q.value=q;k.frequency.setValueAtTime(f,t);if(to)k.frequency.exponentialRampToValueAtTime(to,t+len);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(k);k.connect(g);g.connect(out);s.start(t,Math.random()*3);s.stop(t+len)
}
const bank={
 stomp:()=>{tone(65,.25,.3,'sine',34);hiss(.22,.78,430,100)},
 rivet:(n=1)=>{hiss(.09,.82,3000+n*170,760,0,4);tone(240+n*48,.19,.15,'triangle',150+n*30);tone(812+n*117,.08,.10,'sine',486,.018)},
 tap:()=>tone(620,.07,.12,'sine'),coin:()=>{tone(1180,.12,.13,'square');tone(1560,.22,.1,'square',null,.07)},
 evade:()=>{hiss(.32,1.3,3600,450,0,3);hiss(.18,.75,800,4600,.09,3)},
 counter:()=>{hiss(.16,1.8,3600,900);tone(140,.16,.26,'square',46);tone(1580,.38,.21,'sine',1120,.025)},
 swing:()=>hiss(.17,1,900,2600),hit:()=>{hiss(.12,1.5,700,200);tone(180,.13,.3,'square',70)},kill:()=>{tone(320,.3,.2,'sawtooth',60);hiss(.3,1,500,120)},
 hurt:()=>{tone(210,.26,.35,'sawtooth',80);hiss(.16,1.2,400)},fall:()=>{tone(300,1.3,.3,'triangle',50);hiss(1.6,1.6,700,140)},
 warn:()=>tone(330,.16,.12,'square',420),find:()=>{[660,880,1100].forEach((f,i)=>tone(f,.3,.14,'triangle',null,i*.08,verb))},
 win:()=>[523,659,784,1047].forEach((f,i)=>{tone(f,.5,.2,'triangle',null,i*.12);tone(f,.5,.12,'triangle',null,i*.12,verb)}),
 strand:()=>[392,523,587,784,1175].forEach((f,i)=>{tone(f,1.4,.18,'sine',null,i*.17);tone(f*2,1.2,.05,'sine',null,i*.17,verb)}),
 bell:()=>{for(const [f,v] of [[196,.35],[392,.2],[523,.14],[831,.08]])tone(f,2.8,v,'sine')},toll:()=>{for(const [f,v] of [[98,.5],[196,.25],[261,.16],[415,.1]])tone(f,3.8,v,'sine')},
 cannon:()=>{hiss(.5,3,300,70);tone(110,.45,.6,'sine',34)},splash:()=>hiss(.6,1.6,1400,300),crack:()=>{hiss(.35,2.4,1200,200);tone(140,.2,.3,'square',60)},
 breaker:()=>{hiss(2.7,1.4,620,140);hiss(1.6,1.1,180,1300,.46)},
 sailClap:()=>{hiss(.078,2.1,2180,970,0,1.4);hiss(.15,1.27,690,390,.018,1.1);hiss(.24,.63,1180,500,.082,2)},
 emberWake:()=>{hiss(.65,1.3,530,1650);hiss(.22,.67,2500,480,.08,2);tone(92,.38,.20,'sine',54)},emberWave:(i=0)=>{hiss(.53,1.2,380+i*130,740);tone(75+i*10,.48,.29,'sine',36);hiss(.15,.5,2600,560,.06,2)},
 knockFuse:()=>{hiss(.8,1.1,420,90);tone(145,.2,.12,'sine',55)},knockBurst:(order=1)=>{tone(66+order*6,.58,.48,'sine',28);hiss(.65,1.6,310+order*90,52);tone(43,.78,.42,'sine',24);hiss(.28,.60,1400,220,.055,2)},
 thunder:()=>{hiss(2.2,3.4,180,50);tone(60,1.6,.5,'sine',30)},roar:()=>{tone(90,1.3,.5,'sawtooth',46);hiss(1.2,2,260,90)},whisper:()=>{for(let i=0;i<5;i++)hiss(.16,.7,2400+600*Math.random(),null,i*.19,5)},
 blip:()=>tone(300+Math.random()*160,.05,.06,'square'),drip:()=>tone(1500,.12,.08,'sine',700),no:()=>tone(180,.18,.14,'square',140),jump:()=>tone(260,.16,.08,'sine',480),
 note:n=>tone(330*2**([0,2,4,7,9,12,14,16][n%8]/12),.7,.28,'triangle',null,0,tuneGain),wind:()=>hiss(1.6,1.5,500,1300)
};
P.sound=(n,a)=>{if(ac&&ac.state==='running'&&!P.save.mute)try{bank[n]?.(a)}catch{}};
// ---- A tune that is never written down: slow plucked notes in the mood of the place.
const modes={dawn:[0,2,4,7,9],boreal:[0,3,5,7,10],gilded:[0,2,5,7,9],dusk:[0,1,5,7,8],marigold:[0,1,4,5,7,8],east:[0,2,5,7,10],dread:[0,1,3,6,7],slack:[0,6]};
const soundscape={tick(dt){
 if(!ac||ac.state!=='running')return;
 const now=ac.currentTime,b=P.land(),quiet=P.hush>0||P.rule?.hush,m=P.me();
 const shore=P.cave?0:b?Math.max(0,1-coastDistance(b,m.x-b.x,m.z-b.y)*3):1;
 const set=(g,v)=>g.gain.setTargetAtTime(quiet?0:v,now,.5);
 set(sea,P.cave?.02:b?.05+.25*shore:.42+(walking?.12:0));set(windy,P.cave?.03:b?(P.rule?.wind?.4:.07):.13+(P.sea?.storm?.5:0));
 const scared=P.cave?.dark||P.rule?.dread||P.foes.some(f=>f.scary)||P.hush>0;
 droneG.gain.setTargetAtTime(scared?.16:P.foes.length?.05:0,now,1);drone.frequency.setTargetAtTime(P.foes.length?55:41,now,.6);
 if(walking&&(b||P.cave)&&!quiet&&now>stepAt&&!(jumpHeight()>0)){stepAt=now+.27/Math.max(.8,(P.lastPace||1)**.4);hiss(.07,P.cave?.55:.32,P.cave?380:240,120)}
 if(P.cave&&Math.random()<dt*.35)bank.drip();
 if(quiet||now<next)return;
 const region=b?regionAt(b.x,b.y):'',key=scared?'dread':b&&['han','edo','khmer'].includes(b.culture)?'east':/Boreal/.test(region)?'boreal':/Gilded/.test(region)?'gilded':/Dusk/.test(region)?'dusk':/Marigold/.test(region)?'marigold':'dawn';
 const scale=modes[key],root=b?196*2**(((b.id*7)%12)/12)/(b.id%3?1:1.5):165,fight=P.foes.length>0;
 if(Math.random()<.18&&!fight){next=now+1.6+Math.random()*2.6;return}
 note=Math.max(0,Math.min(scale.length*2-1,note+Math.round((Math.random()-.5)*4.4)));
 const f=root*2**((scale[note%scale.length]+12*Math.floor(note/scale.length))/12);
 tone(f,fight?.35:1.5,fight?.07:.1,b?.id%2?'triangle':'sine',null,0,tuneGain);
 if(note%5===0)tone(f/2,1.8,.07,'sine',null,0,tuneGain);
 next=now+(fight?.2:[.3,.45,.6,.9][Math.floor(Math.random()*4)])*(scared?2.4:1)
}};
P.parts.push(soundscape);
}
