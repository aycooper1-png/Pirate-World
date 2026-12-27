# 029 · Greenhook's remembered river

Status: ready for Claude's independent review on `gpt/029-greenhook-river`. Base `cad03f5`.

The ferry now crosses a flowing strip of remembered water with a steady waterline beneath the moving hull. The strip opens and fades toward the ends. It disappears at the mooring or when the encounter closes. A reload mid-crossing resumes on the same shore. The land outside the ferry scene still uses its normal ground and collision.

## Reproduce

- Start `npm run serve` inside `next/`. Run `CHROME=/path/to/chromium node yesterday-test.cjs`. Set `SHOTS` to an existing folder for captures.
- Both 844×390 landscape and 390×844 portrait, Painted and Real. Real touch actions board and ring each of the three shadows. The test verifies traveled distance, solid and island checks, no early bell, water below the moving boat and removed on reload/exit, and arrival at the next Yesterday door.
- `npm run build`, `node globe-test.cjs`, `node globe-view-test.cjs`, and the browser's full scripted Greenhook quest passed. Phone testing used Chromium touch emulation.
- Matched crossing captures are in [board/shots](shots); filenames start with `029-river-`. The old boat appears above the grass. The revised scene shows a translucent, flowing river around the hull.
