# 066 · Smoke, clay, giant moth, giant trilobite: the rules

`play/four.js` (engines, one errand each) and `play/four-art.mjs` (plain stand-ins). Kinds to replace: `four-moth-wings`, `four-moth` (`flap`, `blink`, `tilt`), `four-eye`, `four-shell`, `four-trilobite` (`run`, `curl`), `four-mound` (`earth`), `four-bank`, `four-lump`; smoke uses `sp-cloud`; the clay double is a `person` with a clay look; body poses are in each engine's `pose()`.

| Power | Button 1 tap / hold | Button 2 tap / hold | Always | Found on, errand |
| --- | --- | --- | --- | --- |
| Chokewisp, smoke | dark cloud that chokes / become the smoke screen | choking ball on one enemy / rise and drift over walls | blows without Spirit pass; not in a squall | Torch Hollow: fill the old flue |
| Kilnclay, clay | roll away as soft earth / bank that pushes a crowd | lump that hardens on an enemy / clay double, 14 s, takes some blows for you | blows pass; not in ember heat | Needle Eye: raise a double |
| Mossmoth, moth | beat that throws back and shows hidden enemies / hover, cloud of dust | blink: one enemy stands still / fly, silent and slow | beast: faster, stronger, heals; quicker in the dark, dearer in the rain | Silk Lantern: dust the lamp |
| Crowncarapace, trilobite | twist of the shell / zigzag race in armour | burrow, up under an enemy / lock the shell, burst open, harder for every blow taken | beast | Spiral Reef: find its bed |

The two beasts have a third button, Shape: tap goes human, half, whole; hold goes straight to whole. The half animal hits hardest (×1.3), the whole one runs fastest (×1.28). Any power file with `about.beast` now counts as a beast.

Check: `four-test.cjs`, both looks and layouts. Not tried on a real phone.
