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

## Jan 2 — resumed chapter-two completion, both phone sizes

Exact 195 joined runtime `4ab4ce6537758af0c1fcb0da4231026d73d44432`. The prior V3 fresh-title touch pilots separately reached arc 2:0 at 171.64s Painted (2 rescues, 4 HP, 84 coins) and 157.68s Real (2 rescues, 3 HP, 80 coins), saving the game normally. The V7 diagnostic resumes those exact browser-owned saves through the normal title. From that point onward no gameplay-state writes, hidden action calls, teleport, scripted damage or fixture edits; only CDP touch inputs, read-only collision-assisted routing/steering, synthetic 33.4ms clock and suppressed drawing.

Both V7 runs physically boarded at Lark, used wheel and anchor, landed by plank at Coconut Cay, walked inland, paid Oke 40 coins and selected a flag, walked back to the same ship, sailed and sank both actual quest cutters using ordinary broadside touch controls, returned to Coconut Cay, walked ashore and completed the authored dialogue. Both strict tests printed PASS, exit 0 and zero page errors.

| Look | Oke arrival | Two cutters defeated (arc 2:6) | Chapter 3:0 | Final HP / hull | Final coins |
| --- | ---: | ---: | ---: | ---: | ---: |
| Painted 844×390 | 145.54s | 411.91s | 420.26s | 5 / 6 | 54 |
| Real 390×844 | 171.29s | 459.56s | 462.64s | 5 / 6 | 40 |

Times are simulated elapsed seconds from resumed load. Ends physically ashore on Coconut Cay, chapter 3 unlocked; chapter 3 travel itself is not tested. Earlier V6 pilots also won the two-cutter encounter but mistakenly re-took the wheel after anchoring; V7 corrected the test pilot's disembark condition, not game code. #311 is a separate review-only correction to the stale departure HUD found during these voyages; V7 used the original exact 195 runtime, not #311.

Reproduce with a naturally earned chapter-two browser save captured by the diagnostic (no save fixtures included here). The script supports a fresh title and `SAVE_DIAGNOSTIC` to capture at arc 2:0, or resume a capture:
```sh
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ SAVE_DIAGNOSTIC=chapter2.json node chapter2-route-pilot.cjs
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ RESUME_SAVE=chapter2.json node chapter2-route-pilot.cjs
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ PORTRAIT=1 RESUME_SAVE=chapter2-portrait.json node chapter2-route-pilot.cjs
```
Capture the portrait save using PORTRAIT=1 on the first command. Fresh uninterrupted full route in V7 has not been observed; only the separate V3 fresh-title through arc 2:0 and V7 actual resumed runs. No native iPhone, unassisted human or FPS claim. No runtime or root changes; request independent review.

## Jan 2 — Halcyon Rise: chapter-three completion, both phone sizes

Continuation of the actual earned V7 chapter-3:0 browser saves above, on exact 195 `4ab4ce6537758af0c1fcb0da4231026d73d44432`. Normal title resume, actual CDP touches with read-only collision-assisted land routing and steering, synthetic 33.4ms clock, drawing suppressed. No game-state writes after title, scripted wounds, teleports, or save fixtures included.

Both pilots boarded their own ship at Coconut Cay, took the wheel, sailed to Halcyon Rise, anchored and physically walked ashore, approached Hester Quill at the manor, completed the eleven-second stillness bargain and the dialogue, fought the actual 13HP Mr. Loss through the ordinary touch Strike/Roll/joystick controls, returned to Quill and completed the first-page dialogue. Strict PASS, exit 0, zero page errors; both reached arc 4:0 ashore.

| Look | Ashore Halcyon | Stillness begins | Mr. Loss defeated | Arc 4:0 | Final HP / hull | Coins |
| --- | ---: | ---: | ---: | ---: | --- | ---: |
| Painted 844×390 | 58.72s | 161.46s | 192.85s | 198.16s | 2/5 HP, 6/6 hull | 54 |
| Real 390×844 | 98.27s | 185.47s | 214.56s | 220.34s | 3.5/5 HP, 6/6 hull | 40 |

All times simulated from resumed title load. Both took real boss damage; no defeat or heal was scripted. Actual earned saves at chapter 4:0 were recorded locally for continuation. Chapter 4 itself is not tested. This is not a continuous fresh-title one-hour, unassisted player, rendered FPS, or native iPhone certification.

Reproduce using the chapter-two pilot's earned `SAVE_PREFIX` files (e.g. `...-3-0.json`), no fixture committed:
```sh
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ RESUME_SAVE=painted-3-0.json SAVE_PREFIX=painted-ch3 node chapter3-route-pilot.cjs
CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ PORTRAIT=1 RESUME_SAVE=real-3-0.json SAVE_PREFIX=real-ch3 node chapter3-route-pilot.cjs
```

A separate short replay with `EXPLORE=1 TURNS=45` on exact #311 `8b3d93091ca519383a6112222d0ed1284b257eb8` verified the previously reported departure-goal bug also affects this leg. Exact 195 baseline logged 9 Painted / 14 Real wrong underway markers (Coconut local hum goal, sea:1); the patched short replays recorded 25/24 correct Halcyon destination markers, zero stale markers and zero errors. Both short replays exit 0, manually checked from the sampled logs; not full chapter play on patched runtime. No game changes in this PR.

## Jan 2 — Chapter 5 boarding geometry preflight (test-only)

On the exact runtime files shared by #299 `dd84f405` and #314 R2 `bbfc51da` (four local/remote source blob hashes matched), `node boarding-lamp-geometry.cjs` exited 0. The existing company and crown boarding plans each expose 27,391 reachable quarter-unit samples and all six stations; every link in the sampled flood fill also checks the midpoint. For each flag, 95,580 lamp-ring/captain-location combinations were checked: 34,515 ring samples initially intersected collision, 301 still intersected after the six spawn corrections, all 301 reached clear floor within five isolated nearest-room correction frames. That is 191,160 combinations total, no unresolved sample. This is a sampled geometry and source-rule diagnostic, not a full battle simulation, native phone test, or permission to change the gameplay. The actual natural Chapter 5 voyage from the separately earned Chapter 5:0 saves is underway; no completion claim here.

## Jan 2 — natural Chapter 5 partial playtest and loss handling (not PASS)

Exact #314 R2 runtime `bbfc51da4770d812d66bdf4ddb64bd2868358da2`, unchanged in this PR. Both earned Chapter 5:0 saves from the previous Springtide test made the ~21,800-unit natural voyage and walked ashore. Painted landfall first sampled 224.66s / Mim advance 331.37s, min hull 6; Real 176.43s / Mim 317.61s, min hull 4, restored 6 upon arrival. Both 5HP/6 hull/0 falls when the real earned Chapter 5:1 save was recorded. V1 was deliberately stopped after the slower direct pilot approach; neither full test passed. The coast-aware V2 then resumed those unmodified actual post-Mim saves, not a staged position, and physically walked the plank, took the wheel, sailed around the island, and matched the moving Settled Account.

| Layout | First aboard | Keys step | Lamp begins | Warden step (lamp survived) | Defeat |
| --- | ---: | ---: | ---: | ---: | ---: |
| Painted 844×390 | 211.55s | 217.86s | 219.66s | 253.83s (3.2 HP) | 261.48s |
| Real 390×844 | 209.17s | 216.59s | 218.29s | 252.36s (1.4 HP) | 256.47s |

Times are sampled simulated seconds from V2 resumed title. Both actually defeated the two turnkeys, found all three keys, completed the 34-second defense, then were defeated by the warden: falls 0→1, returned to the Sweetwater quay with 5HP and hull 6, chapter remains 5:1/board. Both started walking/sailing again; V2 was deliberately stopped rather than repeating a poor fight pilot (exit 130, **not** PASS). No uncaught page errors observed in these runs. This is negative playtest evidence, not proof of a boss bug; the pilot often attacked through the windup and used a short guard. No runtime changes made. No native iPhone/performance or uninterrupted fresh-title claim. The local V3 guard-through-contact retry is separate and not yet certified.

To reproduce with actual `...-5-0.json` saves made by `chapter4-regatta-touch-pilot.cjs` on #314, run `chapter5-entry-touch-pilot.cjs` with `RESUME_SAVE` and `SAVE_PREFIX` (same CHROME, PW_URL, PORTRAIT variables as above). Stop after the earned `...-5-1.json` checkpoint; run `chapter5-boarding-touch-pilot.cjs` with that earned save to reproduce the V2 approach. The scripts exercise normal CDP touch input and read-only navigation, run synthetic 33.4ms clock and suppress draw submissions. Saved fixtures are not committed.


## Jan 2 — defensive V3 replay (both exit 1; not a PASS)

Both separate, previously earned unchanged post-Mim Chapter 5:1 saves were resumed on the same #314 R2 runtime, with ordinary CDP wheel, trim, joystick, hit and held-guard inputs; no game state writes after the title. The new `chapter5-defensive-touch-pilot.cjs` prioritizes holding guard through contact and attacks the Warden only during its recovery. The earlier short-guard strategy was demonstrably insufficient. Real and Painted synthetic time/render suppression limitations remain.

| Layout | First aboard | Keys step | Lamp begins | Warden begins | End |
| --- | ---: | ---: | ---: | ---: | --- |
| Painted 844×390 | 267.82s | 278.85s | 280.62s | 314.88s (4.1 HP) | Defeat 326.07s; restored at 328.48s |
| Real 390×844 | 226.52s | 239.85s | 241.65s | not reached | Test turn limit 273.65s, 2s lamp left, 3.2 HP |

Painted lost one hull point at sea before the prison target appeared (ambient encounter present, cause not isolated), then successfully boarded and completed the lamp. Warden's observed HP was reduced from 27.5 to 20.5, but the captain's Balance was low and the guard broke. Falls 0→1, coins 80→68, Sweetwater quay, 5HP/6 hull, Chapter 5:1 board step restored. No uncaught page errors in either replay. Portrait was still alive, with no falls and 6 hull, when the harness stopped; its Warden fight was **not** tested this time. Both scripts correctly exit 1 on the incomplete chapter assertion. These are difficult or inefficient pilot attempts, not proof of a runtime bug, and not full Chapter 5 completion. The V2 earlier loss recoveries likewise deducted coins (Painted 75→63 and Real 60→51).

Repeat from separately earned `...-5-1.json` files, with `CHROME`, `PW_URL`, `RESUME_SAVE`, and optionally `PORTRAIT=1`; run `node chapter5-defensive-touch-pilot.cjs`. Set `TURNS` high enough to permit the full run; avoid equating a test-limit exit with a game defeat. The next pilot should conserve Balance and avoid starting guard during an active sword swing, and preferably use real movement to sidestep the Warden's large tells. No gameplay files changed. No new iPhone or performance claim.


## Jan 2 — V4 movement/guard conservation (incomplete, both exit 1)

Both separate earned post-Mim Chapter 5:1 saves were resumed on exact unchanged #314 R2 runtime `bbfc51da4770d812d66bdf4ddb64bd2868358da2`. Touch-only movement, helm, attacks, jumping and guard; read-only navigation, synthetic clock and draw suppression. The pilot now avoids holding guard during an active cut and conserves Balance using movement and the Warden's recovery windows. No game code modified.

| Layout | First logged aboard/fight | Keys step | Lamp begins | End |
| --- | ---: | ---: | ---: | --- |
| Painted 844×390 | 201.31s | 211.06s | 212.50s | Warden fight, 246.70s |
| Real 390×844 | 223.14s | 234.00s | 235.50s | Warden fight, 480.09s |

Both defeated the two turnkeys, acquired the three keys and survived the lamp defense at 5HP/6 hull, no falls and no page errors. Neither completed the Warden fight. Painted was stopped by the test pilot's stale lamp goal/stuck counter at the actual transition into the Warden encounter, not by defeat or a confirmed game defect. Real stayed close to the Warden but on the opposite side of a wall, with the pilot's too-close idle rule preventing it from navigating around; Warden retained 29HP, captain retained 5HP and 100 Balance in final combat samples. Exact final coordinates Painted [28.405,44.398], Real [35.763,41.880] with Warden at [32.383,48.586]; both in the prison hold. Real stopped at the test turn cap. Both correctly exit 1 on incomplete chapter assertions, not a PASS.

Reproduce from the earned `...-5-1.json` files using `CHROME`, `PW_URL`, `RESUME_SAVE`, optional `PORTRAIT=1`, and `TURNS=2800 node chapter5-evasive-touch-pilot.cjs`. V5 pilot preparation corrects stale step resets and line-of-sight approach for a blocked boss; results will be reported separately. No native iPhone, normal rendering FPS, unassisted full voyage, or boss defect claimed.


## Jan 2 — V5 line-of-sight approach: one natural Chapter 5 completion

Same exact #314 R2 runtime and independent earned post-Mim 5:1 saves as V4. `chapter5-wall-aware-touch-pilot.cjs` resets progress on an actual nested story step change, chooses clear cave routes around a blocked enemy, does not idle just because a wall-obstructed foe is numerically close, and caps no-boss-damage time at 60 simulated seconds. Ordinary CDP touch controls only after starting from the earned save; no position, HP, story or damage writes. Wind/geometry read-only assistance, synthetic normal frame/timer clock, suppressed draws (not native iPhone or real FPS). Ordinary ambient event RNG still varies between replays.

| Look | Aboard fight | Keys begin | Lamp begins | Result |
| --- | ---: | ---: | ---: | --- |
| Painted 844×390 | 273.64s | 284.96s | 286.83s | Reached Warden, died; returned to Sweetwater quay 339.13s, 5:1, 5HP/6 hull, 60 coins, falls 1; exit 1 |
| Real 390×844 | 214.22s | 225.07s | 226.78s | Warden defeated before 309.61s, left hold and reached 5:2 at 310.21s, walked naturally ashore and to Ottoline's dialogue, final third page delivered and 6:0 at 541.34s (5HP/6 hull, 53 coins, falls 0); exit 0 PASS |

Portrait's minimum sampled HP was 2.5, hull 6, Warden reached 2 HP in final combat sample before defeat; the captain healed naturally on the walk. Actual chapter 6 destination is Rainsong/Barnabas Oake; no travel to Rainsong tested. Painted's minimum sampled hull was 3 during the pursuit, recovered to 4 before boarding, and minimum sampled HP before death 2.5; Warden lowest sampled 22.5. At fatal recovery the true board step was restored and no cave remained. Both zero uncaught page errors. One layout complete, one not; no universal difficulty/bug conclusion.

Reproduce with `TURNS=2800`, `CHROME`, `PW_URL`, separately earned `RESUME_SAVE=...-5-1.json`, `PORTRAIT=1` for Real. Run `node chapter5-wall-aware-touch-pilot.cjs`; optionally `SAVE_PREFIX=...` to retain future earned chapter checkpoints (the observed V5 runs did not use that option). Report the actual outcome, not guaranteed victory from a stochastic replay. No game files modified and no publication.


## Jan 2 — V6 timed-guard retry and earned Chapter 6 checkpoint

Test/evidence only, exact #314 R2 runtime `bbfc51da4770d812d66bdf4ddb64bd2868358da2`. All twelve checked runtime/bundle blobs (index, world, tales, foes, cutlass, roll, UI, core, tale, voyages, sea and moments) match that head. `chapter5-timed-guard-touch-pilot.cjs` waits through the tracking portion of Warden's tell and estimates actual contact time for the visible hold-to-guard input. It still uses ordinary CDP touches, earned separate 5:1 saves, read-only navigation assistance, synthetic frame clock and suppressed drawing. No direct damage, position, progression or game-rule writes.

| Look | First aboard | Keys | Lamp begins | Actual outcome |
| --- | ---: | ---: | ---: | --- |
| Painted 844×390 | 225.35s | 235.54s | 237.04s | Pilot incorrectly stopped at 269.61s with 2s of the lamp remaining, 4.1HP/5 hull/70 coins, zero falls/errors, exit 1. No Warden test this replay. |
| Real 390×844 | 211.80s | 224.66s | 226.53s | Warden defeated, 5:2 at 316.47s, walked ashore and to Ottoline, completed the third page and reached 6:0 at 569.34s. 5HP/5 hull/61 coins, zero falls/errors; exit 0 PASS. |

Real had minimum sampled HP 2.5 and hull 5. 24 timed guard action logs, nine ended in rest; lowest sampled guard Balance 22.4259. Some actions unnecessarily re-guarded an already-evaded dash and one hit landed; this is a reproducible pilot limitation, not evidence that the boss needs rebalancing. Painted's `ROUTE_STUCK` pilot check incorrectly counted time spent defending the lamp as no movement progress; the observed lamp still had four hold bars and 2s left, and the final sample was eight units away. V7 pilot is being separately tested with timer-aware progress and shorter guard timing. No claim of two-layout chapter completion, native phone, FPS, or all-voyage playability.

Reproduce from the independently earned 5:1 save with `CHROME`, `PW_URL`, `RESUME_SAVE`, `SAVE_PREFIX`, `TURNS=2800`, optional `PORTRAIT=1`, and `node chapter5-timed-guard-touch-pilot.cjs`. The observed portrait run retained a genuine 6:0 save after the last dialogue; verified saved arc 6:0 and zero falls. Personal replay save files are local, not part of the PR. No runtime or root files changed.


### Jan 2, 06:50 New York — Chapter 5 Painted landscape V7 complete
- Exact runtime #314 R2 `bbfc51da4770d812d66bdf4ddb64bd2868358da2`, already used for the separate Real portrait V6 completion above. Started from independently earned Chapter 5 step 1 save; actual Chromium CDP touch inputs, read-only route geometry, synthetic simulation clock and reduced draw frequency. This is test-only, not game balance or runtime changes.
- Landscape V7 exit 0, 426 samples: physical boarding 222.66s, keys 232.85s, lamp 234.38s, Warden defeat and step 2 at 311.17s, returned ashore and completed dialogue at Chapter 6 step 0 at 535.02s. End 5 HP, hull 5, 71 coins; minimum sample HP 5 and hull 5; zero falls or page errors. All 19 timed guard episodes ended in rest, minimum recorded Balance 92, and the pilot recorded evasion. The route saves remain local (not committed).
- V7 recognizes the active lamp clock as progress and waits within 25 units when no enemy blocks it, guards at predicted contact within .18s rather than .37 (runtime parry window .24), briefly retreats under 5.5 units during tracking, and does not repeat a guard already evaded. Real V6 and Painted V7 are different pilot revisions; no V7 portrait rerun claimed. Neither native iPhone performance nor normal-clock FPS was measured.


### Jan 2, 06:55 New York — Chapter 6 portrait completion
- `next/chapter6-court-touch-pilot.cjs` requires a genuinely earned Chapter 6:0 save from the preceding pilot and uses actual visible touch controls with read-only route/marker geometry. This run used a **local compatibility join**, not a published commit: #311 `8b3d93091ca519383a6112222d0ed1284b257eb8` tale change, #314 R2 `bbfc51da4770d812d66bdf4ddb64bd2868358da2` sea/voyage changes, #315 `8f33c9c42966383e86041903455869f56a5f106b` boarding copy, built bundles and numeric cache versions. Earlier joined hashes and test results are in #315.
- Actual Real 390x844 exit 0: departed Sweetwater, 71 underway samples (70 destination shown; last near coast correctly Drop anchor), physically moored, walked ashore Rainsong at 221.49s. First court dialogue 288.79s, three evidence items to 6:2 at332.41, 6:3 at336.95, four ordered visible inputs wave/choice/cut line/lamp, 6:4 at374.16, defeated Hob Lyle to 6:5 at433.84, 6:6 at434.98, followed physical path and final witness dialogue, 6:7 at479.44, chapter 7:0 at481.14 simulated seconds. End 5HP/6 hull/61 coins, min sampled HP4.5, zero falls/page errors. Genuine 7:0 save recorded locally, not committed. At start the previous earned hull5 became hull6 on load because existing T.land restores hull; no runtime change claimed.
- Chapter 6 Painted 844x390 same V1 in progress on its separately earned Chapter 6:0 save; no completion claimed yet. Synthetic clock/reduced draw frequency, no native iPhone/FPS. This is test/evidence only, not a gameplay change or request to merge.

### Jan 2, 08:07 New York — Chapter 6 Painted continuation complete (two segments)
- The earlier V1 landscape run on the same local #311/#314/#315 compatibility join (above) reached earned 6:6 at 486.81 simulated seconds, with 333 sampled steps, 5HP/6 hull/71 coins, minimum HP4.5, zero falls and no logged page errors, but was interrupted before completion. The unchanged earned 6:6 save was preserved locally. V2 changes only the initial assertion to accept this earned checkpoint, not runtime rules or gameplay controls.
- V2 resumed the actual earned 6:6 save on that same local runtime. 39 sampled steps, reached 6:7 at 39.94s and 7:0 at 41.65s; 4.5HP/6 hull/71 coins, minimum HP4.5, zero falls/page errors, exit 0. **Chapter 6 completed in two segments, not uninterrupted.** Both genuine separate Chapter 7:0 saves are retained locally, never in the PR. Native iPhone/FPS untested; actual Chromium touch, read-only route aid, synthetic clock and suppressed drawing.
