// Original small behaviour tree for boss decisions. Tree functions are immutable;
// all per-instance state is JSON data in the blackboard (never on the nodes).
export const SUCCESS='success', FAILURE='failure', RUNNING='running';
export const blackboard=(seed=1)=>({clock:0,seed:(seed>>>0)||1,nodes:{},values:{}});
const cell=(c,id)=>c.board.nodes[id]??=(Object.create(null));
export function random(c){let x=c.board.seed>>>0||1;x^=x<<13;x^=x>>>17;x^=x<<5;c.board.seed=x>>>0;return c.board.seed/4294967296}
export const condition=fn=>c=>fn(c)?SUCCESS:FAILURE;
export const action=fn=>c=>fn(c)??SUCCESS;
// Stateless/reactive selectors; sequence memory is opt-in for multi-tick actions.
export const selector=(...nodes)=>c=>{for(const n of nodes){const s=n(c);if(s!==FAILURE)return s}return FAILURE};
export const sequence=(...nodes)=>c=>{for(const n of nodes){const s=n(c);if(s!==SUCCESS)return s}return SUCCESS};
export const memorySequence=(id,...nodes)=>c=>{const m=cell(c,id);for(let i=m.index||0;i<nodes.length;i++){const r=nodes[i](c);if(r===RUNNING){m.index=i;return r}if(r===FAILURE){m.index=0;return r}}m.index=0;return SUCCESS};
export const cooldown=(id,seconds,node)=>c=>{const m=cell(c,id);if((m.until??0)>c.board.clock+1e-8)return FAILURE;const r=node(c);if(r===SUCCESS)m.until=c.board.clock+Math.max(0,seconds);return r};
export const timeLimit=(id,seconds,node)=>c=>{const m=cell(c,id);if(m.since==null)m.since=c.board.clock;if(c.board.clock-m.since>=seconds){delete m.since;return FAILURE}const r=node(c);if(r!==RUNNING)delete m.since;return r};
// Choose from weighted children; if blocked, sample the remaining choices without replacement.
// A RUNNING child is retained until completion instead of rerolling each frame.
export const probabilitySelector=(id,...choices)=>c=>{const m=cell(c,id),left=choices.map((q,i)=>({q,i})).filter(({q})=>Number.isFinite(q.weight)&&q.weight>0);
 if(m.choice!=null){const ix=left.findIndex(x=>x.i===m.choice);if(ix>=0){const [x]=left.splice(ix,1),r=x.q.node(c);if(r!==FAILURE){if(r!==RUNNING)delete m.choice;return r}}delete m.choice}
 while(left.length){let v=random(c)*left.reduce((n,x)=>n+x.q.weight,0),i=0;while(i<left.length-1&&v>=left[i].q.weight)v-=left[i++].q.weight;const [x]=left.splice(i,1),r=x.q.node(c);if(r!==FAILURE){if(r===RUNNING)m.choice=x.i;return r}}return FAILURE};
export const randomSelector=(id,...nodes)=>probabilitySelector(id,...nodes.map(node=>({weight:1,node})));
export function tickTree(tree,board,dt=0,data={}){if(Number.isFinite(dt)&&dt>0)board.clock+=dt;return tree({board,data})}
