// Own decisions for Old Bracken. Only intent changes; attack windups, damage,
// root rules, fire, water and outcomes remain in the existing engine/adapter.
import {blackboard,tickTree,selector,sequence,condition,action,cooldown,probabilitySelector} from './behaviour-tree.mjs';
const pick=intent=>action(c=>{c.board.values.intent=intent});
const d=(c,n,op)=>op(c.data.distance,n),under=n=>condition(c=>d(c,n,(x,y)=>x<y)),over=n=>condition(c=>d(c,n,(x,y)=>x>y));
const retreat=sequence(under(5),cooldown('retreat',4,pick('retreat')));
const follow=sequence(over(21),cooldown('follow',3,pick('follow')));
const spacing=selector(retreat,sequence(over(11),pick('follow')),pick('hold'));
const attacks=probabilitySelector('strike-choice',{weight:3,node:sequence(under(16),cooldown('slam',2.3,pick('slam')))},{weight:2,node:cooldown('root',2.3,pick('root'))});
const tree=selector(sequence(condition(c=>c.data.justAttacked),spacing),retreat,follow,attacks,pick('root'));
export function brackenBrain(seed=1){return blackboard(seed)}
export function decideBracken(board,{distance=10,justAttacked=false}={}){
 tickTree(tree,board,0,{distance:Number.isFinite(distance)?Math.max(0,distance):10,justAttacked:!!justAttacked});return board.values.intent;
}
