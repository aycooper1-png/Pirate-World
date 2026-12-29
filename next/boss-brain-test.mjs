import assert from 'node:assert/strict';
import * as BT from './play/behaviour-tree.mjs';
import * as B from './play/bracken-rules.mjs';
import {brackenBrain,decideBracken} from './play/bracken-brain.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++},ok=v=>{assert(v);n++};
const {SUCCESS:S,FAILURE:F,RUNNING:R}=BT;
let board=BT.blackboard(42),calls=0;
const pass=BT.action(()=>{calls++}),no=BT.condition(()=>false);
eq(BT.tickTree(BT.selector(no,pass),board),S);eq(calls,1);
eq(BT.tickTree(BT.sequence(no,pass),board),F);eq(calls,1);
const cool=BT.cooldown('c',2,pass);eq(BT.tickTree(cool,board),S);eq(BT.tickTree(cool,board,1),F);eq(BT.tickTree(cool,board,1),S);
const delayed=BT.timeLimit('limit',1,BT.action(()=>R));eq(BT.tickTree(delayed,board),R);eq(BT.tickTree(delayed,board,.5),R);eq(BT.tickTree(delayed,board,.5),F);
let run=0;const mem=BT.memorySequence('mem',pass,BT.action(()=>++run===1?R:S),pass);
const before=calls;eq(BT.tickTree(mem,board),R);eq(BT.tickTree(mem,board),S);eq(calls,before+2);
const choices=BT.probabilitySelector('p',{weight:3,node:BT.action(c=>{c.board.values.chosen=0})},{weight:1,node:BT.action(c=>{c.board.values.chosen=1})});
let counts=[0,0];for(let i=0;i<4000;i++){eq(BT.tickTree(choices,board),S);counts[board.values.chosen]++}
ok(counts[0]>2850&&counts[0]<3150);eq(BT.tickTree(BT.randomSelector('r',no,pass),board),S);
let hold=BT.probabilitySelector('hold',{weight:1,node:BT.action(c=>{c.board.values.held=(c.board.values.held||0)+1;return c.board.values.held<2?R:S})});
eq(BT.tickTree(hold,board),R);let seed=board.seed;eq(BT.tickTree(hold,board),S);eq(board.seed,seed);
board=brackenBrain(10);eq(decideBracken(board,{distance:3}),'retreat');ok(['slam','root'].includes(decideBracken(board,{distance:3})));board.clock+=5;eq(decideBracken(board,{distance:30}),'follow');eq(decideBracken(board,{distance:30}),'root');eq(decideBracken(board,{distance:10,justAttacked:true}),'hold');
const z=brackenBrain(7),z2=JSON.parse(JSON.stringify(z));for(let i=0;i<100;i++){z.clock+=1.4;z2.clock+=1.4;eq(decideBracken(z,{distance:i%27}),decideBracken(z2,{distance:i%27}));eq(z,z2)}
let histories=[];
for(const hz of [20,30,60,120]){
 let state=B.startBracken('test',12345),events=[];for(let i=0;i<hz*60;i++){for(const x of B.tickBracken(state,1/hz,{distance:10})){ok(x.nonlethal);events.push(x.type)}ok(B.brackenCue(state).phase>=0&&B.brackenCue(state).phase<=1)}
 ok(events.includes('root')&&events.includes('slam'));ok(events.some((v,i)=>v===events[i+1]));histories.push(events);
 const clone=JSON.parse(JSON.stringify(state));for(let i=0;i<hz*9;i++)eq(B.tickBracken(state,1/hz,{distance:4}),B.tickBracken(clone,1/hz,{distance:4}));
 eq(JSON.parse(JSON.stringify(state)),JSON.parse(JSON.stringify(clone)));
 B.waterBracken(state,4);eq(B.tickBracken(state,99,{distance:2}),[]);eq(B.brackenCue(state).kind,'idle');ok(B.plantBracken(state,{validPlot:true,seedAvailable:true}).planted)
}
for(const h of histories)eq(h,histories[0]);
console.log(n,'tree, seed, cooldown, timing, retreat/follow/strike, serialized boss and ending assertions; weighted sample',counts);
