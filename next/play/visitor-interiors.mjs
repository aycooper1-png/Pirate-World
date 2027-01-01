import * as patchwake from './patchwake-interior.mjs';
import * as crownhold from './crownhold-interior.mjs';
export function visitorInterior(id){return id===patchwake.ID?patchwake:id===crownhold.ID?crownhold:null}
