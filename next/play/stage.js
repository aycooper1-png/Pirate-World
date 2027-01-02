import {drawVisitorDeck,drawVisitorRig} from './visitor-deck.js';
import {buildPatchwake} from './patchwake-interior-art.mjs';
import {buildCrownhold} from './crownhold-interior-art.mjs';
import {buildNeedlefin} from './needlefin-interior-art.mjs';
import {buildHearthbell} from './hearthbell-interior-art.mjs';
import {buildBluecant} from './bluecant-interior-art.mjs';
// Visited ships you walk in one piece, each with her own builder.
const WALKED={patchwake:buildPatchwake,crownhold:buildCrownhold,needlefin:buildNeedlefin,hearthbell:buildHearthbell,bluecant:buildBluecant};
import {vesselProfile} from './fleet-layout.js';
import {fleetModel,fishingRig,fishingCuddyDetail} from './fleet-model.js';
import {combatBlade,combatBlades,weaponHoldPose,guardBlade,cutlassReaction,opponentCutlassPose} from '../combat-pose.js';
import {weaponProfile} from '../weapon-data.js';
// The actors, props and effects of the adventure. The logic (plain scripts in
// this folder) describes what is on stage as a list; this file draws it.
// An entry: {id, kind, x, z, lift, rot, size, tint, tint2, move, wind, hurt, fade, look}
import * as T from 'three';
import {resident} from '../waterfront.js';
import {ship} from '../voyager.js';
import {alienResident} from '../envoys.js';
import {beasts,beastMaker} from './beasts.js';
import {holdDetail} from './hold-detail.js';
import {keelArt} from './keel-art.js';
import {isSpell,spellArt} from './spell-art.mjs';
import {squidSharkArt} from './squidshark-art.mjs';
import {deepOneArt,deepHeadArt} from './deepone-art.mjs';
import {finnedDragonArt,dragonCoilArt} from './finned-dragon-art.mjs';
import {coilingSerpentArt} from './coiling-serpent-art.js';
import {giantSquidArt} from './giant-squid-art.js';
import {dressModel} from './models.mjs';
import {rimeBody} from './rime-art.js';
import {makeRimeCapture} from './rimeward-capture.mjs';
import {cloudBird} from './cloudkeel-art.js';
import {makeBird,poseBird} from './whole-beast.mjs';
import {makeStooped,poseStooped,stooped} from './stooped-art.mjs';
import * as stoopedRules from './stooped-placement.mjs';
globalThis.pirateStooped=stoopedRules;
import * as unlitRules from './unlit-rules.mjs';
import {makeUnlit,poseUnlit,makeLamp} from './unlit-art.mjs';
globalThis.pirateUnlit=unlitRules;
import * as brackenRules from './bracken-rules.mjs';
import {dispose as letGo} from '../painted-cast/captain.js';
import {dress,leave,letBack,store,dressPieces,unpack as sculptUnpack} from './sculpted.mjs';
// Which creatures in pieces have a body from Blender (sculpt/b-…).
const HERD=new Set('archcrab bat beetle bellreef boar brass bride bull cap cat cliffcrow crab crow driftwood drowned dunesail dusthound eel fin glassmoth golem hound ice leviathan lizard mossman moth puppet rat rimehorn scarecrow shade skipper slack slime snake spider sporecap stag threadwing tidebeetle urchin wasp whale worm'.split(' '));
globalThis.pirateSculpt={store,unpack:sculptUnpack,letGo,herd:[...HERD]};
// The body from Blender, as soon as it has come.
const sculpt=(s,name,group,real)=>{dress(s,name,!real).then(ok=>{group.userData.sculpted=ok})};
import {makeBracken,poseBracken,makeRoot} from './bracken-art.mjs';
globalThis.pirateBracken=brackenRules;
import * as hollowRules from './hollow-rules.mjs';
import {makeHollow,poseHollow} from './hollow-art.mjs';
globalThis.pirateHollow=hollowRules;
import * as haganRules from './hagan-study.mjs';
import {makeHagan,haganSkewer} from './hagan-art.mjs';
globalThis.pirateHagan=haganRules;
import * as magnusRules from './magnus-duel-rules.mjs';
import {makeMagnus} from './magnus-art.mjs';
import {makeOsric,makeThrone,makeWinterSpear,makeCourtier,makeIdris} from './kept-old-ones-art.mjs';
import {makeStatic,makeStillThing,makePlumb,makeTrueline,makeConstant,makeOldArrow,makeFenn,makeNameSmoke,makeNamePaper} from './kept-taxis-art.mjs';
const KEPT={static:makeStatic,plumb:makePlumb,constant:makeConstant,fenn:makeFenn},KEPT_THING={stillthing:o=>makeStillThing(o.what),trueline:makeTrueline,oldarrow:makeOldArrow,namesmoke:o=>makeNameSmoke(o.text),namepaper:makeNamePaper};
globalThis.pirateMagnus=magnusRules;
import {folkMove} from '../folk-moves.js';
import {rollBeast} from './beast-performance.js';
import {REAL} from '../realism.js';
import {bulwarkArt} from './bulwark-art.js';
import {lanternTrailArt} from './lanternstag-art.js';
import {driftgrainArt} from './driftgrain-art.js';
import {watchPose,watchProp} from './watch-art.js';
import {haleRestPose} from './hale-rest-art.js';
import {orderProp} from './order-art.js';
const {sin,cos,PI,abs,max,min,hypot}=Math,tau=PI*2;

// ---- Props. One line each: shape colour x y z w h d [turn]; T is the tint, U the second.
const props={
 brokenmast:'cylinder #6c4731 0 1.46 0 .78 2.92 .78;cone #ba9167 -.22 3.12 .12 .22 .76 .17;cone #af7d4c .26 3.11 -.10 .23 .72 .24;cylinder #d1b68a 0 .25 0 .94 .32 .94',
 'fallen-yard':'box #654331 0 .36 0 3.4 .42 .48;box #9a644f -.52 .18 .58 1.84 .07 1.3;box #c8ab88 .23 .31 -.12 .12 .13 1.15;box #ad885e -1.12 .31 -.12 .12 .13 1.15',
 fishcuddy:'box T 0 .87 0 3.2 1.74 2.9;box #6d4931 0 1.91 0 3.55 .30 3.2;box #3c5553 -1.61 1.18 0 .07 .68 1.1;box #3c5553 1.61 1.18 0 .07 .68 1.1;box #754b31 -.8 .82 1.46 1.04 1.32 .06',
 fishmast:'cylinder #765335 0 7.25 0 .38 14.5 .38;cylinder #d3ab6c 0 .36 0 .63 .72 .63;box T 0 11.0 0 .16 6.2 7.6;box #d4b985 0 14.1 0 .25 .17 8.1;box #765335 0 7.9 0 .28 .18 7.7',
 fishnet:'box #a68a60 0 .84 0 .13 1.68 2.2;box #8f6946 0 .84 -1.04 .18 1.68 .18;box #8f6946 0 .84 1.04 .18 1.68 .18;box T 0 1.58 0 .14 .1 2.18;box T 0 .4 0 .14 .1 2.18',
 fishhatch:'box #745332 0 .06 0 1.25 .12 1.15;box T 0 .14 0 1.2 .09 1.08;box #bda675 0 .20 .34 .35 .04 .10',
 fishberth:'box #6c4932 0 .42 0 1.65 .84 4.3;box #e0c9a3 0 .89 0 1.58 .22 4.12;box T 0 1.06 .35 1.55 .18 2.85;box #e7dac1 0 1.02 -1.54 1.43 .22 .72',
 fishbox:'box T 0 .54 0 1.45 1.08 1.8;box #604426 0 1.08 0 1.49 .15 1.84;box #bd9f6a 0 1.16 0 .17 .08 1.72',
 deckhatch:'box #754b31 0 .17 0 1.75 .34 1.55;box #b28b57 0 .36 0 1.6 .12 1.45;box #e3b86d 0 .44 .32 .52 .10 .13;box T 0 .40 -.56 1.55 .09 .10',
 fortgate:'box #39454d 0 14.9 0 28 .65 .70;box #39454d 0 7.2 0 28 .6 .7;box #39454d 0 .55 0 28 .65 .70;'+Array.from({length:14},(_,i)=>'box #43505b '+(-13+i*2)+' 7.6 0 .54 15.2 .54').join(';'),
 quaybar:'cylinder #39454d -10.4 1.7 0 1.1 3.4 1.1;cylinder #39454d 10.4 1.7 0 1.1 3.4 1.1;'+Array.from({length:10},(_,i)=>'box '+(i%2?'#2c4468':'#e7e8e2')+' '+(-9+i*2)+' 2.55 0 2.02 .5 .5').join(';')+';box #39454d 0 1.2 0 20 .22 .22',
 cellgate:'box #43505a 0 .52 0 5.98 .72 .56;box #43505a 0 6.99 0 5.98 .4 .56;'+Array.from({length:7},(_,i)=>'cylinder #32444b '+(-2.7+i*.9)+' 3.79 0 .112 6.54 .112').join(';'),
 deckmast:'cylinder #795139 0 5.9 0 .72 11.8 .72;cylinder #cfad79 0 1 0 .9 2 .9;cylinder #976b45 0 10 0 .27 10 .27;box T 0 9.75 0 10.3 .55 .85;box #a78862 0 9.8 0 10.9 .20 .25;cylinder #ccae7b 0 11.6 0 .88 .45 .88;box #456681 .95 12.25 0 1.65 .9 .09;box #edf0e4 .88 12.25 .06 1.0 .22 .05',
 deckwheel:'cylinder #8c5835 0 1.55 0 .27 3.1 .27;cylinder #b1814c 0 2.6 -.08 1.07 .27 1.07 1.57;ball T 0 2.6 .13 .39 .39 .39;box #65412a 0 2.6 .15 .23 2.15 .16;box #65412a 0 2.6 .15 2.15 .23 .16',
 deckcannon:'box #77523c 0 .43 0 1.65 .85 2.8;cylinder #4e3a2d -.82 .49 -.85 .43 .18 .43 1.57;cylinder #4e3a2d .82 .49 -.85 .43 .18 .43 1.57;cylinder #4e3a2d -.82 .49 .85 .43 .18 .43 1.57;cylinder #4e3a2d .82 .49 .85 .43 .18 .43 1.57;cylinder #343b43 0 1.17 .2 .54 3.4 .54 1.57;cylinder T 0 1.17 1.76 .65 .2 .65 1.57;cylinder #1d242d 0 1.17 1.9 .39 .08 .39 1.57',
 deckbarrels:'cylinder T -.65 .95 0 .7 1.9 .7;cylinder #46444a -.65 .46 0 .72 .14 .72;cylinder #46444a -.65 1.45 0 .72 .14 .72;cylinder T .72 1.15 0 .78 2.3 .78;cylinder #46444a .72 .50 0 .8 .15 .8;cylinder #46444a .72 1.8 0 .8 .15 .8;box #bb945d 0 2.34 0 .6 .11 .20',
 shipbunk:'box #5f402b 0 .48 0 2.25 .95 4.9;box #ddc8a7 0 1.08 0 2.05 .36 4.6;box T 0 1.32 .56 2.06 .27 3.36;box #f4e9cf 0 1.38 -1.55 1.8 .36 .85;box #94683f 0 1.15 -2.38 2.31 1.55 .16;box #94683f 0 .83 2.38 2.31 .95 .16',
 shipdesk:'box #8a5630 0 1.50 0 2.1 .20 1.6;box #8a5630 -.86 .68 -.62 .19 1.4 .19;box #8a5630 .86 .68 -.62 .19 1.4 .19;box #8a5630 -.86 .68 .62 .19 1.4 .19;box #8a5630 .86 .68 .62 .19 1.4 .19;box #eed6a0 0 1.64 0 1.2 .045 .95;box #704023 .74 1.73 -.36 .3 .14 .42',

 emberstray:'cylinder #2f232d 0 .22 0 .76 .44 .76;ball #4b2830 0 .82 0 .64 .63 .64;cone #ba471e 0 1.4 0 .58 1.25 .58;cone T 0 1.66 0 .42 1.38 .42;ball #ffdc91 0 1.36 0 .33 .49 .33;cylinder #bd7340 0 .44 0 .68 .14 .68',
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
 skylamp:'cylinder #ffb765 0 0 0 .55 .95 .55;cylinder #ffe3a0 0 .02 0 .42 .99 .42;cone #ff8a4a 0 .72 0 .56 .5 .56;cylinder #7b3a22 0 -.5 0 .3 .08 .3;box #ffb7c9 0 -.95 0 .1 .8 .03',
 carpkite:'ball T 0 0 .6 .75 .62 1.7;ball T 0 .1 -1.2 .48 .42 1.5;ball U 0 -.2 .6 .6 .44 1.4;ball #fff6da 0 .42 .2 .4 .3 .9;ball #ffd257 0 .5 -.8 .3 .22 .5;ball #ffffff .55 .2 1.7 .24 .24 .2;ball #ffffff -.55 .2 1.7 .24 .24 .2;ball #1c1a2a .64 .22 1.8 .12 .12 .12;ball #1c1a2a -.64 .22 1.8 .12 .12 .12;box U 1.35 -.05 .5 1.3 .05 .9 .4;box U -1.35 -.05 .5 1.3 .05 .9 -.4;box U .62 .5 -2.9 1.1 .06 1.5 .75;box U -.62 .5 -2.9 1.1 .06 1.5 -.75;box #ffd257 0 .85 -.2 .06 .7 1.1;cylinder #7b5733 0 -1.15 0 .045 2.1 .045 1.57;cylinder #e9dcc0 .6 -.7 0 .015 .95 .015;cylinder #e9dcc0 -.6 -.7 0 .015 .95 .015',
 paperbird:'box T .95 .25 0 1.9 .04 1.3 .26;box T -.95 .25 0 1.9 .04 1.3 -.26;box U 1.9 .5 -.1 .9 .04 .8 .1;box U -1.9 .5 -.1 .9 .04 .8 -.1;cone T 0 .05 1.3 .22 .2 1.1;box U 0 .2 -1 .35 .05 .9;box #c4182b 0 .31 .2 .34 .04 .34;cylinder #7b5733 0 -.75 0 .035 1.7 .035 1.57;cylinder #e9dcc0 .45 -.3 0 .012 .9 .012;cylinder #e9dcc0 -.45 -.3 0 .012 .9 .012',
 feast:'box #8d5a30 0 .62 0 1.5 .1 3.4;box #fff6e6 0 .69 0 1.56 .05 2.9;box T 0 .72 0 .4 .04 3;cylinder #fff3f6 .3 .9 1 .3 .3 .3;cylinder T .3 1.12 1 .2 .2 .2;ball #ff5a6a .3 1.27 1 .07 .07 .07;cylinder U -.4 .82 .6 .08 .2 .08;cylinder U .45 .82 -.9 .08 .2 .08;ball #8fc46a -.4 .82 -1.1 .16 .14 .16;cylinder #6a4025 .6 .3 1.4 .06 .6 .06;cylinder #6a4025 -.6 .3 1.4 .06 .6 .06;cylinder #6a4025 .6 .3 -1.4 .06 .6 .06;cylinder #6a4025 -.6 .3 -1.4 .06 .6 .06',
 surge:'ball #3fb6cf 0 .7 0 5 1.7 1.1;ball #62d3e2 -3.4 .5 .1 3 1.3 .9;ball #62d3e2 3.4 .5 .1 3 1.3 .9;ball T 0 2 .5 3.6 .45 .5;ball T -3.2 1.5 .5 2.2 .4 .45;ball T 3.2 1.5 .5 2.2 .4 .45;ball #ffffff -1.6 .4 1.3 1.6 .4 .5;ball #ffffff 1.9 .4 1.3 1.7 .4 .5',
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
 briar:'round #3f8a45 0 .8 0 1.7 1.1 1.5;round #5aa84f 1 .6 .5 1.1 .8 1;round #2f7340 -1 .7 -.3 1.2 .9 1.1;cylinder #2f6a3a .3 1.9 0 .08 1.9 .08;ball T .3 2.9 0 .34 .3 .34;ball T -.9 1.6 .3 .26 .24 .26;ball U 1.1 1.4 .8 .24 .22 .24;ball T .2 1.7 1 .24 .22 .24',
 blight:'cylinder #1d141a 0 1.1 0 .24 2.2 .24;cylinder #1d141a .5 1.9 .1 .12 1.3 .12 .7;cylinder #1d141a -.45 1.7 -.1 .12 1.2 .12 -.8;round #35101c 0 .2 0 1.5 .28 1.3;ball #a3203a .3 .5 .5 .2 .2 .2;ball #a3203a -.5 .45 .2 .15 .15 .15',
 bones:'cylinder #efe6d0 0 .3 0 .15 2 .15 1;round #efe6d0 .9 .5 .4 .5 .45 .55;box #17131f 1 .55 .85 .15 .15 .1;cylinder #efe6d0 -.6 .2 .5 .12 1.4 .12;box #efe6d0 -.4 .2 -.5 1.3 .15 .15 .6',
 rope:'cylinder T 0 .15 0 1.1 .22 1.1;cylinder #cfae72 0 .4 0 .95 .22 .95;cylinder T 0 .62 0 .8 .2 .8',
 tomb:'box #77737f 0 .8 0 2.4 1.6 4.4;box #8f8b98 0 1.75 0 2.7 .3 4.7;box T 0 1.95 0 .4 .1 3;box T 0 1.95 .8 1.4 .1 .3',
 rivetcase:'box #3b4d5b 0 .64 0 1.13 .96 .69;box #859da0 0 1.11 0 1.27 .18 .81;box #bc7345 0 .7 .4 .14 .76 .13',
 rivetpress:'box #45382c 0 .37 0 3.4 .74 2.4;cylinder #506676 0 1.02 0 .62 1.3 .62;box #6b6760 .93 1.8 0 2.62 .44 .59 .21;box #ab6c42 2.01 1.72 -.02 .5 .58 .81',
 rivetarms:'round #3e5265 -1.32 2.58 .03 .69 1.46 .72;round #3e5265 1.32 2.58 .03 .69 1.46 .72;box #8da1a6 -1.32 2.9 .44 .5 .24 .15;box #8da1a6 1.32 2.9 .44 .5 .24 .15;box #ab744a -1.32 2.21 .46 .44 .15 .13;box #ab744a 1.32 2.21 .46 .44 .15 .13',
 rivetcoat:'round #3f556a 0 3.62 .48 1.76 .96 .67;round #526d86 0 3.57 -.48 1.78 .84 .58;box #90a4ab 0 3.93 .52 1.69 .15 .56;box #687f91 0 3.45 .75 1.65 .22 .22;box #677c8c 0 3.16 .73 1.52 .22 .21;box #ac7c52 0 2.98 .69 1.49 .12 .24;ball #ddaa6c -.59 3.67 .84 .09 .09 .11;ball #ddaa6c .59 3.67 .84 .09 .09 .11',
 rivetshoulders:'round #728991 -1.13 4.49 -.03 .93 .32 .87;round #728991 1.13 4.49 -.03 .93 .32 .87;round #40566d -1.37 4.29 .03 .66 .26 .65;round #40566d 1.37 4.29 .03 .66 .26 .65;box #bd8856 -1.34 4.47 .42 .35 .22 .15;box #bd8856 1.34 4.47 .42 .35 .22 .15;round #72818b 0 2.55 .42 1.61 .68 .49;box #b78359 0 2.54 .69 1.36 .08 .1',
 cloudcase:'box #b7875e 0 .6 0 1.55 .72 1.04;box #64737a 0 1.02 0 1.6 .16 1.05;cone #dbccac -.12 1.43 .04 .3 .91 .16 .65',
 rimepin:'cylinder #203f63 0 .94 0 .21 1.7 .21;cone #b4effe 0 1.55 0 .48 .86 .48;box #cfebf1 0 .59 0 .75 .13 .22',
 rimecrate:'box #694a30 0 .53 0 2.6 .96 1.6;box #513d30 0 1.055 0 2.7 .13 1.69;box T 0 1.14 0 .2 .17 1.72;box T -.72 1.13 0 .14 .17 1.7;box #c1ad84 0 .72 .84 .72 .26 .1',
 rimeskid:'box #a2dbe4 0 .04 0 1.49 .055 2.1;box #3d7ca2 -.45 .08 -.12 .16 .035 1.63;box #e4fbff .27 .08 .24 .17 .035 1.27;box #5a9ab5 .11 .085 -.18 .13 .035 1.43 .45',
 shard:'cone T 0 1.6 0 .7 3.2 .7;cone U .8 .9 .3 .4 1.8 .4 .3;cone T -.7 .7 -.3 .35 1.4 .35',
 post:'cylinder #6a4427 0 1.6 0 .3 3.2 .3;cylinder T 0 2.6 0 .36 .3 .36',
 knot:'round T 0 3 0 1.1 .7 1.1;cylinder U 0 1.4 0 .3 2.9 .3;cylinder T .9 3.4 0 .25 1.8 .25 .5;cylinder T -.9 2.6 0 .25 1.8 .25 .5',
 bridge:'box #9a6b3f 0 .3 0 4 .3 9;cylinder #6a4427 1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 1.9 1.4 -4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 -4 .15 2.4 .15',
 gum:'round T 0 .5 0 .85 .7 .85;ball U .3 .95 .25 .2 .16 .2',
 ball:'round #22242e 0 0 0 .7 .7 .7',bolt:'cone T 0 0 0 .22 1.2 .22',spit:'ball T 0 0 0 .5 .5 .5;ball U .2 .2 .2 .28 .28 .28',
 crateSea:'box #a9713f 0 .4 0 2.4 1.6 2.4;box #6f4426 0 1.2 0 2.6 .2 2.6;box T 0 .7 1.25 .8 .8 .1',
 bottle:'cylinder #7fd6a8 0 .6 0 .4 1 .4;cylinder #7fd6a8 0 1.3 0 .17 .5 .17;ball #7b5733 0 1.6 0 .18 .18 .18;box #fff6df 0 .6 .3 .3 .6 .2',
 spire:'cone #5f7f92 0 4 0 3.4 12 3.4;cone #86a9b8 1.8 2 1.2 1.8 7 1.8;cone #4b6677 -1.9 1.5 -.8 1.7 6 1.7',
 berg:'cliff #cfeefa 0 3 0 6 9 5;ball #f3fcff 1 8 0 4 3 4;ball #a7d8ea -3 1 2 3 4 3',
 mine:'round #353846 0 .6 0 1.5 1.5 1.5;cone T 0 2.3 0 .3 .8 .3;cone T 1.7 .8 0 .3 .5 .3;cone T -1.7 .8 0 .3 .5 .3'
};
export const kinds=[...Object.keys(props),...Object.keys(beasts)];

export function stage(scene,ActorBatch,Batch,groundAt,islandAt,hero){
 const glow=(color,opacity)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false});
 const vec=(...a)=>new T.Vector3(...a);
 const live=new Map(),group=new T.Group();scene.add(group);
 let cloudPose;
 let streetLampMaterial=null;
 // A quarter turn about its own axis means nothing for a cylinder: in the list 1.57 lays it along z (gun barrels, wheels).
 const lying=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),PI/2);
 function buildProp(kind,tint='#ffd257',tint2='#ff7a4a'){
  if(kind==='fishmast')return {group:fishingRig(Batch,T,tint)};
  const B=new Batch();
  for(const line of props[kind].split(';')){
   const [s,c,...n]=line.trim().split(/\s+/),v=n.map(Number);
   B.part(s,c==='T'?tint:c==='U'?tint2:c.length===4?'#'+[...c.slice(1)].map(h=>h+h).join(''):c,v[0],v[1],v[2],v[3],v[4],v[5],s==='cylinder'&&v[6]===1.57?lying:v[6]||0)
  }
  const g=new T.Group(),mesh=B.finish();
  if(kind==='lamp'||kind==='skylamp'){
   if(!streetLampMaterial)streetLampMaterial=mesh.material.clone();
   mesh.material=streetLampMaterial;
  }
  g.add(mesh);return {group:g}
 }
 const buildBeast=beastMaker(ActorBatch,glow);
 globalThis.pirateSculpt.beast=buildBeast;globalThis.pirateSculpt.kinds=Object.keys(beasts);// for tools/blender/take-beasts.cjs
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
  const vessel=fleetModel(Batch,T,flag);if(vessel)return {group:vessel,ship:true};Dyed.map=c=>fleets[flag]?.[c]||c;return {group:ship(Dyed,{Group:T.Group}),ship:true}
 }
 const cutlass=(()=>{const B=new Batch();B.part('box','#dfe9f2',0,0,1.7,.09,.34,3);B.part('cone','#dfe9f2',0,.1,3.3,.05,.7,.17);B.part('box','#ffc64f',0,0,.15,.6,.5,.14);B.part('cylinder','#6a3026',0,0,-.3,.12,.12,.8);return B})();
 const blade=()=>{const m=cutlass.finish();m.castShadow=false;return m};
 // Two original short leaf-point blades with brass knuckles; the greatblade
 // is a broad forged slab with a longer two-handed hilt and a diamond fuller.
 const twins=(()=>{const B=new Batch();B.part('box','#93cbda',0,0,1.53,.11,.38,2.7);B.part('cone','#bde9ed',0,.04,3.15,.07,.55,.29);B.part('box','#e3ae52',0,0,.13,.52,.52,.19);B.part('cylinder','#392e42',0,0,-.28,.12,.12,.75);B.part('round','#d9a246',0,0,-.64,.16,.16,.16);return B})();
 const great=(()=>{const B=new Batch();B.part('box','#b7c8ca',0,0,1.50,.15,.60,2.86);B.part('box','#6b909b',-.08,0,1.47,.021,.15,2.65);B.part('box','#e8e9d7',.08,0,1.47,.023,.15,2.65);B.part('cone','#dce3dc',0,.03,3.12,.10,.65,.44);B.part('box','#d9b269',0,0,.06,.67,.87,.19);B.part('cylinder','#352b32',0,0,-.40,.16,.16,1.03);B.part('round','#d9b269',0,0,-.91,.21,.22,.21);return B})();
 function weaponMesh(id){const g=(id==='greatblade'?great:id==='twins'?twins:cutlass).finish();g.castShadow=false;const scale=weaponProfile(id).scale;g.scale.set(scale[0]*1.05,scale[1]*1.05,scale[2]);g.visible=false;return g}

 function buildPerson(o){
  const L=o.look||{},b=L.home||{id:3,culture:'colonial',tradition:'',biome:''},i=L.seed??7;
  let g;
  try{g=b.alien&&!L.body&&!L.coat?alienResident(ActorBatch,i%7,b,'balanced'):resident(ActorBatch,i,b,L.body||'human',L.coat?{coat:L.coat,hair:L.hair||'#33262c',style:L.style??i,marine:L.marine,marineRank:L.marineRank}:null,L.job?{kind:L.job,x:i*3,z:i}:{kind:'town',x:i*3,z:i},'balanced')}
  catch(err){console.warn('person',err);g=resident(ActorBatch,1,b,'human',null,{kind:'town',x:0,z:0},'lite')}
  const wrap=new T.Group();wrap.add(g);
  if(L.armed){const s=blade();s.position.set(1.15,2.9,.4);s.rotation.x=-.5;wrap.add(s);wrap.userData.sword=s}
  return {group:wrap,person:g}
 }
 function make(o){
  if(o.kind==='marine-order-board'||o.kind==='marine-order-parcel')return orderProp(o.kind,Batch);
  if(o.kind==='watch-strongbox'||o.kind==='watch-lantern')return watchProp(o.kind,Batch);
  if(o.kind==='bulwark-slab'||o.kind==='bulwark-token')return bulwarkArt(o);
  if(o.kind==='stag-tine'||o.kind==='stag-lamp')return lanternTrailArt(o.kind);
  if(o.kind?.startsWith('driftgrain-'))return driftgrainArt(o.kind,o.mode);
  if(o.kind==='highreachring'){
   const group=new T.Group();
   const metal=new T.MeshStandardMaterial({color:o.tint||'#cd985c',metalness:.52,roughness:.5});
   const ring=new T.Mesh(new T.TorusGeometry(.74,.115,8,24),metal);
   group.add(ring);
   for(let i=0;i<3;i++){
    const a=(i+1)*Math.PI/2,notch=new T.Mesh(new T.BoxGeometry(.21,.37,.18),metal);
    notch.position.set(Math.cos(a)*.65,Math.sin(a)*.65,0);notch.rotation.z=a-Math.PI/2;group.add(notch);
   }
   return {group}
  }
  if(o.kind?.startsWith('keel-'))return keelArt(o.kind);
  if(o.kind==='cloudbird'){const bird=makeBird(!REAL),group=new T.Group();sculpt(bird,'wholealbatross',group,REAL);bird.root.scale.setScalar(1/2.08);group.add(bird.root);return {group,cloudBird:(t,o,pose,ground)=>{poseBird(bird,t,!!o.airborne,pose);if(pose?.kind==='roll')rollBeast(group,pose,ground)},pad:()=>leave(bird)}}
  if(o.kind==='cloudwings')return cloudBird(Batch,true);
  if(o.kind==='rimebody')return rimeBody();
  if(o.kind==='person')return buildPerson(o);
  if(o.kind==='looseblade'){const g=new T.Group();g.add(blade());return {group:g}};
  if(o.kind==='ship')return buildShip(o.tint);
  if(o.kind==='beam'){
   const m=new T.Mesh(new T.CylinderGeometry(1.5,2.2,90,14,1,true),glow(o.tint||'#ffe08a',.3));m.position.y=45;
   const r=new T.Mesh(new T.RingGeometry(3.2,4,30),glow(o.tint||'#ffe08a',.8));r.rotation.x=-PI/2;r.position.y=.35;
   const g=new T.Group();g.add(m,r);return {group:g,beam:m,ring:r}
  }
  if(o.kind==='emberbody'){
   // A full fiery silhouette: visible limbs and face in an animated body
   // of incandescent gas, with an outer crown of red-orange tongues.
   const g=new T.Group(),upper=new T.Group(),lower=new T.Group();g.add(upper,lower);
   const solid=(color)=>new T.MeshBasicMaterial({color});
   const burnt=solid('#e84619'),orange=solid('#ff8f2c'),gold=solid('#ffdc77'),cream=solid('#fff0b4'),eye=solid('#482224');
   const part=(parent,geo,mat,p,scale=[1,1,1])=>{const m=new T.Mesh(geo,mat);m.position.set(...p);m.scale.set(...scale);parent.add(m);return m};
   const orb=()=>new T.SphereGeometry(1,16,11);
   part(upper,orb(),burnt,[0,3.45,0],[1.01,1.52,.7]);
   part(upper,orb(),orange,[0,3.60,.03],[.91,1.43,.77]);
   // A golden core can be read from the usual rear chase camera as well as in front.
   for(const z of [-1,1]){part(upper,orb(),gold,[0,3.72,z*.43],[.67,1.08,.41]);part(upper,orb(),cream,[0,3.8,z*.72],[.27,.77,.12])}
   part(upper,orb(),orange,[0,5.12,0],[.73,.78,.62]);
   part(upper,orb(),gold,[0,5.23,.24],[.59,.57,.43]);
   const arms=[],legs=[];
   for(const side of [-1,1]){
    part(upper,orb(),eye,[side*.23,5.32,.65],[.105,.13,.065]);
    const arm=new T.Group();arm.position.set(side*.85,3.93,0);upper.add(arm);arms.push(arm);
    const a=part(arm,orb(),burnt,[side*.30,-.48,0],[.36,.88,.36]);a.rotation.z=side*.32;
    part(arm,orb(),orange,[side*.52,-1.16,.10],[.34,.73,.33]);part(arm,orb(),gold,[side*.58,-1.63,.22],[.33,.38,.32]);
    const leg=new T.Group();leg.position.set(side*.41,2.25,0);lower.add(leg);legs.push(leg);
    part(leg,orb(),burnt,[0,-.75,0],[.43,1.04,.43]);part(leg,orb(),orange,[0,-1.16,.10],[.35,.88,.36]);
    part(leg,orb(),gold,[0,-1.8,.17],[.28,.35,.42]);
   }
   // Curved flame ribbons, not solid spikes. Each is an animated tapered
   // mesh with a warm opaque base and increasingly bright translucent core.
   // Crossed strips are readable from all camera angles; no per-frame allocation.
   const wisps=[],ribbonMat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.83,depthWrite:false,side:T.DoubleSide,fog:false,blending:T.AdditiveBlending});
   for(let i=0;i<22;i++){
    const a=i*2.39996,head=i>=15,r=head?.55:.80+(i%3)*.35,h=head?1.5+(i%4)*.34:1.9+(i%5)*.43,w=head?.36:.35+(i%4)*.15,y=head?5.25:.35+(i%5)*.96;
    const geo=new T.BufferGeometry(),pos=new Float32Array(6*2*7),cols=new Float32Array(pos.length),idx=[];
    for(let c=0;c<2;c++)for(let j=0;j<7;j++)for(const edge of [0,1]){let v=(c*14+j*2+edge)*3,u=j/6;cols[v]=1;cols[v+1]=.28+.65*(1-u);cols[v+2]=.035+.23*(1-u);if(j<6&&edge===0){let n=v/3;idx.push(n,n+2,n+1,n+1,n+2,n+3)}}
    geo.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));geo.setAttribute('color',new T.BufferAttribute(cols,3));geo.setIndex(idx);
    const m=new T.Mesh(geo,ribbonMat);m.position.set(sin(a)*r,y,cos(a)*r);m.frustumCulled=false;g.add(m);wisps.push({m,a,h,w,pos})
   }
   g.userData.tick=t=>{
    upper.position.y=.10*sin(t*17);lower.scale.y=1+.025*sin(t*12);
    for(let i=0;i<2;i++){let v=sin(t*16+i*PI);arms[i].rotation.x=v*.36;legs[i].rotation.x=-v*.51}
    for(const {m,a,h,w,pos} of wisps){
     const k=t*8.4+a*2.1;
     for(let c=0;c<2;c++)for(let j=0;j<7;j++){let u=j/6,y=u*h*(.89+.17*sin(k)),drift=u*u*.57*sin(k+u*3.4),bend=u*u*.52*cos(k+u*3.1),width=w*(1-u)**.68*(.77+.23*sin(u*5+k));for(const edge of [0,1]){let q=(c*14+j*2+edge)*3,p=(edge?1:-1)*width;pos[q]=drift+(c?0:p);pos[q+1]=y;pos[q+2]=bend+(c?p:0)}}
     m.geometry.attributes.position.needsUpdate=true
    }
   };
   return {group:g,flame:1}
  }
  if(o.kind==='emberpatch'){
   const g=new T.Group(),scale=o.size,seed=o.seed*.707;
   g.name='Emberwake ground fire';
   const groundY=height(o.x,o.z),surface=[],pigment=[],tri=[];
   const rings=[.02,.45,.83,1.13],sectors=16;
   const colours=['#bc401b','#812e1c','#3b201c','#292221'].map(hex=>new T.Color(hex));
   for(let r=0;r<rings.length;r++)for(let j=0;j<=sectors;j++){
    const a=j/sectors*PI*2,d=rings[r]*(1+.12*sin(a*3+seed)+.06*cos(a*7+seed)),x=sin(a)*d,z=cos(a)*d;
    surface.push(x,(height(o.x+x*scale,o.z+z*scale)-groundY+.08)/scale,z);
    const tint=colours[r],k=1+.15*sin(j*2.1+seed);pigment.push(tint.r*k,tint.g*k,tint.b*k);
    if(r<rings.length-1&&j<sectors){const n=r*(sectors+1)+j,u=n+sectors+1;tri.push(n,u,n+1,n+1,u,u+1)}
   }
   const crust=new T.BufferGeometry();
   crust.setAttribute('position',new T.Float32BufferAttribute(surface,3));
   crust.setAttribute('color',new T.Float32BufferAttribute(pigment,3));
   crust.setIndex(tri);
   const scorch=new T.Mesh(crust,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
   scorch.name='Scorched rim';g.add(scorch);
   const count=7,levels=5,sparks=11,end=count*2*levels*2,positions=new Float32Array((end+sparks*3)*3),inks=new Float32Array(positions.length),indices=[];
   const tongues=[];
   for(let i=0;i<count;i++){
    const a=i*2.39996+seed,spread=i?.43+.12*(i%3):.05,x=sin(a)*spread,z=cos(a)*spread,base=(height(o.x+x*scale,o.z+z*scale)-groundY)/scale;
    tongues.push({a,x,z,base});
    for(let c=0;c<2;c++)for(let j=0;j<levels;j++)for(let side=0;side<2;side++){
     const n=((i*2+c)*levels+j)*2+side,u=j/(levels-1),hot=(1-u)**1.6;
     inks.set([1,.18+.68*hot,.025+.24*hot],n*3);
     if(!side&&j<levels-1)indices.push(n,n+1,n+2,n+1,n+3,n+2)
    }
   }
   for(let i=0;i<sparks;i++){
    const n=end+i*3;indices.push(n,n+1,n+2);
    for(let j=0;j<3;j++)inks.set([1,.32+i%3*.19,.06+i%3*.10],(n+j)*3);
   }
   const glowGeo=new T.BufferGeometry();
   glowGeo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
   glowGeo.setAttribute('color',new T.BufferAttribute(inks,3));glowGeo.setIndex(indices);
   const flames=new T.Mesh(glowGeo,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false,blending:T.AdditiveBlending}));
   flames.name='Flame tongues and sparks';flames.frustumCulled=false;g.add(flames);
   g.userData.tick=(t,heat=1)=>{
    scorch.material.opacity=.64*Math.min(1,heat*2.3);
    flames.material.opacity=.86*heat;
    for(let i=0;i<count;i++){
     const {a,x,z,base}=tongues[i],k=t*(9+i%3)+a,h=(.72+.17*(i%3)+.17*sin(k))*Math.max(.25,heat);
     for(let c=0;c<2;c++)for(let j=0;j<levels;j++){
      const u=j/(levels-1),w=(.21+i%3*.04)*(1-u)**.72,dx=u*u*.32*sin(k+u*2),dz=u*u*.26*cos(k*.77+u);
      for(let side=0;side<2;side++){
       const n=(((i*2+c)*levels+j)*2+side)*3,p=side?w:-w;
       positions[n]=x+dx+(c?0:p);positions[n+1]=base+.05+h*u;positions[n+2]=z+dz+(c?p:0)
      }
     }
    }
    for(let i=0;i<sparks;i++){
     const a=seed+i*2.39996,u=(t*(.7+i%5*.12)+i*.618)%1,r=.45+u*.72,y=.16+u*(1.25+i%3*.35),x=sin(a)*r,z=cos(a)*r,w=.05*(1-.72*u);
     positions.set([x-w,y,z,x+w,y+w,z+w,x,y+w*2.7,z-w],(end+i*3)*3)
    }
    glowGeo.attributes.position.needsUpdate=true
   };
   return {group:g,flame:1}
  }
  if(o.kind==='flame'){// fire that lights itself: three tongues, dark red outside, almost white within
   const g=new T.Group();[['#e2371a',.62,1,2.9],['#ff8a24',.75,.72,2.2],['#ffe58a',.9,.4,1.3]].forEach(([c,a,r,h],i)=>{const cone=new T.ConeGeometry(r,h,7,3);cone.translate(0,h/2,0);const m=new T.Mesh(cone,glow(c,a));m.renderOrder=4+i;g.add(m)});
   g.userData.tick=t=>g.children.forEach((m,i)=>{const k=t*(7+i*2.3)+g.position.x*1.3+g.position.z;m.scale.set(1+.16*sin(k*1.3),1+.24*sin(k)+.12*sin(k*2.7),1+.16*cos(k*1.1));m.rotation.set(.13*sin(k*.7),k*.4,.13*cos(k*.6))});
   return {group:g,flame:1}
  }
  if(o.kind==='squidshark')return squidSharkArt();
  if(o.kind==='deepone')return deepOneArt();
  if(o.kind==='deephead')return deepHeadArt();
  if(o.kind==='finneddragon')return finnedDragonArt();
  if(o.kind==='dragoncoil')return dragonCoilArt();
  if(o.kind==='serpent'){const s=coilingSerpentArt(ActorBatch),off=dressModel(s.group,'seahead',!REAL),pad=s.pad;s.pad=()=>{off();pad?.()};return s}
  if(o.kind==='arms'){const s=giantSquidArt(ActorBatch),off=dressModel(s.group,'squid',!REAL),pad=s.pad;s.pad=()=>{off();pad?.()};return s}
  if(isSpell(o.kind))return spellArt(o);
  if(o.kind==='testpad'){// a button in the ground and a board that says what it does
   const g=new T.Group(),c=document.createElement('canvas');c.width=320;c.height=128;const q=c.getContext('2d');
   q.fillStyle=o.on?'#fff0b0':'#14283a';q.fillRect(0,0,320,128);q.strokeStyle=o.tint;q.lineWidth=10;q.strokeRect(5,5,310,118);
   q.fillStyle=o.on?'#3a2408':'#fff3d6';q.textAlign='center';q.textBaseline='middle';let z=54;do{z-=2;q.font='bold '+z+'px Georgia'}while(q.measureText(o.label).width>286&&z>18);q.fillText(o.label,160,o.sub?50:64);
   if(o.sub){q.font='italic 27px Georgia';q.fillStyle=o.on?'#5a3a10':'#b9cbd6';q.fillText(o.sub,160,98,290)}
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
   const board=new T.Mesh(new T.PlaneGeometry(9.4,3.76),new T.MeshBasicMaterial({map,fog:false}));const up=4.7+(o.up||0);board.position.set(0,up,-2.1);board.rotation.x=-.16;
   const post=new T.Mesh(new T.CylinderGeometry(.2,.26,up,7),new T.MeshLambertMaterial({color:'#5b3b26'}));post.position.set(0,up/2,-2.3);
   const plate=new T.Mesh(new T.BoxGeometry(9.9,4.2,.2),new T.MeshLambertMaterial({color:'#5b3b26'}));plate.position.set(0,up,-2.26);plate.rotation.x=-.16;
   const rim=new T.Mesh(new T.CylinderGeometry(2.1,2.3,.34,22),new T.MeshLambertMaterial({color:'#4a4038'})),knob=new T.Mesh(new T.CylinderGeometry(1.55,1.65,.6,22),new T.MeshLambertMaterial({color:o.tint,emissive:o.tint,emissiveIntensity:o.on?.75:.22}));
   rim.position.y=.2;knob.position.y=o.on?.3:.52;g.add(board,post,plate,rim,knob);
   return {group:g,pad:()=>{map.dispose();g.traverse(m=>{m.geometry?.dispose();m.material?.dispose()})}}
  }
  if(o.kind==='mark'){
   const r=new T.Mesh(new T.RingGeometry(.93,1,48),new T.MeshBasicMaterial({color:o.tint||'#ff4a30',transparent:true,opacity:.9,depthWrite:false,depthTest:false,side:T.DoubleSide,fog:false}));
   const d=new T.Mesh(new T.CircleGeometry(1,34),new T.MeshBasicMaterial({color:o.tint||'#ff4a30',transparent:true,opacity:.26,depthWrite:false,depthTest:false,side:T.DoubleSide,fog:false}));
   r.rotation.x=d.rotation.x=-PI/2;r.position.y=d.position.y=.4;const g=new T.Group();g.add(r,d);g.renderOrder=3;r.renderOrder=d.renderOrder=3;return {group:g,mark:d}
  }
  if(o.kind==='lane'){
   // Attackers face local +Z. Mark the swept width, with arrowheads towards
   // the far end. Stealth sight cones have their own geometry.
   const g=new T.Group(),mat=new T.MeshBasicMaterial({color:o.tint,transparent:true,opacity:.23,depthTest:true,depthWrite:false,side:T.DoubleSide,fog:false});
   const strip=new T.Mesh(new T.PlaneGeometry(2,1),mat);
   strip.rotation.x=-PI/2;strip.position.set(0,.48,.5);g.add(strip);
   const ink=mat.clone();ink.opacity=.76;
   const shape=new T.Shape();
   shape.moveTo(-.66,0);shape.lineTo(0,.085);shape.lineTo(.66,0);shape.lineTo(.66,.035);shape.lineTo(0,.12);shape.lineTo(-.66,.035);
   const arrows=new T.Mesh(new T.ShapeGeometry(shape),ink);
   arrows.rotation.x=PI/2;arrows.position.set(0,.5,.27);g.add(arrows);
   return {group:g,lane:true}
  }
  if(o.kind==='cone'){
   const m=new T.Mesh(new T.CircleGeometry(1,20,PI/2-(o.arc||.5),(o.arc||.5)*2),new T.MeshBasicMaterial({color:o.tint||'#ffd24a',transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide,fog:false}));
   m.rotation.x=-PI/2;m.rotation.z=PI;m.position.y=.5;const g=new T.Group(),k=new T.Group();m.scale.y=-1;k.add(m);g.add(k);return {group:g}
  }
  if(o.kind==='line'){
   const m=new T.Mesh(new T.CylinderGeometry(.2,.2,1,6),new T.MeshBasicMaterial({color:o.tint||'#ffe08a'}));const g=new T.Group();g.add(m);return {group:g,line:m}
  }
  if(props[o.kind])return buildProp(o.kind,o.tint,o.tint2);
  if(o.kind==='unlit'){const s=makeUnlit(!REAL),group=new T.Group();sculpt(s,'unlit',group,REAL);group.add(s.root);return {group,seaMonster:(o,t)=>{poseUnlit(s,t,o.cue);s.root.scale.setScalar(1.3*max(.001,o.whole??1))},pad:s.free}}
  if(o.kind==='hagan'){const h=makeHagan(REAL);return {group:h.group,seaMonster:o=>{h.pose(o.cue);h.root.scale.setScalar(1.22*max(.001,o.whole??1))},pad:h.free}}
  if(o.kind==='magnus'){const h=makeMagnus(REAL);let last=null;return {group:h.outer,seaMonster:o=>{const t=Play.time;h.play(o.cue,last===null?.033:t-last);last=t;h.root.scale.setScalar(1.12*max(.001,o.whole??1))},pad:h.free}}
  if(KEPT[o.kind]){const h=KEPT[o.kind](o);return {group:h.group,seaMonster:o=>h.play({age:o.age,petals:o.petals,echo:o.echo,whole:o.whole,...o.cue},Play.time),pad:h.free}}
  if(KEPT_THING[o.kind]){const h=KEPT_THING[o.kind](o);return {group:h.group,seaMonster:o=>h.pose({...o,now:Play.time}),pad:h.free}}
  if(o.kind==='osric'||o.kind==='idris'){const h=o.kind==='osric'?makeOsric():makeIdris(o.nodes);return {group:h.group,seaMonster:o=>h.play({...o.cue,whole:o.whole},Play.time),pad:h.free}}
  if(o.kind==='osricthrone'||o.kind==='courtier'){const h=o.kind==='courtier'?makeCourtier(o.role):makeThrone();return {group:h.group,pad:h.free}}
  if(o.kind==='winterspear'){const h=makeWinterSpear();return {group:h.group,seaMonster:h.pose,pad:h.free}}
  if(o.kind==='haganskewer'){const k=haganSkewer();return {group:k.group,seaMonster:k.pose,pad:k.free}}
  if(o.kind==='bracken'){const s=makeBracken(!REAL),group=new T.Group();sculpt(s,'bracken',group,REAL);group.add(s.root);return {group,seaMonster:(o,t)=>{poseBracken(s,t,o.cue);s.root.scale.setScalar(1.12*max(.001,o.whole??1))},pad:s.free}}
  if(o.kind==='brackenroot'){const s=makeRoot();return {group:s.group,seaMonster:s.pose}}
  if(o.kind==='hollow'){const s=makeHollow(!REAL),group=new T.Group();sculpt(s,'hollow',group,REAL);group.add(s.root);return {group,seaMonster:(o,t)=>{poseHollow(s,t,o.cue);s.root.scale.setScalar(max(.001,o.whole??1))},pad:s.free}}
  // Still water on the stone floor, a wet footprint, and somebody's likeness lying on the water.
  if(o.kind==='hollowpool'){const disc=(y,mat)=>{const m=new T.Mesh(new T.CircleGeometry(1,48),mat);m.rotation.x=-PI/2;m.position.y=y;return m},r=new T.Mesh(new T.RingGeometry(1,1.07,48),new T.MeshLambertMaterial({color:'#5d5a55'}));r.rotation.x=-PI/2;r.position.y=.024;const film=disc(.078,new T.MeshStandardMaterial({color:'#2c5b78',roughness:.12,metalness:.1,transparent:true,opacity:.34,depthWrite:false}));film.renderOrder=2;const g=new T.Group();g.add(disc(.022,new T.MeshLambertMaterial({color:'#16303f'})),r,film);return {group:g}}
  if(o.kind==='hollowprint'){const g=new T.Group(),mat=new T.MeshBasicMaterial({color:'#0e1820',transparent:true,opacity:.62,depthWrite:false});for(const [w,h,z] of [[.27,.4,.16],[.2,.2,-.42]]){const m=new T.Mesh(new T.CircleGeometry(1,14),mat);m.rotation.x=-PI/2;m.scale.set(w,h,1);m.position.set(0,.13,z);g.add(m)}return {group:g}}
  if(o.kind==='hollowmirror'){const a=buildPerson(o),flat=new T.Group(),g=new T.Group();flat.rotation.x=PI/2;flat.scale.set(1,1,.03);flat.position.y=.32;flat.add(a.group);g.add(flat);g.traverse(m=>{m.castShadow=false});return {group:g,person:a.person}}
  if(o.kind==='unlitlamp'){const s=makeLamp();return {group:s.group,seaMonster:s.pose}}
  if(stooped.includes(o.kind)){const s=makeStooped(o.kind,!REAL),group=new T.Group();sculpt(s,o.kind,group,REAL);s.root.scale.setScalar(1.06);group.add(s.root);return {group,seaMonster:(o,t)=>poseStooped(s,o,t),pad:s.free}}
  if(beasts[o.kind]){const made=buildBeast(o.kind,o.tint,o.tint2,o.eye);if(HERD.has(o.kind)&&made.warn){
   made.group.userData.sculptKind=o.kind;const s={pieces:[],rests:[]};made.group.updateMatrixWorld(true);made.group.traverse(m=>{if(m.isMesh&&m.material.vertexColors){s.pieces.push(m);s.rests.push(m.getWorldPosition(new T.Vector3()).toArray())}});if(made.rig)s.joints=made.rig.weigh;const c=made.o.c,warn=made.warn;
   let last=null;/* a body that arrives in the middle of a warning is red at once */dressPieces(s,o.kind,!REAL,[o.tint||c[0],o.tint2||c[1],o.eye||c[2]]).then(ok=>{made.group.userData.sculpted=ok;if(ok&&last)made.warn(...last)});
   // The red breath before an attack: the whole body a little, the limb that strikes more.
   const {o:shape,moving}=made,arms=attack=>shape.golem||shape.ghost?[moving[0],attack==='slam'&&moving[2]]:shape.claws?moving.slice(-2):[];
   made.warn=(on,attack)=>{last=[on,attack];if(!s.sculpted){warn(on,attack);return}const hot=on?arms(attack):[];for(const m of s.pieces)m.material=s.skins[!on?0:hot.includes(m)?2:1]};made.pad=()=>{s.gone=true;letBack(s)}}
   return made}
  console.warn('Unknown actor',o.kind);return buildProp('crate')
 }
 // People carry a painted face each: let go of it too.
 function drop(a){restoreFade(a);a.cold?.dispose();a.rig?.dispose();group.remove(a.group);a.pad?.();a.water?.dispose();if(a.watchLantern)for(const m of Object.values(a.watchLantern))m.material.dispose();if(a.driftArt)a.group.traverse(m=>{m.material?.dispose();if(m.isPoints)m.geometry.dispose()});if(a.flame){const materials=new Set();a.group.traverse(m=>{if(m.isMesh)for(const v of [].concat(m.material))materials.add(v)});for(const m of materials)m.dispose()}if(a.rime)for(const m of a.group.children){m.material.dispose();if(m.isLineSegments)m.geometry.dispose()}if(a.lane||a.keel)for(const m of a.group.children)m.material.dispose();a.group.traverse(m=>{if(!m.isMesh)return;if(!m.geometry.userData.keep)m.geometry.dispose();if(a.person&&!m.parent.userData.sword&&m!==a.group.userData.sword){m.skeleton?.dispose();for(const t of [].concat(m.material)){t.map?.dispose();t.dispose()}}})}
 const height=(x,z)=>groundAt(islandAt(x,z),x,z);
 let below=null;
 // A beam is for finding somebody. Close by it steps aside, so that you can see them.
 const play0=()=>typeof Play!=='undefined'&&(Play.on||Play.roam)?Play.me():null;
 function sync(list,t,at){
  const used=new Set(),cold=new Map();
  for(const o of list)if(o.kind==='ri-actor')cold.set(o.actor,o);
  for(const o of list){
   if(o.kind==='ri-actor')continue;
   used.add(o.id);
   let a=live.get(o.id);
   const key=o.kind+(o.tint||'')+(o.look?.seed??'')+(o.look?.coat||'');
   if(a&&a.key!==key){drop(a);live.delete(o.id);a=null}
   if(!a){a=make(o);a.kind=o.kind;a.key=key;live.set(o.id,a);group.add(a.group);a.seen=t}
   const g=a.group,s=(o.size||1)*(o.grow??1),wind=o.wind||0,move=o.move||0;
   const base=o.y!=null?o.y:below?0:max(0,(at||height)(o.x,o.z));
   let y=base+(o.lift||0);
   const u=t+(o.id.length*1.7+o.x*.01);
   if(a.ship)y+=.4*sin(u*1.4);
   if(a.group.userData.fly)y+=a.group.userData.fly*s+.5*sin(u*2.2)-wind*1.4*s;
   if(g.userData.drift)y+=.25+.2*sin(u*1.7);
   if(g.userData.hop)y+=move*abs(sin(u*6))*1.2*s;
   if(o.sink)y-=o.sink;
   g.position.set(o.x,y,o.z);if(a.flame)g.userData.tick(t,o.heat);
   g.rotation.set(o.tilt||0,o.rot||0,a.ship?.05*sin(u)+(o.roll||0):o.roll||0,'YXZ');
   g.scale.set(s*(1+.25*(o.hurt||0)),s*(1-.22*(o.hurt||0)+wind*.1),s*(1+.25*(o.hurt||0)));
   if(a.bulwark){g.scale.y*=o.drawRise;a.water?.update(t)}
   if(a.trailFlame){
    a.trailFlame.visible=o.lit;
    a.trailFlame.scale.y=.34+.05*sin(t*7+u);
   }
   if(a.lane)g.scale.set(o.width,1,o.size);
   if(a.keel)a.keel(o,y,below?()=>0:(at||height));
   g.userData.mantaTick?.(u,wind);
   a.spell?.(o,t,y,below?()=>0:(at||height));
   a.seaMonster?.(o,t);
   if(a.cloudBird){
    const isCaptain=o.id==='cloudkeel-player',hybrid=o.kind==='cloudwings';
    if(isCaptain&&hybrid){
     g.position.copy(hero.group.position);g.quaternion.copy(hero.group.quaternion);
    }else if(isCaptain&&o.airborne===false&&cloudPose?.kind==='jump'){
     g.position.y+=Math.max(0,hero.group.position.y-base);
    }
    a.cloudBird(t,o,isCaptain?cloudPose:null,base);
   }
   if(a.driftArt)a.tick?.(t,o,y,below?()=>0:(at||height));
   // Load weight on the feet, fold to spring, or flare before a dive.
   if(o.attack&&wind){
    const w=wind*wind;
    switch(o.attack){
     case 'charge':if(!a.rig){g.rotation.x=.23*wind;g.scale.y=s*(1-.23*wind)}break;
     case 'pounce':if(!a.rig){g.scale.y=s*(1-.43*wind);g.scale.z=s*(1-.18*wind)}break;
     case 'swoop':g.rotation.x=.52*w;g.rotation.z=.37*sin(PI*wind);g.position.y+=s*2.4*wind;break;
     case 'shoot':g.rotation.x=-.23*wind;g.scale.x=s*(1+.19*w);break;
     case 'slam':if(!a.rig){g.rotation.x=-.21*wind;g.scale.y=s*(1+.2*wind)}break;
     case 'guard':g.rotation.y+=.52*wind;break;
     case 'shy':g.rotation.z=.28*wind;break;
     case 'split':g.scale.x=s*(1+.52*wind);g.scale.y=s*(1-.3*wind);break;
     case 'burst':g.scale.multiplyScalar(1+.36*w+.05*sin(25*wind));break;
     case 'lurk':g.scale.y=s*(1+.45*wind);break;
     case 'drain':g.scale.x=s*(1+.24*sin(20*wind));g.rotation.x=.32*w;break;
     case 'rush':if(!a.rig){g.rotation.x=-.16*wind;g.rotation.y-=.22*wind}break
    }
   }else if(o.open>0&&!a.rig){g.rotation.x=.24*min(1,o.open*8);g.scale.y*=1-.18*min(1,o.open*8)}
   g.visible=!o.hidden&&!(o.id==='cloudkeel-player'&&o.kind==='cloudwings');// the half bird wears its own feathered wings (play/half-beast.mjs)
   if(a.person){
    const d=a.person.userData;
    const watching=typeof Play!=='undefined'&&Play.highreach?.giant&&!o.talk&&Play.far(o.x,o.z)<24;
    if(watching){
     const captain=Play.me();g.rotation.y=Math.atan2(captain.x-o.x,captain.z-o.z);
     a.highreachLean??=a.person.rotation.x;a.person.rotation.x=a.highreachLean-.14;
    }else if(a.highreachLean!==undefined){a.person.rotation.x=a.highreachLean;delete a.highreachLean}
    if(d.move)d.move(u,u*8,move*.48);
    if(d.bones&&!watching&&!o.cutlass&&!o.fighting&&!o.recoil&&!o.attack&&!o.look?.armed&&!o.look?.restPose&&!o.watchPose&&!/mirror/.test(o.kind))folkMove(a.person,t,{act:o.act,seed:o.look?.seed??o.id.length,still:move<.05&&!wind,talking:!!o.talk&&typeof Play!=='undefined'&&Play.talking,meet:typeof Play!=='undefined'&&Play.far(o.x,o.z)<8,marine:!!o.look?.marine&&typeof Play!=='undefined'&&Play.save?.side==='marine',cold:!!(typeof Play!=='undefined'&&Play.land()?.cold)});
    if(d.gesture)d.gesture.value=wind?1.6+wind:o.talk?.7+.5*sin(t*4):.3;
    if(d.blink)d.blink.value=max(0,.95-abs((u%4)-2)*11);
    const ice=cold.get(o.id);
    if(ice&&d.bones){
     a.cold??=makeRimeCapture(a.person);
     a.cold.show(ice.stage,ice.breakout);
     if(ice.stage===3){
      a.icePose??=Object.fromEntries(Object.entries(d.bones).map(([name,bone])=>[name,bone.quaternion.clone()]));
      for(const [name,pose] of Object.entries(a.icePose))d.bones[name].quaternion.copy(pose);
     }else a.icePose=null;
    }else if(a.cold){
     a.cold.dispose();a.cold=null;a.icePose=null;
    }
    const w=g.userData.sword;if(w){w.visible=!o.disarmed;w.rotation.x=-.5-wind*(o.attack==='guard'?.65:1.5)+(o.swing||0)*2.1;w.rotation.y=(o.swing||0)*.8-(o.attack==='guard'?wind*1.6:0);
     if(o.fighting==='reckless'){w.rotation.z=-.45-.5*wind;w.rotation.y-=Math.sin(u*4)*.23;g.rotation.x-=.16*wind}
     if(o.fighting==='weight'){w.scale.set(1.55,1.2,1.42);w.rotation.x=-.65-2.1*wind+2.8*(o.swing||0);g.rotation.x+=.09*wind}
     if(o.fighting==='sentinel'){w.rotation.z=.62*wind;w.rotation.x=-.35-.62*wind+1.74*(o.swing||0);w.rotation.y=-1.0*wind+.1*(o.swing||0)}
    }
   }
   if(a.beam){const c=play0(),k=c?max(.12,min(1,(hypot(c.x-o.x,c.z-o.z)-16)/60)):1;a.beam.material.opacity=(.2+.1*sin(t*3))*k;a.ring.scale.setScalar(1+.2*sin(t*3));a.beam.visible=!below}
   if(a.mark){g.scale.set(o.size,1,o.size);a.mark.scale.setScalar(max(.02,o.fill||0))}
   if(o.kind==='cone')g.scale.set(o.size,1,o.size);
   if(a.line){
    const p=vec(o.x,y,o.z),q=vec(o.x2,(o.y2??max(0,height(o.x2,o.z2)))+(o.lift||0),o.z2),v=q.clone().sub(p),l=v.length();
    g.rotation.set(0,0,0);g.scale.set(1,1,1);a.line.position.copy(v).multiplyScalar(.5);a.line.scale.set(o.size||1,l,o.size||1);a.line.quaternion.setFromUnitVectors(vec(0,1,0),v.normalize())
   }
   const m=a.moving;
   if(m){
    const d=g.userData;
    if(a.warning!==(wind>0)||wind>0&&a.warnFor!==o.attack){a.warning=wind>0;a.warnFor=o.attack;a.warn(a.warning,o.attack)}
    if(a.rig)a.rig.update(t,o,u-t,o.pose);
    else if(d.fans)m.forEach((c,i)=>c.rotation.z=.09*sin(t*1.08-i*.4));
    else if(o.kind==='dunesail')m.forEach((c,i)=>{if(c.userData.retract){c.scale.y=1-.95*(o.shell||0)}else c.rotation.x=.3*move*sin(u*5+i)})
    else if(o.kind==='skipper')m.forEach((c,i)=>{const p=u*10+i*PI*.5;c.rotation.x=.47*sin(p)*move;c.position.y=2.16+.17*max(0,cos(p))*move});
    else if(d.coil)m.forEach((c,i)=>{c.position.x=.55*sin(u*5-i*.9)*(.3+move);c.position.y=.6+(i===0?wind*1.8:i===1?wind*1:0)});
    else if(a.o.hump)m.forEach((c,i)=>{if(i<m.length-1)c.position.y=(a.o.big?1.4:.7)*(1.4*sin(u*2-i*1.1)-1.2);else{c.position.y=-1+1.2*sin(u*1.6)+wind*3;c.rotation.x=wind*.5}});
    else if(a.o.arms)m.forEach((c,i)=>{c.rotation.x=.25*sin(u*1.5+i)+wind*.3;c.rotation.z=.25*cos(u*1.3+i*2)});
    else if(d.spin)m.forEach((c,i)=>{c.rotation.z=-t*(1+.5*i)});
    else if(a.o.wings)m.forEach((c,i)=>{c.rotation.z=(i%2?1:-1)*(o.settled?.85:.2+.65*(1-wind)*sin(u*(a.o.wings>2.5?7:13))+wind*.85)});
    else if(a.o.golem)m.forEach((c,i)=>{const arm=i%2===0,s=i<2?1:-1;c.rotation.x=arm?-wind*(i===0||o.attack==='slam'?2.65:.65)+move*.6*sin(u*6)*s:move*.7*sin(u*6)*-s});
    else if(a.o.whale)m.forEach(c=>{c.rotation.x=.3*sin(u*1.4)});
    else if(a.o.ghost)m.forEach((c,i)=>{c.rotation.x=i<2?-.35-wind*1.5+.2*sin(u*2+i):.3*sin(u*2.6+i)});
    else if(a.o.bell)m.forEach((c,i)=>{c.rotation.x=.3*sin(u*2+i)});
    else m.forEach((c,i)=>{c.rotation.x=move*.75*sin(u*9+i*PI*(i%2?1:.5)+(i>=m.length/2?PI:0))-(a.o.claws&&i>=m.length-2?wind*.9:0)})
   }
   if(o.fade!=null&&o.fade<1)g.visible=g.visible&&(o.fade>.05);
   a.orderPaper?.(t);
   if(a.watchLantern){
    const flicker=.91+.07*sin(t*9+o.x)+.025*sin(t*21+o.z);
    a.watchLantern.ember.scale.set(flicker,1.28*flicker,flicker);
    a.watchLantern.halo.material.opacity=.14*flicker;
   }
   if(a.person&&(o.watchPose||a.whistle))watchPose(a,o.watchPose,t);
   if(a.person&&o.look?.restPose==='hale')haleRestPose(a,t,o.talk);
   if(o.dead&&!o.watchPose)g.rotation.z=min(1.5,o.dead*3)
  }
  for(const [id,a] of live)if(!used.has(id)){drop(a);live.delete(id)}
  if(streetLampMaterial){
   const dim=typeof Play==='undefined'?0:Play.duskpool?.lightFade?.()||0;
   streetLampMaterial.color.setScalar(1-.90*dim)
  }
 }
 // Foreground props and obstructing live enemies only; scenery uses its own shader. No collision changes.
 // Clone on first fade: batch or reused materials must never dim another object.
 const sightRay=new T.Ray(),sightBox=new T.Box3(),meshSightBox=new T.Box3(),sightCentre=vec(),sightSize=vec(),sightDir=vec(),sightHit=vec();let faded=[];
 function restoreFade(a){
  if(!a.sightMaterials)return;
  for(const r of a.sightMaterials){if(r.mesh.material===r.assigned)r.mesh.material=r.original;for(const m of r.copies)m.dispose()}
  delete a.sightMaterials;delete a.sightAlpha
 }
 function applyFade(a,alpha){
  a.sightMaterials??=[];
  // A warning or asynchronous model skin may replace the source mid-fade.
  for(let i=a.sightMaterials.length-1;i>=0;i--){const r=a.sightMaterials[i];if(r.mesh.material!==r.assigned){if(r.mesh.material===r.original){r.mesh.material=r.assigned;continue}for(const m of r.copies)m.dispose();a.sightMaterials.splice(i,1)}}
  const seen=new Set(a.sightMaterials.map(r=>r.mesh));
  a.group.traverse(mesh=>{if(!mesh.isMesh||!mesh.material||seen.has(mesh))return;const original=mesh.material,base=[].concat(original),copies=base.map(m=>m.clone()),assigned=Array.isArray(original)?copies:copies[0];mesh.material=assigned;a.sightMaterials.push({mesh,original,base,copies,assigned})});
  for(const r of a.sightMaterials)r.copies.forEach((m,i)=>{m.transparent=true;m.depthWrite=false;m.opacity=r.base[i].opacity*alpha;m.needsUpdate=!m.userData.sightReady;m.userData.sightReady=true})
 }
 function foregroundFade(camera,targets,dt,enemies=null){
  faded=[];
  for(const [id,a] of live){
   const enemy=!!enemies?.has(id),prop=['testpad','barrel','crate','deckbarrels'].includes(a.kind);
   if(!enemy&&!prop&&!a.sightMaterials)continue;
   const g=a.group,points=enemy?targets.slice(0,2):prop?targets:[];
   let obstructs=false;
   if(points.length&&g.visible&&g.position.distanceToSquared(camera.position)<65*65){
    g.updateWorldMatrix(true,true);
    sightBox.makeEmpty();
    if(enemy){g.traverseVisible(m=>{if(!m.isMesh||!m.geometry)return;const box=meshSightBox.setFromObject(m);if(box.isEmpty())return;box.getCenter(sightCentre);if(sightCentre.distanceToSquared(g.position)<75*75&&box.getSize(sightSize).length()<150)sightBox.union(box)})}
    else sightBox.setFromObject(g);
    for(const p of points){
     sightDir.copy(p).sub(camera.position);const length=sightDir.length();if(length<.5)continue;sightDir.divideScalar(length);
     if(enemy&&sightCentre.copy(g.position).sub(camera.position).dot(sightDir)>=length-.35)continue;
     sightRay.set(camera.position,sightDir);const hit=sightRay.intersectBox(sightBox,sightHit);
     // A large creature can surround the eye: the ray-box intersection then returns its far face.
     // Treat the inside case as a depth-zero occluder only for an enemy in front of the captain.
     if((enemy&&sightBox.containsPoint(camera.position))||(hit&&hit.distanceTo(camera.position)<length-.45)){obstructs=true;break}
    }
   }
   if(obstructs||a.sightMaterials){const previous=a.sightAlpha??1,goal=obstructs?(enemy?.28:.12):1,rate=obstructs?17:8,alpha=previous+(goal-previous)*(1-Math.exp(-Math.max(.001,dt)*rate));a.sightAlpha=alpha;if(!obstructs&&alpha>.985)restoreFade(a);else{applyFade(a,alpha);if(alpha<.94)faded.push({id,alpha:+alpha.toFixed(3)})}}
  }
 }
 // ---- Sparks, splashes, slashes.
 const N=260,pos=new Float32Array(N*3),col=new Float32Array(N*3),bits=[];
 for(let i=0;i<N;i++){pos[i*3+1]=-9999;bits.push({life:0,v:vec()})}
 const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pos,3));pg.setAttribute('color',new T.BufferAttribute(col,3));
 // Round and soft at the edge: sparks, dust and spray used to be little squares.
 const spot=new Uint8Array(32*32*4);for(let i=0;i<1024;i++){const d=hypot((i%32-15.5)/15.5,((i>>5)-15.5)/15.5);spot[i*4]=spot[i*4+1]=spot[i*4+2]=255;spot[i*4+3]=255*max(0,min(1,(1-d)*2.6))}
 const dot=new T.DataTexture(spot,32,32);dot.magFilter=dot.minFilter=T.LinearFilter;dot.needsUpdate=true;
 const pm=new T.Points(pg,new T.PointsMaterial({size:.95,map:dot,vertexColors:true,transparent:true,opacity:.95,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor}));pm.frustumCulled=false;scene.add(pm);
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
  m.rotation.set(-PI/2,0,0);const g=new T.Group();m.scale.y=-1;g.add(m);g.rotation.set(.12,rot,.25*(Math.random()-.5),'YXZ');
  g.position.set(x,(below?0:height(x,z))+lift,z);group.add(g);arcs.push({g,m,t:.2})
 }
 const grip=new T.Quaternion(),sweep=new T.Euler();
 // Reuse exactly four blade meshes; never recreate them every swing.
 let heroBlade=weaponMesh('cutlass'),held,bones,heldWeapon='cutlass';
 const twinRight=weaponMesh('twins'),twinLeft=weaponMesh('twins'),greatblade=weaponMesh('greatblade'),defaultBlade=heroBlade;
 const meshes=[defaultBlade,twinRight,twinLeft,greatblade];
 function arm(id){
  if(held===hero.group&&heldWeapon===id)return;
  held=hero.group;heldWeapon=id;bones=held.userData.bones;
  for(const g of meshes){g.visible=false;g.removeFromParent()}
  heroBlade=id==='greatblade'?greatblade:id==='twins'?twinRight:defaultBlade;
  (bones?.['hand+']||held).add(heroBlade);if(bones?.['hand+'])heroBlade.position.set(.03,-.2,.1);
  if(id==='twins'){(bones?.['hand-']||held).add(twinLeft);twinLeft.position.set(-.03,-.2,.1)}
 }
 // Warrior’s Spirit: warm copper light round forearms and blade. k: 0 to 1.
 const ironMat=new T.MeshBasicMaterial({color:'#ff9a3c',transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,fog:false});
 const sleeves=['+','-'].map(k=>{const m=new T.Mesh(new T.CylinderGeometry(.34,.29,1.35,9),ironMat);m.visible=false;m.userData.side=k;return m});
 const edge=new T.Mesh(new T.BoxGeometry(.2,.34,4.2),ironMat);edge.visible=false;edge.position.set(0,0,2.1);
 function iron(k){
  const on=k>.02;for(const m of sleeves){if(on&&m.parent!==hero.group.userData.bones?.['forearm'+m.userData.side]){hero.group.userData.bones?.['forearm'+m.userData.side]?.add(m);m.position.set(0,-.55,0)}m.visible=on}
  if(on&&edge.parent!==heroBlade)heroBlade.add(edge);edge.visible=on;ironMat.opacity=min(.8,k*.8)
 }
 function newTrail(color){
  const entries=[],pos=new Float32Array(5*18),geo=new T.BufferGeometry(),attr=new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage),mat=glow(color,.35);
  geo.setAttribute('position',attr);mat.depthTest=true;const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;mesh.visible=false;group.add(mesh);return {entries,pos,geo,attr,mat,mesh}
 }
 const trails={'+':newTrail('#d9f5ff'),'-':newTrail('#f0c68a')};
 let previousAttack=null;
 function writeTrail(t){
  for(const {entries,pos,geo,attr,mat,mesh} of Object.values(trails)){
   while(entries.length&&t-entries[0].time>.11)entries.shift();let n=0;
   for(let i=1;i<entries.length;i++){const a=entries[i-1],b=entries[i];for(const p of [a.base,a.tip,b.tip,a.base,b.tip,b.base]){pos[n++]=p.x;pos[n++]=p.y;pos[n++]=p.z}}
   geo.setDrawRange(0,n/3);attr.needsUpdate=true;mesh.visible=n>0;mat.opacity=max(0,.48*(1-(t-(entries.at(-1)?.time??t))/.11))
  }
 }
 function clearTrails(){for(const t of Object.values(trails))t.entries.length=0}
 function swordTrail(pose,weapon){
  const time=Play.time,key=pose?weapon+':'+pose.index:null;
  if(pose&&pose.phase>.22&&pose.phase<.89){
   if(previousAttack!==key)clearTrails();
   for(const edge of combatBlades(hero.group,weapon)){
    const entries=trails[edge.side].entries,last=entries.at(-1);
    if(!last||time-last.time>.012&&edge.tip.distanceTo(last.tip)>.07){entries.push({...edge,time});if(entries.length>6)entries.shift()}
   }
   previousAttack=key
  }else if(!pose)previousAttack=null;
  writeTrail(time)
 }
 function bladeEcho(edges){
  if(!edges?.length)return;clearTrails();
  for(const side of ['+','-'])for(const edge of edges.filter(e=>(e.side||'+')===side).slice(-6))trails[side].entries.push({...edge,time:Play.time});writeTrail(Play.time)
 }
 // The guard in the air before the captain: a thin curved shimmer, brighter when a blow lands, gold for a perfect parry.
 const aimBlade=new T.Quaternion(),ahead=new T.Vector3(0,0,1),ward=new T.Mesh(new T.CylinderGeometry(3.0,2.7,4.5,32,1,true,-1.05,2.1),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{on:{value:0},hit:{value:0},gold:{value:0},t:{value:0}},
  vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 q;uniform float on,hit,gold,t;void main(){vec2 p=q*2.-1.;float r=length(p*vec2(.96,.98)),inside=1.-smoothstep(.82,1.,r),rim=smoothstep(.62,.90,r)*inside,wave=exp(-pow((r-(1.-hit)*1.1)*7.,2.))*hit,line=.5+.5*sin(p.y*9.+p.x*5.-t*3.2);vec3 c=mix(vec3(.16,.56,1.),vec3(1.,.62,.10),gold);gl_FragColor=vec4(c*(rim*(.42+.45*hit)+inside*(.04+.06*line+.14*hit*hit)+wave*.75)*on,1.);}'}));
 ward.visible=false;ward.frustumCulled=false;scene.add(ward);
 function guardWard(show){const s=show&&Play.cutlassGuardState?.();ward.visible=!!s;if(!s)return;const u=ward.material.uniforms;u.on.value=Math.min(1,s.held/.10);u.hit.value=Math.max(s.hit,s.parry);u.gold.value=s.parry>0?1:0;u.t.value=Play.time;ward.position.copy(held.position);ward.position.y+=2.75;ward.rotation.y=s.angle;ward.scale.setScalar(1+.10*s.parry)}
 function sword(show,swing,roll){
  const pose=Play.cutlassPose?.(),weapon=pose?.weapon||Play.weaponId?.()||'cutlass';arm(weapon);guardWard(show&&!roll);swordTrail(pose,weapon);
  if(Play.haganFight?.metalHot()){heroBlade.visible=twinLeft.visible=false;clearTrails();return}
  heroBlade.visible=show;twinLeft.visible=show&&weapon==='twins';if(!show)return;
  const k=max(0,min(1,swing)),up=sin(k*PI);
  if(bones?.['hand+']){
   if(roll){heroBlade.rotation.set(-Math.PI/2,0,-.15);twinLeft.rotation.set(-Math.PI/2,0,.15);return}
   const watch=!pose&&weapon!=='greatblade'&&Play.cutlassGuardState?.();
   if(watch){for(const [side,blade] of [['+',heroBlade],['-',twinLeft]])if(blade.visible&&bones['hand'+side]){bones['hand'+side].getWorldQuaternion(grip).invert();blade.quaternion.copy(grip).multiply(held.quaternion).multiply(aimBlade.setFromUnitVectors(ahead,guardBlade(side,watch.hit).normalize()))}return}
   if(pose||Play.cutlassGuard?.()){heroBlade.rotation.set(0,0,0);twinLeft.rotation.set(0,0,0);return}
   if(weapon==='greatblade'){heroBlade.rotation.set(0,0,0);weaponHoldPose(held,weapon);return}
   if(weapon==='twins'){heroBlade.rotation.set(.75,0,0);twinLeft.rotation.set(.75,0,0);return}
   heroBlade.rotation.set(k?-.1:.75,0,0);
   if(k){bones['upper+'].rotation.set(-1.5-.5*up,.9-2.3*k,.25,'YXZ');bones['forearm+'].rotation.set(-.25*(1-k),0,0);bones.chest.rotation.y+=.5-k;
    bones['hand+'].getWorldQuaternion(grip).invert();heroBlade.quaternion.copy(grip).multiply(held.quaternion).multiply(grip.setFromEuler(sweep.set(Play.riseCut?1.05-2.0*k:.34*(k-.5),1.04-2.08*k,0,'YXZ')))
   }
  }else{heroBlade.position.set(1.05-1.7*k,2.95+.6*up,.45+.9*up);heroBlade.rotation.set(k?.1:-.62,k?1.5-3*k:.12,0,'YXZ');if(weapon==='twins'){twinLeft.position.set(-1.05,2.95,.45);twinLeft.rotation.set(-.2,0,0)}}
 }
 function tick(t){
  const dt=min(.05,max(0,t-pt));pt=t;
  for(let i=0;i<N;i++){const b=bits[i];if(b.life<=0)continue;b.life-=dt;if(b.life<=0){pos[i*3+1]=-9999;continue}
   b.v.y-=22*dt;pos[i*3]+=b.v.x*dt;pos[i*3+1]+=b.v.y*dt;pos[i*3+2]+=b.v.z*dt}
  pg.attributes.position.needsUpdate=true;pg.attributes.color.needsUpdate=true;
  for(let i=arcs.length;i--;){const a=arcs[i],m=play0();if(m){a.g.position.x=m.x;a.g.position.z=m.z}a.t-=dt;a.m.material.opacity=max(0,a.t*3.6);if(a.t<=0){group.remove(a.g);a.m.geometry.dispose();a.m.material.dispose();arcs.splice(i,1)}}
 }
 // ---- Below: caves, holds, crypts. A grid of cells, drawn alone while you're inside.
 const looks={
  cave:['#4b4a58','#6a6474','#3a3947','#ffb35c'],mine:['#5b4a40','#7a5f4a','#3f342f','#ffc26a'],crypt:['#57586a','#72748a','#3c3d4e','#8fc7ff'],
  hold:['#5b3b28','#7d5233','#3c281e','#ffcf86'],temple:['#8a744e','#b0925c','#5e4f38','#ffe08a'],ice:['#7fb4cf','#c1e6f3','#5d8fae','#dffaff'],
  root:['#4a5a3a','#6d7a45','#33412c','#c9ff8a'],lava:['#4a3034','#6a3d38','#2d1f26','#ff7a3a'],library:['#6a4530','#8d5f3d','#45302a','#ffd9a0'],
  reef:['#3b6f7c','#5fa3a0','#28505e','#8affea'],slack:['#8d949c','#b4bbc1','#6c737c','#e8f4ff'],dream:['#6a4f8c','#9a74bd','#46356b','#ffc0f5']
 };
 const decor={
  cave:[['bones'],['mushroom','#8a7fc0','#fff'],['shard','#7a8fb0','#a8bcd8',.6],['stone','#6f8aa8','',.6]],mine:[['cart','#c98a3a'],['gear','#8f7a5a','#5a4a3a',.8],['crate'],['barrel','#5a4030'],['shard','#e0a04a','#ffd98a',.5]],
  crypt:[['tomb','#8fa4c8','',.7],['grave','#5a6478'],['bones'],['jar','#7f8aa8','#4a5268'],['lamp','#8fc7ff','',.8]],hold:[['barrel','#8a4a2a'],['crate'],['rope','#b89a5f'],['chest'],['net'],['anchor','#6a7888','',.7]],
  temple:[['statue','#ffd257','',.9],['jar','#c98a4a','#ffe0a0'],['statue','#8fd8c8','',.8],['book','#a5713c','#ffd257'],['stone','#ffd98a','',.7]],ice:[['shard','#cfeefa','#8fc8e8',.9],['shard','#a8d8f0','#ffffff',.6],['bones'],['boat','#b98048','',.5]],
  root:[['mushroom','#c4486a','#fff'],['mushroom','#e0a13c','#fff',1.3],['flower','#c9ff8a','#ffe08a'],['seed','#c98a3a','#8fc46a',1.4],['bones']],lava:[['shard','#ff7a3a','#ffc06a',.7],['shard','#5a3a40','#ff8a4a',.9],['bones'],['stone','#ff8a3a','',.6]],
  library:[['table','#ffd9a0','#c9905a'],['book','#b0413e','#ffd257',1.4],['book','#3d6d8c','#fff',1.4],['letter','#c4182b','',1.2],['clock','','',.8],['lamp','#ffd9a0','',.7]],
  reef:[['shell','#ffb8a0','#fff',1.4],['shard','#ff8aa0','#ffc0c8',.7],['shard','#5fd8c8','#b0fff0',.7],['anchor','#4a6a78','',.8],['chest'],['jar','#6fa8a0','#d8c8a0']],
  slack:[['boat','#8d949c','',.7],['clock','','',.9],['chest'],['sign'],['cage','','',.7],['grave','#aab2ba']],dream:[['mushroom','#ff8ac4','#fff',1.6],['clock','','',1.1],['egg','#c0f0ff','#ff9ad0',1.4],['flower','#ffd0f0','#ffe98a',1.6],['mirror','#ffc0f5','',.9]]
 };
 function enter(map,theme,cell,plan){
  leave();
  const [wall,wall2,floor,lampc]=looks[theme]||looks.cave,B=new Batch(),g=new T.Group();
  const solid=(i,j)=>(map[j]?.[i]??'#')==='#';
  const shadeDeck=(color,k)=>'#'+new T.Color(color).multiplyScalar(k).getHexString();
  let fullRig=0,rig=null;const thin=[];
  if(plan?.outline){drawVisitorDeck(B,plan.outline,plan,shadeDeck);if(plan.interiorId){rig=[];for(let i=0;i<plan.fixtures.filter(f=>f.kind==='deckmast').length;i++){const R=new Batch();fullRig+=drawVisitorRig(R,plan.outline,{...plan,only:i},vesselProfile(plan.flag),shadeDeck);rig.push(R)}}
   else fullRig=drawVisitorRig(B,plan.outline,plan,vesselProfile(plan.flag),shadeDeck)}
  else for(let j=-1;j<=map.length;j++)for(let i=-1;i<=map[0].length;i++){
   const x=i*cell,z=j*cell;
   if(solid(i,j)){
    let near=false;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(!solid(i+a,j+b))near=true;
    if(!near)continue;
    const h=plan?.cutaway?1.05:(theme==='hold'||theme==='library'||theme==='temple'?7:6+2.6*abs(sin(i*3.1+j*5.7)));
    if(plan?.cutaway){
     // A deliberately open scale-model cutaway: low timber sill, panelled
     // bulkheads and cap rails preserve room boundaries without hiding actors.
     for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]])if(!solid(i+u,j+v)){
      const wx=x+u*(cell*.5-.16),wz=z+v*(cell*.5-.16),w=u?.32:cell+.06,d=v?.32:cell+.06;
      B.part('box',plan.boarding?(plan.hullTint||'#394d60'):'#724727',wx,h/2,wz,w,h,d);
      if(plan.boarding)B.part('box',plan.bandTint||'#b29a68',wx,-1.05,wz,w+.16,1.9,d+.16);
      B.part('box','#ae814f',wx,h,wz,w+.10,.16,d+.10);
      B.part('box','#986744',wx+u*.17,.48,wz+v*.17,u?.08:cell-.25,.68,v?.08:cell-.25);
      for(const k of [-1,1])B.part('box','#52331f',wx+u*.20+v*k*cell*.38,.54,wz+v*.20+u*k*cell*.38,.14,1,.14)
     }
    }else B.part('box',(i+j)%2?wall:wall2,x,h/2,z,cell,h,cell);
    if(theme!=='hold'&&theme!=='library'&&theme!=='temple')B.part('cliff',(i*3+j)%2?wall2:wall,x,h*.45,z,cell*.68,h*.95,cell*.68,i+j);
    if(theme==='library')for(let k=0;k<3;k++)B.part('box',['#b0413e','#3d6d8c','#d9a441','#4f8a5c'][abs(i+j+k)%4],x,1.4+k*2.1,z,cell*1.02,1.5,cell*1.02)
   }else{
    // A floor of slabs or planks, each a shade off its neighbour.
    const shade=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString(),r=(k)=>abs(sin(i*12.9+j*78.2+k*37.7)*43758.5)%1;
    if(plan?.boarding)B.part('box',plan.hullTint||'#344b5e',x,-1.35,z,cell,1.7,cell);
    if(theme==='hold')for(let k=0;k<5;k++)B.part('box',shade(plan?.deckTint||floor,1.15+.35*r(k)),x+(k-2)*cell/5,-.5,z,cell/5-.14,1,cell);
    else for(let k=0;k<4;k++)B.part('box',shade(floor,1.12+.3*r(k)),x+(k%2-.5)*cell/2,-.5+.05*r(k+4),z+((k>>1)-.5)*cell/2,cell/2-.12,1,cell/2-.12);
    B.part('box',shade(floor,.6),x,-.62,z,cell,1,cell);
    // What has been left lying about, against the walls and out of the way.
    const set=decor[theme]||decor.cave;
    for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]])if(!plan&&solid(i+u,j+v)&&r(u*3+v*7+9)<.5&&map[j][i]!=='*'){
     const o=set[Math.floor(r(u+v*5+2)*set.length)],p=buildProp(o[0],o[1]||undefined,o[2]||undefined).group,q=r(u-v+5)-.5;p.position.set(x+u*4.6+v*q*6,0,z+v*4.6+u*q*6);p.rotation.y=Math.atan2(-u,-v)+q;p.scale.setScalar((o[3]||1)*(1.2+.6*r(u+11)));g.add(p)
    }
   }
  }
  g.add(B.finish());
  let water=null;
  if(plan?.boarding){
   // The deck sits above a moving ocean patch whose palette stays close to the
   // open-water shader, rather than reading as a dark void around the ship.
   // The local ocean is never used for island navigation or combat physics.
   const geo=new T.PlaneGeometry(260,300,48,56);geo.rotateX(-PI/2);
   const mat=new T.ShaderMaterial({uniforms:{clock:{value:0}},vertexShader:`
    varying vec2 local;uniform float clock;
    void main(){local=position.xz;vec3 q=position;q.y+=.18*sin(q.x*.28+q.z*.12+clock*1.7)+.12*cos(q.z*.34-clock*1.2);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,
    fragmentShader:`
    varying vec2 local;uniform float clock;
    void main(){float w=sin(local.x*.35+local.y*.17+clock*1.45)+.21*sin(local.x*.32-local.y*.12+clock*.8);float foam=smoothstep(1.08,1.20,w);vec3 c=mix(vec3(.045,.15,.24),vec3(.11,.31,.41),.5+.34*w);gl_FragColor=vec4(mix(c,vec3(.52,.73,.77),foam*.68),1.);}`});
   mat.fragmentShader=mat.fragmentShader.replace('vec3(.045,.15,.24)','vec3(.055,.24,.31)').replace('vec3(.11,.31,.41)','vec3(.13,.43,.50)').replace('vec3(.52,.73,.77)','vec3(.55,.77,.79)');mat.needsUpdate=true;
   water=new T.Mesh(geo,mat);water.position.set(plan.exit.x,-(plan.waterDepth||2.12),map.length*cell*.5);g.add(water);
  }
  const lamps=[];
  for(let j=0;j<map.length;j++)for(let i=0;i<map[0].length;i++)if(map[j][i]==='*'){
   const o=buildProp('lamp',lampc).group;o.position.set(i*cell,0,j*cell);g.add(o);
   if(lamps.length<5){const l=new T.PointLight(lampc,420,70,1.6);l.position.set(i*cell,5.6,j*cell);g.add(l);lamps.push(l)}
  }
  if(plan){
   for(const f of plan.fixtures||[]){if((fullRig||plan.ownMasts)&&f.kind==='deckmast')continue;const q=buildProp(f.kind,f.tint).group;q.position.set(f.x,0,f.z);q.rotation.y=f.rot||0;g.add(q);if(f.kind==='fishmast')thin.push([q,f.x,f.z,1.8])}
   for(const f of plan.lamps||[]){const o=buildProp('lamp',lampc).group;o.position.set(f.x,0,f.z);g.add(o);const l=new T.PointLight(lampc,95,22,1.7);l.position.set(f.x,4.6,f.z);g.add(l);lamps.push(l)}
   // Brass compass medallion marks the exit in the captain's cabin.
   if(!plan.boarding){const m=new T.Mesh(new T.RingGeometry(1.15,1.45,24),new T.MeshBasicMaterial({color:0xe9be68,side:T.DoubleSide}));m.rotation.x=-PI/2;m.position.set(plan.exit.x,.045,plan.exit.z);g.add(m)}
  }
  // A visited ship in one piece: her hold lies under her own deck.
  const walk=plan?.interiorId?WALKED[plan.interiorId](Batch,T,shadeDeck,buildProp):null;if(walk){g.add(walk.group);thin.forEach(a=>walk.thin(...a));walk.rigs.forEach((put,i)=>put(rig[i].finish()))}
  const detail=theme==='hold'&&plan?.cutaway&&!plan.boarding?(plan.lowCuddy?fishingCuddyDetail(Batch,T,plan):holdDetail(Batch,plan)):null;if(detail)g.add(detail.group);
  scene.add(g);
  below={g,lamps,theme,water,detail,walk,color:new T.Color(plan?.boarding?'#18384b':looks[theme]?.[2]||'#22222c').multiplyScalar(plan?.boarding?1:.35),lampc}
 }
 function leave(){if(!below)return;below.detail?.dispose();below.walk?.dispose();scene.remove(below.g);below.g.traverse(m=>{if(m.isMesh)m.geometry.dispose();if(m===below?.water)m.material.dispose()});below=null}
 return {sync,tick,burst,slash,sword,iron,bladeEcho,foregroundFade,fadeProbe:()=>faded,blades:()=>[heroBlade,twinLeft],enter,leave,supportsVisitorInterior:id=>!!WALKED[id],height,cloudMotion:pose=>{cloudPose=pose},get below(){return below},group,points:pm,kinds}
}
