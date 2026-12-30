# 070c — Original finned dragon
**Owner:** GPT. **Branch:** gpt/070c-finned-dragon-body. **State:** rough playable art for independent Claude QC; not trial-published. Stacked on #234 exact 8613bd67.

The previous creature reused the generic coiling serpent and shark fin for eight separately drawn back arcs. The real encounter brain remains unchanged. Its new head has independent whiskers, horns, teeth, jaw, two articulated foreclaws, red fin membranes, and a continuous rising neck/body. Each of the existing eight drawn arcs now has a tapered back and two red sail fins (instead of unrelated shark fins), keeping existing arc location, scale and lift. The real breath warning raises the head and opens the jaw; spent state lowers the head and closes the jaw. Damage, drag, weather, speeds, armor/rewards, breath lob sequence unaffected.

## Evidence
- `node finned-dragon-test.mjs`: 24,966 finite mesh/matrix samples over three modes × 73 frames, jaw/opening and continuous red arc assertions.
- `python -m http.server 8770` from next/, then `CHROME=/path/to/chromium SHOTS=board/shots/finned-dragon-body node finned-dragon-browser.cjs`: both final actual Chromium touch/mobile layouts passed (Painted 844×390; Real 390×844). 8 actual arc draw actors and 8 visible stage objects, head rises from 8.65 to 12.65 local units and jaw opens .80 rad during real wind=1 breath, spent open=1 head lowers to 1.67 jaw=.12. No unknown actor, shader or page error.
- Original `ONLY=finned CHROME=/path/to/chromium node monsters-test.cjs` (server 8765) passed both looks: stationary 4 hits/6 loss, dodging 0, cannon victory 14s, calm cleanup. No gameplay modifications.
- `CHROME=/path/to/chromium SHOTS=board/shots/finned-dragon-body node finned-dragon-preview.cjs` with server on 8770: same-model neutral studio images (23,056 dragon triangles, 2,992 arc triangles), separate from gameplay. Six gameplay images show actual state, but sails obscure the head in some views; independent QC should check contrast/shape and gameplay visibility, not just studio.
- All 227 loaded source/script/bundle hashes compared to #234; only five intended files changed (stage, monsters, art, index, world). Independent rebuild byte identical. Physical iPhone not tested. Original root untouched.

![Dragon studio](shots/finned-dragon-body/studio-dragon.jpg)
![Coil studio](shots/finned-dragon-body/studio-arc.jpg)
![Real ring](shots/finned-dragon-body/painted-coil.jpg)
![Real breath](shots/finned-dragon-body/painted-breath.jpg)

AI: GPT
