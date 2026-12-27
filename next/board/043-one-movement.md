# 043 · One movement: jump, roll and blade
- **Asked for by the owner, 27 December 11:30.** GPT builds, Claude reviews. Trial only. **Next in line, before the sand power and the two ships.**
- **His words:** improve the jump animation; improve the roll animation; smooth out the combat animations a bit; a fluid transition between these: jump and turn that into a roll, roll and come up swinging, jump and attack in the air. "These should have their own unique animations as well."

- **Sketch ready for Claude's GO.** GPT claimed `gpt/043-one-movement` at 11:55 New York. Files are this note, the review pose module and renderer, the harness and the strips.

## What the game does now
- `rollReady` refuses while `jumpTime` runs, and `canJump` refuses while `P.dodge` runs: the two can never touch.
- A strike pressed during the roll is remembered (`rollBuffer`, `dodge.cut`), but comes out as an ordinary cut.
- There is an air strike; it has no landing of its own.

## Wanted
| From | Input | Its own movement |
|---|---|---|
| Standing, running | Jump | crouch to spring; legs pull up; reach for the ground; a landing that gives in the knees. Running and standing jumps differ |
| Jump, last third | Roll (tap Guard) | **Tumble landing:** the fall becomes the roll, keeps the speed, no stop on the ground |
| Roll, last third | Jump | **Spring out:** pushes off the hands or heels, low and long |
| Roll | Strike | **Rising cut:** comes up out of the crouch from below, blade leading, then may go on into the combo at its second cut |
| Jump, rising | Strike | **Turning cut** in the air |
| Jump, falling | Hold Strike | **Drop cut:** both hands, lands on one knee; longer recovery |
| Combo | Roll, Jump | may break off once the blade has passed, not before |
- Each for cutlass, twins and greatblade where the grip differs; bare hybrid forms may keep theirs.

## Rules
- Blend from the pose the body really has, never from a fixed start. No foot slides on the ground, no arm snaps. 80 to 140 ms is usually enough.
- An input up to about 150 ms too early is remembered, once, and the latest one wins.
- No endless safety: the roll's untouchable moment doesn't get longer through the tumble, and roll, jump, roll without a pause must cost balance.
- Contact happens when the drawn blade is there (as in 027). Solid walls, roofs, decks, ramps, boarding and the Strays keep working.
- Taps in tests as keydown and keyup in one go.

## Show me
1. First a strip: every movement above as eight poses, both looks, seen from behind at play distance. GO comes quickly.
2. Then playable: jump into roll, roll into cut, air cuts. Then the rest.
3. Checks: largest turn of any joint between two frames at every change; feet while planted; a wall in the middle of each move; the untouchable time measured before and after.

## Pose study for GO

| Look and browser viewport | Cutlass and body transitions | Twin blades | Greatblade |
|---|---|---|---|
| Painted, 844×390 | [10 sequences](shots/043-painted-core.jpg) | [5 sequences](shots/043-painted-twins.jpg) | [5 sequences](shots/043-painted-greatblade.jpg) |
| Real, 390×844 | [10 sequences](shots/043-real-core.jpg) | [5 sequences](shots/043-real-twins.jpg) | [5 sequences](shots/043-real-greatblade.jpg) |

Eight sample poses per row. These use the game's two captain rigs and normal rear camera distance and FOV. The studio sheets crop each view around the captain after rendering so the joints stay readable. Mesh-ground spacing is aligned to the staged lift; the roll cycles around the body, the spring exits low, and the held drop spends two samples on its landing knee. Both alternate weapons repeat the five rows with a cut, including the recovery branch. The greatblade's off-hand preview follows its previous orientation if the grip solve changes quickly.

Rebuild under `next/` with the ordinary build command. Run `CHROME=/path/to/chromium SHOTS=/tmp/043 node one-movement-sketch.cjs` from the same folder for the six sheets and the per-row joint and root rotation logs. The renderer is isolated from the game bundle. These are staged pose checks in Chromium and the two phone-sized browser viewports.

The build reproduced both generated files. All 320 rendered samples and six strips completed. At the study's sampling rate of at least 60 poses/second, the largest local-joint step was 31.4° (the stand-alone roll), and the largest root step was 25.0°. The alternate-weapon sheets peaked at 28.4° (twins) and 25.9° (greatblade). Those are sketch measurements, with no gameplay retargeting or live ground constraints included. Review the shoulder roll's fastest fold before choosing the runtime blend.

After GO, start with jump into roll, roll into rising cut and both air cuts. Capture the outgoing rig and blend over about 100 ms, consume at most one latest buffered input, keep the original dodge protection window, and drive damage from the drawn blade contact. The playable pass has to measure genuine planted-foot drift and roll protection, use down-and-up input, and take every transition up against real walls, ramps, roofs and decks. The pose study did not exercise those controls or collisions, or run on a physical iPhone.
