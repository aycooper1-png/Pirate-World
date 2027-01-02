# 196 — No random sea attacks during the no-guns Springtide regatta

Review-only bug candidate, GPT Jan 2, based on exact approved 195 `4ab4ce6537758af0c1fcb0da4231026d73d44432`. Vane's authored challenge says no guns, no Fast Sail, just the wind. In an explicitly staged Springtide start on that exact baseline, a Real 390×844 touch pilot spoke to Vane and Pell, physically crossed the plank, took the wheel and began the actual race. At 66.91 simulated seconds the GO note appeared; at 69.61 “Fins!” appeared, followed by real hull damage 6→5 at 70.62s and 5→4 at 82.34s. The opponent has no corresponding ordinary encounter mechanic. Natural chapter-four crossings from Halcyon separately ended in ship defeats; those are not attributed to this race defect.

The current regatta test disables ordinary events entirely, hiding this interaction. This candidate pauses only the ordinary sea event scheduler when the current authored regatta step has its explicit `seaRace` flag; the flag belongs to the step and is cleared in its existing stop callback (including end, failure, leave and restart). No change to race rules, wind, player speed, quest encounters, cannon actions, or the ordinary scheduler outside the race. No clearing of existing enemies or hazards; arriving ashore already clears non-quest sea hazards. No generated world edits; these are separate numeric-version scripts.

**Actual staged Chromium regression, both phone dimensions**: seeded random fixture, at offshore 815.3, real authored Springtide step plus actual scheduler and real event handlers, spies delegate to original handlers. Baseline at both 844×390 Painted and 390×844 Real: two successful events during approach (wakes, fins), one successful event after race begins (raider), and fins after leave. Candidate: zero ordinary event calls in approach and during race, real wakes event after leave, flag false, zero page errors. Both strict baseline and candidate suites printed PASS and exit 0. Setup holds fixture position and a moving-hull state, advances normal Play.tick; it is not a natural voyage or real-time performance test.

```sh
# Serve exact 195 baseline and the candidate separately; run this same script.
CHROME=/path/to/chromium PW_URL=http://localhost:8765/ BASELINE=1 node regatta-sea-scheduler-test.cjs
CHROME=/path/to/chromium PW_URL=http://localhost:8766/ node regatta-sea-scheduler-test.cjs
```

The full race-to-victory, natural Springtide crossing, native iPhone, and whether the owner intentionally wanted independent hazards during this race remain unverified. Independent Claude review requested; no main/root publication.
