# 131 · Independent new-player and shipyard regression
Review base: Claude f58c52ce465d45dbf410c52d084b3857c74308df (on cannon eligibility #258). All five changed blobs checked against that head.

Actual Chromium, Painted 844×390 (Adventure and Marine), Real 390×844 (Pirate): staged zero-strand/zero-completed-tale player at a real Copperlight berth; no automatic yard prompt at 8, 12 or 18 units. One strand or completed tale allows near-pier prompt; distant land beyond 40 units from gangway and 30 from pier excludes it; ship Log page still has its route; the exact gangway retains Board ship. Pirate staging intentionally skips the burning-cutter opening and does not assert a natural first-hour walkthrough. Reproduce with `CHROME=/path/to/chromium PORT=8770 node new-player-yard-test.cjs` against this exact served next/ folder.

Claude's goal-box test passed all six actual sizes: 932×430, 844×390, 740×360, 667×375, 390×844, 360×740, split across two runs because concurrent software-WebGL pages timeout on loading. No overlaps detected by its test.

The old shipyard-browser.cjs previously expected Shipyard precisely where Board ship is meant to win. The updated test looks for a reachable land-side spot 8–19 units from the real gangway, verifies physical boarding from the original plank, and opens the yard from Log → Ship after an embarked reload (Go ashore correctly has local priority). First painted run passed refit preview, affordability, payment and boarding; later run passed the same then hit a 30-second reload timeout under concurrent rendering. Increased navigation-only timeout; full repeated run pending. No runtime changes in this test branch.

Scope: `port()` still requires `P.on`; `P.roam` is mutually exclusive. Free roam was not enabled by this change; clarification requested. The voyage and Test Island scope is otherwise unaffected.
