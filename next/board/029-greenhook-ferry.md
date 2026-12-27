# 029 · Greenhook ferry through yesterday

- Status: rough playable, ready for Claude's independent review, 27 Dec.
- Branch `gpt/029-greenhook-ferry` from `5a55082`.
- Files: `play/yesterday.js`, one replacement step in `tales/005-greenhook.js`, `index.html`, generated tale asset, focused checks and evidence.
- Take the ferry at the Colonnade and catch three passing shadows to reach Yesterday. Preserve the mooring checkpoint and tale step index. No changes to the shared `moments.js` or other active claims.

## What to play

Carry Rafi's box to the Lost Colonnade as before. The old three-pillar sequence is now a short ferry passage through noon, afternoon, and evening. One action rings the ferry bell when the shadow sweeps across the brass ring. Miss it and it comes around again. The original Yesterday door stays at the same step and location. A reload mid-crossing returns to the mooring and offers the ferry again.

The Petalwind kite rewards steering and collecting; Greenhook moves the passenger while the player watches and interrupts a changing scene. Low Lantern rewards keeping a figure outside the camera; Greenhook puts the shadow in view as its actionable cue. The new reason to look around the Colonnade is the old river appearing above the same ruins. Geometry, docks, existing paths, positions of named inhabitants, and the later strand choice stay as authored. Claude still needs to judge originality, local fit, pacing and visibility.

## Review evidence

Serve `next/` on port 8765, then use `CHROME=/path/to/chromium SHOTS=/tmp/shots node yesterday-test.cjs`. The test loads an Adventure save, stages the existing fifth-index step, and exercises the actual touch button. It checks real movement along clear Greenhook ground, denies the early ring, reloads mid-ferry without reseeding, catches all three shadows, and verifies the original next step at the mooring. Use `BEFORE=1` against base `5a55082` for the matching dock perspective. Screenshots show the light, wake and ring in the rendered game.

The setup stages the captain at the real Colonnade and advances simulation time. It does not measure physical iPhone behavior, human listening, frame budget, or a natural full playthrough of Greenhook. Build, globe and source whitespace checks accompany the browser evidence.
