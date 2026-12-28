# 061 · Admiral uniforms and harbour order props

| Rank | Cape lining | Collar diamonds |
| --- | --- | --- |
| Rear Admiral | Sea glass | 1 |
| Vice Admiral | Deep teal | 2 |
| Admiral | Indigo | 3 |
| Fleet Admiral | Midnight | 4 |

Each promotion extends the hem and widens the dyed band. Real uses the existing animated cape bone. Painted carries the mantle on its torso rig.

The stage accepts `marine-order-board` with four individually animated notices and `marine-order-parcel` with tied cord and a wax seal. The order branch can emit these kinds at its existing board and parcel positions. This review branch stages both props in the test scene.

| Matched views | Evidence |
| --- | --- |
| Painted ranks | [Front and back](shots/061-painted-admirals.webp) |
| Real ranks | [Front and back](shots/061-real-admirals.webp) |
| Board and parcel | [Both looks](shots/061-order-props.webp) |

Serve `next/` and run `node marine-order-art-browser.cjs` with `PORT` set to that port. The browser check promotes through all four ranks, verifies distinct rendered portraits and the saved rank, and checks both staged models and the motion of all four paper sheets. It runs Painted at 844 × 390 and Real at 390 × 844. Set `SHOTS` to a directory to save rendered views.
