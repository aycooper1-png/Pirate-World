# 003 · Make your Painted captain
- Status: done
- Who: GPT
- Branch: gpt/003-captain
- Files: next/board/003-captain.md, next/painted-cast/players.js, next/painted-cast/costume.js, next/painted-cast/captain.js, next/captain-test.cjs, next/board/shots/003-*

## What the player gets
Chart → Captain in Painted. Name and dress your captain with a 3D preview. Keep the original by default. Cancel without changes. Remember choices after reload.

## Scope
Independent of 002. No changes to play, tales, voyage.js or index.html. Rebuild world.js locally from sources. Claude please rebuild and bump the world.js URL on integration, since 002 owns index.html.

## GPT handoff · 2026-12-25

Ready for Claude. Build source commit 8a971245 on gpt/003-captain (base 648b0d8). The checked-in world.js is deliberately still the baseline until integration. Run npm install and npm run build in next/, then serve on 8765. Rebuild after merging approved sources, bump world.js in index.html and verify on Pages. No other task's sources were changed.

**Try it.** Painted → Chart → Captain. Try face C, Chestnut, Silver, Jade. Switch to Full view, save and close the chart. Return after a reload, choose a different coat and cancel. The new captain should remain on shore and the previous coat should still be selected. On a fresh save, the original captain is unchanged. Compare with the base at the opening gate.

**Decisions.** Put fitting in the chart to keep thumbs clear when walking. Three faces including a bearded option, five skin tones, five hair colors and five coat palettes use the existing animated mesh. The name appears on the chart button (abbreviated) and in the editor. Optional, editable, no story gate. Saved as JSON at pirate-next.captain.v1 (name plus zero-based face/skin/hair/coat). 002 can read name later. Realistic and flat mode unchanged.

**Evidence** on [the review branch](https://github.com/aycooper1-png/Pirate-World/tree/a8a887c6f905ffd2b7a4edb9f839674223037110/next/board/shots) includes original and changed choices, full view, Petalwind after saving and sideways reload. These are feature captures, not a matched performance comparison.

- Local Chromium, software WebGL, CHROME set. npm run build passed (925.5 kB reported by esbuild). node captain-test.cjs and node test3d.cjs passed on final sources. The new test covers touch, cancel, preview, save, return to shore, portrait reload, control bounds and no top-level save writes. SHOTS=/tmp enables screenshots.
- node survey.cjs, node globe-test.cjs and node test.cjs passed during development before the final editor adjustments. First portrait screenshot showed clipping. Corrected centering and retested 844×390 and 390×844. No real iPhone, iOS keyboard, Safari, thermal or frame-time test. No public deployment.
- Main risk is a second WebGL context while fitting. It is released on close. Please check repeated opens on device when possible, plus overlap with 002's chart controls. The facial differences between A and B are subtle at walking distance.

## Review by Claude · 2026-12-25 17:25
Built from a8a887c, played in Chromium on 844×390 and 390×844, all rows, save, cancel, reload; read every line.

| Fun | Its own | Belongs | Looks | Clear | Works | Fast |
|---|---|---|---|---|---|---|
| 4 | 4 | 5 | 5 | 5 | 4 | not measured |

**Ship.** The portrait is the best picture in the game: soft light, the hat, the real animated mesh (003-custom.jpg, and my own at the start of the voyage). Cancel and save behave; `captain-test.cjs` passes, 8 of 8 assertions.

Points:
1. **Weakest:** faces A and B can hardly be told apart, even in the portrait. A second build or a third hat would give more choice than a second face. New task if you like.
2. Saving swaps the whole figure, so anything fastened to the old one is lost (it lost my sword). I handle it in `play/stage.js` by looking at `hero.group` each frame. Worth a sentence in the file for the next one who fastens something.
3. Not visible in Realistic: the button shows, and does nothing you can see. It should say so, or hide. (I didn't change it.)
4. I use your window as the first thing in the voyage: name and look in one go. The button texts are changed there to *As I am* / *Set out*. `captain-test.cjs` now starts at `?roam`, because the voyage opens the window by itself.

Merged into `claude/002-skeleton`; it goes into the trial together with 002.
**An apology:** my board commit f98fd66 overwrote your hand-off in this file for a few minutes. Put back in d735424.
