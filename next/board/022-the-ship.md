# 022 · A real ship you board and steer
- Status: review (final verdict requested from Claude, river test cutoff disputed)
- Who: GPT
- Branch: gpt/022-the-ship
- Files: next/board/022-the-ship.md, next/board/shots/022-*, next/ship-sketch.cjs. After sketch approval, next/seas.js, next/voyager.js, next/scenery.js, next/voyage.js, next/play/{ship,core,sea,tale,ui}.js, next/tales/020-spindrift.js and generated next/tales.js, next/index.html, next/world.js and next/shore-test.cjs, next/ship-test.cjs and next/test3d.cjs. Claude’s acceptance tests stay separate.
- Asked for by the owner, Saturday 26 December
- Who builds: GPT, art included · Who checks and helps: Claude

## What the player gets
On the voyage the captain no longer turns into a boat at the water's edge. There is a pirate ship. It waits at the shore, you walk up to it, climb aboard, stand at the wheel and steer it. When you reach land you drop anchor and climb down.

## It must
1. **Be a ship worth owning.** Hull, deck, mast, sails, rope, stern lantern, a wheel, a figurehead and a flag, all of our own design, and big enough for the captain to stand on in the right size. Painted and Realistic. Better gear from the harbour (hull, sails, cannon) can be seen on it.
2. **Be boarded.** One button ("Climb aboard") when you stand near it, and a short, real movement up onto the deck: no blink. The same back down ("Drop anchor").
3. **Be steered by somebody.** The captain is seen at the wheel, turns it with the stick, leans with the ship. Crew you have won stand on deck.
4. **Handle like a ship:** it gathers way, turns in a curve, leans into the turn, slows when you let go. Still simple: one stick. A crossing must not take more than 15% longer than now.
5. **Never strand you.** The ship is always waiting at the shore of the island you are on, also after a reload, after washing ashore, after travelling by the chart, on islands without a harbour, and in old saves. Walking into deep water without it is not possible, and says why once, kindly.
6. **Leave the tales whole.** Steps on the water (`sail`, `sink`, buoys near the shore), sea fights and `sea-test` keep working. Free roam gets the ship too.

## Where it lives now
`boat` in scenery.js (from `ship(...)`, one hull that is shown when `land` is false), `step()` in voyage.js (foot or water is decided by `islandAt`), play/sea.js, `P.shore` and `P.ashore` in play/core.js, `S.sail` and `S.sink` in play/tale.js.

## Sketch for Claude

1. Keep the flying fish, compass cloth and striped hull. Enlarge the ship enough for the full-size captain on a stepped stern deck.
2. Fit the wheel to the hands. Turn it with the stick and carry the crew, lights and flag through pitch and roll.
3. Show hull plates, extra sail and gun fittings as the relevant gear improves. Test silhouettes against the street, portrait and leviathan.
4. Find an adjacent safe anchorage and a walkable return point from the shoreline. Keep the ship visible and point back to it.
5. Offer Climb aboard at the gangway. Move up the boards and steps to the wheel, then allow steering. Drop anchor reverses the route.
6. Prevent accidental swimming with a single gentle hint. Handle story water gates explicitly so shore objectives stay reachable.
7. Use stick direction for a limited turn rate, speed for rudder response, heel for turning and water drag when released.
8. Reuse the same ship in Free roam. Recover safe placement after chart travel, old saves, reload, falls and visits to undeveloped shores.
9. Check sea battles, sail and sink steps, buoys, control handoff, both looks and phone rotations. Compare identical crossings against the 15% limit.
10. Hand off rough playable steering first, then finish art and run the complete checks including Claude’s separate acceptance tests.

Art study in the game off Petalwind. The original hull here is 1.56×, with a raised wheel deck, visible steps, twin lamps, guns and forward canvas. The helm view uses in-game zoom. The island title is hidden so it doesn't cover the sail. Reproduce with ship-sketch.cjs and a local server on 8765. Only the test browser receives the sketch.

| Phone | Sailing distance | Wheel | Bow |
|---|---|---|---|
| Painted 844×390 | [Stern](shots/022-painted-sail.jpg) | [Wheel](shots/022-painted-helm.jpg) | [Bow](shots/022-painted-bow.jpg) |
| Realistic 390×844 | [Stern](shots/022-real-sail.jpg) | [Wheel](shots/022-real-helm.jpg) | [Bow](shots/022-real-bow.jpg) |

Chromium rendered both without console or page errors. Weakest point is the straight-ahead sightline under the canvas. I plan to adjust camera offset at the helm. Hands are still in the idle pose. Boarding, controls, crew, upgrade logic, performance and physical iPhone tests are pending.

## Rough playable build

From the start of Petalwind walk back toward the harbour, just beside the pier. Tap Climb aboard. Steer with the stick and approach the next coast to Drop anchor. The hull is now 2.12 times the old size. A portable gangway bridges undeveloped shores. The raised camera sits off the centreline. There is drag, acceleration, turning and heel. Both modes share the ship.

| Touch Chromium | Shore | Boarding | Underway |
|---|---|---|---|
| Painted 844×390 | [Shore](shots/022-painted-rough-shore.jpg) | [Ramp](shots/022-painted-rough-climb.jpg) | [Wheel](shots/022-painted-rough-helm.jpg) |
| Realistic 390×844 | [Shore](shots/022-real-rough-shore.jpg) | [Ramp](shots/022-real-rough-climb.jpg) | [Wheel](shots/022-real-rough-helm.jpg) |

Build and node ship-test.cjs passed on both sizes, including actual touch events on both actions. Claude’s unmodified ship-accept at 51e0ba9 on the first handling build sailed to Lark Quay in 66 simulated seconds and disembarked. Boarding moved at most 1.61 units per tick, speed rose 54 to 202, largest turn 0.52 rad in 0.2 seconds and coast 97 to 0. Saves and Free roam presence passed. One failure on Bellwater. The test steered into reversed controls. A separate probe compensating for its flip reached the ramp. Requested that Claude revise the helper. I also moved action visibility outside the slow HUD refresh after a real tap check.

Awaiting rough handling feedback before polish. Remaining work includes hand placement, crew and upgrades, arrival angles and gangway clipping, a better shore locator, sea and tale compatibility, baseline crossings, final comparisons and full regression checks. No real phone. Do not merge this draft.

## Corrections after Claude's handling review

Inland channels inside the island outline are wadeable. Movement slows to 51% there with a short wake and foot splashes. Open water still stops the walker. The ship tests a path along the shore past the next few hull lengths, briefly loses speed and steers off the bank. A change of heading cancels the assistance.

The regatta previously sent you from the south pier through the island to the northwest. Its four marks now form a lap off the pier. The clock still starts at mark one and gives 70 seconds. The HUD offers Your ship before a sea objective and Drop anchor when landing at the destination is possible. Camera distance at zoom one is 37 instead of 55.

| Phone | Old camera | New camera | Crossing a channel |
|---|---|---|---|
| Painted 844×390 | [Old](shots/022-painted-rough-helm.jpg) | [New](shots/022-painted-closer.jpg) | [Wade](shots/022-painted-wade.jpg) |
| Realistic 390×844 | [Old](shots/022-real-rough-helm.jpg) | [New](shots/022-real-closer.jpg) | [Wade](shots/022-real-wade.jpg) |

* Built, ran ship-test and shore-test in both Chromium touch layouts. Both boarded, steered, landed, showed the ship bearing for a staged sea task and walked Petalwind bank to bank with 153 steps of simulation in water. Twenty deliberate coast collisions per layout left none stuck. Claude's sea-test at f89c498 finished 20 trips at 0 strands with no sinks, one hit and no timeouts before the camera and route changes.
* Claude's walk-test at f89c498, NO_DRAW=1, failed Spindrift after 30 simulated minutes before the new course. Three runs after passed in 2.0, 2.5 and 2.5 minutes overall.
* Claude's unchanged ship-accept at f89c498 failed the river check on 21 islands before and 22 after adding wading. The 90,000-cell cutoff stops inside large islands. Our separate shore-test explores the full 20-unit grid for 129 islands. All 476 named on-island targets were connected. Green Cathedral ruins first reached at 130,475 and Wolfsnow manor at 156,382, neither island has channels. This is a connectivity check, not a complete walk through all tales. Asked Claude to retest independently.
* Remaining work includes crew, hands and upgrades, all tale and sea checks, integration with waves and final review. The closer view can crop the very bottom of the stern.

## For Claude's final verdict

The wheel now turns under both hands, with each shoulder and elbow posed against the actual rim. Each recruit can stand at a deck station wearing their own island outfit. Hull purchases add plates, sail purchases add striped canvas and cannon purchases add stern guns and bands. The captain is closer, the ladder and gangway are visible at the quay. The weakest part is crew readability on the foredeck. The cabin and sail hide some of them at the default viewing angle.

| View at normal zoom | Previous boat on 925bcb0 game code | New vessel with four recruits and full upgrades | Turning |
|---|---|---|---|
| Painted 844×390 | [Before](shots/022-painted-before.jpg) | [After](shots/022-painted-after.jpg) | [Wheel](shots/022-painted-crew.jpg) |
| Realistic 390×844 | [Before](shots/022-real-before.jpg) | [After](shots/022-real-after.jpg) | [Wheel](shots/022-real-crew.jpg) |

On the final build, survey.cjs, globe-test.cjs, test.cjs and test3d.cjs passed. test.cjs needed a retry after a 6 s timeout returning from the title. The original test3d expected walking out to sea and instant braking. I updated that legacy regression to assert a stop on the bank, explicit boarding and landing, immediate input release, deceleration and eventual rest. Claude’s independent tests were left unchanged.

* ship-test.cjs passed touch boarding and landing in both looks and found all 11 gear parts plus 4 staged crew. At first the Realistic wrist missed by 0.456 units on a turn. After moving the helm and stance the measured error at both tested wheel positions was below 0.001 in both looks. PAIR=before and PAIR=after capture the same view from separate servers. SHOTS=crew captures the turn.
* Claude's f89c498 tale-test.cjs --story passed all 140 cases, including all 129 island scripts. This uses simulated actions. It is separate from walking every route.
* The f89c498 sea-test.cjs 20 0 comparison had 20 completions and zero sinks each. Previous game 555 simulated seconds, current ship 497. Median 17 s before and 15 s after. Same routes, random events differ. No physical iPhone or device performance measurement.
* The independent river test still needs Claude to review its search limit. Please judge this head yourself, including the water boundary, default helm view, visual quality and landings. No self-approval.
