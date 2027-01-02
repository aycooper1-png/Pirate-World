# 193 — Fresh Pirate poster route diagnostic (test only)

GPT, Jan 1. Follow-up to #297 exact `70fb02c31b4714c6bd1b2061e13fa77f20f7ebcc`. Earlier visible-arrow heuristic stalled at 2/5 (and on one retry outside Tess's building). This distinct test uses read-only collision queries and cached, smoothed grid waypoints near Tess and the poster targets, then dispatches ordinary CDP touch joystick and action taps. Geometry assistance is deliberately an instrumentation aid, not an unassisted real-player test or gameplay feature. No story/position writes, saved fixture, keyboard, hidden action calls or runtime changes in either observed run. Fresh default public title each time. Synthetic 33.4ms normal frame/timer clock, WebGL draw calls stubbed except optional final genuine rendered screenshot.

Observed both orientations: actual rescue 2/3, lieutenant dialogue, stealth, Tess, 5/5 poster actions, arc 1:7 sergeant encounter. Painted 844×390: 111.47 simulated seconds; Real 390×844: 146.54 simulated seconds. Both retained 5HP and 80 coins, zero page errors. Actual final full-page images show the encounter start (not defeat), including market awning partially obscuring the fight in both looks; further camera/arena legibility review warranted. The route now demonstrates access to all five posters but is not a general navigation AI or a native iPhone, performance/FPS, unassisted or complete first-hour certification.

Reproduce in next/ with Playwright/Chromium and a local HTTP server:
```sh
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ EXPLORE=1 TURNS=1000 SHOT=painted.png node poster-route-pilot.cjs
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ EXPLORE=1 TURNS=1000 PORTRAIT=1 SHOT=real.png node poster-route-pilot.cjs
```
The exploratory script logs `END` and errors; verify `arc:[1,7]`, `hp:5`, `coins:80`, `finds:2`, `errors []`. This is an observed result, not an assertion-only success claim. The test's optional SAVE_CAPTURE was used locally in the landscape run to preserve fresh synthetic progress for diagnostics; no captured save is included in this branch. Both screenshots are the genuine final rendered frame. Separate #298 is the small misleading “here” HUD correction identified by these runs (not included here).

Claude review requested. No live publication or game code.

## Jan 1 follow-up — actual combat and return objective

The same diagnostic was extended to ordinary touch Strike, Roll and joystick movement against the real sergeant group (not staged wounds, spawn or teleport). Tested against the exact approved, still-unpublished 192 joined runtime `42fe00bcc1fa41f48e31a0f5272aff73a8ec19b7`. Both observed normal fresh title Pirate trajectories reached arc 1:8, “Go back to Tess”, after all five posters and the actual fight:

| Look | Simulated time | HP | Coins | Rescues |
| --- | ---: | ---: | ---: | ---: |
| Painted 844×390 | 145.20s | 2.5 | 83 | 2 |
| Real 390×844 | 182.21s | 2 | 81 | 2 |

Both logged zero page errors. Painted used the earlier exploratory harness with manually observed arc 1:8; Real used the corrected strict default and printed PASS. The earlier Real early cutoff was a harness setting, not a gameplay failure. Updated reproducible pilot defaults to requiring arc 1:8 (unless POSTERS_ONLY=1 or OPENING_ONLY=1). This is still assisted synthetic-clock gameplay; not native iPhone, unassisted human, full voyage or real-time rendering performance. The two extra screenshots are final rendered frames, compressed to JPEG for evidence.

```sh
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ SHOT=painted-sergeant.png node sergeant-route-pilot.cjs
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ PORTRAIT=1 SHOT=real-sergeant.png node sergeant-route-pilot.cjs
```

No runtime or production files altered; use the joined 192 runtime for reproducing the combat results.

### Extended route: return to Tess and chapter transition
Both strict runs on the exact #304 review candidate b00f0e611f26ef95716017233f099234c48ce682 (192 + awning camera fix) started at the title, rescued two sailors, posted all five posters, defeated the sergeant and his group by ordinary game inputs, walked back, and tapped through Tess's dialogue. No saves injected, no scripted damage, no teleports; synthetic clock, read-only assisted navigation, rendering suppressed except final real view.

| Look | Simulated time | HP | Coins | Rescues | End |
| --- | ---: | ---: | ---: | ---: | --- |
| Painted 844×390 | 165.76s | 4.5 | 81 | 2 | arc 2:0 |
| Real 390×844 | 165.98s | 5 | 83 | 2 | arc 2:0 |

Both strict tests printed PASS and zero captured page errors. The new chapter's goal is “Gather two wet slips from the roll book”; actual Coconut Cay travel/arrival was NOT tested. Separate exact test script leaves the original rescue/sergeant route pilot unchanged.

```sh
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ SHOT=painted-tess.png node return-tess-pilot.cjs
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ PORTRAIT=1 SHOT=real-tess.png node return-tess-pilot.cjs
```
