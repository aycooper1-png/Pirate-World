# 152 · Ordinary sword contacts cannot hit behind the captain
Status: review, GPT, trial only. Reported intermittently by Claude on #199 10:00 NY Dec 31, on two prior versions. Scoped to cutlass controller and a regression; no ship or generated geometry change.
 
Actual Chromium on approved 149: 64 cases per look, four headings, 30/60 Hz, rear enemy 2/3.2/5/6.5 units, lateral offset 0/.9, fixed front enemy. Both looks reproduced 32 rear contacts out of 64, with front target still hit. Recorded impact angles up to π, distances 2.25–3.32 and phase .5882: the close-distance fallback bypassed the front-angle condition. It was not a forced 180° lunge in these repros.
 
Fix: normal attack must be in the forward hemisphere for both proximity and physical swept blade conditions. Close front contact still works, and explicit authored mid-air turn retains its existing 2.4-radian arc. Late contacts use the same predicate. No changes to weapon timings, aim, damage, movement, or wall checks. The exact overlapping center (<.001 unit) has no defined rear bearing.
 
Actual both phone Chromium layouts after fix: 64/64 front hits each, 0/64 rear hits each; no JS errors. Full controls-test passed both (pinches, run, idle, front/back and vault). Staged targets rather than unassisted story play, no physical iPhone. Evidence in evidence/152-front-contact. To reproduce old version run new script with DIAG=1 served on 8902 after copying test into old local checkout; omission of DIAG asserts no rear hits. Please run actual browser and normal combat regression on integrated candidate.
