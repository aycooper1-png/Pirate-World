// Corin Hale after the rescue: upright enough to talk, not on his feet.
// Only this early story resident opts in; the later Hale is healthy and uses the normal rig.
export function haleRestPose(actor,t,talking){
 const g=actor.group,p=actor.person,b=p?.userData.bones;
 if(!b)return;
 const breath=.016*Math.sin(t*1.7),talk=talking?Math.sin(t*3.1):0;
 b.hips.position.set(0,.72,0);
 b.hips.rotation.set(-.31,0,.09,'YXZ');
 b.chest.rotation.set(-.39+breath,-.13,-.10);
 b.head.rotation.set(.50+.035*talk,.04+.07*talk,-.045);
 // Left leg stays almost straight. Right knee is up, the boot folded towards him.
 b['thigh-'].rotation.set(-1.26,-.13,-.12);
 b['shin-'].rotation.set(.16,0,0);
 b['foot-'].rotation.set(.72,.04,0);
 b['thigh+'].rotation.set(-1.88,.15,.14);
 b['shin+'].rotation.set(1.55,0,0);
 b['foot+'].rotation.set(.56,-.06,0);
 // Left hand braced behind him, right hand resting over the raised knee.
 b['upper-'].rotation.set(.77,.06,-.18);
 b['forearm-'].rotation.set(-.13,0,-.04);
 b['hand-'].rotation.set(-.68,0,.1);
 b['upper+'].rotation.set(-.55+.06*talk,-.13,.18);
 b['forearm+'].rotation.set(-.36,0,-.16);
 b['hand+'].rotation.set(.18,.08,-.08);
 g.userData.restPose='hale';
}
