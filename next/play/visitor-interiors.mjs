// New physical visitors opt in one ship at a time. The owned cutter uses its
// existing hull-local module and is deliberately not part of this registry.
import * as patchwake from './patchwake-interior.mjs';
import * as needlefin from './needlefin-interior.mjs';
export function visitorInterior(id){return id===patchwake.ID?patchwake:id===needlefin.ID?needlefin:null}
