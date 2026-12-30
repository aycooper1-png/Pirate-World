# 040 / 094 — Resource follow-through, Dec 30 (GPT)

Checked the current main resource lists, source and board: this is a usage audit, not an assertion every tool was installed. Existing sources retain original engine, saves, and island outlines. No third-party code, models, textures or music imported in this pass.

| Listed resource | Evidence / next action |
|---|---|
| Mesh2Motion (MIT converter/code, CC0 movement assets) | Used, `tools/moves.mjs`, `moves.js`, `tools/animal-moves.mjs`; animal and human rigs. Current pending creature motion branches #220–223 must be independently reviewed. Keep credit and clip provenance. |
| Filament (Apache 2.0) | Concepts in matter/light pass 039; `realism-world.js` contains roughness/grain and direct lighting. No evidence of imported Filament library; do not add engine. |
| Three Geospatial (MIT) | Idea only; haze/clouds in our own shaders, no dependency. No unverified performance claim. |
| Open 3D Skills (MIT), World Taste (MIT), unslop (CC BY 4.0), Taste Skill/Design DNA (MIT) | Checklist-only: fixed-camera comparisons, clear interface emphasis and shoreline/vegetation diversity. No copied checklist text, no runtime packages. |
| Shader Skills (MIT) | Existing Real water already uses Schlick Fresnel and distance-based wave damping. New original shader derivative-based pixel-footprint filters in both Painted and Real to attenuate undersampled waves, foam and detail. Credit: Shader Skills resource as inspiration via board/040; no source copied. Compare both looks before/after and real-device time; no measured speed claim. |
| Postprocessing (Zlib) | No confirmed dependency in current build; ours has glow/atmosphere. Avoid duplicate effect pass; benchmark only if evaluating. |
| FastNoise Lite (MIT) | Unused as a library. Current original terrain/noise and material wear are in scenery/realism modules. Next isolated trial: seeded wall wear only, no changed old island geometry. Retain MIT notice if library ever included. |
| WaveFunctionCollapse (MIT) | Unused as a library. `play/below.js` currently constructs deterministic spanning-tree room layouts, so replacing it would change existing saved/tale layouts. Next isolated original constrained-tile candidate only for future owner-approved caves; prove connectivity, reproducibility, fallback, and non-overlap before runtime. |
| Phantom Camera (MIT) | Idea adopted: `play/focus.js` camera rule table, lock focus, shot motion; board 073. Continue group framing/dead-zone tests before further tuning, no Godot code copied. |
| Blender / MeshLab / Infinigen / Poly Haven | Blender used in tools/blender (workshop only); no MeshLab/Infinigen/Poly Haven imports verified. Keep Poly Haven CC0 material audition optional, archive asset-specific credit even where optional. |
| three.quarks (MIT), Closed Chain IK (Apache 2.0), Rapier (Apache 2.0) | Unused runtime libraries. Already have original pooled stage bursts, two-bone solver and collision. Avoid extra dependency/version drift; audition only where original implementation fails. |
| Town Generator (GPL), Fantasy Map Generator (MIT), Material Maker (MIT + per-file exceptions), papercraft (MIT), Anatomy (MIT) | Ideas only; town roads/chart and cutaway ship layouts exist. Materials may be generated in workshop if tool/input licensing allows. No source/assets copied. |
| GPU PathTracer (MIT), Remotion/HyperFrames/FFmpeg/EffectCraft | Not used for playable runtime; workshop lighting/trailer only if appropriate later, independently verify license for any acquired components. |
| ACE-Step | No music model use here. Existing audio workflow untouched. |
| 094: LimboAI (MIT; demo art separate CC BY 4.0), Effekseer, TRELLIS, Godot, Terrain3D | LimboAI original behavior selector idea already implemented in board 094 boss-brain. Effekseer/TRELLIS remain deferred (desktop editor/GPU), Godot/Terrain3D rejected as engine replacement. |

Remaining actual work: shader visual comparison and device performance; safe new cave generator; wear trial; review open creature/ship/power threads; no tutorial story/crew additions without owner Keep.

### Evidence for pixel-footprint branch
`water-footprint-test.cjs` — 1,000-step monotonic falloff check; actual Chromium rendering at open sea, Painted 844×390 (9,885 sampled colors) and Real 390×844 (10,823), nonblank, no JS/shader errors captured. Two pictures in board/shots/water-footprint. This is a render smoke check, not a flicker benchmark or full sea voyage. Existing Schlick Fresnel remains, as do physical waves/ship rules. Exact bundle rebuilt with esbuild using only the two changed main inputs; full repository build unavailable in this snapshot (tales sources absent). A matched before/after camera path and physical iPhone performance test are still required.
