# 179 · The fight camera stands behind the captain

AJ, 1 January, after playing: in a fight everything is too far off to the side, and he is never sure where his captain is and where the others are.

Before: eye 10 to the side and 5.9 behind (captain at 27 % of the width), below his eyes, and a new side for every new target.
Now:
- 12.8 behind, 3 to the side, above him. Captain at 44 % of the width, opponent at 52 %, higher up the picture, the ground between them visible.
- One shoulder for every fight; lock, parry, combo and finish turn the view by at most .24, always the same way.
- Giants: farther back, still behind him.
- A blue ring under the captain while it is a fight (`foes.js`); red is them, gold is the next cut.
- Walking and standing are unchanged. The calmer camera setting still works.

Tests: `shoulder-camera-test.mjs` now demands these positions, `combat-camera-test.cjs`, `shoulder-camera-browser.cjs` in both phone layouts. Not tested on a real phone.

AI: Claude
