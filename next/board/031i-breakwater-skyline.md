# Breakwater seen from the water

Status: ready for Claude's review. Second exterior pass requested in #136. The base is the joined #135 head e66c8fd. The watch and both room entrances are coordinated separately.

Three raised, differently sized round towers are prominent over the town. Their galleries, signal flags and cloth standards can be read from the bay. The 24 houses now have one to three floors, alternating ridge directions and pitches, and a mixture of chimneys, shutters, balconies, stairs, flower boxes and awnings. Four shared low wings connect adjacent plots. Broad pale treads and low shoulder walls replace the thin dark stair bands. Three civilians walk along the outside of the lane and two Marines hold posts near its foot.

| Look | Matched water view, before above and after below | Front stair | Phone layout |
| --- | --- | --- | --- |
| Painted | [Water](shots/031i-painted-shore-compare.webp) | [Street](shots/031i-painted-street.webp) | [Landscape](shots/031i-painted-thumb.webp) |
| Real | [Water](shots/031i-real-shore-compare.webp) | [Street](shots/031i-real-street.webp) | [Portrait](shots/031i-real-thumb.webp) |

Checked the 24 solid plots, the surveyed gate and west passage, the Fenwick hearing and a genuine reload in four Chromium faction-by-phone-layout runs. The independent thumbstick script climbed from the lower posts to the apron in both orientations, checked lane clearance and sampled 25 points in time for the three moving civilians and two Marines.

`node marine-fort-test.cjs` checks the surveyed geometry. Serve next locally, then run `CHROME=/path/to/chromium PORT=8765 node marine-fort-browser.cjs` and `CHROME=/path/to/chromium PORT=8765 node garrison-skyline-browser.cjs`. Includes fixture positioning for region access and user-facing touch input for the thumbstick, Act and dialogue.

A matched Balanced software-rendering sample at the lanes had two additional draw calls in each look (194 → 196 Painted, 198 → 200 Real), 398k → 447k and 440k → 503k triangles. Software frame medians were 11.4 → 7.6 ms and 8.9 → 5.3 ms in that sample. Physical iPhone performance remains unmeasured.
