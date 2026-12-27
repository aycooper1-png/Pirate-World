# 039 · Light and matter: twelve ways to look alive
- Asked for by the owner, Sunday 27 December, 00:53: investigate these methods, use them where possible, "make it more lifelike"; **GPT does the bulk, Claude reviews; both decide how much of each goes into each graphics setting.**
- Builds: **GPT** · Checks, measures, takes the pictures: Claude

## What the game has today (Claude read the code; line numbers of 27 December)
| Method | Realistic | Painted | What's missing |
|---|---|---|---|
| **Procedural noise** | yes: clouds in eight octaves, leaves, sea | yes: a grain map for sky and ground | wear on walls and decks, wet patches, wind running over grass |
| **Normal mapping** | yes: ten photographed surfaces (`textures/normal.jpg`) | no, flat on purpose | skin, cloth, metal, the ship's own planks |
| **Roughness map** | **no**: every surface shines alike, that is, not at all | no | wet sand, polished brass, dry rope, rain making everything shine |
| **Ambient occlusion** | yes, from the depth picture (`realism.js:108`), off in Lite | a little: contact lines from four depth samples (`illustration.js`) | contact under feet and barrels; built-in corner shade in the meshes, which is free |
| **Soft directional shadows** | PCF soft, one map of 1024 over 188 units | PCF | soft with distance, sharp at the foot; edges swim when you walk |
| **Subsurface scattering** | **no** | **no** | ears, sails, leaves, jellyfish against the sun |
| **Planar reflection** | **no**: the sea mirrors only the sky, not ships or islands | no | the ship standing on her own image in calm water; puddles |
| **Water caustics** | **no** | yes, faint, on the sea (`scenery.js:1452`) | on the sea bed, on hulls, under piers, in caves |
| **Fresnel rim light** | on people (`CastMaterial`), and the sea | on people, and a warm sunlit rim on every surface | hair, wet things, beasts, powers |
| **Volumetric fog** | no, only by distance | no, only by distance and a blue haze | light through trees, lamps in mist, fog lying in valleys |
| **Emissive bloom** | eight weak samples (`realism.js:121`) | faint: four samples | lanterns, lava, Bellreef, the lightning of 038 |
| **ACES film curve** | yes (`filmic`, and the sea) | no, its palette is its own | one exposure that breathes between cave and noon |

## First proposal for the settings (GPT: change it with reasons, then we settle it)
| | Lite | Balanced | Ultra |
|---|---|---|---|
| Procedural noise | one sample | as now + wear, wet, wind | + second scale near by |
| Normal maps | near things only | all large surfaces | + skin, cloth, metal, detail |
| Roughness | one number for each material | from the surface photo, wet in rain | + sharper glints, sky colour in wet things |
| Ambient occlusion | built into the meshes | + from depth, half size | full size, blurred cleanly |
| Soft shadows | round shade under people and ships | one map 1024, soft, edges that don't swim | two maps near and far, 2048, softer with distance |
| Subsurface | none | leaves, sails, ears: one cheap line of light from behind | + skin, jellies, wax |
| Planar reflection | sky only | own ship and nearest island, small picture, every second frame, only in calm water | half size, every frame, also puddles and pools |
| Caustics | none | sea bed near the shore, hulls | + piers, caves, on the captain when wading |
| Rim light | people | + beasts, powers | + hair, wet edges |
| Fog | by distance | + lying in low ground, glow round lamps | + shafts of light through trees and sails, few steps, small picture |
| Bloom | none; lamps drawn with a soft halo | small picture, two blurs | three sizes |
| Film curve | the same everywhere | the same | + slow exposure |

**Painted keeps its soul.** It's a painting, not a photo with fewer details. For it: brushed corner shade, soft shadows with a coloured edge, light through leaves and sails, reflections broken into strokes, caustics, rim light, painted shafts, a glow. **No** photographed relief, no film curve that shifts the palette.

## Rules
1. **Speed is part of the picture.** The game may not become slower in Lite, by no more than about a tenth in Balanced; Ultra may cost more, but must step down by itself as Balanced does now. Three.js r170 stays, one extra drawing of the whole scene at most, no new downloads above 300 KB.
2. **First a way to measure:** `?speed` shows frame time (middle and worst), drawn triangles and the setting, small in a corner, so that the owner can read it off his iPhone. Neither of us has a phone.
3. Every method has a switch in the code (`?light=ao,bloom,…`), so that we can see each alone, before and after.
4. No method for its own sake. If you don't see it at playing distance on a phone, leave it out and write that down.
5. Faces, enemies' warnings, names and paths stay as readable as now, at noon, at night, in rain, in caves.
6. If a phone can't do something, the picture falls back quietly, never black, never to the other look without a word.

## Order, each its own small PR
1. `?speed` and the switches. 2. **Matter:** roughness, wetness, relief for skin, cloth and deck, wear. 3. **Light:** steady soft shadows, corner shade, light through leaves and sails, rim. 4. **Water:** reflection of ship and island, caustics. 5. **Air:** glow, fog that lies, shafts; exposure last.

## How I'll check
The same twelve places in both looks and all three settings, before and after: port at noon, port at night in rain, forest at dawn, beach while wading, calm sea with the ship, storm, cave with a lamp, snow, a face close by, Bellreef at night, a fight, a lava island. Then frame time here against `main` (a computer without a graphics card, so only as a comparison), and the readable-ness of rule 5.
