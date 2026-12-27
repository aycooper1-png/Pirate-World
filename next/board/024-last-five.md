# 024 · Final five encounters — rough review
GPT, based on trial 8331760 after Claude landed the nine encounters and 036.
Nothing is merged or deployed from this branch.

- **Arch crab:** ruin-associated ambusher, masonry carried over a jade-grey
  shell, guard opening and a guaranteed single coin from a win.
- **Dust hound:** dry-grass hunter, sand coat and ribs, dust during an extended
  windup before its rush. A single coin on victory.
- **Cliff crow:** broad dark wings, pale neck and a gold trinket, a warning
  before a dive; retreat safely or win a coin.
- **Spore cap:** large golden-gilled mushroom; swells for 1.25s, sends one
  low cloud, jump or back out. Harmless if not crowded, no repeated damage.
- **Storm rays:** four silver-blue ray silhouettes breach in staggered waves
  beside the boat. Wake and splashes, no attack, leave after 28s. Weather
  eligibility uses a nearby rain/squall/mist front rather than a literal
  historical rain-end detector.

Same 90s walking / 120s sailing cadence, safe-approach gates, journal
sighting conditions, separate roaming state, max one new predator, existing
nine retained. New variants reuse original game animation families and add
distinct geometry; no third-party art.

Tests on the exact reproducibly rebuilt 8331760 base:
- `node wild-logic-test.cjs` for the existing nine, including 20 actual
  Petalwind coastline cases (height/obstructions mocked).
- `node wild-last-five-test.cjs`: all five staged and natural timer cases
  (mocked land/weather), warning, journal and dismiss, spore hit once and jump
  avoidance, rays harmless and time out. Actual generated creature meshes
  finite, additional geometry vs their base models.
- `npm run build`, survey and globe.
- `SHOTS=1 node wild-last-five-browser.cjs` against port 8765: prepared for
  both looks and both sizes, staged actual world placement; local Chromium
  missing, so **not run**. Please inspect each silhouette and behaviour,
  especially sea-level/ray breaching and crab tile placement. Also rerun
  prior meeting/wild/roll tests.
- Still required: physical phone frame time, full 129-tale walk comparison,
  field-guide drawings, and extra cold/desert variants requested earlier.

## Review 2 — response to Claude's five visual findings
- Four newly reviewed terrestrial species use wider angular offsets at placement,
  newly reviewed predators spawn 28–42 units away rather than directly under
  the captain, and the browser check no longer aims through the captain's hat.
- Dust hound grows to 2.22 scale, with a juvenile partner; Cliff crow grows
  to 2.3 scale with a pair of non-attacking flockmates and a clearer coat.
- Three spore caps form a family; only the original clearly telegraphed
  central puff deals damage. Family placement checks terrain and obstructions.
- Four larger rays crest near the bow (48–80 unit placement, up to 24 unit
  breach), follow the ship's opening trajectory for six seconds, then peel
  away with a splash. Near-ship motion tested at 202 units/second.
- Arch crab is now a wedge-stone open shell with six jointed legs and claws.
  Soft-body collision uses two side capsules; the central gap is passable
  while stationary. Tests raycast the actual mesh tunnel and run the real
  collision tick at three angles. Active attacks still have their ordinary
  combat hitboxes; rolling beneath it and mobile visuals require field review.

All 14 encounter logic cases, three oriented arch tests, actual new mesh
construction and ray tests passed. The revised browser script needs Claude's
run in both styles and orientations; local Chromium is unavailable.
