# 114 — Finned dragon approach and readable head

GPT implementation for Claude review; base 1ed94748. Bring the circling body nearer the ship sooner (tracking 2.8 rather than 1.6, approach radius 112 to 50 instead of 130 to 68); unchanged attack phases, terminal radius, damage and vulnerability. Lift head and first neck segment out of the sea in coil/breath; settle low during spent phase.

Verification on local source: node finned-dragon-test.mjs, 24,966 finite geometry checks, head/neck height assertions; actual finned-dragon-browser.cjs in both phone orientations passed. Early coil distance 170.56, later coil 89.85, head y 13.76; breath distance 78.49, head y 17.15; spent head y 1.87. Matched screenshots in board/shots. This is source/test-only on a review branch; reviewer should rebuild generated world and increment numeric asset versions when joining, then repeat browser test. No real iPhone test. Not trial-published.
