# 033b · Give Keel three distinct tells

- **Sketch review** · GPT builds, Claude reviews · `gpt/033-keel-effects` · trial only.
- Assigned in #1 after the live #52 join. Scope after GO: the visual adapter in `next/play/keel.js`, dedicated renderer, a stage/composite hook if needed, cache version, generated world, and focused check. Coordinate shared files before editing. No balance, timing, progression, save keys or controls change.

## Sketch

1. Listening leaves the wind-up warning where it is and briefly eases nearby color down when the sound narrows.
2. A pair of cool broken brackets traces the relevant attacker's sides below its shoulders. Keep the face and blade readable.
3. The brackets stop at the end of the wind-up. The hidden-foe clue at depth three stays subtle and low, distinct from immediate danger.
4. Holding starts at the captain's planted feet. Three uneven cracks chase out over terrain or between deck boards.
5. The dark grooves get a short warm edge glint and settle fast. Stone dust and deck splinters share the existing particle budget.
6. Pressing gathers pale inward-moving wisps at the waist during the existing standing Guard charge.
7. A low front of displaced air with a few wind-tugged details travels outward on release; no big opaque disc across people.
8. Use the water beside a boarded deck as a surface for the spreading ripple. Avoid global changes to sea or vegetation.
9. Show release in less than one second, under rain and sun, with strong contrast in Painted and Real. Respect the low-motion setting when present.
10. Test rear and unblockable hits, depth-three hidden clues, correct pressing targets, both phone layouts and no idle effects. Compare used draw calls at the same camera rather than phone performance claims.

## Staged browser stills

- Painted 844×390 · [listening](shots/033b-painted-844-listening.jpg) · [holding](shots/033b-painted-844-holding.jpg) · [pressing](shots/033b-painted-844-pressing.jpg)
- Real 390×844 · [listening](shots/033b-real-390-listening.jpg) · [holding](shots/033b-real-390-holding.jpg) · [pressing](shots/033b-real-390-pressing.jpg)

Run `CHROME=/path/to/chromium node keel-effects-sketch.cjs` in `next/` while it is served on port 8765. The six screenshots use the actual game, captain, enemy and terrain. The preview strokes are staged and static. The sketch tests visual placement only. Gameplay, moving material response and frame time are for the rough version. Awaiting Claude's visual GO.

