# 196 — No random sea attacks during the no-guns Springtide regatta

Review-only bug candidate, GPT Jan 2, based on exact approved 195 `4ab4ce6537758af0c1fcb0da4231026d73d44432`. Vane's authored challenge says no guns, no Fast Sail, just the wind. In an explicitly staged Springtide start on that exact baseline, a Real 390×844 touch pilot spoke to Vane and Pell, physically crossed the plank, took the wheel and began the actual race. At 66.91 simulated seconds the GO note appeared; at 69.61 “Fins!” appeared, followed by real hull damage 6→5 at 70.62s and 5→4 at 82.34s. The opponent has no corresponding ordinary encounter mechanic. Natural chapter-four crossings from Halcyon separately ended in ship defeats; those are not attributed to this race defect.

The current regatta test disables ordinary events entirely, hiding this interaction. This candidate pauses the ordinary sea event scheduler and independent non-quest bounty hunter clock when the current authored regatta step has its explicit `seaRace` flag; the flag belongs to the step and is cleared in its existing stop callback (including end, failure, leave and restart). No change to race rules, wind, player speed, authored encounters, cannon actions, or ordinary scheduling and bounty pursuit outside the race. No clearing of existing enemies or hazards; arriving ashore already clears non-quest sea hazards. No generated world edits; these are separate numeric-version scripts.

**Actual staged Chromium regression, both phone dimensions**: seeded random fixture, at offshore 815.3, real authored Springtide step plus actual scheduler and real event handlers, spies delegate to original handlers. Baseline at both 844×390 Painted and 390×844 Real: two successful events during approach (wakes, fins), one successful event after race begins (raider), and fins after leave. Candidate: zero ordinary event calls in approach and during race, real wakes event after leave, flag false, zero page errors. Both strict baseline and candidate suites printed PASS and exit 0. Setup holds fixture position and a moving-hull state, advances normal Play.tick; it is not a natural voyage or real-time performance test.

```sh
# Serve exact 195 baseline and the candidate separately; run this same script.
CHROME=/path/to/chromium PW_URL=http://localhost:8765/ BASELINE=1 node regatta-sea-scheduler-test.cjs
CHROME=/path/to/chromium PW_URL=http://localhost:8766/ node regatta-sea-scheduler-test.cjs
```

**Second, independent source of ambient pursuers:** on the first review candidate `0fe4c8d8019b55bc626b485d2e01a9c319e023b2`, the actual staged touch pilots completed the race in both looks with hull 6/6 through the final gate, but a white Company sail appeared in each race at 155.13/154.53s (the independent poster hunter clock, not ordinary scheduler). Painted lost two hull points *after* reaching step 4:3; both still walked ashore and completed the Vane dialogue at arc 5:0, 307.40/284.29s, zero page errors, Real hull 6/6 and Painted 4/6. The R2 gate pauses this ambient clock only when the same explicit flag is true. Existing enemies are not removed or altered.

**Actual separately isolated hunter fixture:** both phone sizes on exact 195 baseline and the first scheduler-only candidate spawned two actual bounty cutters during an approach, two during an ongoing race and two after leaving, with the bounty held at 1100. R2: zero during either race phase, two after leave, the step still active at the test checkpoint, stop flag false. The test disables ordinary random event handlers only to isolate the hunter; it preserves the real hunter tick and actual cutter construction. Both baseline, partial and R2 two-look suites PASS, no page errors. R2 also independently reran the ordinary scheduler test in both layouts, PASS.

```sh
# On the baseline, first candidate and R2 separately:
CHROME=/path/to/chromium PW_URL=http://localhost:8765/ BASELINE=1 node regatta-poster-pursuit-test.cjs
CHROME=/path/to/chromium PW_URL=http://localhost:8766/ PARTIAL=1 node regatta-poster-pursuit-test.cjs
CHROME=/path/to/chromium PW_URL=http://localhost:8767/ node regatta-poster-pursuit-test.cjs
```

The legacy race harness now resets stale hull-local deck/moor/trip and uses the current synthetic wheel axis rather than the retired walking stick. Actual final legacy-harness pass on exact 195 and R2, each in both phone sizes: 11 wet gates; half-sail zigzag lost at 278s; gold trim won at 233s; full synthetic wheel command 1 and sail 2 held before the gun moved 0 units. After GO (including time for sail deployment), 1381 units; after leaving, 693 units. All four runs exit 0. The first harness revision had mistakenly retained an obsolete stick in the gun-start subtest, so the final version directly asserts the active wheel axis during countdown. The complete build exits 0 and reproduces the exact previous world.js and tales.js Git blobs; no bundled source changes. The new touch pilot uses an earned chapter 4:0 save from #299's chapter-three route, stages only the initial position before title, then uses actual CDP touches and read-only navigation. No game-state writes after title; synthetic time and WebGL draw suppression; not a native-device or real-time performance test.

```sh
CHROME=/path/to/chromium PW_URL=http://localhost:8767/ LOOK=painted node regatta-test.cjs
CHROME=/path/to/chromium PW_URL=http://localhost:8767/ LOOK=real PORTRAIT=1 node regatta-test.cjs
CHROME=/path/to/chromium PW_URL=http://localhost:8767/ RESUME_SAVE=/path/to/earned-painted-4-0.json STAGED_SPRINGTIDE=1 TURNS=2200 node chapter4-regatta-touch-pilot.cjs
CHROME=/path/to/chromium PW_URL=http://localhost:8767/ RESUME_SAVE=/path/to/earned-real-4-0.json STAGED_SPRINGTIDE=1 PORTRAIT=1 TURNS=2200 node chapter4-regatta-touch-pilot.cjs
```

**Final R2 actual touch pilots, both exits 0:** exact local source rebuilt without a bundle diff. Both resumed their separate naturally earned chapter 4:0 saves and staged initial location near the Springtide harbour before title. Painted/Real first race-win step 4:3 at 257.07/257.10s, then anchor physically, plank ashore and Vane dialogue into arc 5:0 at 279.58/280.72s. 466/464 recorded active race samples, minimum hull 6/6 throughout; no hunter note or hull loss even after return, no falls or page errors; final 4/5 HP each, coins 54/40. No unrun visuals or FPS claim; these are actual browser touch interactions, not an uninterrupted natural voyage.

At that first staged review, natural Halcyon→Springtide crossing, native iPhone and whether the owner intentionally wanted other ambient hazards during this race remained unverified (natural follow-up below). Independent Claude review requested; no main/root publication.

### Natural-voyage follow-up (Jan 2, 04:12 New York)
On the unchanged exact R2 runtime `9610ea51330d636f66a5fc8ce4b40aae1c57d8b4`, V4 of the same test-only CDP pilot resumes both separate chapter 4:0 saves earned by the chapter-three pilot in #299 at Halcyon Rise. **No location fixture** (`STAGED_SPRINGTIDE` unset), no state writes after title; initial story destination 37,608 world units away in each. Unlike V3, the open-water pilot reads the current wind polar and coast lookahead to select forward velocity, with an independent broadside/reload-aware preference; same normal touch wheel, sail, cannon, gangway, joystick and dialogue controls. Race steering remains the same direct gate-following approach. Synthetic 33.4ms frames and suppressed rendering, not native phone performance. The prior staged V3 results above remain from the exact R2 parent.

| Observed browser run | Painted 844×390 | Real 390×844 |
| --- | ---: | ---: |
| Natural first landfall (simulated s) | 537.80 | 511.06 |
| Logged pre-race cannon taps | 48 | 32 |
| Lowest sampled hull before arrival (max 6) | 3 | 4 |
| Hull when ashore | 6 | 6 |
| Author race step 4:2 samples | 532 | 516 |
| Minimum sampled hull during race | 6 | 6 |
| Win at 4:3 (simulated s) | 865.66 | 851.58 |
| Complete Vane dialogue into chapter 5:0 (simulated s) | 888.77 | 873.62 |
| Final HP / hull / coins | 5 / 6 / 63 | 5 / 6 / 49 |
| Defeats / uncaught page errors / process exit | 0 / 0 / 0 | 0 / 0 / 0 |

Both completed the natural long crossing, physically anchored and traversed the plank, walked the shore to Merrily, accepted the challenge, returned to the actual departure ship, took the helm, started at the normal gate, finished ahead of her, anchored and walked ashore again, completed dialogue and reached 5:0. Both survived ordinary hostile vessels and reef damage on the passage; Painted also sailed through a storm, and crew patching restored 3→4 before landfall. No poster hunter note during authored race, normal pre-race pursuit was observed, no race hull loss; one Painted note 'Silver fins rise beyond the bow' is the existing non-predator stormray wildlife event (`wild.js`), not hostile fins from the ordinary scheduler. Both regained their race lead after the long headwind leg. These are sampled, naturally resumed browser runs with actual CDP touch, not an uninterrupted fresh title, exhaustive random-seed guarantee, or native iPhone validation.

```sh
# Serve the unchanged exact R2 runtime (or this test-only successor).
CHROME=/path/to/chromium PW_URL=http://localhost:8767/ RESUME_SAVE=/path/to/earned-painted-4-0.json TURNS=4000 node chapter4-regatta-touch-pilot.cjs
CHROME=/path/to/chromium PW_URL=http://localhost:8767/ RESUME_SAVE=/path/to/earned-real-4-0.json PORTRAIT=1 TURNS=4000 node chapter4-regatta-touch-pilot.cjs
```

This follow-up updates only the test script and this evidence card. No game source, cache, generated bundle, main or root change. The owner's desired race rules and native-device performance still need independent confirmation.
