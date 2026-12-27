// The running curves move the boot back 19.3 units per cycle during
// contact. At the cadence limit, spend less of the cycle on the ground.
// Keep mid-stance aligned with hip compression and return through the air.
export function bootPhase(phase,speed){
 const limit=19.3*2.72;
 if(speed<=limit)return phase;
 const contact=limit/speed;
 const u=phase-.07;
 const offset=u<-.5?u+1:u>.5?u-1:u;
 const distance=Math.abs(offset),span=.104*contact;
 const mapped=distance<=span?distance/contact:
    .104+(distance-span)*.396/(.5-span);
 return (1.07+Math.sign(offset)*mapped)%1
}
