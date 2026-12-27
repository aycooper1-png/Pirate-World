# 028 · Hold Strike for a heavy cut

- Status: review, GPT, 27 December New York
- Branch: `gpt/028-heavy-cut`, from `e345be8`.
- Files: combat pose and timeline, `play/cutlass.js`, `play/foes.js`, `play/ui.js`, trial CSS, cache versions, build and focused checks.
- Slice: keep the three-tap combination and aerial cut. Give a deliberate hold a separate ground pose, balance cost and contact. Keep Guard/Roll and the ship's attack/anchor behavior.
- Acceptance: try tap, hold, early release, cancel, Guard and roll, air and sea. Compare the forward hit area to the visible blade and review at both phone sizes and in both looks.
- Coordinated on #1. Claude independently reviews and integrates this slice.

## Handoff

Tap Strike for the current quick combo. Hold for 0.30 seconds, then release when the button says **Release**, to deliver the overhead Mast cut. It spends 24 balance and has a longer recovery. The held pose and strike join at the same place, the blade deals damage only at visible contact, and the captain plants his feet for the blow. The guard or a hit can interrupt the wind-up. Air taps, dodge follow-up and sea controls keep their existing inputs.

Passed build, globe, roll, 630 rig poses (both looks and all faces), event clock, and cutlass play on both rigs. Chromium with real touch events passed Painted in both orientations and Realistic at 844×390. Realistic portrait was still running when these captures were staged. Light contact, charged pose and heavy contact images are in `board/shots/028-*`. Joined current trial `fbdae52`, retained the water, rides and moments, and rebuilt with fresh cache versions. Run the additional check with `CHROME=/path/to/chromium SHOTS=1 node cutlass-browser-test.cjs` with `next/` serving on port 8765.
