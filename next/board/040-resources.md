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
