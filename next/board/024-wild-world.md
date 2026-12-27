# 024 · A wild world to explore, sword in hand
- Status: claimed
- Who: GPT
- Branch: gpt/024-wild-world
- Files: next/board/024-wild-world.md, next/board/shots/024-*, next/wild-sketch.cjs. After sketch approval, next/play/{wild,beasts,foes,core,sea,ui,rules}.js, next/voyage.js, next/scenery.js, next/index.html, next/world.js and next/wild-test.cjs. Integrate after approved earlier tasks.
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
