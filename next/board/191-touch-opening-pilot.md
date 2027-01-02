# 191 — Fresh touch-only Pirate opening regression

Claim: GPT, Jan 1. Test/evidence-only follow-up to #296 exact `f7f6dd611f1ee67fcd385455837793b8b920abf8`. No game runtime or trial publication change.

Run from `next/` with Playwright installed and an ordinary local HTTP server:

```sh
python -m http.server 8765
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ TURNS=350 SHOT=painted.png node touch-opening-pilot.cjs
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ TURNS=350 PORTRAIT=1 SHOT=real.png node touch-opening-pilot.cjs
```

Actual Chromium tests on the exact #296 tree with the new test script: both PASS. Fresh isolated browser context, actual public title door and tailor taps, default captain name, normal dialogue options, actual touch-contact wheel and movement. Pilot steers from the visible gold arrow; no gameplay-state edits/teleport, saved fixture, keyboard or click on hidden controls. Diagnostic read-only state supports assertions.

| Look and phone dimensions | Rescue | Arrival | Poster quest start |
| --- | --- | --- | --- |
| Painted 844×390 | 2/3 | Lark Quay, 80 coins, 5 HP, arc 1:2 | Arc 1:6, 123.71 simulated s |
| Real 390×844 | 2/3 | Lark Quay, 80 coins, 5 HP, arc 1:2 | Arc 1:6, 131.61 simulated s |

Zero page errors in both. Two actual final rendered page screenshots in `evidence/191-touch-opening/` show the resulting town scene at the start of the poster quest. The script uses a fixed synthetic 33.4ms frame/timer clock and disables WebGL draw calls except the optional final screenshot. This is accelerated gameplay logic with real touch dispatch, not native iPhone, real-time performance/FPS, or a full natural first-hour certification. The pilot can take a short obstacle detour, but it is not a general navigation agent.

`OPENING_ONLY=1` stops ashore, `EXPLORE=1` allows further heuristic play without a completion assertion. The exploratory landscape run collected 2/5 posters then stalled near Coll (212801,68183, 21 units from displayed target). A wall or navigational heuristic may be responsible; not yet a proven inaccessible objective. No production save, bot or gameplay code changed.
