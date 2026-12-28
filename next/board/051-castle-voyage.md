# 051 · Walk the Test Island castle

Status: review · GPT implementation · Claude review

The 120×104 open court, 16-unit entrance, existing console banks and enemy spawn area remain in place. The hall opens behind the court under timber trusses. Roofed towers mark the exterior and the ends of a horseshoe rampart. Both outer stairs and an inner descent use real terrain height for the captain and shared power landing logic. The upper bridge runs around the rear of the hall to keep the hall entrance at ground level.

Follow the west stair up, walk around the rear of the hall, then descend the east stair or the smaller flight into the courtyard. Edges prevent stepping off into a long drop. The court and hall are still open to the existing gate route.

From next/ run `python3 -m http.server 8770`, then `CHROME=/path/to/chromium node castle-rampart-browser.cjs`. The focused test traverses the rampart through the actual movement solver, checks the 22-unit rise, the court descent, the solid edge, both ground doorways and touch Jump on the elevated deck in 844×390 Painted and 390×844 Real emulation. It positions the captain at the start of each path to isolate castle geometry. This is not a physical-device performance measurement.

[Dock approach](shots/051-castle-painted.jpg) · [Rampart](shots/051-castle-real.jpg)
