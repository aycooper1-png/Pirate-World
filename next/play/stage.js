// The actors, props and effects of the adventure. The logic (plain scripts in
// this folder) describes what is on stage as a list; this file draws it.
// An entry: {id, kind, x, z, lift, rot, size, tint, tint2, move, wind, hurt, fade, look}
import * as T from 'three';
import {resident} from '../waterfront.js';
import {ship} from '../voyager.js';
import {alienResident} from '../envoys.js';
const {sin,cos,PI,abs,max,min,hypot}=Math,tau=PI*2;

// ---- Props. One line each: shape colour x y z w h d [turn]; T is the tint, U the second.
const props={
 chest:'box #7a3f22 0 .8 0 1.7 1.2 1.1;box #a35a2c 0 1.65 0 1.8 .5 1.2;box #ffc64f 0 1.2 .6 1.9 .22 .1;box #ffc64f 0 1.25 .66 .4 .6 .1;box #ffc64f -.7 1.2 0 .16 1.5 1.24;box #ffc64f .7 1.2 0 .16 1.5 1.24',
 crate:'box #a9713f 0 .9 0 1.8 1.8 1.8;box #6f4426 0 1.75 0 1.95 .2 1.95;box #6f4426 0 .1 0 1.95 .2 1.95;box #6f4426 .85 .9 .92 .2 1.8 .1;box #6f4426 -.85 .9 .92 .2 1.8 .1',
 barrel:'cylinder #9a5a2e 0 1.1 0 .85 2.1 .85;cylinder #333c4c 0 1.7 0 .9 .18 .9;cylinder #333c4c 0 .5 0 .9 .18 .9;cylinder T 0 2.17 0 .7 .1 .7',
 bell:'cylinder #5d3823 -1.6 2.4 0 .18 4.8 .18;cylinder #5d3823 1.6 2.4 0 .18 4.8 .18;box #7b4a2b 0 4.8 0 4 .3 .4;cone T 0 3.7 0 1.05 1.5 1.05;cylinder T 0 2.95 0 1.15 .25 1.15;ball #473028 0 2.7 0 .27 .4 .27',
 beacon:'cliff #746c70 0 1 0 1.3 2 1.3;cylinder #3c3f4c 0 2.2 0 1.15 .5 1.15;cylinder #6b3a22 0 2.5 0 .8 .3 .8',
 lit:'cliff #746c70 0 1 0 1.3 2 1.3;cylinder #3c3f4c 0 2.2 0 1.15 .5 1.15;cone #ff8a2b 0 3.6 0 .85 2.4 .85;cone #ffe07a 0 3.3 0 .5 1.6 .5',
 stone:'cliff #8d8b93 0 2 0 1.15 4 .75;box T 0 2.5 .62 .16 1.9 .16;box T 0 2.9 .62 .8 .16 .16;box T .24 2 .62 .6 .14 .16',
 lamp:'cylinder #39343f 0 2 0 .13 4 .13;box #2c2b38 0 4.15 0 .95 .16 .95;ball T 0 4.8 0 .52 .62 .52;cone #2c2b38 0 5.6 0 .72 .5 .72',
 strand:'cylinder T 0 .3 0 1.25 .25 1.25;cylinder U 0 .6 0 1.05 .25 1.05;cylinder T 0 .9 0 .85 .25 .85;ball #fffbe0 0 1.9 0 .3 .3 .3;ball T .7 2.6 .2 .14 .14 .14;ball U -.6 3 -.3 .12 .12 .12',
 buoy:'cylinder T 0 .4 0 2.2 1.3 2.2;cone #f7ecd2 0 2.6 0 1.6 3.6 1.6;cylinder T 0 2.8 0 1 .7 1;ball #ffe27a 0 4.8 0 .55 .55 .55',
 door:'cliff #54505e -2.3 2.6 0 1.1 5.4 1.5;cliff #54505e 2.3 2.6 0 1.1 5.4 1.5;box #615c6c 0 5.5 0 6 1.3 2.2;box #0b0a14 0 2.4 0 3.6 4.9 1.1;ball T 0 5.6 1.15 .4 .4 .2',
 sign:'cylinder #6a4427 0 1.5 0 .14 3 .14;box #b98a53 0 2.6 .1 2.2 1 .14;box #6a4427 0 2.8 .2 1.5 .12 .06;box #6a4427 -.2 2.45 .2 1.1 .12 .06',
 flower:'cylinder #3a8a4d 0 .8 0 .07 1.6 .07;ball T .35 1.75 0 .34 .2 .34;ball T -.35 1.75 0 .34 .2 .34;ball T 0 1.75 .35 .34 .2 .34;ball T 0 1.75 -.35 .34 .2 .34;ball U 0 1.85 0 .24 .24 .24',
 book:'box T 0 .3 0 1.2 .3 .9;box #fff3d6 .04 .3 .04 1.18 .2 .86;box U -.5 .47 0 .14 .04 .92',
 egg:'round T 0 .8 0 .62 .85 .62;ball U .3 1.1 .45 .16 .16 .1;ball U -.3 .6 .5 .18 .14 .1',
 cage:'cylinder #394150 0 .15 0 1.5 .3 1.5;cylinder #394150 0 3.6 0 1.5 .25 1.5;cone #394150 0 4.2 0 1.4 1 1.4;'+[0,1,2,3,4,5,6,7].map(i=>`cylinder #7e8798 ${(1.35*sin(i*tau/8)).toFixed(2)} 1.9 ${(1.35*cos(i*tau/8)).toFixed(2)} .08 3.4 .08`).join(';'),
 lever:'box #5a5563 0 .4 0 1.4 .8 1;cylinder #cfd6df .4 1.7 0 .11 2.2 .11 .4;ball T .4 2.9 0 .3 .3 .3',
 flag:'cylinder #7b5733 0 2.6 0 .1 5.2 .1;box T .95 4.4 0 1.8 1.2 .08;box U .95 4.4 .05 .5 .5 .06',
 mirror:'cylinder #7c5a35 0 .9 0 .18 1.8 .18;box #c99c4a 0 3.1 0 2 2.6 .2;box #d8f6ff 0 3.1 .13 1.7 2.3 .06;box T .3 3.4 .17 .2 1.2 .02 .3',
 net:'box #d8c292 0 1.5 0 3.4 .08 .08;box #d8c292 0 .8 0 3.4 .08 .08;box #d8c292 0 .2 0 3.4 .08 .08;box #d8c292 -1.2 .8 0 .08 1.6 .08;box #d8c292 0 .8 0 .08 1.6 .08;box #d8c292 1.2 .8 0 .08 1.6 .08',
 kite:'cylinder #7b5733 0 1.6 0 .05 3 .05;box T 0 2.1 .05 1.5 1.5 .05;box U 0 2.1 .1 .5 .5 .03;ball U 0 .2 0 .17 .17 .17',
 drum:'cylinder T 0 1 0 1.2 1.8 1.2;cylinder #ffeccb 0 1.95 0 1.25 .15 1.25;cylinder U 0 1.75 0 1.28 .16 1.28;cylinder U 0 .25 0 1.28 .16 1.28',
 statue:'box #8e8a92 0 .5 0 2 1 2;cliff #a29da6 0 2.7 0 .75 3.4 .6;round #aaa6ae 0 5 0 .6 .75 .6;box T 0 5.05 .5 .7 .12 .2;cylinder #a29da6 .9 3.6 .3 .2 2.2 .2 .5',
 clock:'box #6a4025 0 2 0 1.3 4 .9;cylinder #f7ecd2 0 3.2 .3 .5 .5 .5;box #222 0 3.35 .82 .07 .5 .04;box #222 .13 3.2 .82 .3 .07 .04;cone #6a4025 0 4.4 0 1.1 .9 1.1',
 jar:'round T 0 .9 0 .8 .9 .8;cylinder T 0 1.75 0 .4 .5 .4;cylinder U 0 2 0 .48 .14 .48',
 mushroom:'cylinder #f4e6cc 0 .7 0 .28 1.4 .28;round T 0 1.5 0 1 .55 1;ball U .4 1.8 .4 .16 .12 .16;ball U -.4 1.85 .2 .13 .1 .13',
 feather:'box T 0 .9 0 .4 1.6 .05 .2;cylinder U 0 .8 0 .04 1.9 .04',
 fish:'round T 0 .9 0 .4 .35 .9;cone U 0 .9 -1 .5 .6 .2;ball #111 .28 1 .5 .08 .08 .08;ball #111 -.28 1 .5 .08 .08 .08',
 shell:'cone T 0 .6 0 .8 1.2 .8 .4;cylinder U 0 .3 0 .85 .15 .85;ball #fff4e0 0 .35 .6 .35 .3 .3',
 key:'cylinder T 0 1 0 .1 1.4 .1;ball T 0 1.9 0 .4 .4 .12;box T .25 .5 0 .5 .14 .1;box T .2 .8 0 .4 .14 .1',
 letter:'box #fff6df 0 .5 0 1.2 .06 .8;ball T 0 .56 0 .17 .06 .17',
 mask:'round T 0 1.4 0 .75 .95 .3;box #17131f -.28 1.55 .28 .26 .16 .1;box #17131f .28 1.55 .28 .26 .16 .1;box U 0 .95 .28 .5 .1 .1',
 anchor:'cylinder #3f4a5a 0 2.2 0 .2 3.6 .2;cylinder #3f4a5a 0 3.4 0 1 .18 .18;box #3f4a5a 0 .5 0 2.4 .35 .35;cone #3f4a5a 1.2 .9 0 .35 .9 .35;cone #3f4a5a -1.2 .9 0 .35 .9 .35;ball T 0 4.2 0 .35 .35 .12',
 gem:'ball T 0 1 0 .6 .9 .6;ball U .45 .5 .2 .25 .4 .25;ball U -.4 .5 -.2 .25 .35 .25',
 fire:'cylinder #6b4227 0 .2 0 1 .3 .3 .5;cylinder #6b4227 0 .2 0 .3 .3 1 .2;cone #ff7a2b 0 1.4 0 .75 2.2 .75;cone #ffe07a 0 1.1 0 .42 1.4 .42',
 cart:'box #8d5a30 0 1.5 0 2.4 .9 3.6;cylinder #5b3820 1.35 .9 -.9 .9 .9 .2;cylinder #5b3820 -1.35 .9 -.9 .9 .9 .2;box T 0 2.2 0 2.1 .7 3.1',
 boat:'box #7d4a28 0 .5 0 2.2 .9 6;cone #7d4a28 0 .5 3.6 1.1 1.5 .45;box #b98048 0 1 0 2.4 .2 6.1;box T 0 1.2 -1 2 .15 .7;box T 0 1.2 1.2 2 .15 .7',
 wreck:'box #4c382e 0 .8 0 7 1.6 15 .1;cylinder #3a2b25 1 5 2 .4 11 .4 .2;cylinder #3a2b25 -1 3.5 -4 .35 7 .35;box #bfae91 1 7.5 2 5 3 .1 .3;box #6a4d3a 0 1.8 3 6.4 .3 6 .12;cylinder #2f2521 3.4 2 0 .25 4 .25;cylinder #2f2521 -3.4 2 3 .25 4 .25;cylinder #2f2521 3.4 1.7 -4 .25 3.4 .25',
 raft:'cylinder #8a6238 0 .4 0 2.6 .5 2.6;box #b98a53 0 .8 0 3.6 .2 4.2;cylinder #6a4427 0 2.8 0 .12 4 .12;box T .7 3.8 0 1.4 1.3 .06',
 crown:'cylinder T 0 .6 0 .7 .6 .7;cone T .5 1.1 0 .2 .7 .2;cone T -.5 1.1 0 .2 .7 .2;cone T 0 1.1 .5 .2 .7 .2;cone T 0 1.1 -.5 .2 .7 .2;ball U 0 .7 .7 .16 .16 .12',
 lyre:'cylinder T -.6 1.4 0 .12 2.4 .12 .1;cylinder T .6 1.4 0 .12 2.4 .12 .1;box T 0 2.5 0 1.5 .16 .16;round U 0 .4 0 .9 .5 .4;box #fff 0 1.5 0 .03 2.1 .03;box #fff .25 1.5 0 .03 2.1 .03;box #fff -.25 1.5 0 .03 2.1 .03',
 pod:'round T 0 1.2 0 1 1.4 1;ball U 0 2.5 0 .3 .5 .3;cone #3a8a4d 0 .1 0 1.2 .4 1.2',
 gear:'cylinder T 0 .5 0 1.1 .35 1.1;box T 0 .5 0 2.7 .3 .5;box T 0 .5 0 .5 .3 2.7;box T 0 .5 0 2.1 .3 2.1 .78;cylinder U 0 .7 0 .35 .3 .35',
 grave:'box #8b8a93 0 1.3 0 1.5 2.6 .4;ball #8b8a93 0 2.6 0 .75 .6 .2;box T 0 1.7 .24 .8 .12 .05;box T 0 1.4 .24 .6 .1 .05',
 table:'box #8d5a30 0 1.6 0 3 .2 2;cylinder #6a4025 1.2 .8 .7 .12 1.6 .12;cylinder #6a4025 -1.2 .8 .7 .12 1.6 .12;cylinder #6a4025 1.2 .8 -.7 .12 1.6 .12;cylinder #6a4025 -1.2 .8 -.7 .12 1.6 .12;ball T .5 1.9 0 .3 .3 .3;cylinder U -.6 1.85 .2 .4 .12 .4',
 seed:'round T 0 .5 0 .4 .55 .4;cone U 0 1.1 0 .14 .5 .14',
 bones:'cylinder #efe6d0 0 .3 0 .15 2 .15 1;round #efe6d0 .9 .5 .4 .5 .45 .55;box #17131f 1 .55 .85 .15 .15 .1;cylinder #efe6d0 -.6 .2 .5 .12 1.4 .12;box #efe6d0 -.4 .2 -.5 1.3 .15 .15 .6',
 rope:'cylinder T 0 .15 0 1.1 .22 1.1;cylinder #cfae72 0 .4 0 .95 .22 .95;cylinder T 0 .62 0 .8 .2 .8',
 tomb:'box #77737f 0 .8 0 2.4 1.6 4.4;box #8f8b98 0 1.75 0 2.7 .3 4.7;box T 0 1.95 0 .4 .1 3;box T 0 1.95 .8 1.4 .1 .3',
 shard:'cone T 0 1.6 0 .7 3.2 .7;cone U .8 .9 .3 .4 1.8 .4 .3;cone T -.7 .7 -.3 .35 1.4 .35',
 post:'cylinder #6a4427 0 1.6 0 .3 3.2 .3;cylinder T 0 2.6 0 .36 .3 .36',
 knot:'round T 0 3 0 1.1 .7 1.1;cylinder U 0 1.4 0 .3 2.9 .3;cylinder T .9 3.4 0 .25 1.8 .25 .5;cylinder T -.9 2.6 0 .25 1.8 .25 .5',
 bridge:'box #9a6b3f 0 .3 0 4 .3 9;cylinder #6a4427 1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 1.9 1.4 -4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 -4 .15 2.4 .15',
 ball:'round #22242e 0 0 0 .7 .7 .7',bolt:'cone T 0 0 0 .22 1.2 .22',spit:'ball T 0 0 0 .5 .5 .5;ball U .2 .2 .2 .28 .28 .28',
 crateSea:'box #a9713f 0 .4 0 2.4 1.6 2.4;box #6f4426 0 1.2 0 2.6 .2 2.6;box T 0 .7 1.25 .8 .8 .1',
 bottle:'cylinder #7fd6a8 0 .6 0 .4 1 .4;cylinder #7fd6a8 0 1.3 0 .17 .5 .17;ball #7b5733 0 1.6 0 .18 .18 .18;box #fff6df 0 .6 .3 .3 .6 .2',
 spire:'cone #5f7f92 0 4 0 3.4 12 3.4;cone #86a9b8 1.8 2 1.2 1.8 7 1.8;cone #4b6677 -1.9 1.5 -.8 1.7 6 1.7',
 berg:'cliff #cfeefa 0 3 0 6 9 5;ball #f3fcff 1 8 0 4 3 4;ball #a7d8ea -3 1 2 3 4 3',
 mine:'round #353846 0 .6 0 1.5 1.5 1.5;cone T 0 2.3 0 .3 .8 .3;cone T 1.7 .8 0 .3 .5 .3;cone T -1.7 .8 0 .3 .5 .3'
};
// ---- Creatures. Every body is made here; a few numbers make the difference.
// body: [width,height,length], legs: count, reach; head: size; extra parts by name.
const beasts={
 hound:{legs:4,h:1.9,body:[.75,.8,1.6],head:.62,snout:1,ears:1,tail:1,c:['#4f5566','#2d3140','#e8d36b']},
 boar:{legs:4,h:1.5,body:[1.1,1.1,1.7],head:.8,snout:.7,tusks:1,c:['#6d4331','#3c2622','#ffd9a0']},
 cat:{legs:4,h:1.9,body:[.8,.75,2],head:.68,ears:1,tail:2,c:['#c9823a','#5d3520','#9df08a']},
 bull:{legs:4,h:2.7,body:[1.5,1.6,2.3],head:1,snout:.6,horns:1,c:['#5a3f3a','#2b2024','#ff9a4a']},
 stag:{legs:4,h:3,body:[.9,1,1.7],head:.62,snout:.8,horns:2,c:['#9a6b45','#5a3a26','#e9f6ff']},
 rat:{legs:4,h:.8,body:[.6,.6,1.1],head:.42,snout:1,ears:1,tail:2,c:['#6c6470','#3c3742','#ff8f7a']},
 lizard:{legs:4,h:1.1,body:[1,.65,2.4],head:.8,snout:1.1,tail:3,fins:1,c:['#4f8a5c','#2c4f45','#ffd34a']},
 crab:{legs:6,h:1.1,body:[1.9,.8,1.3],head:0,claws:1,stalks:1,c:['#d4573c','#8f2f2c','#fff0c0']},
 spider:{legs:8,h:1.7,body:[1.1,.9,1.3],head:.7,c:['#3b3344','#221c2c','#ff5964']},
 beetle:{legs:6,h:.9,body:[1.2,1,1.6],head:.6,horns:1,c:['#2f6a78','#173842','#b8ff8a']},
 crow:{wings:2.3,fly:4,body:[.55,.55,1],head:.42,snout:1,c:['#2a2b3c','#15161f','#ffcf5a']},
 moth:{wings:2.8,fly:4,body:[.4,.45,.9],head:.34,stalks:1,c:['#cdb7e6','#8169a8','#fff']},
 bat:{wings:2.4,fly:4.4,body:[.45,.5,.6],head:.42,ears:1,c:['#4a3550','#2b2033','#ff7a6a']},
 wasp:{wings:1.6,fly:3.6,body:[.5,.5,1.1],head:.4,tail:1,c:['#f2b632','#3a2a1c','#ff6a4a']},
 ray:{wings:3,fly:3,body:[.9,.3,1.4],head:.3,tail:2,c:['#3f77a8','#22456b','#c6fbff']},
 jelly:{bell:1,fly:3.4,c:['#8fe3ff','#d98cff','#fff']},
 wisp:{orb:1,fly:3,c:['#ffe9a0','#ffb14a','#fff']},
 slack:{ghost:1,c:['#cfd8dd','#8b98a6','#10151f']},
 drowned:{ghost:1,c:['#7fa79c','#3f5f60','#ffeea0']},
 shade:{ghost:1,c:['#2a2440','#15112a','#ff5a6a']},
 bride:{ghost:1,veil:1,c:['#efe9f7','#b9add0','#4a2f66']},
 golem:{golem:1,c:['#85808c','#5b5765','#ffb14a']},
 brass:{golem:1,c:['#c08c3c','#7a5526','#8af0ff']},
 ice:{golem:1,c:['#a9def2','#6da9c9','#ffffff']},
 scarecrow:{golem:1,thin:1,hat:1,c:['#b9975a','#6b4a2c','#ff8a3a']},
 puppet:{golem:1,thin:1,c:['#d9b48a','#8a3f4a','#222']},
 mossman:{golem:1,c:['#5f8f4a','#3b5a35','#ffe27a']},
 snake:{coils:9,c:['#5e9a4a','#2f5a34','#ffd34a']},
 eel:{coils:9,c:['#3f5f86','#1f3353','#d7ff8a']},
 worm:{coils:8,c:['#c98f6a','#8a5a44','#ffe0c0']},
 slime:{blob:1,c:['#7fcf7a','#4f9a5c','#103018']},
 cap:{blob:1,cap:1,c:['#f4e6cc','#c0425c','#2a1a20']},
 urchin:{blob:1,spikes:1,c:['#5c3f78','#2f2142','#ffb0d0']},
 // At sea
 fin:{fin:1,c:['#4a6378','#2b3d50','#fff']},
 serpent:{hump:6,c:['#2f8a78','#17504e','#ffe06a']},
 leviathan:{hump:5,big:1,c:['#4a4668','#282543','#ff7a5a']},
 arms:{arms:7,c:['#a8455c','#6b2440','#ffe0b0']},
 whale:{whale:1,c:['#4d6d8c','#c9dbe6','#111']},
 maw:{maw:1,c:['#0f3c52','#0a2536','#c8fbff']}
};
export const kinds=[...Object.keys(props),...Object.keys(beasts)];

export function stage(scene,ActorBatch,Batch,groundAt,islandAt,hero){
 const glow=(color,opacity)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false});
 const vec=(...a)=>new T.Vector3(...a);
 const live=new Map(),group=new T.Group();scene.add(group);
 function buildProp(kind,tint='#ffd257',tint2='#ff7a4a'){
  const B=new Batch();
  for(const line of props[kind].split(';')){
   const [s,c,...n]=line.trim().split(/\s+/),v=n.map(Number);
   B.part(s,c==='T'?tint:c==='U'?tint2:c.length===4?'#'+[...c.slice(1)].map(h=>h+h).join(''):c,v[0],v[1],v[2],v[3],v[4],v[5],v[6]||0)
  }
  const g=new T.Group();g.add(B.finish());return {group:g}
 }
 function buildBeast(kind,tint,tint2,eye){
  const o=beasts[kind],a=tint||o.c[0],b=tint2||o.c[1],e=eye||o.c[2],g=new T.Group(),B=new ActorBatch(),moving=[];
  const sub=(x,y,z,f)=>{const q=new ActorBatch();f(q);const m=q.finish();m.position.set(x,y,z);g.add(m);moving.push(m);return m};
  if(o.legs){
   const [w,h,l]=o.body,y=o.h;
   B.part('round',a,0,y,0,w,h,l);B.part('round',b,0,y+h*.35,-l*.1,w*.8,h*.75,l*.86);
   if(o.legs>4)B.part('round',b,0,y+h*.2,0,w*1.04,h*.6,l*1.04);
   if(o.head){
    const Z=l+o.head*.5,Y=y+h*.45;
    B.part('round',a,0,Y,Z,o.head,o.head*.95,o.head);
    if(o.snout)B.part('round',b,0,Y-.18*o.head,Z+o.head*.9*o.snout,o.head*.5,o.head*.4,o.head*.8*o.snout);
    for(const s of [-1,1]){
     B.part('ball',e,s*o.head*.45,Y+o.head*.25,Z+o.head*.75,o.head*.2,o.head*.2,o.head*.16);
     if(o.ears)B.part('cone',b,s*o.head*.55,Y+o.head*1.05,Z-.1,o.head*.28,o.head*.8,o.head*.18);
     if(o.tusks)B.part('cone','#fff2d6',s*o.head*.5,Y-.1,Z+o.head*.95,.12,.7,.12);
     if(o.horns){B.bar('#efe2c4',[s*o.head*.5,Y+o.head*.6,Z],[s*o.head*1.5,Y+o.head*(o.horns>1?2.6:1.3),Z+(o.horns>1?-.5:.5)],.13*o.head+.03);
      if(o.horns>1)for(const k of [.45,.75])B.bar('#efe2c4',[s*o.head*(.5+k),Y+o.head*(.6+2*k),Z-.4*k],[s*o.head*(1.1+k),Y+o.head*(1.6+2*k),Z+.4],.08)}
    }
   }
   if(o.stalks)for(const s of [-1,1]){B.bar(a,[s*.5,y+h*.6,l*.8],[s*.6,y+h+.7,l],.1);B.part('ball',e,s*.6,y+h+.8,l,.22,.22,.22)}
   if(o.fins)for(let i=0;i<5;i++)B.part('cone',e,0,y+h,l*.7-i*.75,.12,.6,.35);
   if(o.tail){let p=[0,y,-l*.8];for(let i=1;i<4;i++){const q=[0,y+(o.tail===1?.35*i:-.12*i),-l*.8-i*.45*o.tail];B.bar(b,p,q,.2-.04*i);p=q}}
   const n=o.legs/2;
   for(const s of [-1,1])for(let i=0;i<n;i++){
    const z=n===1?0:l*.72*(1-2*i/(n-1));
    if(o.legs>4)sub(s*w*.8,y,z,q=>{q.bar(b,[0,0,0],[s*w*.8,.5,(i-n/2)*-.2],.14);q.bar(b,[s*w*.8,.5,0],[s*w*1.35,-y,0],.1)});
    else sub(s*w*.62,y-h*.2,z,q=>{q.bar(b,[0,.1,0],[0,-(y-h*.2)+.1,0],.2*max(.6,h));q.part('ball',b,0,-(y-h*.2)+.14,.12,.26*max(.6,h),.18,.34*max(.6,h))})
   }
   if(o.claws)for(const s of [-1,1])sub(s*w*.9,y,l*.8,q=>{q.bar(a,[0,0,0],[s*.7,.2,.9],.2);q.part('round',a,s*.75,.35,1.5,.5,.42,.75);q.part('cone','#fff0d8',s*.55,.4,2.3,.18,.7,.18)})
  }else if(o.wings){
   const [w,h,l]=o.body;
   B.part('round',a,0,0,0,w,h,l);B.part('round',b,0,-.1,-.2,w*.85,h*.7,l*.9);
   B.part('round',a,0,.15,l+.1,o.head,o.head,o.head);
   if(o.snout)B.part('cone','#f0b040',0,.05,l+.1+o.head*1.2,.14,.5,.14);
   for(const s of [-1,1]){
    B.part('ball',e,s*o.head*.6,.3,l+.1+o.head*.6,.13,.13,.12);
    if(o.ears)B.part('cone',b,s*.24,.62,l+.1,.12,.5,.1);
    if(o.stalks)B.bar(b,[s*.1,.3,l+.2],[s*.5,.9,l+.7],.04);
    sub(s*w*.6,.1,0,q=>{q.tri([0,0,l*.8],[s*o.wings,.2,.2],[0,0,-l*.7],a);q.tri([s*o.wings,.2,.2],[s*o.wings*.75,.05,-l*1.3],[0,0,-l*.7],b);if(kind==='moth')q.part('ball',e,s*o.wings*.55,.12,0,.25,.05,.25)})
   }
   if(o.tail)B.bar(b,[0,0,-l],[0,-.1,-l-1.1*o.tail],.07);
   g.userData.fly=o.fly
  }else if(o.ghost){
   // Something that kept the outline of a person, and nothing else.
   for(let i=0;i<7;i++){const y=.7+i*.62,r=.9-.09*i+.12*sin(i*2);B.part('round',i%2?a:b,.12*sin(i*1.7),y,.1*cos(i*2.1),r,.5,r*.8)}
   B.part('round',a,0,5.2,.05,.62,.78,.62);
   B.part('ball',e,0,5.1,.5,.4,.5,.2);
   if(o.veil){B.part('cone',a,0,5.4,-.1,1.1,2,1.1);B.part('cone',a,0,2,0,2,4,2)}
   for(const s of [-1,1])sub(s*.8,4.1,0,q=>{let p=[0,0,0];for(let i=1;i<6;i++){const v=[s*.1*i,-.6*i,.28*i];q.bar(i%2?a:b,p,v,.17-.02*i);p=v}});
   for(let i=0;i<6;i++)sub(sin(i*tau/6)*.7,.9,cos(i*tau/6)*.5,q=>{q.bar(b,[0,.4,0],[sin(i*tau/6)*.4,-.9,cos(i*tau/6)*.4],.09)});
   g.userData.drift=1
  }else if(o.golem){
   const w=o.thin?.62:1.15;
   B.part('cliff',a,0,3.1,0,w*1.1,2.2,w*.8);B.part('box',b,0,1.95,0,w*1.5,.5,w*1.1);
   B.part(o.thin?'round':'box',a,0,4.75,.1,o.thin?.6:1.15,o.thin?.7:1,o.thin?.6:1);
   for(const s of [-1,1]){B.part('ball',e,s*.27,4.85,o.thin?.6:.62,.15,.17,.1);
    sub(s*w*1.15,3.9,0,q=>{q.bar(b,[0,0,0],[s*.25,-1.4,.1],.3*w);q.part(o.thin?'ball':'round',a,s*.3,-1.9,.2,.5*w,.55*w,.5*w)});
    sub(s*w*.55,1.8,0,q=>{q.bar(b,[0,0,0],[0,-1.4,0],.32*w);q.part('box',a,0,-1.6,.15,.75*w,.4,1*w)})}
   if(o.hat){B.part('cylinder',b,0,5.35,.1,1.2,.12,1.2);B.part('cone',b,0,5.9,.1,.65,1.2,.65)}
  }else if(o.coils){
   for(let i=0;i<o.coils;i++){const r=.62-.05*i;sub(0,.6,-i*.8,q=>{q.part('round',i%2?a:b,0,0,0,r,r*.9,.62);if(!i){q.part('round',a,0,.35,.6,.6,.5,.75);for(const s of [-1,1])q.part('ball',e,s*.35,.6,1,.15,.15,.12);q.part('cone','#fff',0,.05,1.2,.08,.4,.08)}})}
   g.userData.coil=1
  }else if(o.blob){
   B.part('round',a,0,1,0,1.15,1,1.15);
   if(o.cap){B.part('cone',b,0,2.2,0,1.8,1.4,1.8);for(let i=0;i<5;i++)B.part('ball','#fff4dc',sin(i*1.26)*1,2.2,cos(i*1.26)*1,.2,.14,.2)}
   if(o.spikes)for(let i=0;i<18;i++){const u=i*2.4,h=1-i/10;const r=Math.sqrt(max(0,1-h*h));B.bar(b,[r*cos(u),1+h,r*sin(u)],[2*r*cos(u),1+2*h,2*r*sin(u)],.08)}
   for(const s of [-1,1])B.part('ball',e,s*.4,1.25,.95,.17,.24,.14);
   g.userData.hop=1
  }else if(o.bell){
   B.part('round',a,0,.5,0,1.3,.9,1.3);B.part('round',b,0,.2,0,1.05,.5,1.05);
   for(let i=0;i<7;i++)sub(sin(i*.9)*.8,0,cos(i*.9)*.8,q=>q.bar(i%2?a:b,[0,0,0],[0,-2.2,0],.07));
   g.userData.fly=o.fly
  }else if(o.orb){
   const m=new T.Mesh(new T.IcosahedronGeometry(.62,1),new T.MeshBasicMaterial({color:a}));g.add(m);
   const h=new T.Mesh(new T.IcosahedronGeometry(1.25,1),glow(b,.35));g.add(h);g.userData.fly=o.fly
  }else if(o.fin){
   B.tri([0,0,2],[0,5,-1],[0,0,-2],a);B.tri([.4,0,0],[0,5,-1],[0,0,-2],b);B.part('round',a,0,-1.4,0,1.7,1.6,5);
   B.tri([0,0,-6],[0,2.4,-7.6],[0,0,-7],b);
   for(const s of [-1,1])B.part('ball',o.c[2],s*1,-.5,3.7,.2,.2,.2)
  }else if(o.hump){
   const k=o.big?2:1;
   for(let i=0;i<o.hump;i++)sub(0,0,-i*7*k,q=>{const r=(2.4-.25*i)*k;q.part('round',i%2?a:b,0,0,0,r,r*1.5,r*1.6);q.part('cone',e,0,r*1.6,0,.3*k,1.8*k,.9*k)});
   sub(0,0,6*k,q=>{q.bar(a,[0,-3,-3],[0,7*k,0],1.5*k);q.part('round',a,0,8.5*k,1.4*k,2*k,1.7*k,3*k);q.part('round',b,0,7.4*k,2.4*k,1.6*k,.7*k,2.6*k);
    for(const s of [-1,1]){q.part('ball',e,s*1.5*k,9.3*k,2.6*k,.5*k,.5*k,.4*k);q.part('cone',e,s*1.2*k,10.8*k,0,.4*k,2.4*k,.4*k);for(let j=0;j<4;j++)q.part('cone','#fff6e2',s*(1.2-.15*j)*k,7.7*k,(2.2+.7*j)*k,.17*k,.9*k,.17*k)}})
  }else if(o.arms){
   for(let i=0;i<o.arms;i++)sub(sin(i*tau/o.arms)*8,0,cos(i*tau/o.arms)*8,q=>{let p=[0,-3,0];for(let j=1;j<8;j++){const v=[1.6*sin(j*.7+i),j*2.3-3,1.6*cos(j*.7+i)*.6];q.bar(j%2?a:b,p,v,1.15-.12*j);q.part('ball',e,v[0]+.6,v[1],v[2],.3,.3,.3);p=v}});
   B.part('round',a,0,-1,0,5,4,5);for(const s of [-1,1])B.part('ball',e,s*2.4,2,3.4,.9,1.1,.6)
  }else if(o.whale){
   B.part('round',a,0,0,0,5,3.6,13);B.part('round',b,0,-1.4,2,4.4,2.6,10);sub(0,.4,-12,q=>{q.tri([0,0,0],[-6,1.4,-5],[0,.6,-3],a);q.tri([0,0,0],[6,1.4,-5],[0,.6,-3],a)});
   for(const s of [-1,1])B.part('ball','#111',s*4.4,.4,8,.35,.35,.35)
  }else if(o.maw){
   for(let i=0;i<5;i++){const r=26-i*5;const m=new T.Mesh(new T.RingGeometry(r-2.6,r,40,1,0,tau*.82),glow(i%2?e:'#6fd6ea',.35));m.rotation.x=-PI/2;m.position.y=.5-.1*i;g.add(m);moving.push(m)}
   const d=new T.Mesh(new T.CircleGeometry(8,30),new T.MeshBasicMaterial({color:b}));d.rotation.x=-PI/2;d.position.y=.35;g.add(d);g.userData.spin=1
  }
  if(B.p.length){const m=B.finish();g.add(m);g.userData.body=m}
  return {group:g,moving,o}
 }
 class Dyed extends Batch{part(f,c,...a){super.part(f,Dyed.map(c),...a)}tri(a,b,c,s){super.tri(a,b,c,typeof s==='string'?Dyed.map(s):s)}}
 const fleets={
  // Hull, bands, sail, seal: every flag its own cloth.
  company:{'#fff1c7':'#e9eef0','#f32c23':'#5a7f86','#1d4265':'#dfe5e4','#197d85':'#8fa9ab','#a1502e':'#c9cfcc','#6a3026':'#7d8f92','#ffbe3f':'#c7d2d2','#fff2a3':'#fbffff'},
  raider:{'#fff1c7':'#3a2f3c','#f32c23':'#e0752c','#1d4265':'#5b2733','#197d85':'#7a3340','#a1502e':'#4a3229','#ffbe3f':'#d8b06a'},
  ghost:{'#fff1c7':'#8fb7b2','#f32c23':'#3f6a6c','#1d4265':'#38545a','#197d85':'#5d8a88','#a1502e':'#4c6462','#6a3026':'#33474a','#ffbe3f':'#a5d8c8','#ce8044':'#5b7a76','#b96935':'#4c6865'},
  trader:{'#fff1c7':'#f6d79a','#f32c23':'#2f8a5a','#1d4265':'#8a4a2c','#197d85':'#c98a3a'},
  crown:{'#fff1c7':'#7a2036','#f32c23':'#ffd257','#1d4265':'#2a1d3a','#197d85':'#a83246'}
 };
 function buildShip(flag){
  Dyed.map=c=>fleets[flag]?.[c]||c;return {group:ship(Dyed,{Group:T.Group}),ship:true}
 }
 const cutlass=(()=>{const B=new Batch();B.part('box','#dfe9f2',0,0,1.7,.09,.34,3);B.part('cone','#dfe9f2',0,.1,3.3,.05,.7,.17);B.part('box','#ffc64f',0,0,.15,.6,.5,.14);B.part('cylinder','#6a3026',0,0,-.3,.12,.12,.8);return B})();
 const blade=()=>{const m=cutlass.finish();m.castShadow=false;return m};
 function buildPerson(o){
  const L=o.look||{},b=L.home||{id:3,culture:'colonial',tradition:'',biome:''},i=L.seed??7;
  let g;
  try{g=b.alien&&!L.body&&!L.coat?alienResident(ActorBatch,i%7,b,'balanced'):resident(ActorBatch,i,b,L.body||'human',L.coat?{coat:L.coat,hair:L.hair||'#33262c',style:L.style??i}:null,L.job?{kind:L.job,x:i*3,z:i}:{kind:'town',x:i*3,z:i},'balanced')}
  catch(err){console.warn('person',err);g=resident(ActorBatch,1,b,'human',null,{kind:'town',x:0,z:0},'lite')}
  const wrap=new T.Group();wrap.add(g);
  if(L.armed){const s=blade();s.position.set(1.15,2.9,.4);s.rotation.x=-.5;wrap.add(s);wrap.userData.sword=s}
  return {group:wrap,person:g}
 }
 function make(o){
  if(o.kind==='person')return buildPerson(o);
  if(o.kind==='ship')return buildShip(o.tint);
  if(o.kind==='beam'){
   const m=new T.Mesh(new T.CylinderGeometry(1.5,2.2,90,14,1,true),glow(o.tint||'#ffe08a',.3));m.position.y=45;
   const r=new T.Mesh(new T.RingGeometry(3.2,4,30),glow(o.tint||'#ffe08a',.8));r.rotation.x=-PI/2;r.position.y=.35;
   const g=new T.Group();g.add(m,r);return {group:g,beam:m,ring:r}
  }
  if(o.kind==='mark'){
   const r=new T.Mesh(new T.RingGeometry(.86,1,34),new T.MeshBasicMaterial({color:o.tint||'#ff4a30',transparent:true,opacity:.9,depthWrite:false,depthTest:false,side:T.DoubleSide,fog:false}));
   const d=new T.Mesh(new T.CircleGeometry(1,34),new T.MeshBasicMaterial({color:o.tint||'#ff4a30',transparent:true,opacity:.26,depthWrite:false,depthTest:false,side:T.DoubleSide,fog:false}));
   r.rotation.x=d.rotation.x=-PI/2;r.position.y=d.position.y=.4;const g=new T.Group();g.add(r,d);g.renderOrder=3;r.renderOrder=d.renderOrder=3;return {group:g,mark:d}
  }
  if(o.kind==='cone'){
   const m=new T.Mesh(new T.CircleGeometry(1,20,PI/2-(o.arc||.5),(o.arc||.5)*2),new T.MeshBasicMaterial({color:o.tint||'#ffd24a',transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide,fog:false}));
   m.rotation.x=-PI/2;m.rotation.z=PI;m.position.y=.5;const g=new T.Group(),k=new T.Group();m.scale.y=-1;k.add(m);g.add(k);return {group:g}
  }
  if(o.kind==='line'){
   const m=new T.Mesh(new T.CylinderGeometry(.2,.2,1,6),new T.MeshBasicMaterial({color:o.tint||'#ffe08a'}));const g=new T.Group();g.add(m);return {group:g,line:m}
  }
  if(props[o.kind])return buildProp(o.kind,o.tint,o.tint2);
  if(beasts[o.kind])return buildBeast(o.kind,o.tint,o.tint2,o.eye);
  console.warn('Unknown actor',o.kind);return buildProp('crate')
 }
 function drop(a){group.remove(a.group);a.group.traverse(m=>{if(m.isMesh){m.geometry.dispose()}})}
 const height=(x,z)=>groundAt(islandAt(x,z),x,z);
 let below=null;
 function sync(list,t,at){
  const used=new Set();
  for(const o of list){
   used.add(o.id);
   let a=live.get(o.id);
   const key=o.kind+(o.tint||'')+(o.look?.seed??'')+(o.look?.coat||'');
   if(a&&a.key!==key){drop(a);live.delete(o.id);a=null}
   if(!a){a=make(o);a.key=key;live.set(o.id,a);group.add(a.group);a.seen=t}
   const g=a.group,s=(o.size||1)*(o.grow??1),wind=o.wind||0,move=o.move||0;
   const base=o.y!=null?o.y:below?0:max(0,(at||height)(o.x,o.z));
   let y=base+(o.lift||0);
   const u=t+(o.id.length*1.7+o.x*.01);
   if(a.ship)y+=.4*sin(u*1.4);
   if(a.group.userData.fly)y+=a.group.userData.fly*s+.5*sin(u*2.2)-wind*1.4*s;
   if(g.userData.drift)y+=.25+.2*sin(u*1.7);
   if(g.userData.hop)y+=move*abs(sin(u*6))*1.2*s;
   if(o.sink)y-=o.sink;
   g.position.set(o.x,y,o.z);
   g.rotation.set(o.tilt||0,o.rot||0,a.ship?.05*sin(u):o.roll||0,'YXZ');
   g.scale.set(s*(1+.25*(o.hurt||0)),s*(1-.22*(o.hurt||0)+wind*.1),s*(1+.25*(o.hurt||0)));
   g.visible=!o.hidden;
   if(a.person){
    const d=a.person.userData;
    if(d.move)d.move(u,u*8,move*.48);
    if(d.gesture)d.gesture.value=wind?1.6+wind:o.talk?.7+.5*sin(t*4):.3;
    if(d.blink)d.blink.value=max(0,.95-abs((u%4)-2)*11);
    const w=g.userData.sword;if(w){w.rotation.x=-.5-wind*1.5+(o.swing||0)*2.1;w.rotation.y=(o.swing||0)*.8}
   }
   if(a.beam){a.beam.material.opacity=.2+.1*sin(t*3);a.ring.scale.setScalar(1+.2*sin(t*3));a.beam.visible=!below}
   if(a.mark){g.scale.set(o.size,1,o.size);a.mark.scale.setScalar(max(.02,o.fill||0))}
   if(o.kind==='cone')g.scale.set(o.size,1,o.size);
   if(a.line){
    const p=vec(o.x,y,o.z),q=vec(o.x2,(o.y2??max(0,height(o.x2,o.z2)))+(o.lift||0),o.z2),v=q.clone().sub(p),l=v.length();
    g.rotation.set(0,0,0);g.scale.set(1,1,1);a.line.position.copy(v).multiplyScalar(.5);a.line.scale.set(o.size||1,l,o.size||1);a.line.quaternion.setFromUnitVectors(vec(0,1,0),v.normalize())
   }
   const m=a.moving;
   if(m){
    const d=g.userData;
    if(d.coil)m.forEach((c,i)=>{c.position.x=.55*sin(u*5-i*.9)*(.3+move);c.position.y=.6+(i===0?wind*1.8:i===1?wind*1:0)});
    else if(a.o.hump)m.forEach((c,i)=>{if(i<m.length-1)c.position.y=(a.o.big?1.4:.7)*(1.4*sin(u*2-i*1.1)-1.2);else{c.position.y=-1+1.2*sin(u*1.6)+wind*3;c.rotation.x=wind*.5}});
    else if(a.o.arms)m.forEach((c,i)=>{c.rotation.x=.25*sin(u*1.5+i)+wind*.3;c.rotation.z=.25*cos(u*1.3+i*2)});
    else if(d.spin)m.forEach((c,i)=>{c.rotation.z=-t*(1+.5*i)});
    else if(a.o.wings)m.forEach((c,i)=>{c.rotation.z=(i%2?1:-1)*(.2+.65*sin(u*(a.o.wings>2.5?7:13))-wind*.4)});
    else if(a.o.golem)m.forEach((c,i)=>{const arm=i%2===0,s=i<2?1:-1;c.rotation.x=arm?-wind*2.4+move*.6*sin(u*6)*s:move*.7*sin(u*6)*-s});
    else if(a.o.whale)m.forEach(c=>{c.rotation.x=.3*sin(u*1.4)});
    else if(a.o.ghost)m.forEach((c,i)=>{c.rotation.x=i<2?-.35-wind*1.5+.2*sin(u*2+i):.3*sin(u*2.6+i)});
    else if(a.o.bell)m.forEach((c,i)=>{c.rotation.x=.3*sin(u*2+i)});
    else m.forEach((c,i)=>{c.rotation.x=move*.75*sin(u*9+i*PI*(i%2?1:.5)+(i>=m.length/2?PI:0))-(a.o.claws&&i>=m.length-2?wind*.9:0)})
   }
   if(o.fade!=null&&o.fade<1)g.visible=g.visible&&(o.fade>.05);
   if(o.dead)g.rotation.z=min(1.5,o.dead*3)
  }
  for(const [id,a] of live)if(!used.has(id)){drop(a);live.delete(id)}
 }
 // ---- Sparks, splashes, slashes.
 const N=260,pos=new Float32Array(N*3),col=new Float32Array(N*3),bits=[];
 for(let i=0;i<N;i++){pos[i*3+1]=-9999;bits.push({life:0,v:vec()})}
 const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pos,3));pg.setAttribute('color',new T.BufferAttribute(col,3));
 const pm=new T.Points(pg,new T.PointsMaterial({size:.8,vertexColors:true,transparent:true,opacity:.95,depthWrite:false}));pm.frustumCulled=false;scene.add(pm);
 let head=0,pt=0;const cc=new T.Color();
 function burst(x,y,z,n,color,speed=9,up=8,life=.7){
  cc.set(color);
  for(let i=0;i<n;i++){
   const k=head=(head+1)%N,b=bits[k],a=Math.random()*tau,s=speed*(.3+Math.random()*.8);
   b.life=life*(.6+Math.random()*.6);b.v.set(cos(a)*s,up*(.3+Math.random()),sin(a)*s);
   pos[k*3]=x;pos[k*3+1]=y;pos[k*3+2]=z;col[k*3]=cc.r;col[k*3+1]=cc.g;col[k*3+2]=cc.b
  }
 }
 const arcs=[];
 function slash(x,z,rot,color='#eaffff',size=1,lift=3){
  const m=new T.Mesh(new T.RingGeometry(3.4*size,6.4*size,22,1,PI/2-1.05,2.1),glow(color,.75));
  m.rotation.set(-PI/2,0,0);const g=new T.Group();m.scale.y=-1;m.rotation.z=PI;g.add(m);g.rotation.set(.12,rot,.25*(Math.random()-.5),'YXZ');
  g.position.set(x,(below?0:height(x,z))+lift,z);group.add(g);arcs.push({g,m,t:.2})
 }
 const heroBlade=blade();heroBlade.visible=false;heroBlade.scale.setScalar(1.05);
 // The skinned captain holds it in the hand bone; the carved one on the body.
 // A newly dressed captain is a new figure, and gets the blade back.
 let bones,held;
 function arm(){if(held===hero.group)return;held=hero.group;bones=held.userData.bones;(bones?.['hand+']||held).add(heroBlade);if(bones?.['hand+'])heroBlade.position.set(.03,-.2,.1)}
 function sword(show,swing){
  arm();
  heroBlade.visible=show;if(!show)return;
  const k=max(0,min(1,swing)),up=sin(k*PI);
  if(bones?.['hand+']){
   heroBlade.rotation.set(k?-.1:.75,0,0);
   if(k){bones['upper+'].rotation.set(-1.5-.5*up,.9-2.3*k,.25,'YXZ');bones['forearm+'].rotation.set(-.25*(1-k),0,0);bones.chest.rotation.y+=.5-k}
  }else{heroBlade.position.set(1.05-1.7*k,2.95+.6*up,.45+.9*up);heroBlade.rotation.set(k?.1:-.62,k?1.5-3*k:.12,0,'YXZ')}
 }
 function tick(t){
  const dt=min(.05,max(0,t-pt));pt=t;
  for(let i=0;i<N;i++){const b=bits[i];if(b.life<=0)continue;b.life-=dt;if(b.life<=0){pos[i*3+1]=-9999;continue}
   b.v.y-=22*dt;pos[i*3]+=b.v.x*dt;pos[i*3+1]+=b.v.y*dt;pos[i*3+2]+=b.v.z*dt}
  pg.attributes.position.needsUpdate=true;pg.attributes.color.needsUpdate=true;
  for(let i=arcs.length;i--;){const a=arcs[i];a.t-=dt;a.m.material.opacity=max(0,a.t*3.6);if(a.t<=0){group.remove(a.g);a.m.geometry.dispose();a.m.material.dispose();arcs.splice(i,1)}}
 }
 // ---- Below: caves, holds, crypts. A grid of cells, drawn alone while you're inside.
 const looks={
  cave:['#4b4a58','#6a6474','#3a3947','#ffb35c'],mine:['#5b4a40','#7a5f4a','#3f342f','#ffc26a'],crypt:['#57586a','#72748a','#3c3d4e','#8fc7ff'],
  hold:['#5b3b28','#7d5233','#3c281e','#ffcf86'],temple:['#8a744e','#b0925c','#5e4f38','#ffe08a'],ice:['#7fb4cf','#c1e6f3','#5d8fae','#dffaff'],
  root:['#4a5a3a','#6d7a45','#33412c','#c9ff8a'],lava:['#4a3034','#6a3d38','#2d1f26','#ff7a3a'],library:['#6a4530','#8d5f3d','#45302a','#ffd9a0'],
  reef:['#3b6f7c','#5fa3a0','#28505e','#8affea'],slack:['#8d949c','#b4bbc1','#6c737c','#e8f4ff'],dream:['#6a4f8c','#9a74bd','#46356b','#ffc0f5']
 };
 function enter(map,theme,cell){
  leave();
  const [wall,wall2,floor,lampc]=looks[theme]||looks.cave,B=new Batch(),g=new T.Group();
  const solid=(i,j)=>(map[j]?.[i]??'#')==='#';
  for(let j=-1;j<=map.length;j++)for(let i=-1;i<=map[0].length;i++){
   const x=i*cell,z=j*cell;
   if(solid(i,j)){
    let near=false;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(!solid(i+a,j+b))near=true;
    if(!near)continue;
    const h=(theme==='hold'||theme==='library'||theme==='temple'?7:6+2.6*abs(sin(i*3.1+j*5.7)));
    B.part('box',(i+j)%2?wall:wall2,x,h/2,z,cell,h,cell);
    if(theme!=='hold'&&theme!=='library'&&theme!=='temple')B.part('cliff',(i*3+j)%2?wall2:wall,x,h*.45,z,cell*.68,h*.95,cell*.68,i+j);
    if(theme==='library')for(let k=0;k<3;k++)B.part('box',['#b0413e','#3d6d8c','#d9a441','#4f8a5c'][abs(i+j+k)%4],x,1.4+k*2.1,z,cell*1.02,1.5,cell*1.02)
   }else{
    B.part('box',(i+j)%2?floor:wall,x,-.5,z,cell,1,cell);
    if((i*7+j*13)%5===0&&theme!=='hold'&&theme!=='library')B.part('cone',wall2,x+cell*.3,.8,z+cell*.3,.8,1.8,.8)
   }
  }
  g.add(B.finish());
  const lamps=[];
  for(let j=0;j<map.length;j++)for(let i=0;i<map[0].length;i++)if(map[j][i]==='*'){
   const o=buildProp('lamp',lampc).group;o.position.set(i*cell,0,j*cell);g.add(o);
   if(lamps.length<5){const l=new T.PointLight(lampc,420,70,1.6);l.position.set(i*cell,5.6,j*cell);g.add(l);lamps.push(l)}
  }
  scene.add(g);
  below={g,lamps,theme,color:new T.Color(looks[theme]?.[2]||'#22222c').multiplyScalar(.35),lampc}
 }
 function leave(){if(!below)return;scene.remove(below.g);below.g.traverse(m=>{if(m.isMesh)m.geometry.dispose()});below=null}
 return {sync,tick,burst,slash,sword,enter,leave,height,get below(){return below},group,points:pm,kinds}
}
