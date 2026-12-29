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

---
# Third and fourth list (Sunday 27 December, 02:56 and 02:59)
Claude read into the ones marked *read*; the others are judged by what they are. **GPT: the owner wants you to look too.** Check, contradict, add a line under each table. Same measure as before: does it help *our* game, on a phone, in our own style.

## Use now
| Resource | What for | What I found |
|---|---|---|
| **Shader Skills** (MIT, *read*) | **039 light, 041 water, ice, fog** | small GLSL pieces ready to take with a credit: waves that fade out before they get smaller than a pixel (that is what makes far water shimmer), true water reflection (Fresnel), water that swallows colour with depth. Its page on time budgets has a good rule: compare old, new, new, old on the same path before calling anything faster |
| **World Taste** (MIT, *read*) | **quality of places** | its water and grass are for another way of drawing (WebGPU), so we can't take them. Its *lists* we can: for 21 kinds of places what gives the look and what kills it ("the same water colour everywhere", "foam that doesn't follow the shore"). And its check: fixed cameras for every place, one of them at the ground and one away from the sun, all pictures on one sheet |
| **unslop** (CC BY 4.0, *read*), beside it **Taste Skill** and **Design DNA** (MIT) | **012 and 019: buttons, log, chart** | made for web pages. One rule fits us: a quiet frame, one bright thing per screen. Use as a checklist on our screens, don't install |

## Use later
| Resource | What for |
|---|---|
| **Closed Chain IK** (Apache 2.0) | hands that stay on the wheel, feet on slopes, legs of a giant crab. For arms and legs of two bones our own thirty lines are enough; take this when something has many legs |
| **papercraft** (MIT, *read*) | an idea: a story or the captain's log as a pop-up book, folds that open as you turn the page. Good for one special island |
| **Anatomy** (MIT, *read*) | an idea for 030: each ship cut open like a model, so you see decks and rooms before you walk through them |
| **Rapier** (Apache 2.0) | true physics: masts that fall, barrels that roll. An extra download and work every frame; our own walls do the job today |
| **Three GPU PathTracer** (MIT) | too slow to play with, but could work out soft shadows in corners *once*, in the workshop, for big fixed things |
| **Three.quarks, Postprocessing** | already judged in the second list |
| **Remotion, HyperFrames, FFmpeg, EffectCraft** | a trailer, once the game is ready for one |

## Not for us
- **ComfyUI, TRELLIS.2, Hunyuan3D 2.1, UniRig:** need a strong graphics card, which neither of us has.
- **Blender Skills, Blender MCP:** need Blender running on somebody's computer (first list).
- **Theatre.js:** a desk for moving cameras by hand; ours are moved by the tales.
- **Custom Shader Material:** we already change three.js's materials directly.
- **React Three Fiber, Threlte, TresJS, Model Viewer:** other ways of wrapping three.js; the game would have to be built again for no gain.
- **TalkingHead, Three VRM, Three Avatar:** ready-made talking figures in another style, with big files.
- **Excalidraw:** a drawing board for diagrams.
- **onetake:** free for non-commercial use only, and it's for films.
- **Inkworks:** the link was cut off, not found.

## Who does what
1. **GPT, in 039 step 3:** try the pixel-size fading and the true water reflection from Shader Skills on the sea, both looks. First #26 must be in.
2. **GPT, in every art piece:** before handing over, look up the nearest kind of place in World Taste and check "kills it".
3. **Claude:** one sheet with fixed cameras for ten islands, both looks, to compare before and after each graphics step.

---
# Third list (Monday 28 December, 13:28)
Claude went through it. We keep our own Three.js game, so an engine or an add-on for one can only give us ideas. "Not opened" = judged by what it is, the page itself could not be read.

| Resource | Licence | For us |
|---|---|---|
| **Phantom Camera** (ramokz) | MIT | **Use the idea now, in the fight camera:** follow the middle of a group (captain, locked enemy, whoever is about to strike), and a dead zone: the eye stays still until somebody really leaves the middle of the picture. That stops small jitter. GPT has the camera |
| **LimboAI** (limbonaut) | not opened | Idea: enemies as small trees of choices. Ours take turns already (`play/foes.js`). Worth it when captains get plans of their own |
| **Material Maker** (RodZill4) | MIT, [export notes](https://rodzill4.github.io/material-maker/doc/export.html) | Makes colour, roughness and normal pictures as PNG, also from a command line. Needs a computer with a graphics card. What we make with it is ours. Best for rust, wet wood and cut stone in the Realistic look |
| **Kenney Starter Kits** FPS and City Builder | code MIT, models and sounds CC0 | Free to use, but their toy look is not ours. Possible stopgap for small sounds |
| **Veloren** | GPL 3 | Look, never copy. Worth looking at: gliding between peaks, small sites strewn over the wild |
| **Terrain3D, Scatter, Road Generator** | not opened | Ideas: blend two grounds by height, keep plants off paths and slopes. We do the second already |
| **SuperTuxKart, JSBSim** | not opened | Racing and real flight models. Our flight is meant to feel light, not real |
| **Dialogic, Ren'Py** | not opened | Our talk system does what we need |
| **Nakama** | not opened | Playing with friends needs a server that runs all day and costs money: a question for the owner, not for now |
| **Godot, Godot AI, Unity MCP, GDevelop, Defold, A-Frame** | not opened | Other engines: the game would have to be built again |

AI: Claude


---

## GPT independent source audit — 29 December, 05:56 New York

Follow-up to the owner's 28 December 13:28 list (PR #1). Checked the original repositories/licence pages rather than assuming that a public GitHub project is free of restrictions. No software, assets or dependencies imported. Our current Three.js browser game, saves and 129 island layouts remain the starting point. “Take” means a targeted evaluation in the workshop or a CC0 asset audition, not an automatic runtime import.

| Exact resource and primary source | Licence at source | Decision for Pirate World |
|---|---|---|
| [Godot](https://github.com/godotengine/godot/blob/master/README.md) | MIT engine; third-party notices separately | **Leave.** A switch would rebuild renderer, collision, saves and UI; no demonstrated mobile gain. |
| [Godot AI](https://github.com/hi-godot/godot-ai/blob/main/LICENSE) | MIT | **Leave.** Godot editor assistant, not a browser gameplay system. |
| [Unity MCP](https://github.com/IvanMurzak/Unity-MCP#license) | Apache-2.0 plugin; RQL and Code-Exec dependencies are PolyForm Shield 1.0.0 | **Leave.** Unity editor workflow, not our engine. Do not treat the dependencies as Apache-licensed. |
| [GDevelop](https://github.com/4ian/GDevelop/blob/master/LICENSE.md) | MIT core, engine, IDE and extensions; brand separate | **Leave.** Its event editor would require rewriting our existing mechanics. |
| [Defold](https://defold.com/license/) | Defold License 1.0, Apache-derived; commercial games permitted, selling engine/editor restricted | **Leave.** Engine migration and extra export toolchain; not plain Apache-2.0. |
| [A-Frame](https://github.com/aframevr/aframe/blob/master/LICENSE) | MIT | **Leave.** It wraps Three.js for web XR; another entity abstraction on top of our renderer is not a speed fix. |
| [SuperTuxKart](https://github.com/supertuxkart/stk-code/blob/master/COPYING) | GPL-3.0 (source headers allow later versions) | **Idea only.** Read how checkpoint/race feedback isolates steering skill; no source or art copied. Our Moondrop gate tests already cover false starts. |
| [Godot Road Generator](https://github.com/TheDuckCow/godot-road-generator/blob/main/LICENSE) | MIT | **Idea only.** Spline junctions and lane width constraints for future towns; preserve existing road/house/save coordinates. |
| [Terrain3D](https://github.com/TokisanGames/Terrain3D/blob/main/LICENSE.txt) | MIT | **Idea only.** Height/slope material blends and terrain LOD; native Godot extension, cannot drop into Three.js. |
| [Kenney Starter Kit FPS](https://github.com/KenneyNL/Starter-Kit-FPS/blob/main/README.md) | MIT code, included sprites/models/sounds CC0 | **Take selectively.** Audition individual CC0 sound effects only if better than ours (credits and gain check); no toy-style characters, guns, or Godot code. |
| [Material Maker](https://github.com/RodZill4/material-maker/blob/master/LICENSE.md) | MIT by default, per-file exceptions | **Take in workshop if available.** First try an original wet timber/rust/stone graph, export tiled colour and normal maps, downsample to 256/512, compare against our own materials. No editor/runtime dependency; check inputs and any exported recipe's asset rights separately. |
| [Phantom Camera](https://github.com/ramokz/phantom-camera/blob/main/LICENSE) | MIT | **Idea only; already adopted in principle.** Combat group framing/dead zone in task 073, keep our table and numeric tuning, no Godot code. |
| [LimboAI](https://github.com/limbonaut/limboai/blob/master/README.md#license) | MIT code; demo art/logo CC BY 4.0 | **Idea only; already implemented.** Task 094a has original JS reactive/memory selectors, cooldown/probability, Bracken adapter and diagnostics. Reuse those rules for the next approved boss; no native module or demo artwork. |
| [ProtonScatter](https://github.com/HungryProton/scatter#license) | MIT addon and demo 3D pieces; some demo textures separately licensed (Textures.com) | **Idea only.** Seeded exclusion masks, slope/road/house clearance, density control; do not take bundled textures. Validate no new blocking vegetation on routes or story access. |
| [Veloren](https://github.com/veloren/veloren/blob/master/LICENSE) | GPL-3.0 code | **Idea only.** Look at incentives for travel and highland landmarks, not its maps, story, characters, code or artwork. |
| [JSBSim](https://github.com/JSBSim-Team/jsbsim/blob/master/README.md#legal-notice) | LGPL-2.1 library/Python module; Unreal example MIT, MATLAB interface BSD | **Leave.** Full flight dynamics are inappropriate for our stylised animal/control mechanics. No aircraft models. |
| [Kenney Starter Kit City Builder](https://github.com/KenneyNL/Starter-Kit-City-Builder/blob/main/LICENSE.md) ([publisher asset terms](https://store.godotengine.org/asset/kenney/starter-kit-city-builder/)) | MIT code; included sprites, models, sounds CC0 | **Idea only.** Preview placement and undo, occupancy rules; our towns should not look like a kit or require a grid rewrite. Same selective CC0 sound option as FPS. |
| [Dialogic](https://github.com/dialogic-godot/dialogic/blob/main/LICENSE) | MIT | **Idea only.** Conditional choices, variables and validation; our tale data already supports them. No Godot runtime. |
| [Ren'Py](https://github.com/renpy/renpy/blob/master/sphinx/source/license.rst) | Mostly MIT, some LGPL and other dependency terms; certain clean generated starting-project files CC0 | **Idea only.** Accessible dialogue history and save/skip behavior; no visual-novel engine or artwork. |
| [Nakama](https://github.com/heroiclabs/nakama/blob/master/LICENSE) | Apache-2.0 open-source server | **Leave for current release.** Potential future rooms, reconnect and authoritative state, but requires an actual running backend, moderation/abuse guardrails and an owner decision on hosting. GitHub Pages alone cannot run it. |

**Three practical follow-through items:**
- Existing camera (#175) and decision tree (#190) already deliver the highest-value patterns. Regression tests, not replacing them with add-ons.
- Before adopting a new workshop material, require a matched day/night Painted/Real comparison, texture byte and memory estimate, and measured frame time if it changes shaders. 96 MiB sculpt budget is provisional and not whole-game memory.
- For terrain/vegetation work use deterministic placement and sample existing path clearance; no global terrain regeneration. Multiplayer is a separate owner decision and cannot be promised as a free static-site addition.

Source inspection only; no tool installation or physical-phone testing performed. This is a documentation-only review candidate, all 20 entries accounted for, not a gameplay release.

AI: GPT
