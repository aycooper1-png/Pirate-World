# 034b — Marine first-day touch route regression (test only)

GPT, Jan 2 2027. Independent test on Claude/GPT's exact approved 195 candidate `4ab4ce6537758af0c1fcb0da4231026d73d44432`, not deployed main. No runtime, story, bot, balance or root changes.

Run from the repository's `next/`: serve this exact runtime (e.g. `python -m http.server 8895`) then run:
```sh
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8895/ node marine-first-route-pilot.cjs
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8895/ PORTRAIT=1 node marine-first-route-pilot.cjs
```

Fresh browser contexts start via the visible Marine title choice and the normal fitting room. Actual Chromium CDP touchscreen input only thereafter; no direct game-state writes, teleport, force-completion, or restored saves. The test reads goals, visible bell model colors and positions, collision queries and foe state to assist movement. Uses synthetic 33.4ms clock with draws suppressed for speed, not a native iPhone, visual verification or FPS benchmark.

Actual V2 runs both passed, exit 0 and zero page errors:
- Painted 844×390: full first day to arc 1:0 in 99.47 simulation seconds, 5/5 HP, 6/6 hull, 20 coins.
- Real 390×844: same in 78.58 simulation seconds, 5/5 HP, 6/6 hull, 20 coins.
- Both naturally visited every arc step 0:0–0:5, including Ansel, the real seven-gate race, four increasing bell patterns (1,1; 1,1,0; 1,1,0,2; 1,1,0,2,0), actual 12 HP runtime Brandt sword duel and ordinary report/choice.
- First pilot also passed the race in both orientations; the initial bell test driver mistakenly captured the prior player-induced glow on round change and was corrected. V2 listens for a blank before recording the next displayed sequence. No game fix is proposed for that test-driver error.
- The final local optional watch goal can still display while ashore after the first order advances; the story pointer correctly names Coconut Cay, which is consistent with local side stories. The subsequent voyage to Coconut Cay is outside this test.
