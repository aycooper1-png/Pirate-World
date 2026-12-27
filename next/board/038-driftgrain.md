# 038 · Driftgrain

- Status: Claude gave GO December 27, 11:17 New York, with pale, dull sand. Rough playable in the joined voyage, both phone-sized Chromium scenarios passed; independent SHIP pending.
- Builds: GPT. Checks: Claude. Branch: `gpt/038-driftgrain`. Trial only.
- Claim: this card, the isolated art and rules, and their tests. Shared Stray runtime wired after Highreach, which is independently approved and live.

1. Give the abandoned wind gauge a reason to matter: its marks used to tell the quarry families when to leave the cuts. Follow three partially buried ceramic intake flags inland from a dry island road.
2. The last flag points to the gauge's old grit trap. It still fills only on the lee side, even when you turn it. The keeper lets you take the dry grain after you trace the fault. A rival can show the same wind tell later.
3. **Sill Slip** goes briefly under a nearby guard as a narrow thread of red sand, spoiling footing. A forward route and its return point both need dry collision clearance.
4. **Divide the Lee** splits the captain into two staggered travelling ridges. Two visible lanes disturb separate enemies. A gap stays open in the middle, and the form ends if it cannot safely rejoin.
5. **Catch the Grit**, the timed Meeting, briefly embeds the striking limb. The resulting drag costs the captain their own movement for a beat. Heavy impact, damp ground and crosswind counter it.
6. At tide-high, **The Buried Survey** lights the crossed dune tracks so the captain can read the air seam; its duration and interruption stay visible. It helps find a short optional route.
7. Use it to fill a marked rut, expose buried prints, or read the intake's draft. The first rough pass tests one of those, with an ordinary alternate route available.
8. Share Balance, one power per life, actual defeat and location-based recovery, and the established save and mastery rules. No new button or equipment slot.
9. Give the sketch a rust-red comb silhouette, lapis ceramics, bright moving dune ridges and a low ground-hugging trail that keeps the screen clear. Check scale in both phone orientations and both looks.
10. After Claude's GO, build the rough engine, discovery, touch path and test fixtures. Check wind, wet ground, return clearance, another power already owned, reload and real defeat. Independent SHIP required before trial.

## Sunspill sketch

Sunspill already has a wind reader, Kest. Fit the encounter alongside his existing story, outside the path of its objectives, with a signed route from his wind notes. An actual dry, unobstructed patch of Sunspill was surveyed 187 world units from the landing in both looks. The final route and keeper dialogue are pending. The stage view sets the existing camera to ordinary third-person distance.

The gauge carries five hollow lapis vanes over a lee-side trap and three little ceramic intake flags. Sill Slip leaves a narrow low wake. Divide the Lee divides into two pale, terrain-following sand ridges, with a central open gap of at least 3.7 units in the staged mesh. The shown opponents establish scale and position for visual review.

- [Painted landscape](shots/038d-painted-landscape.jpg) · [Painted portrait](shots/038d-painted-portrait.jpg)
- [Real landscape](shots/038d-real-landscape.jpg) · [Real portrait](shots/038d-real-portrait.jpg)
- Each sheet shows the same patch of Sunspill before placement, then the gauge, Sill Slip and Divide the Lee. The portrait viewport runs the game's sideways layout; those captures are rotated upright in the sheet. Check whether the gauge silhouette, the two separate paths and the tiny quick wake are all readable at this distance. Check whether the low palette stays distinct enough from Sunspill's sand in Real.
- The earlier rust-and-honey palette read like fire. The revised four sheets use a warm-gray base, pale matte crests and smaller translucent grains that drift sideways and fall. No flame-colored highlights. Lighting contrast against Sunspill's sand, especially at dusk, still needs a look in the playable pass.
- Files: this board note, `tools/driftgrain-art.mjs`, `driftgrain-sketch.cjs`, and four contact sheets. The browser harness uses the existing Sunspill renderer and test-only touch selectors. The sketch is absent from the trial's script list.
- Reproduce from `next/` with dependencies installed and the trial folder served on port 8765: `CHROME=/path/to/chromium node driftgrain-sketch.cjs`. Use `PORT` or `SHOTS` to override the listener or output folder. The four passes tap all four stages, assert an open center and terrain-relative mesh placement, and check for browser errors. The browser is phone-sized Chromium. Physical iPhone, natural travel, damage, Balance, mastery and saves for Driftgrain are outside this sketch pass.

## Standalone rules and quarry route

- Tap and hold both work at rank one. Sill Slip costs 18 Balance and disturbs visible guards along a 12-unit sweep. Divide the Lee costs 36 Balance and keeps a refuge down the middle of its two lanes. It reaches 22 units in still air, or 25 at the middle rank. Each foe is affected once per cast.
- Both casts find a dry place to re-form before charging. A wall or wet ground ahead shortens the cast to the last safe route of at least three units. During the cast, new blocks, water or strong crosswind end the form. Only confirmed dry ground becomes the saved captain position. A moderate crosswind raises costs and shortens the sweeps. Wet ground, strong crosswind, tight space and low Balance each have a short message.
- Catch the Grit opens at tide-high and spends 22 Balance on a timed, nearby light blow. A heavy blow, damp or strong crosswind defeats it. The caught limb and captain are slowed together. The tide-high Buried Survey costs 20 Balance and shows nearby reachable signs for up to 4.8 seconds. A hit, leaving the area, damp or strong crosswind clears it.
- On Sunspill, the three quarry flags explain where grit settles. Ista Sandlow opens the sheltered intake after the right answer. Wrong answers are repeatable. Only the quarry clue flag is written to the save. The Sunspill tale has its own separate progress.
- Reproduce the engine checks with `node driftgrain-test.cjs`. The engine expects the terrain adapter to distinguish dry footing, traversable low gaps, wet ground and blocked terrain. The browser fixture `CHROME=/path/to/chromium node driftgrain-origin-browser.cjs` adds the isolated encounter to a local Sunspill trial for testing. It uses real touch prompts and a browser reload.
- The standalone checks passed. Painted landscape (844×390) and Real portrait (390×844) both passed the three flags, wrong and right answers with Ista, save/reload and the unchanged main tale in headless Chromium. Repeated against the sketch branch and trial main `08628d4`; both measured the dry gauge at 199.5 world units from the landing. The fixture stages arrival at Sunspill and the player at each clue. Sailing there, the full walking route, and physical phone use remain to be tested.
- The fixture loads the isolated script for its test. Normal play will use the shared action, slot and mastery after integration.

## Voyage boundary checkpoint

`play/driftgrain-voyage.js` connects the standalone rules to the voyage's terrain samples, wind direction, Balance and foe movement. The test covers dry ground, a short inland depression, a deep drop, the waterline, Balance spending, deflection away from the middle, and lost ownership. The shared input dispatcher still needs to mount this module, show the pale sand and gauge meshes, and wire normal acquisition, defeat, recovery and the optional Survey shortcut. Highreach was sent for independent review first.

## Rough voyage wiring — review dependency

This branch is stacked on Highreach's exact review head `d079112`; merge Highreach independently first. Driftgrain adds no new action button. Tap Sand to slip, hold Sand to divide even at rank one. Both cast directions use the real voyage wind and terrain sweeps; the human is replaced by the pale ridges, and footprints remain briefly as the sand settles. During either cast, ordinary walking, strike, jump, guard and roll are gated. At Sunspill, follow the three little blue quarry flags and talk to Ista at the turning ceramic gauge. The sealed vessel appears after the correct answer only if the captain has a free Stray slot. The optional survey cylinder is reachable by normal exploration, or use the gauge's Survey interaction at tide-high to reveal it. Its reward is one-time. Defeat uses the shared reachable recovery site, and reload always reforms on the last dry position. Missing engines keep saved ownership and warn instead of trapping the game.

As of this checkpoint, the world bundle rebuild and the deterministic Driftgrain, shared Copperflash/Crownback save and combat, Highreach engine, and roll checks pass. An actual two-orientation joined gameplay test is running. Await those results and independent review; this is not shipped. Physical device and full sailing approach are not yet tested.

## Joined playable check

The exact Highreach dependency was independently approved and merged into the trial at `6acfc1a` (only a cache-number bump differs from Highreach's review head). This branch changes the world cache again to 170.

- Both Painted landscape (844×390) and Real portrait (390×844) passed the normal loaded game, real touch prompts for three flags, wrong and right Ista answers, acquisition at rank one with the legacy Gull disabled, tap Slip and hold Divide. The real Slip contacted one foe and spent 18 Balance. Divide spent 36, had two contacts and left a 6.10-unit lane-center separation with the central foe untouched. Both reformed on dry ground.
- Both passed an actual timed press followed by an incoming light blow, no HP lost, limb trapped and movement slowed; staged dust crosswind and rain refusals without spending; another Stray withheld while Driftgrain was owned; actual gauge Survey, one-time cylinder, reload, real defeat and named reclamation. The fixture stages arrival and position, sets mastery to tide-high for the high-rank cases, and temporarily changes local weather for the counter cases. No physical iPhone, long sailing approach, busy-scene frame time, or naturally earned 24 uses tested here.
- Art: add a small amount of ambient color to the matte sand material so the two crests stay legible in tree shadows; no lights or glow effects. The marks hug the real sloped terrain; the player silhouette is replaced during casts. [Painted play](shots/038-driftgrain-play-painted.jpg) · [Real play](shots/038-driftgrain-play-real.jpg) · [Gauge](shots/038-driftgrain-gauge.jpg)
- `CHROME=/path/to/chromium node driftgrain-browser.cjs` against served next/; `node driftgrain-test.cjs`; `npm run build`. Request independent review. No root edits.
