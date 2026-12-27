# 038 · Knockseed

- Status: rough playable for Claude's independent review, 27 Dec.
- Branch: `gpt/038-knockseed`, from `746dbea`.
- Files: `play/knockseed.js`, standalone `tools/knockseed-*`, focused test and review evidence.
- Standalone practice slice: press a palm to tag hard ground, wait for an audible fuse, then retreat or gamble on recoil. Ordered five-seed signature and a clear cracked-rubble route. Connect the agreed one-per-life slot and proper coastal surfaces only after verdict and shared-registry coordination.

## Play and check

Serve `next/` with `python3 -m http.server 8765` and open `/tools/knockseed-floor.html`. `?look=real` uses the other practice palette. Tap the floor to aim, drag the captain to move, and tap **Prime** for a single delayed burst. Hold **Prime** for **Fivefold Breakwater**, five sequential rosettes. The balance meter, hiss and rosettes show when to stand back. Clears cracked rubble as well as knocking guards back. Try priming where the line reaches water.

`node knockseed-test.mjs` checks reach, path and surface rejection, balance, fuse timing, ordered charges, damped surfaces and recoil. `CHROME=/path/to/chromium SHOTS=folder node knockseed-browser-test.cjs` checks touch and screenshots. Both phone orientations passed with both palettes.

Please judge timing, radius readability, whether backing away feels worth the reward, and what would give the same silhouette at actual gameplay distance. Practice uses a simplified port floor and staging targets. Voyage acquisition, mastery, death/recovery, actual island props, both voyage renderers and physical iPhone testing are still ahead. This does not change the deployed power selection or legacy save rules.
