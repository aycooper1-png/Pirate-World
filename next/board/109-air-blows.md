# 109 · Blows from the air, a clear view in flight, never stuck

**Air.** Strike in flight is a dive on whoever is meant (ring on the ground, head-first body, harder from higher up). Copperflash's flash, Daylace's light, Knockseed's bombs and Tackskin's gum all reach people on the ground from the air. `every-button-test.cjs` checks it for every power that flies.

**View.** Walls open round the captain when they hide him. In flight they opened round the spot on the ground below him; now round himself.

**Sword.** `sword-aim-test.cjs`: 60 positions of an enemy, three to choose from with the thumb, presses during a cut, and the way out of a cut into roll, guard and jump (about 300 ms). With #211 no cut is meant for somebody behind a wall.

**Stuck.** `stuck-test.cjs` pushes the stick eight ways from about 780 tight places in ten towns. On 4ef016c five of them held him; with #212 and `play/unstick.js` none does. unstick only acts when he pushes for half a second and can't get 4 steps away in any direction.

**One press is enough.** `one-press-test.cjs` presses roll, jump, Strike or guard once at seven moments of a cut, a heavy cut, a roll and a jump: 84 presses. On 4ef016c 28 of them were forgotten (a wish was kept .15 s, a cut lets go after .3 and a heavy one later). Now a wish waits until the blade or the roll lets go, and a finger held on Guard during a roll guards when it ends: none lost.

**Trees.** `trunk-test.mjs`: a trunk thinner than the collision grid was solid only when it happened to stand on a grid point; one in five thin ones could be walked through.

**Tried and thrown away.** A camera that climbs over walls: pictures showed the captain was already visible, the first measurement had not known that walls open up.

Not tested on a real phone.
