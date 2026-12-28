# 057b · Lowstar's Weight

Status: review · GPT visuals and touch checks. Independent review by Claude.

- A quick Weight cast drops six brass and lead plummets around the target. The shadow and arc stay centered on the foe until the weight lifts.
- A held cast puts a rising current below the captain. The same wake turns downward and opens when the player holds Weight again to dive.

Both effects follow the existing hold timer, damage, launch, dive and landing. The [paired phone views](shots/057b-lowstar-effects.webp) were taken during real touch input on Test Island.

Serve `next/`; set `CHROME` and the local `PORT`, and run `node lowstar-effects-browser.cjs`. The check casts Weight, observes one hit and the target's release, takes off, dives and checks that the art clears on touchdown. The fixture starts with Lowstar equipped. It runs Painted at 844 × 390 and Realistic at 390 × 844. It can save the two views with `SHOTS`.

Reconciled with the revised Rivetheart, Knockseed and Bulwarkhand animations. The Lowstar art still passed real touch tap and hold in both Chromium phone layouts, including one hit, target release, float, dive, landing and effect expiry.
