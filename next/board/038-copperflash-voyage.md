# 038 — Copperflash in the voyage, review build

This is the first usable Stray integrated onto today's main. It is not a merge of the isolated demo. No root game files changed.

* Discover the floating copper vessel near Petalwind's landing. Its blue beam leads to the normal interaction. Tap Stray or K, hold for Harbour Circuit. The exact pilot's swept three-hop engine and lightweight ribbon visual are reused. One shared combat Balance (18 arc / 48 circuit); no separate refill pool. Grounded counter classes (bosses, golem, archcrab or flagged source), environmental and ranged hazards are not ignored. Same action cannot overlap roll, jump, guard, or active sword input.
* Ownership, mastery and recovery are in the versioned voyage save. Basic arc + hold are accessible immediately to preserve the approved feel. Eight casts unlock a two-hop tap; 24 add a 180 ms timed Meeting. A real wash-ashore defeat removes ownership before the ordinary atomic save, leaves a named recovery island in the log, and drops a mastery step. Roam cannot take a Stray or alter the existing voyage. The first found item is the only one currently built.
* Existing knot keys remain intact; no knot benefits combine with an owned Copperflash. This is deliberately transitional: existing unpowered captains retain the old knots until Crownback and Knockseed are accepted, at which point the three-way legacy choice, teachers and rewards, migration retirement, and story wording can be changed coherently. The slot records the original archive and pending offer. No invented unplayable choice.
* Not yet done: named rival using Copperflash, bespoke noncombat fixtures, other powers, full removal of legacy knots, actual browser and real phone validation.

## Independent review request
1. New voyage: find spark by the landing, normal interaction; use tap and hold in three crowded towns; confirm both looks and portrait/landscape. Use the normal route, no demo flag.
2. Test first and third person with a route near walls, a beach, docks, on a ship, inside a cave, mid-roll, modal open, and with held input interrupted. Test ordinary attack, shots, grounded counter, repeated casts and shared Balance.
3. Save with ownership, kill captain, reload *during* fade, verify recovery clue and only one ordinary loss. Sail to recovery island, reacquire. Check legacy save and free roam. Check actual speed meter and test UI overlap.
4. Baseline build: no overwriting helm, sword or other current-main files. Run node next/tests/copper-voyage.cjs (12 deterministic cases, real core save/fall, mocked environmental/visual authorities). Previous demo's 120 site cast passes are evidence for the reused pilot engine only, not this integration.

### Reconciled after 041 and 029 approvals
Updated to main fbdae526. Sea phase, dynamic quality, gangway, rides, moments and both script versions retained. World cache v78, generated bundle and all 12 local checks pass against the new core.
