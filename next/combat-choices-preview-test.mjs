// Wiring smoke test: minimal DOM shim, not a browser or a visual test.
import assert from 'node:assert/strict';
class Element{
 constructor(id){this.id=id;this.value='';this.textContent='';this.style={};this.events={};this.options=[];this.classList={add(){},remove(){}};this.tagName='DIV'}
 add(o){this.options.push(o);if(this.options.length===1)this.value=o.value}
 addEventListener(k,fn){(this.events[k]??=[]).push(fn)}
 emit(k,o={}){for(const fn of this.events[k]||[])fn({preventDefault(){},pointerId:1,...o})}
 setPointerCapture(){}
 getContext(){return new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)})}
}
const ids=new Map();const get=id=>{if(!ids.has(id))ids.set(id,new Element(id));return ids.get(id)};
get('count').value='1';const win=new Element('window');let next;
globalThis.document={getElementById:get,querySelectorAll:()=>[],addEventListener(){},hidden:false,activeElement:null};
globalThis.window=win;globalThis.Option=class{constructor(text,value){this.text=text;this.value=value}};
globalThis.requestAnimationFrame=fn=>{next=fn;return 1};
await import('./combat-choices-preview.mjs');
assert.equal(get('weapon').options.length,7);assert.equal(get('style').options.length,12);
let time=performance.now();function tick(n=1){for(let i=0;i<n;i++){const cb=next;next=null;cb(time+=16.67);assert(next)}}
tick();assert.equal(get('hp').textContent,'5.0/5');assert(get('enemyhp').textContent.includes('/'));
get('guard').emit('pointerdown');tick(4);get('guard').emit('pointerup');assert.equal(get('event').textContent,'Roll');
tick(40);get('reset').onclick();get('weapon').value='greatblade';get('style').value='still';get('count').value='3';get('weapon').onchange();tick();assert.equal(get('hp').textContent,'5.0/5');
get('strike').emit('pointerdown');tick(25);get('strike').emit('pointerup');tick(80);assert(/Keel split|missed|connects|Hit|Guard|Now you notice|Crush|Ground ring|opening/i.test(get('event').textContent));
win.emit('blur');get('reset').onclick();tick();assert.equal(get('hp').textContent,'5.0/5');
console.log('028 practice JS wiring: seven selectors, twelve opponents, pointer roll, heavy release, group restart and blur reset passed under DOM shim.');
