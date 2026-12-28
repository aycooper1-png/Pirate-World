# 054 · A power is one file now, and Tackskin

`play/tackskin.js` is the pattern. A power file pushes one object into `strayPowers`; load it in `index.html` before `copperflash.js`. Nothing else has to change: the button, the icon, the log, finding it, losing it, the cost light, the test-island button and the saves follow.

```js
(globalThis.strayPowers??=[]).push({id:'name',
 about:{name,site:'Island where it lies',tint,rim,prop,word:'one or two words for the test board',label:'≤6 letters',cost,ranks,how:'Tap: … Hold: …',icon:'<path …/>'},
 make({P,ready,eligible,bearing,spend,rank,balance,targets,ahead,clear,pass,push,cargo}){ return {
  cast(big){…return true/false}, meet(from){…}, blow(n,o){return false = it misses}, tick(dt), draw(list,t),
  busy(){true while the power moves the captain}, pose(){return {lift,roll,tilt,turn}}, cancel(), reset() } }})
```
- `ahead(range,arc)`: enemies in front, nearest first. `push(x,z)`: moves the captain while the power is busy, never through walls.
- `f.lowstarFloat=true` holds an enemy still; give it back in `reset()`.
- Whole-body looks: `draw` entities with an art kind in `stage.js`; hide nothing by hand.
- Done means: `testing-test.cjs` green, a test of its own, two pictures.

**Tackskin** lies on Honeycomb. Tap: Palm Snatch, light enemies come to you without their weapon, to heavy ones you fly yourself. Hold beside a wall: Wall Run, ending in a drop on somebody; in the open: Gum Ground. Meeting: Stuck Fast. Dust and ash make it cost half as much again. Test: `tackskin-test.cjs`.
