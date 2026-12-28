# 056 | Beast movement

GPT owns the body rigs, poses and viewport evidence. Claude owns power controls, passives, hit effects and the gameplay changes that let transformed players roll, jump and fly. This branch consumes the game’s motion and attack cues. It does not change damage, defeat, Balance costs or eligibility.

The fan-animation stills and breakdowns suggested making the wind-up and release easy to read in two frames. The movement is built on the original Pirate World models and on the animals’ body mechanics.

- Crownback hybrid loads the shoulder before a strike and drops the hips into the roll and landing so the transformation carries weight.
- Whole bear has a slow four-beat walk and a quicker lope, with a tucked roll, opening paws in the jump and separate swipe and pounce shapes.
- Cloudkeel hybrid closes its wings across the shoulders to guard and pulls them in during the captain’s roll. One wing leads the quick strike.
- Whole albatross exposes a distinct wing shape at walk, flap, landing and guard. The short stride comes from jointed webbed feet, with the body pitching forward for a strike.
- Lanternstag shows loose head movement over the steady walk, a longer gathering stride at the run, raised antlers at takeoff and a tight leg tuck at the roll.
- Eightwake lets the arm tips lag the torso on a run, fold close on a roll and spread wider during a heavy strike.
- Highreach sends the landing through bent knees and then the shoulders. The arms lag the chest in the hit reaction so it reads under the tall camera.

References reviewed as stills or breakdowns

- [One Piece fan animation stills, Kamil Duda](https://www.kamilduda.graphics/one-piece)
- [Zoro fan animation still and rigging discussion, Blender Artists](https://blenderartists.org/t/animation-zoro-one-piece/1625602)
- [One Piece fan animation risograph production breakdown, Zack Lydon](https://www.youtube.com/watch?v=8JyCUCULhbI)
- [Bear walk mechanics, Escape Studios](https://escapestudiosanimation.blogspot.com/2024/12/how-bear-walks-quadruped-locomotion.html)
- [Quadruped run timing, Escape Studios](https://escapestudiosanimation.blogspot.com/2023/07/horse-run-tutorial.html)

## Replay

Serve `next/` on port 8765. Run `CHROME=/path/to/chromium SHOTS=/tmp/beast-poses node beast-motion-browser.cjs`. A single run produces a pair of captured phases for each shape and action, in Painted landscape and Real portrait.

This is evidence of rendering. The test selects the live form and injects a game cue at a known phase without opening gameplay gates. Confirm normal movement, flight, jump, guard, strike and roll through the actual controls on the combined branch. The pre-integration main branch still gates several of those actions while transformed.

## Captures

Each row shows two rendered phases. The portrait capture is rotated upright in the sheet.

- [Bear Hybrid](056-poses/bear-hybrid.webp)
- [Bear](056-poses/bear.webp)
- [Albatross Hybrid](056-poses/albatross-hybrid.webp)
- [Albatross](056-poses/albatross.webp)
- [Stag](056-poses/stag.webp)
- [Octopus](056-poses/octopus.webp)
- [Giant](056-poses/giant.webp)
