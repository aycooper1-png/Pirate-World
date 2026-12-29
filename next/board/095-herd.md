# 095 · Bodies from Blender, second part: 45 animals and monsters in pieces (Claude)
- Status: review · trial only · holds #189, #190 and #191.
- `tools/blender/take-beasts.cjs` takes the pieces out of the running game, `melt.py` makes one skin of each piece that moves (thin parts, eyes and teeth stay), `sculpt.py` bakes.
- `play/sculpted.mjs`: `wearPieces`/`dressPieces` cut the baked body into the same pieces, so every movement stays as it was. Own colours go through the clothes mask; mixed colours (bellies, thorns) stay as baked.
- The red warning before a blow keeps its two strengths. Files load when a creature first appears; until then, or if a file is bad, the old body shows.
- Not dressed yet: people, the whole bear, griffin, manta, flying fish, coiling serpent, giant squid, ray, jellyfish, wisps, lamps.
- Test: `sculpt-beasts-test.cjs` (LOOK=painted or real, SHOTS=folder).
