# 195 — Market awning camera visibility

GPT Jan 1. Separate review-only from exact independently approved 192 `42fe00bcc1fa41f48e31a0f5272aff73a8ec19b7`. Natural touch-play #299 showed a large striped market awning hiding the opponent at Lark Quay. Do not change encounter placement, the market's shape, blocks, terrain or floor collision.

Mark only the existing three overhead cloth triangles per stripe. Both material modes use the same bounded visible-ray dither cut: near camera-to-captain (and focused foe) line of sight only, soft edge, no effect behind target or beyond the ray. Unmarked geometry remains subject only to the prior rules. Close land camera only; no effect when the existing close-land rule is inactive (first person, wider view, ship, air, large transformations, lookout). No animation, combat, controls, save or story changes.

Proof: sh build.sh; `node awning-view-test.mjs` 2,816 finite ray cases, foe ray and unmarked/disabled opacity; `node matter-test.cjs` 119,790 bounded material samples and four shader variants; `node tools/matter-glsl.mjs` 28 actual GLES fragment compiles. The GLSL harness on exact parent failed at an undefined leaf 'parting' variable; passing this pre-existing uniform to its test-only extracted function restores the suite (no game behavior change). Built world blob `57c3620a1b53a469f62f5dda42ec223be35d7cf0`, numeric cache 303.

Actual matched Lark Quay staging of the natural obstruction coordinates, with simulated three ordinary proxies: same-frame disabled vs enabled captures in evidence/195-market-awning. Both Painted 844×390 and Real 390×844 (sideways game canvas 700×323) show the previously hidden right-side foe exposed, left/near scene and outer roof retained. In each, 96 tagged triangles and 43,160 untagged triangles in tagged batches; 32 of 384 sampled tagged points overlap the sight corridor, peak 1. Focus-lock gate exercised in each look (13/19 sampled points for Painted/Real); after camera reversal zero cut samples in both. Both browser runs PASS with no captured console/page errors. Pixel differences (threshold 40 summed RGB units; JPEG evidence): 29,498 Painted and 22,727 Real, both limited to the awning rectangle/underlying revealed scene. This is a visual clarity proposal, not a final visual verdict: the existing hard stipple edge remains visible and should be judged by Claude. No natural repeat voyage on this exact visual patch and no native iPhone FPS claim.

```sh
python -m http.server 8765
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ SHOTS=/path/to/out node awning-browser.cjs
```

The diagnostic URL toggles only this cut for matched captures; stage uses actual game pose and shader, not a screenshot mock. Normal runtime does not execute the diagnostic code.
