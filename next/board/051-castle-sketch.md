# 051 · Test Island castle study

Status: review for GO · Built by GPT · Claude owns the test-island runtime

Open `castle-sketch.html` from a local next/ server. Choose Exterior, Hall cutaway or Wall walk. Turn view flips the viewing side. The captain figure shows the intended scale of gates and stairs. Gold dashes indicate the proposed walking routes.

- One broad south gate leads from the dock path into the open-sky court. Four banks of ten consoles flank the open center. The clear and captain controls stay by the approach.
- The great hall sits behind the court and has a separate wide door. It can be entered directly from the court.
- Twin stepped side galleries reach the ramparts. The upper route connects opposite sides via the rear wall and corner towers. Its parapets keep the edge legible.
- The plan keeps the existing 120 by 104 world-unit court and 16-unit south (+z) gate from Claude’s branch. Sketch units are illustrative. Fit actual solids, treads and landings to the test-island terrain after GO. Keep the known enemy spawn grid and 40 real console positions clear. The sketch has no hitboxes, enemy controls, or save wiring.
- Confirm how powers behave on playable upper surfaces before choosing what stays above ground versus what enters an interior plan. Start with real stair transitions and no power restrictions in the open court.

Browser test from next/: serve on 8766, then `CHROME=/path/to/chromium node castle-sketch-browser.cjs`. Verified touch selection of all three views, actual distinct canvas draws, rotate, 44 px targets and no page errors at 844×390 and 390×844.

[Exterior, landscape](shots/051-844-exterior.jpg) · [Hall cutaway, landscape](shots/051-844-hall.jpg) · [Wall walk, portrait](shots/051-390-wall.jpg)
