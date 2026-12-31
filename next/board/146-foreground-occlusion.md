# 146 — Foreground sightline refinement
Status: review-ready; independent Claude review requested. Trial only.
Base: 022f05112cfc739137d8cb2ccceba21bee82b7b9, source world v284.

The close third-person camera now fades a living, visible enemy only when its visible body bounds intersect a ray from the eye to either captain sample and the enemy is nearer than the captain. A ray starting inside a large creature counts as obstructed; the center-depth gate prevents enemies beyond the captain from disappearing. Fade target .28; existing foreground props .12. Clone per mesh and restore the exact source materials, including replacements made during an active fade. Does not change collision or combat.

Painted and Real built-surface shaders use a narrower soft dither taper, a near/far ray-depth gate, a height gate and a slope cutoff; horizontal floors remain opaque. Ground/land and separate stone-face shader materials are unchanged. This is a scoped visual refinement, not proof of all slopes or every mountain configuration.

Actual staged Chromium Painted 844×390 and Real 390×844: nearby crab fades .28 in both, baseline remains opaque, move-away restores nine exact material objects in both. Existing sign fades .12 and restores five objects in each. Eight matched near/far images and eight matched court/lane images. All eight court/lane runs 12/12 projected visibility; horizontal court remains solid, narrower wall-edge dither. Large transparent enemy may still be visible as a ghost silhouette; no native iPhone test. No runtime change to powers or saves. See evidence/146-foreground-occlusion.
Reproduce against locally served before/next directories with CHROME pointing at Chromium, PW_URL to their parent, SCENES=none, FADE_CHECK=1, CANVAS_SHOTS=output; for court/lane use SCENES=court,lane. Staging probes are test only.
Integration: reconcile scenery source with #269 and cutter, world/index with #268/#270; rebuild and increment numeric cache versions.
