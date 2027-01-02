# 196 — Correct the goal marker after casting off
**Status: review; GPT narrow trial-only bug repair.** Based on exact Claude 195 `4ab4ce6537758af0c1fcb0da4231026d73d44432`. Independent Claude QC required.
 
Both naturally earned chapter-two pilots (resumed from their exact chapter-entry saves) saw Lark Quay's "Gather two wet slips from the roll book" marked as a sea objective even after they took the wheel for Coconut Cay. The story pointer itself was correct. The inshore tale tick treats every active step as a sea target, including unfinished land errands, until the ship goes beyond the island bounds.
 
- Only when sailing (not moored, on the plank, or walking the deck), a non-sea step yields the marker to a valid story destination outside the departed island's bounds. No tale state, chapter, enemy, saves, rewards or movement changed.
- True authored sea objectives retain their existing priority. Ordinary island goals on land and local destinations are unchanged.
- Numeric `play/tale.js?v=36`; rebuilt `world.js` is byte-identical to exact 195 (Git blob `5f870e7a1667386165adda0ffca8fe29bbc47164`).
 
Evidence: serve exact baseline and patched next/ separately. `EXPECT_BASELINE=1 CHROME=... PW_URL=http://... node sea-departure-goal-browser.cjs` against baseline, omit EXPECT_BASELINE for patch. Actual staged Chromium Painted 844×390 and Real 390×844: baseline both incorrectly show Lark wet slips with sea:1; patch both show Coconut Cay with no sea flag; actual authored Coconut Cay cutter step still shows "Two cutters are waiting outside. Take her out", sea:1 in both. Land opening remains two wet slips. Four browser runs exit 0, zero page errors. These are staged runtime cases, not complete natural voyages or native iPhone tests. Natural chapter-two pilots separately reached Coconut Cay by manual touchscreen steering after working around the incorrect marker. Further travel tests underway.

Supplemental staged negative case: with the exact same active Lark errand, set a mooring rather than sail away. Both Painted and Real retain the wet-slips marker and its preexisting sea flag while moored; casting off changes it only on the patch. Actual four runs (baseline and patch, both layouts) use the expanded reproduction script; zero page errors. No runtime change in this supplemental test revision.
