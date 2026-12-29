# 097 · The last bodies from Blender (Claude)
- Status: review · trial only · on top of #194.
- `play/models.mjs`: whole bear, heads of the sea serpents, giant squid, and the animals of the wide world (dragon, griffin, unicorn, whale, shark, small serpent, kraken, island turtle, two mermaids). `piecesOf` takes their still pieces with the full matrix each has at the start; `cut` turns the baked body back into each piece's own space.
- Skins that bend point by point (serpent's body, squid's arms, manta's wings) get wrinkled hide from the folds picture: `wearHide` in `play/folds.mjs`.
- Animals of the wide world keep their old body and get it back (`undress`) when the next one comes, or 20 s after they are out of sight.
- `sculpt.py`: what no ray reaches keeps its plain colour (no black tips on fins). The dragon's wings stay as they were.
- Not dressed: flying fish, birds of the flyover, jellyfish, rays, wisps, lamps.
- Test: `sculpt-models-test.cjs`.
