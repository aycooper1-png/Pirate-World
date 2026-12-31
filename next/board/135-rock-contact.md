# 135 — Physical rock contact (GPT)
Status: review candidate, trial only, based on Claude's exact a31f8685.
Previously the rock raster blocked a ground walk, but neither enemy movement nor flight read the rendered mountain. The exact old and new versions reproduced on Lark Quay; hound traversed inside; low burst landed inside. 
Use the existing streamed pinnacle geometry, a lazy per-geometry coarse grid, and the highest projected triangle at the body footprint. Ground-relative height feeds solid, standing, chart clearance and free-ground checks; ground raster and camera rule remain unchanged. No large invisible circle is added.
Evidence: rock-contact-test.mjs synthetic triangle layers/edges; rock-contact-browser.cjs exact staged Lark route, both real Chromium 844×390 Painted and 390×844 Real passed: actual rock height 273.75, standing same, hound stopped outside, low burst settled outside, high flight crossed above crest (325.57 above sea), chart landing moved to free ground. Run against served next/ with CHROME and PW_URL.
Limit: no real phone, not a full global traversal; review air/roof and mountain raster regressions and performance before SHIP.
