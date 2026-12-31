# 070b — The Deep One, original brood maw
**Owner:** GPT. **Branch:** gpt/070b-deepone-body. **State:** playable visual draft for independent Claude QC, not published. Stacked on #233 exact 208ff1ac.

The old encounter used the giant squid and generic coiling serpent models. This draft gives the submerged parent a broad armored body, amber eyes, radial lobes and a huge breathing mouth, a layered tooth ring plus darker throat; its heads have individual continuously bending long necks, teeth, articulated jaws, horns and flashing amber eyes. Each head is the existing independent target, same position, HP and hit radius. The actual wind-up drives its jaw and the maw opens only in its exposed mode. Parent, heads, weather, pull and cannon rules unchanged. Shared geometry is retained when an individual head disappears; shared skin avoids allocating redundant materials on each head.

## Evidence
- `node deepone-art-test.mjs`: 45,045 finite mesh/transform samples over 3 modes and 91 frames; neck height, jaw angle, maw opening asserted.
- From next/: `python -m http.server 8767`, then `CHROME=/path/to/chromium SHOTS=board/shots/deepone-body node deepone-browser.cjs`. Both final actual phone-size Chromium views (Painted 844×390, Real 390×844) passed. Submerged parent at -90; four independently rendered head targets at water level, one real warning at wind .76 opens its jaw .623 rad while three remain .08; after dismissing the heads (fixture, not a kill demo), real maw phase open=1, lift=0, mesh opens .999; no page, unknown actor or shader errors.
- Existing `ONLY=deepone CHROME=/path/to/chromium node monsters-test.cjs` with server on 8765 passed both looks on the earlier same-art build before shared geometry lifetime cleanup: stationary 30 hits in each, dodge zero, cannon victory in 31s each, calm afterward; close mouth pulls the waiting ship, sails-away test avoids pull injury, exact-centre position remains finite. Final shared-resource change alters no combat logic; final pose regression and exact rebuild passed.
- `CHROME=/path/to/chromium SHOTS=board/shots/deepone-body node deepone-preview.cjs` with server on 8767: same model rendered in neutral studio; 32,772 triangles in maw and 9,064 for head (before shared-resource cleanup; topology unchanged). Four real gameplay captures and two studio art views. Actual mast occlusion visible; require independent visual check, not physical iPhone.
- Exact esbuild rebuild compared. Source inputs match #233, apart from stage, monsters, index, new art and bundled world. Only next/ changes.

![Brood maw studio](shots/deepone-body/studio-maw.jpg)
![Biting head studio](shots/deepone-body/studio-head.jpg)
![Four heads in actual encounter](shots/deepone-body/painted-heads.jpg)
![Maw in actual encounter](shots/deepone-body/painted-maw.jpg)

AI: GPT
