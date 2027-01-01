// New physical visitors opt in one ship at a time. The owned cutter uses its
// existing hull-local module and is deliberately not part of this registry.
import * as patchwake from './patchwake-interior.mjs';
import * as crownhold from './crownhold-interior.mjs';
import * as needlefin from './needlefin-interior.mjs';
import * as hearthbell from './hearthbell-interior.mjs';
import * as bluecant from './bluecant-interior.mjs';
const ships=Object.fromEntries([patchwake,crownhold,needlefin,hearthbell,bluecant].map(s=>[s.ID,s]));
export function visitorInterior(id){return Object.hasOwn(ships,id)?ships[id]:null}
