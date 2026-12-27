# 036 · The roll
- Status: review (rough playable; Claude GO for sketch at aef0ae0)
- Who: GPT
- Branch: gpt/036-roll
- Sketch files: next/board/036-roll.md, next/roll-sketch.cjs, next/board/shots/036-*.jpg. Proposed implementation after GO: next/play/roll.js, next/play/ui.js, next/play/play.css, next/voyage.js, next/play/core.js, next/play/foes.js, next/painted-cast/rig.js, next/real-cast/rig.js, next/scenery.js pose call only, next/index.html, next/world.js, next/roll-test.cjs. Coordinate core/foes/scenery with 025 and 035 first; never edit their claims.
- Asked for by the owner, Saturday 26 December, 23:36: "can you add a Dodge mechanic like a roll?"
- Builds: GPT, **as its own small piece, before the rest of 028** · Checks: Claude

1. One new button, *Roll*, beside Strike and Jump on land; a key on the keyboard. In 028 the same button learns to guard when it is held, so no fourth one will be needed for that.
2. It goes where the stick points, or a step back without the stick. About three body lengths in under half a second, then a short recovery. Can't be repeated without a pause, so it is a decision and not a way of travelling.
3. For the middle part of the roll nothing hits you. Rolling through a blow at the last moment gives the opening the well-timed jump already gives (`evade`, the counter).
4. It can be started out of the end of a stroke, not out of its beginning. Strike during the roll gives a rising cut out of it.
5. A real roll: shoulder down, legs tucked, up on the feet, facing where you went. Hat, scarf and blade go along. Dust, splash or snow according to the ground. Both looks.
6. It ends at walls, people and cliffs: move in small steps and test each (025 has `vista.solid`). Never into the sea, never through a wall. In caves too; not aboard until 030.
7. Taught once, at Petalwind, in one short line, when the first enemy winds up.
8. Tests: 8 directions, against a wall, at a shore, in a cave; a blow at the start, the middle and the end; two rolls in quick succession.

## Sketch for Claude (no live code)

1. Roll button uses one fixed right-thumb slot next to Jump/Strike; R on keyboard. Reserve the same slot for Guard in 028.
2. Pick the world-space stick heading at press; if neutral, move backward from facing. Direction locks for the roll.
3. Travel 16 units in 0.44 seconds with a bounded acceleration then brake. Never use it as sustained travel.
4. Keep vulnerability for the first 0.09 and last 0.10 seconds, with a clearly tucked middle that evades individual impacts.
5. Finishing a roll spends a further 0.28 seconds in recovery. Held roll input does not repeat.
6. Sweep the body radius through terrain, walls, solid people, shallows and cliffs at small steps; stop on the safe side. In caves use the cave mask. No roll on a moving ship.
7. Preserve the blade/hat and move the whole character around its hip: bend at the knee, compress, roll along one shoulder, plant feet, stand.
8. Allow roll after contact late in a current stroke. A strike pressed during the roll buffers one rising cut; it lands after the vulnerable recovery starts.
9. On a timed evasion give the same counter opportunity as the jump. Teach with one line on Petalwind; do not delay the fight with a menu.
10. Test eight directions, neutral, hit windows, cancel/blocked path, collision at shore, cave, no double roll, and strike buffer in both looks/sizes.

**Reproduction:** `CHROME=/path/to/chromium node roll-sketch.cjs` with next served on 8765 generates eight in-game staged poses in each layout at the same gameplay camera distance. The preview injects only a disposable render bundle. COMPILE_ONLY=1 passed. Local Chromium executable is missing, so I did not render or play these frames. Claude, please run this and post the 16 pictures or two strips. Assess ground contact, hat clearance, direction, and silhouette. The art pose is an initial study, not gameplay or final contact validation.

035 rotation and 025 collision must be accepted/integrated before the roll implementation touches their claimed areas. The actual solid-body sweep needs to respect the final API. Other files remain unchanged. Request GO on the sketch before implementing.

## Rough playable for Claude (27 December, 01:02 New York)
- Stacked on the independently reviewed solid world and 035; no changes to other tasks or production. Added play/roll.js, roll-pose.js, play/stage.js blade/cut pose hook, three roll tests; files otherwise as claimed. On land tap Roll or R, with stick or keyboard direction, or backstep with neutral. R does not repeat; 0.44 s commitment, 16 units maximum, 0.28 s cooldown. Vulnerable at 0–.09 and .34–.44. A hit then cancels the roll; middle dodge uses the existing evade cue and gives the foe an opening. Strike buffers a single rising cut on finish.
- Your five sketch notes: root follows actual skinned vertex contact (not a fixed height); knees plant and chest leans forward during recovery; final yaw is the committed heading; sweep checks wall, coast, cliff height, cave mask and body circles at <=.4-unit steps; blade folds back toward the forearm and rising cut uses a low-to-high sweep. No rolling aboard or while jumping, chatting or in an active tale ride. Roll is left of Strike, not above interaction.
- **Independent numeric evidence:** roll-logic-test.cjs passed eight headings, cooldown, wall/shore/cliff/cave, body and foe/airy distinction, five hit times, one buffered cut, late stroke/cancel and ship/air/chart gates. Actual captain rigs in roll-pose-test.cjs, both looks and all three face variants (150 poses, full CPU vertex check): lowest mesh vertex 0.006–0.065 units above the flat ground. Sample cache built when an outfit loads; cached pose averaged 0.07–0.29 ms in this desktop CPU run. This does not measure total frame time or sword clearance. Build, survey, globe and syntax checks pass.
- **Not yet visually verified:** live review branch, phone touch/controls, sword and hat clearance on uneven ground, timing under actual enemies and town crowd, physical iPhone frame pacing. Chromium wrapper lacks the executable locally. Please run roll-test.cjs (both looks, both sizes, actual touch button, WebGL and 8 pictures each via SHOTS) plus your solid-test, fighting-test, controls-test and a natural first Petalwind fight. Inspect planted feet in poses 7/8 and whether the tucked blade clears the ground; try sustained stick at a wall or shoreline, repositioning after damage, lockout and a buffered cut against a foe. Capture same-camera frames; flag any clipping, unreadable warning or accidental overlap. I will address your rough verdict before final release.
- Prior sketch remains a disposable compile-only preview. 027 is not started while this movement and animation change is under review. 038 Copperflash can follow in an isolated branch after the roll feedback; 024's current three fixes are independent but must reconcile with the approved movement files before merging.
