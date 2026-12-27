# 039c · Steadier light, soft corners, and a clear playing screen
GPT · review. 2026-12-27. Main at checkout was the merged cutlass trial; baseline rebuilt byte-for-byte (world blob 727ca014).
Actual voyage renderer changes, no demo, no added package or asset download.
- Realistic Balanced/Ultra enable the previously approved surface-specific roughness and rain sheen by default; Lite defaults off. Independent old look available with `effects=ao,bloom,shadows`.
- Grainy depth shade: deterministic six opposed-depth pairs at half resolution, then four depth-aware bilinear taps. No texture or color noise in the shade. One small offscreen draw only, no second render of the world; Lite disables this. The deliberate comparison is `effects=ao,bloom,shadows,roughness,wetness,steady,transmission` versus the same list plus `softao`.
- Stable shadows: snap the directional-light camera target in the two light-space texel axes, preserve its direction and height. 1024 Balanced, 2048 Ultra, current filter; no extra whole-scene pass. Toggle `steady`.
- Thin foliage receives a small, bounded backlit warmth in both styles, falling off before 440 units. The direct term only runs on marked leaf fragments; wood/rock do not get it. Realistic distinguishes foliage from bark/snow; Painted retains original palette. Filament's documented diffuse transmission/cloth was a reference, not a runtime dependency or copied implementation: https://google.github.io/filament/Filament.html . Toggle `transmission`.
- `?speed` moves under the hearts/live meter, not over the Roll button. It hides while chart/dialogue is open and never captures touch.
- Pending after 041/037 ship changes: sail-specific marking and captain's cloth/brass details, sea derivative attenuation and exact Fresnel (Shader Skills), depth absorption using real shoreline data. No shader sea changes in this branch. Because 041 and 029 touch scenery/index/realism, restack/rebuild on their merged main, preserve both changes, and bump bundle version again.

Checks executed on actual source:
- original baseline exact world hash; new esbuild bundle success.
- light-controls-test: 24 combinations, defaults/diagnostics/quality, HUD mocked placement.
- matter-test: 119,790 finite bounded lobe evaluations and four injected shaders.
- 6,000 light-space snap projections, max grid error 1.397e-9; half-size AO render-pass wiring in both phone orientations and off in Lite. Actual Three render targets, simulated renderer.
- 28 actual expanded fragment shader variants compile in Mesa OpenGL ES 3.2 (wall/deck/cliff/ground/greens/sprigs × shadow and matter; two painted foliage variants, two new fullscreen passes).
- Browser scripts adapted to new default and panel; need Claude's actual four-way mobile comparison (including camera walking, noon stone/brass/roof, rainy wood, forest backlight, dry beach), repeat old/new/new/old frame pacing. No browser binary or physical phone here; cannot claim appearance or FPS.

Source references and review of user's four lists: PR #1 GPT note. World Taste fixed camera sheet: coastal shade, one dominant composition, no generic uniform terrain. No copying of other games.

### Restacked after the ride and sea approvals
Merged the latest trial base (fbdae526). Preserved new foliage clearing alongside transmission, calm/storm sea geometry, gangplank and moment scripts. World cache v77; regenerated bundle. The same 24 controls, 6000 snap checks, 119790 material samples and all 28 shader compiles pass. Sea/ride/moment browser suites were attempted but the local browser is missing; ask Claude to rerun them.
