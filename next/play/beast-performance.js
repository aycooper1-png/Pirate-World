// Read gameplay cues once per rendered frame. These poses never apply damage,
// decide collision, change form or spend Balance.
import {Box3} from 'three';

const unit=value=>Math.max(0,Math.min(1,value));
export const ease=value=>{const u=unit(value);return u*u*(3-2*u)};
export const beat=(phase,lead=.24,tail=.38)=>ease(phase/lead)*ease((1-phase)/tail);

export function beastPerformance(P,{walking,speed,time,lift,form,previous}){
 const now=P.time,motion=P.motion,dodge=P.dodge,air=P.airMotion?.(),cut=P.cutlassPose?.();
 const age=now-(motion?.at??-Infinity);
 if(form!==previous.form){previous.form=form;previous.at=now}
 if(dodge&&!dodge.entry)return {kind:'roll',phase:unit(dodge.phase??dodge.t/.44),heading:Math.PI/2-dodge.a};
 if(P.cutlassFlinch&&now-P.cutlassFlinch.at<.30){
  return {kind:'hurt',phase:unit((now-P.cutlassFlinch.at)/.30),side:P.cutlassFlinch.side||1};
 }
 if(cut){
  return {kind:cut.index>=4?'strikeHeavy':'strikeQuick',phase:unit(cut.phase??cut.elapsed/.62)};
 }
 if(P.cutlassGuard?.())return {kind:'guard',phase:1};
 if(motion?.kind==='land'&&age<.32)return {kind:'land',phase:unit(age/.32)};
 if(air||lift>.06)return {kind:'jump',phase:unit(air?.phase??.5)};
 if(now-previous.at<.42)return {kind:'change',phase:unit((now-previous.at)/.42)};
 return {kind:walking?(speed>25?'run':'walk'):'idle',phase:time};
}

const floorBox=new Box3();
// Rotate about the current body and re-seat the bottom at the visual ground.
export function rollBeast(group,pose,ground){
 const fold=beat(pose.phase,.24,.25),angle=2*Math.PI*ease(pose.phase);
 group.rotation.set(0,pose.heading,0);
 group.rotateZ(.28*fold);
 group.rotateX(angle);
 floorBox.setFromObject(group);
 if(Number.isFinite(floorBox.min.y))group.position.y+=ground-floorBox.min.y;
}
