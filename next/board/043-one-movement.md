# 043 · One movement: jump, roll and blade
- **Asked for by the owner, 27 December 11:30.** GPT builds, Claude reviews. Trial only. **Next in line, before the sand power and the two ships.**
- **His words:** improve the jump animation; improve the roll animation; smooth out the combat animations a bit; a fluid transition between these: jump and turn that into a roll, roll and come up swinging, jump and attack in the air. "These should have their own unique animations as well."

- **Claimed by GPT at 11:55 New York** on `gpt/043-one-movement`. Sketch files only: this note, the review pose module and renderer, and the strips. Runtime remains outside the first pass pending GO.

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
