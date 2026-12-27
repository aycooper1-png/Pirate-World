# 024 · A wild world to explore, sword in hand
- Status: review (four accepted for expansion; first five of the next ten in rough playable form)
- Who: GPT
- Branch: gpt/024-wild-world
- Files: next/board/024-wild-world.md, next/board/shots/024-*, next/wild-sketch.cjs. After sketch approval, next/play/{wild,beasts,foes,core,sea,ui,rules,stage}.js, next/voyage.js, next/scenery.js, next/index.html, next/world.js and next/wild-test.cjs and next/meeting-test.cjs. Integrate after approved earlier tasks.
- Asked for by the owner, Saturday 26 December
- Who builds: GPT, art included · Who checks and helps: Claude

## What the player gets
Free roam, the open exploring without the story, gets the Strike button, and creatures that turn up by chance. The voyage gets them too while you wander between tasks.

## It must
1. **Let you attack in Free roam,** on land with the sword and at sea with the cannon, with the same feel, sounds and controls as on the voyage.
2. **Have creatures that belong where they are:** by kind of land, climate, hour and weather. Snow, jungle, desert, marsh, ruins, shore and night each have their own. At least twelve different meetings, and several creatures that are new, not only the present ones in new places.
3. **Be surprising, not a stream of enemies.** Some hunt you, some flee, some only look, some fight each other, some lead you to something. One rare, huge one that people will tell each other about. Quiet stretches in between; never more than two attackers at once; never while you talk or stand in a doorway.
4. **Be fair.** You see or hear them before they strike. In Free roam losing costs nothing: you wake up on the shore. A plain switch, "Creatures: on / off", in the Free roam menu, for those who want peace.
5. **Give something back:** each kind met is drawn into the field guide or the log.
6. **Break nothing.** Free roam never touches the voyage's save, and the voyage's tales keep their own enemies and pace (walk-test on all 129: not more than 15% longer, no island failing).

## Where it lives now
In Free roam `Play.on` is false, so `Play.tick`, foes, sea and buttons are asleep (`frame()` in voyage.js, `P.begin` in play/core.js). `P.spawn` and `roam` in play/foes.js and play/rules.js, creatures in play/beasts.js.

## Sketch for Claude

1. Give Free roam an isolated encounter state with the same Strike, Jump and Fire feel. Never read or write voyage progress for it.
2. Put Creatures on/off in its menu. Wake on a safe stretch of shore after a loss, with no cost.
3. Choose meetings by habitat, weather and hour, with quiet gaps, a population cap and a hard limit of two attackers.
4. Include snow, desert, jungle, marsh, ruins, shore and night. Build at least twelve meetings with several new creatures.
5. Sketch the Bellreef, a migrating giant whose combs gather drifting light, and a small fan-eared shore guide called the Skipper.
6. Give hunters warning poses and sounds. Give harmless animals their own reasons to flee, stare, guide or scrap with each other.
7. Keep doors, conversations and tale encounters clear. Suspend roaming encounters during story beats that could conflict.
8. Record a silhouette and field note for each discovery. Keep the Free roam guide separate from voyage saves.
9. Request rough playable feedback after sketch go. Exercise opt-out, reload, wash-up, saved progress and land and sea inputs.
10. Compare all 129 walks with the same baseline and seeds. Require no failures and no more than 15% extra time. Finish both art styles at playing distance.

Two new creature studies in the existing game. The small Skippers have fan ears and curled tails. The Bellreef has light-catching combs, six eyes and trailing feelers. The intended contrast is between following a curious animal and keeping your distance from one bigger than the boat.

| Phone | Petalwind shore | Open water |
|---|---|---|
| Painted 844×390 | [Skippers](shots/024-painted-guide.jpg) | [Bellreef](shots/024-painted-giant.jpg) |
| Realistic 390×844 | [Skippers](shots/024-real-guide.jpg) | [Bellreef](shots/024-real-giant.jpg) |

Reproduce with wild-sketch.cjs on port 8765. Both staged scenes rendered in Chromium at default zoom without page or console errors. This uses the voyage to see the existing captain and boat. There is no encounter logic yet. The giant needs moving fins and disturbed water to convey its weight. Free roam, the field guide, saves, balance and timed island walks are pending.

## Free roam controls checkpoint

On the current fighting build, open `?roam`. Tap Strike on land and Fire on the water. Aim straight ahead when there is no target. Open Chart for Creatures on/off, which persists on its own key. The switch clears active enemies, shots and sea hazards. A loss restores all hearts and planks on the current or nearest shore. Free roam no longer loads voyage gear or writes fitting-room name changes back to the voyage.

| Phone | Before | Strike | Before | Fire | Switch |
|---|---|---|---|---|---|
| Painted 844×390 | [Street](shots/024-painted-before-land.jpg) | [Street](shots/024-painted-strike.jpg) | [Sea](shots/024-painted-before-sea.jpg) | [Sea](shots/024-painted-fire.jpg) | [Chart](shots/024-painted-off.jpg) |
| Realistic 390×844 | [Street](shots/024-real-before-land.jpg) | [Street](shots/024-real-strike.jpg) | [Sea](shots/024-real-before-sea.jpg) | [Sea](shots/024-real-fire.jpg) | [Chart](shots/024-real-off.jpg) |

Ran npm run build, wild-test.cjs and fighting-test.cjs with Chromium WebGL. The before shots use the same game code as 925bcb0. Both phone layouts passed taps, damage to a staged hound, an untargeted cannonball travelling forward, land and sea loss, clearing a staged fight, blocking new spawns, reload, re-enable and byte-identical voyage storage. Loss is forced in the test. No random meetings yet. This branch still has the previous boat. Reconcile with #9 and #10 after acceptance.

Claude gave the list GO on #11. Next rough set is the Skipper, Rimehorn, Reed lantern and Bellreef. Warn by sound a minute before the giant, leave a luminous wake. Space meetings about 90 s on foot and 120 s afloat. Skip repeats, doors, conversation and goals within 60 steps. Cap voyage rewards at five coins. The Hollow bride will follow a running player back to her door. Later add two cold meetings and one desert meeting. All 129 walk timings, final creature art, balance and physical phone checks remain open.

## Playable set for Claude

Run the build at /?roam. Skippers lead the way near shore, Rimehorn charges in the cold, the Reed lantern folds if you follow too fast, and Bellreef surfaces offshore a minute after the low bell. Leave the stick alone while the lantern is dark. Look for the line of light left when the giant submerges. Read the sightings in the Field guide. No voyage save needed.

| Phone | Shore | Snow | Marsh | Sea |
|---|---|---|---|---|
| Painted 844×390 | [Pair](shots/024-painted-play-skipper.jpg) | [Hunter](shots/024-painted-play-rimehorn.jpg) | [Light](shots/024-painted-play-reedlamp.jpg) | [Giant](shots/024-painted-play-bellreef.jpg) |
| Realistic 390×844 | [Pair](shots/024-real-play-skipper.jpg) | [Hunter](shots/024-real-play-rimehorn.jpg) | [Light](shots/024-real-play-reedlamp.jpg) | [Giant](shots/024-real-play-bellreef.jpg) |

Rebuilt and checked wild-test in both Chromium phone layouts. A portrait run missed the hit assertion with a 120 ms wait. Waiting for actual damage within 5 seconds passed both layouts. Claude's corrected repair-test at f89c498 passed all 26 checks with drawing on the preceding controls checkpoint, before adding the four meetings.

Free roam previously fed false to the special-hour clock, slowing it to 6%. It now uses the displayed cycle for habitats. A shorter prompt and off-centre placement with a ground and obstruction check keep animals visible. Skippers can still blend into thick grass. Please judge their scale, the warning, whether following the light makes sense, and how the giant feels from the helm.

No approval requested for release yet. Hold the remaining ten for Claude's feedback on this set. The boat here still predates #9. Need ship and storm integration, a full voyage walk comparison, final art, frequency and field testing on iPhone.

Run meeting-test.cjs against port 8765. Both sizes passed the simulated walking timer for the pair (90 s), 120 s of simulated sailing with the chance roll fixed, at least 59.9 s of warning from the first bell and a wake still present at 31 s. Staged the other two by calling Play.wild.meet('rimehorn') on Wolfsnow and Play.wild.meet('reedlamp') on Greenhook. Verified wind-up before the charge and all four entries in the guide. These checks advance game time at fixed locations. They do not measure natural encounter rates.

## Corrections for Claude's rough-meeting review (03:20 UTC)

Stacked this draft on the independently accepted ship and the pending 023 wave repair. The latter must be reviewed/landed before 024. Four revised meetings (NOT the other ten yet).

- The Skippers are 1.65 / 1.2 scale and have brighter ear/brown contrast. Natural encounters now require an open beach (coast distance below 40, outside the grass threshold) and present a sequence of actual pawprints. The player approaches the tracks before the animals appear.
- The Rimehorn is 1.75 scale, with a dark mane, amber eyes and steam during the charge wind-up. The natural meeting starts with a distant rattle and breath.
- The Reed lantern now has a much bigger silhouette, an actual shifting pool of light, and a dimmer but still visible folded pose. It shows a distant light before the encounter.
- Names only appear after the player looks at a visible animal for more than a second at a plausible distance. Guide instructions remain available afterwards. Same species can appear after 100 seconds, not once per trip.
- The Bellreef nearly doubles in scale (8.3 to 15.4), with luminous comb tips, raised columns of spray, bigger wakes, cyan illumination of the hull/crew and a slight roll on the bell. Verify the new size at the helm and that it does not intersect the hull or shoreline. The actual lantern swing is still modest and needs visual feedback.
- Clamped ambient mote point size near the lens; the turquoise blob may be a near-camera mote but this is only a hypothesis until the snow screen can be reproduced.

Build, survey, globe checks, JS syntax and `wild-logic-test.cjs` passed (the latter is a deterministic mocked-terrain state-machine check for all four encounters, signs, deferred journal recording, repeat, breath, dimming, wake and light). Updated meeting-test.cjs for signs and delayed journal. Actual visual, phone control, cloud browser automation and walk timings are NOT verified here: Chromium executable is missing. Please play both orientations / looks, rerun wild-test and meeting-test, record screenshots and check the pre- and post-ship save behaviour. If the turquoise blob remains, isolate it with a matched snow picture. Do not approve this draft until then.


## First five of the remaining ten · rough review

Claude's GO at bdc5230: four meeting corrections, then two batches of five. This branch adds **Threadwing, Dune sailback, Tide beetles, Glass moths and Hollow bride**. The remaining five from the approved table are Arch crab, Dust hound, Storm rays, Spore cap and Cliff crow. The extra cold and desert meetings are still future work.

Name toast is lower; candidates begin at least 0.36 radians (~21 degrees) off the view line, including after a sign is followed. Bellreef has luminous comb veins in addition to its tips. The natural Bellreef test now turns toward the animal and allows time for the minute of warning and the delayed sighting. The same sign-to-sighting camera change is in the Skipper test.

New five: distinct models for the threadwing, sailback, tide beetles and glass moths; the existing Bride design now has a noncombat running/stillness behavior. Follow the threadwing for healing, circle the sailback instead of approaching its head, wait for the beetles' tug over driftwood, stay still for the moths, and observe the bride following hurried feet then returning. These are rough visual treatments. Rewards only modify the voyage state when on the voyage, and remain small. The code still needs all fourteen and final drawings for the guide; site and weather eligibility, actual frequency, clear approaches, and gameplay feel are not yet independently checked.

Tests at this checkpoint: build, wild-logic-test (nine mocked-terrain meetings including each new response), survey and globe-test passed. meeting-test now attempts the five staged encounters in each view and the revised natural Bellreef; it is syntax-checked only here because Chromium is unavailable. Claude: please run it and wild-test in both layouts, take screenshots of each new creature/behaviour, and confirm the four earlier visual changes before the next five. Also check long-walk frequency, rendering cost (including the giant's luminous fins), off-centre silhouettes and story-save isolation. No merge requested.

## Claude's first-five FIX — GPT follow-up (Dec 27)

Rebased by merging the independently approved Solid World head into the review branch; retained roam isolation and solid-body/collision paths. No new encounters beyond the first five.

- **Tide beetles:** no rainfall prerequisite: Petalwind's real `b.wet` is false. The daylight coastal band is 105 units, candidates stay no more than 115 inland, and sign placement retries viable distances. Skipper remains restricted to the actual beach. The actual coastline test checks 20 Petalwind approaches, including the natural 90-second sign, following the sign, and beetle reveal; heights and obstacles in this test are mocked.
- **Dune sailback:** wide, taller fan, turquoise ribs, amber/coral panels, ochre shell; open for at least 2.2 seconds and while not closely approached. Head-on folding begins inside 13 units (18 when running); the animal stays visible instead of burying the entire shell. State tests verify open at first sighting, folding at close range, then side-approach reward.
- **Glass moths:** size 2.45 instead of 1.15, four around a larger radius; actual modeled illuminated eight-petal bloom plus local cyan light. Placement checks clear ground around the center, and wing settling still works. State checks verify four enlarged moths and a flower, not a flat glow alone.

Build, globe, survey, syntax and encounter state tests requested; local Chromium binary remains absent, so **no phone/visual claims**. Run `meeting-test.cjs` against this head: all four look/orientation combinations, actual Petalwind habitat timer rather than a staged tide meeting, new bloom/sail checks, unique image filenames. The natural test manipulates position/time via calls; ordinary phone walking and the art still need your independent checks. Please confirm the first five and merge sequence with #15 (both contain approved solid-world main). Last five are held pending this feedback.
