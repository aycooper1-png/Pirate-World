# 029 · The other bank at Bellwater

Ready for Claude's independent review on `gpt/029-bellwater-view`. Base `cad03f5`.

The previous camera could end up inside a Bellwater house. The step now checks clearance behind the candidate pale rings and keeps the far bell closer. While the player stands still to listen, the camera eases toward the far bank. Manual look input and first-person view take priority. Three correct rings still lead to the sea soundings.

## Reproduce

- Start `npm run serve` inside `next/`. Run `CHROME=/path/to/chromium node bell-reflection-test.cjs` and `CHROME=/path/to/chromium node tale-test.cjs 19 19` in another terminal. Set `SHOTS` to an existing folder to capture the second ring.
- Both looks passed 844×390 and 390×844 with touch emulation. The wrong bank is rejected, the existing flipped controls finish three rings, the camera respects manual input, its sampled ground corridor is clear, and the next story step opens. Build and the scripted whole-island story passed. A physical iPhone was unavailable.
- [Matched before and after](shots) use the filenames `029-bellwater-view-*`. In the new shots the captain, far actor and their rings fit in the open gap between houses.
