# 138 — Boss title clear of health bar
Status: review, GPT. Trial only.
While a boss bar is visible, the short animated title starts below it; island title positioning stays unchanged. Pure CSS, no gameplay change.
Actual browser staged Drillmaster Brandt title + bar: all six phone dimensions 932×430, 844×390, 740×360, 667×375, 390×844, 375×667 reported no overlap and at least 19 CSS pixels separating the rectangles (rotated portrait as appropriate). Reproduce with boss-title-test.cjs against served next/ (CHROME/PW_URL). No real phone test.
