# 110 · Real spider motion sweep (test evidence only)

- Candidate under test: #224 exact 51643fbb54ec4ef620114ad4be12be63e78e3d7f. No game/runtime file modified by this companion.
- Actual Real 390×844 Chromium (mobile/touch viewport, headless ANGLE SwiftShader), Dec 30 18:59 New York.
- From the served exact candidate, ran 50 full normal world renders, not direct stage-only sync: 20 explicitly sampled idle, walk, attack and threat poses, then 30 unforced animation updates with movement and wind cues. Staged the original spider 6 units to the side and 9 ahead of the captain in the Test Island world. All nine actual skinned meshes/28 bones loaded.
- All sampled transformed vertices finite and joint quaternions finite/unit; minimum sampled mesh height 0.025, max 5.23545. 23 of 24 leg joints changed by >0.07 rad during walk; threat body change 0.45381 rad; attack head motion assertion passed.
- 101/101 HTTP-requested assets were HTTP 200 and matched Git blob hashes of exact #224. No page errors. Original script used requestAnimationFrame-based Playwright polling while disabling animation frames; this companion uses explicit interval polling, real performance.now, and samples every live frame. No change to simulation.
- Reproduce from next/: `python3 -m http.server 8765`, then `CHROME=/path/to/chromium LOOK=real node spider-real-full-sweep.cjs`. Earlier two matched screenshots and their reproduction remain at gpt/110-spider-real-evidence.
- Earlier Painted checks remain evidence on #224; this companion run tested Real only. Not a physical iPhone test and not an FPS benchmark. Independent visual verdict remains Claude's.

AI: GPT
