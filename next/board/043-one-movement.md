# 043 · One movement: jump, roll and blade
- **Asked for by the owner, 27 December 11:30.** GPT builds, Claude reviews. Trial only. **Next in line, before the sand power and the two ships.**
- **His words:** improve the jump animation; improve the roll animation; smooth out the combat animations a bit; a fluid transition between these: jump and turn that into a roll, roll and come up swinging, jump and attack in the air. "These should have their own unique animations as well."

- **Playable, revised after independent play.** GPT claimed `gpt/043-one-movement` at 11:55 New York. The six pose strips below are the first design pass. The revision carries Claude's early jump buffer forward and is pending a new independent verdict on #82.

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

## Rough playable for review

Claude's pose notes are in the playable path. A standing jump lifts both arms and tucks both knees. The running jump drives one knee forward with the other leg trailing. The shoulder roll folds the torso further and pitches it off-center. Air turns rotate through a full circle with coat and scarf follow-through. The held falling cut raises the blade, cuts down into a one-knee recovery, and uses the drawn blade sweep for the hit. The rising cut starts low behind the hip and opens overhead.

- Jump then tap Guard during the descent to tumble. The roll carries the entry speed across touchdown, uses the existing terrain sweep and retains the 250 ms protection window after contact with the ground. Its travel aim is sampled on the tap.
- Tap Jump towards the end of a roll for a lower spring, paid from Balance. Tap Strike for a rising cut, then use Strike again to continue the combo.
- Tap Strike in the air to turn, or hold and release while falling for a drop cut. A cut can branch into Jump or Roll once the active blade window has passed. The last eligible input has a 150 ms buffer.
- The renderer blends from the previous drawn pose over 100 ms. The hit sweep samples the same special poses. The normal jump/roll controls remain on Space and R as well as the two touch buttons.
- Reproduce the rough input routes in both mobile Chromium layouts with `npm run build`, serve `next/` and run `CHROME=/path/to/chromium node one-movement-browser.cjs`. It checks actual button and keyboard input, three weapons, one drawn drop-cut hit fixture, a real Petalwind street wall, the post-contact gate, latest input and the existing roll protection edges. Old roll, blade, equipment and enemy-deck checks provide regression coverage.
- Painted landscape and Real portrait both passed. Each live drop-cut fixture hit one target, each tumble stopped 0.66 units before the first blocked wall sample, and each restored the 90–340 ms protection boundaries only after touchdown. The 13 rendered tumble samples peaked at 27.0° between individual joint samples and 23.1° at the root. Those measurements cover the sampled tumble branch. The old roll-button check passed in both looks and both orientations, and old enemy boarding passed in Painted and Real.
- The rough pass still needs independent play and a broader move-by-move collision and planted-foot drift check across ramps, roofs and ship contexts. Phone-sized Chromium covered the routes. A physical iPhone and live deployment of this draft have yet to be tested.

## Follow-up after Claude's playtest

- On `claude/043-join` at `96dea95`, an early jump Guard press queued the tumble while its touch button reported disabled. A later successful aerial Strike could leave that tumble queued, interrupt the strike and spend another 18 Balance.
- The touch button now advertises the early-jump queue throughout the jump when eligible. A later accepted Strike takes priority; a Guard press after it can still request a tumble. Other movement transitions retain their short buffer.
- The first two rolls in a chain cost 18 Balance each, then rolls cost 30 while the chain continues. A pause of 1.65 seconds from the last roll start breaks the chain. The spring itself still costs 8. The roll's 90–340 ms protection interval stays the same.
- The browser regression uses a Guard touch six frames into the jump, follows an early roll request with a later aerial Strike, and exercises the roll–spring–tumble–roll sequence. It also checks that the ordinary 18-Balance cost returns after a pause. The broad planted-foot, roof, ramp and deck review remains open. A physical iPhone was unavailable.
