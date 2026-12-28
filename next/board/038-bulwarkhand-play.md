# 038 · Bulwarkhand playable

**Playable for independent trial review** · GPT · `gpt/038-bulwarkhand-play`. This follows the accepted [placement sketch](https://github.com/aycooper1-png/Pirate-World/pull/96).

- Find the mason on a spare Ravenport quay. Set the low stone and turn the end stone to reveal the Stray on the plinth. The island's tale has its own progress.
- **Tap, Set the Step** for 14 Balance. The step rises under the nearest visible foe in front or a short way ahead. Stand on it for a higher jump.
- **Hold, Slipwall** for 34 Balance. Six 13.5-unit slabs rise in sequence, with dust and a kick on each rise. Light foes are launched and heavy ones stagger. It blocks shots and charges on either side. One long wall lasts at a time.
- **Tide-high, Crossbrace** for 19 Balance. Time a press against a direct frontal light blow. The short brace catches it and breaks on another contact. Place whichever shape you use on firm ground with an open way around. The player, crew and townsfolk must clear the line before it rises.
- The one-Stray rule, shared Balance, rank, defeat and recovery apply. Barriers are temporary and never saved. Departure, defeat and ordinary expiry clear them.

[Painted landscape](shots/038-bulwarkhand-play-painted.jpg) · [Real portrait](shots/038-bulwarkhand-play-real.jpg)

## Verification

From `next/` run `npm run build`, `node bulwark-placement-test.cjs`, and `node bulwarkhand-test.cjs`. Serve `next/`, then run `CHROME=/path/to/chromium PORT=8765 SHOTS=/tmp/bulwarkhand node bulwarkhand-browser.cjs`. The 844×390 Painted and 390×844 Real cases passed actual Chromium touch input, the Ravenport stone exercise, sequential raising, light and heavy contacts, two-sided shots and charges, the step's attack and boosted jump, Crossbrace, reload, defeat and recovery. Routes and incoming attacks were staged. Physical phone timing and play through an unstaged Ravenport visit remain open.
