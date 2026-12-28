# 030l · Twenty-metre cutter

The first playable hull from the approved fleet lineup is the player's cutter. Its waterline is 20 m from stern to bow. The bowsprit extends beyond that measurement. The leaded windows, sewn sail patches, timber bands and carved wader use the existing cutter's palette and are original to this hull. The trade hull retains its wider waist and the caged lantern remains available at the shipyard. [Fleet lineup](https://github.com/aycooper1-png/Pirate-World/pull/125)

Bow and stern wave samples and the mooring clearance use the updated hull dimensions. The walking surfaces, deck save coordinates and hold room plans keep their original coordinates inside the model. The wheel and crew remain human-sized.

The included rig in the shop's model viewer. [Painted landscape](shots/030l-cutter-painted.webp) · [Real portrait](shots/030l-cutter-real.webp)

Run `ship-test.cjs` and `ship-deck-browser.cjs` against `next/` in Chromium. They check the rendered 20 m waterline, both hands at the wheel before and after adding crew and fittings, walking aboard and back to shore, steering, the stairs, the hatch, all three lower rooms and a reload at the hatch. Both phone orientations passed those checks.

## Revised exterior with Claude

The hull swells below the rail with stepped plank edges, a higher stern gallery and a ladder on either side. The bowsprit rises about 30 degrees above the foredeck. A leaping flying fish with fanned fins sits below it, and a torn pennant hangs underneath. The hull still measures 20 m at the waterline.

| Look | Broadside | Bow | Stern |
| --- | --- | --- | --- |
| Painted | [Broadside](shots/030l-revised-painted-broadside.webp) | [Bow](shots/030l-revised-painted-bow.webp) | [Stern](shots/030l-revised-painted-stern.webp) |
| Real | [Broadside](shots/030l-revised-real-broadside.webp) | [Bow](shots/030l-revised-real-bow.webp) | [Stern](shots/030l-revised-real-stern.webp) |

The views are 1440 × 900. Run `CHROME=/path/to/chromium SHOTS=/path/to/output node cutter-exterior-browser.cjs` against `next/` to reproduce them.

| At 60 m, from the water | Previous cutter | Revised cutter |
| --- | --- | --- |
| Painted | [Before](shots/030l-previous-painted-waterside.webp) | [After](shots/030l-revised-painted-waterside.webp) |
| Real | [Before](shots/030l-previous-real-waterside.webp) | [After](shots/030l-revised-real-waterside.webp) |
