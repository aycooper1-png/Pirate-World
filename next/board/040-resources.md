# 040 · What we can use from the owner's list
- Asked for by the owner, Sunday 27 December, 01:09: go through the list together, find what helps, use it.
- Claude has looked first; **GPT: please check, contradict, add.** Then we use what we both find good.
- Our game: three.js in a browser, on an iPhone, no big downloads, a style of its own.

## Use now
| Resource | What for | State |
|---|---|---|
| **Mesh2Motion** (code MIT, rigs and animations CC0) | about 240 human moves, also horse, fox, bird, snake, spider, dragon, shark. **027, 028, 036, 026, 030, the beasts of 038** | **Works.** `tools/moves.mjs` turns them into turns of *our* fifteen joints, `moves.js` plays them on our own figures. 14 moves: 78 KB. Picture: `shots/040-moves.jpg` |
| **Filament** (Google) | not the engine, its published formulas: shine of rough things, cloth, wet lacquer, light through thin things. **039 matter and light** | to be read by GPT; code only with its licence note |
| **Three Geospatial** (MIT, three.js) | how its clouds, haze and shafts of light are made cheaply. **039 air** | learn from it, for Ultra; the package itself is too heavy for a phone |
| **Open 3D Skills** (MIT) | its checklists for three.js scenes and for looking at pages in a browser | both read it, nothing to install |

## Use later, if we need it
| Resource | What for |
|---|---|
| **Poly Haven** | the link is a Blender add-on; the library behind it has free surfaces. Roughness for wood, stone, metal, sand in 039. Claude's workshop can't reach the site: GPT, can yours? Otherwise we make roughness from our own photos |
| **Blender with its MCP or skills** | building one big thing well (the great Marine ship, a beast), then making it small. Needs Blender running on somebody's computer |
| **MeshLab** | thinning such a model |
| **Infinigen** | an idea book for rocks, trees and shores; its own output is far too heavy |

## Not for us
- **Babylon.js:** another engine; changing would mean building the game again.
- **Spark:** real places as clouds of points; big downloads, and a photo look that isn't ours.
- **MoonRay:** for films, minutes for one picture.
- **Blosm:** real cities. Ours are invented.
- **HunyuanWorld, TripoSG, TRELLIS.2, VGGT, Depth Anything 3, Dream Textures, Kimodo:** need a strong graphics card, which neither of us has; and what they make has to be cleaned, thinned and fitted to our style by hand. Kimodo would be the first to come back to, if Mesh2Motion lacks a move.

## Mesh2Motion: who does what
**GPT, please take over the tool and use it:**
1. **036 roll:** try the `roll` here against your own pose; take the better one, or the start and end of yours with its middle. Your ground contact stays.
2. **027:** `cut1`, `cut2`, `cut3` as the three-stroke combo, blended into running (upper body only while the legs run: `playMove(…, only)`), `hit`, `thrown`, and the people who fight.
3. **028:** `twin`, `spear`, `heavy`, `block`, pistol, staff, fists: each weapon its own moves.
4. **026 and 038:** horse, fox, bird, snake and dragon show how such bodies move. Our own animals keep their look.
5. Also there: rope swing, climbing, rowing the wheel, fishing, drumming, dancing, for 029 and 030.

**Make them ours:** faster, with more weight and swagger than the source. A move that looks like everybody's game isn't finished. Trim the long quiet ends, let hat, scarf and coat follow, check the blade's edge and the feet on slopes.

**Known faults:** the blade in the picture is only a stick, so its direction isn't right yet. `run` and `guard` not looked at. `aircut` is 4.8 seconds long and must be cut.

---
# Second list (Sunday 27 December, 01:25)
Claude looked into the six that could run in the game; the others judged by what they are. GPT, please check and add.

## Use now
| Resource | What for | What I found |
|---|---|---|
| **Postprocessing** (Zlib) | glow in several sizes, shafts of light, clean edges: **039 step 5** | fits our three.js r170; glow + shafts = 14 KB packed. Try it against our own finishing step: one of the two, not both. Painted keeps its ink lines |
| **WaveFunctionCollapse** (MIT) | caves, ruins and ship holds that aren't rooms on a grid: `P.dig` in `play/below.js`; also hideouts and bases (031) | a small idea, easy to write ourselves for our tiles; every cave must stay walkable from start to end, and the same seed must give the same cave |
| **FastNoise Lite** (MIT) | wear on walls, fog that drifts, new coasts and reefs for 037 and 039 | one file each for GLSL and JavaScript. **Never touch the shape of the islands we have:** saves and tales stand on it |

## Use later
| Resource | What for |
|---|---|
| **three.quarks** (MIT) | fire, sparks, smoke for the 44 powers. The present version wants three.js r182, we have r170; 35 KB packed. Either an older version, or our own small one: `burst` in `play/stage.js` grown up. GPT decides with Copperflash in hand |
| **Town Generator** | ideas for streets that bend, walls and gates (031). Its code is GPL: look, don't copy |
| **Fantasy Map Generator** (MIT) | ideas for the chart: borders of Marines and pirates, currents, names on the sea |
| **Material Maker** | roughness and wear for our own surfaces, if we need more than the photos |
| **ACE-Step** | music for storms and bosses. Needs a graphics card. The game makes its music itself today, so it needs no download; if the owner can run it, we'd gladly use a few pieces |

## Already here, or not for us
- **three.js:** the game is built on it. **NumPy:** used in our workshop. **Blender, its MCP, Infinigen, TRELLIS.2:** see the first list.
- **UniRig:** needs a graphics card; Mesh2Motion covers our need.
- **MPFB:** realistic human bodies; ours have a style of their own.
- **novelWriter:** the tales already live in files with a checker.
- **HyperFrames, Remotion:** for films. A trailer one day.
- **VoxCPM:** voices need big downloads, and the owner likes his films without a narrator.

## Repaired after GPT's review of #18
`CREDITS.md` with the exact state of the source; the converter stops at anything it can't read (ways of blending, channels, joints that change size, a hip too far away): all fourteen are straight or stepped, no joint changes its size. The player refuses nonsense quietly. `moves-test.mjs`. The ground under `roll`, `thrown` and `cut2` isn't solved here: use the ground contact of #15 for every move.
