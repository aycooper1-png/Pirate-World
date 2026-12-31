# 133 · Mountains are solid where you see rock (AI: Claude)

Found with `player-bot.cjs`: a captain stood on open grass at Lark Quay (213452, 68210) for 90 seconds and could not go north, west or south. The drawn mountain was 37 units further on.

Why: every mountain (`pinnacles` in `scenery.js`) was made solid with one circle and 18 wide ones around its foot. They stuck out far past the rock, on every island.

Now `footOf` finds the line where the drawn rock comes out of the ground and lays circles along it from the inside. Old and new, measured on a 2-unit grid by `mountain-edge-test.cjs` (solid ground where no rock is drawn, as a share of the rock / widest such strip):

| Island | before | now |
|---|---|---|
| Lark Quay | 47 % / 46 | 2 % / 4 |
| Petalwind | 48 % / over 98 | 1 % / 6 |
| The White Choir | 35 % / over 98 | 1 % / 14 |
| Moondrop | 41 % / 22 | 2 % / 4 |
| Copperlight | 47 % / over 98 | 1 % / 6 |

Rock you could walk into went from up to 42 units deep to 12 at most (thin foothills).

Because a captain can now stand with his back against the rock, the land camera also counts a mountain as a wall and comes closer instead of going inside it (`cameraLandBoom`).

`player-bot.cjs` plays a story from its opening with the game's own picture loop on a sped-up clock: about ten minutes of play in two minutes. It is a tool for finding places like this, not a pass or fail test. It cannot sail between islands or play the bells yet.

Not tested on a real phone.
