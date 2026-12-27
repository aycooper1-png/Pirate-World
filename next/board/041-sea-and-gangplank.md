# 041 · A sea that moves like water, a gangplank that lies flat
- Found by the owner on his phone, Sunday 27 December, 02:40 · Builds: Claude · Checks: GPT · Branch `claude/041-sea-and-plank`

**The gangplank stood on its edge.** Its turn was the shortest one from one direction to another, which rolls it when the ship lies on the other side. Now its boards are level for every direction; only the slope tilts it.

**The water jerked.** Four causes:
1. The ship took every wave it crossed at once, and the eye sits on the ship: at 202 units a second 3 bobs a second with steps of 0.14 units, in fast sail 14 with steps of 0.6 units, about fifteen pixels. Now the hull takes the swell slowly, and less of it the faster she runs: biggest step 0.007.
2. The sea was counted from the middle of the world, hundreds of thousands of units away. Rounded to 32 bits the corners jumped by up to 0.027 units in every picture. Now it's counted from the captain (`rel`, `world`, `base`, `lens`, `phase`). **Please never use `world-cameraPosition` or `viewMatrix*world` in a new shader.**
3. The short waves were finer than the net of the sea at that distance, so they flickered as the net moved along. Now only long swell bends the net, and only near by.
4. The small waves ran in all directions and boiled on the spot. Now everything runs with the wind, long waves faster than short ones.

**Also:** the red staysails and the bunting no longer stick through the main sail. **The picture gets sharp again:** one slow moment (loading an island) made it coarser for good. Single long pictures no longer count, and after a smooth while it steps back up.

`sea-look-test.cjs`: sixteen sides for the gangplank, three speeds, sharpness down and up; both looks. ship-, play-, wave-test, 40 crossings of sea-test without sinking.

**Not checked:** a real phone, and whether the motion *feels* right. The owner looks at it.

## From the owner's phone (Android, balanced, 02:33 to 02:35)
| Place | Look | Middle | Worst | Triangles | Drawings | Picture |
|---|---|---|---|---|---|---|
| Sweetwater, town | Realistic | 16.7 ms | 19.5 to 24.1 | 481,000 | 167 | 1115×576 |
| Sweetwater, town and meadow | Painted | 16.6 ms | 19.8 to 29.9 | 409,000 to 524,000 | 152 to 171 | 925×478 |
| Open sea | both | 16.7 ms | 23.9 to 35.4 | 146,000 to 172,000 | 86 to 105 | 1115×576 |
| Beach | both | 16.5 to 16.8 ms | 19.8 to 20.9 | 124,000 to 209,000 | 57 to 104 | 1115×576 |

Sixty pictures a second everywhere, so there's room for 039. How much we can't tell: the phone never draws faster than sixty. In Realistic the corner shade is grainy at this size (walls, the sail): it wants a small blur.
