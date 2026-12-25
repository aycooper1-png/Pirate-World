# Cast geometry

The three adapted mesh components in cast-data.js come from [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) assets. The game supplies the colors, placement, deformation and animation. No source textures, clips, code or complete characters are bundled.

| Creator | Source | Use |
| --- | --- | --- |
| Kay Lousberg | [KayKit Adventurers](https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0), Rogue left leg | Mirrored, resized and recolored at the player's knee pivots. Town footwear uses a simpler hand-built profile based on the same mesh. |
| Quaternius | [Ultimate Animated Animal Pack](https://quaternius.com/packs/ultimateanimatedanimals.html), stag and bull | One antler and one horn mirrored and reshaped for deer, elk, cattle, wind stags and dragons. |

The [source asset register](https://github.com/levy-street/world-of-claudecraft/blob/39fc13e39d1c7c80b600890769d1c9adb95be76e/CREDITS.md) identifies these assets and terms. Only the following three files from [the pinned distribution](https://github.com/levy-street/world-of-claudecraft/tree/39fc13e39d1c7c80b600890769d1c9adb95be76e/public/models) are used. Other assets there have separate terms.

```text
821bf642863cb49cb9c87514cef48852271f2b518fc52807a1df86cb283a044d  chars/players/rogue.glb
ec967c29bd353c5fbdccdeb5b1617002bcb00833078f01ee640a8aa60c62cbea  creatures/stag.glb
a00c2c292526fef383c689f4a8bd6d2003f278fa2cd005cbed80a8dbe51370d9  creatures/bull.glb
```

Run with Node 24 and Three r170. The offline exporter bakes the bind pose, joins seams and stores indexed positions at thousandth-unit precision. Normal builds use the checked-in arrays.

```sh
node cast-export.mjs ../sourcepack/public/models > /tmp/parts.js
cmp /tmp/parts.js cast-data.js
node cast-test.cjs
```

## Painted characters

The Painted captain and biped residents use original models from `painted-cast/`. The mesh, joints, garment construction and procedural face atlas are local. Each actor uses one skinned mesh. Hair and headwear share the head joint. The scene clock drives idle and travel poses. Centaurs and alien envoys retain their own rendering paths.

Run `node painted-people-test.cjs` to check the Painted and fallback paths, finite geometry, skeleton indices and movement for the captain and 36 resident variants.

## Realistic characters

This is an interim release. The Realistic art direction and broader graphics updates remain open for further refinement. Use this draft as the baseline for the next visual review.

The Realistic captain, townspeople and travelers use the models in `real-cast/`. Their tapered locks, beard, fitted headwear, layered sleeves and joint proportions were reviewed in motion. The alternate Corsair and the greeting study remain available for model tests. The live game uses the bearded captain.

Run `node players-test.cjs` for both captain models and 36 resident variants. Check the green work shirt from behind during a stride and the hood and shoulder armor during greetings. The sampled views passed review. Frame rates on physical phones remain unmeasured for this draft.
