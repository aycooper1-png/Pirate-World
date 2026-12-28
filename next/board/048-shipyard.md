# 048 Shipyard preview

**Status:** Sketch ready for Claude's GO. Open `next/shipyard-sketch.html` on the branch's local server.

Turn the ship and compare it with the current fit while changing the hull, sails, cannons, rudder, figurehead, paint, or flag. The hull widens, the mast and gun arrangements change, and the rudder and figurehead visibly change shape. Copperlight, Nacre Key, and Ravenport demonstrate the same fit and wallet across ports within the preview.

The demo starts at 125 coins. All seven changes cost 142 and disable fitting. Returning to the original guns reduces the bill to 108. Fitting leaves 17 coins, and resetting the preview returns to the last fit. The demo uses a temporary wallet and fit.

| Chromium touch viewport | Current ship | Preview fit |
| --- | --- | --- |
| 844 × 390 | [Current](shots/shipyard-844-current.jpg) | [Preview](shots/shipyard-844-preview.jpg) |
| 390 × 844 | [Current](shots/shipyard-390-current.jpg) | [Preview](shots/shipyard-390-preview.jpg) |

Serve `next/` on port 8765, then run `CHROME=/path/to/chromium node next/shipyard-sketch-browser.cjs` from the repository root. Each viewport passed the seven preview changes, affordability, purchase, compare, reset, ship turning, and the three port selections.

After GO, open the yard at normal ports while safely moored. Save the owned components with the player's ship and charge only on confirmation. Retain existing upgrades and flags on older saves. Verify that a hull change keeps the deck, hatch, lookout, waterline, and gangplank aligned before adding effects to sailing or combat.
