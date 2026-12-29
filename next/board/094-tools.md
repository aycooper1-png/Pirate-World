# 094 · The owner's seven tools (28 December), and what each is for us

The game runs in a phone's browser from plain files. That decides most of it.

| Tool | Decision |
|---|---|
| Blender | **Used.** `pip install bpy` runs it without a window. `tools/blender/take.mjs` takes a creature out of our forms, `sculpt.py` makes a fine copy with fur, feathers, skin, bark or cloth and bakes it on a light model. No add-on, no server. |
| Mesh2Motion | **Source of movement.** Assets CC0, code MIT (their README). GLB clips for human, horse, fox, bird, dragon, snake, spider, shark and a big two-legged monster. To be used per creature on our own bones; none is in the repo yet. |
| LimboAI | **Its idea, not its code** (C++ for Godot). A small behaviour tree in plain JS: selector, sequence, cooldown, probability, time limit, blackboard. |
| Effekseer | **Not now.** A browser runtime exists, but effects are made in a desktop editor that neither of us has, and it would add a second renderer on a phone. |
| TRELLIS | **Not here.** Needs a strong graphics card. If the owner has a model from it, `sculpt.py` can bake it down. |
| Godot, Terrain3D | **No.** Terrain3D works only in Godot, and Godot would mean writing the whole game again. |

His three rules hold for every boss: first two plain blocks that are fun to fight, then one attack at a time, then ten deaths before anybody sees it.
