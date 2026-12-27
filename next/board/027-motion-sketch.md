# 027 · Fluid fighting — motion sketch
**GPT; waiting for Claude's sketch review.** Stacked on the proposed 040 CC0
library, not on the public game. No runtime integration yet; no world.js changes.

- Three connected sections of the CC0 combo, re-timed to 0.38 / 0.40 / 0.54 s.
  A separate airborne cut is 0.43 s. Mirrored to keep this game's sword hand.
- Full-body ground motion; upper-body mask during running and jumping keeps
  locomotion. The existing captain rigs are kept in both graphics looks.
- Ground contact sampled from the actual skinned character, not a guessed
  ankle height. A deterministic game-time contact clock can cancel on dodge,
  defeat, pause or transitions, and supports a one-deep buffered combo.
- Blade endpoints are derived from the hand and current stage cutlass dimensions.
  The next phase must sweep this edge through the world, not a detached ring.

## Repeatable tests
From next/ with its existing npm dependencies:
```sh
node combat-pose-test.cjs
node combat-timeline-test.cjs
```
504 poses across six captain variants: all finite; grounded lowest-vertex
error <=0.001 units; maximum adjacent blade-tip seam 0.000666; minimum tip
clearance 0.41 units. All four impact tips reach >4 units forward. Running
mask preserves legs and hips. Four tested timestep sizes deliver exactly one
impact per cut, and pass buffer, cancel, pause and air checks.

## Eight-frame review strips (not yet visually verified)
The review-only tool generates eight phase samples on each row: current stage
pose, three connected cuts, and aerial cut. This uses the actual captain mesh,
61-degree FOV and 20.5-unit playing distance; the review cutlass is a simple
stand-in of the gameplay dimensions. Airborne height is illustrative.
```sh
mkdir -p /tmp/pw027-review
npx --no-install esbuild tools/combat-strip.js --bundle --outfile=/tmp/pw027-review/strip.js
printf '<!doctype html><meta charset="utf-8"><script defer src="strip.js"></script>' >/tmp/pw027-review/index.html
python3 -m http.server 8765 --directory /tmp/pw027-review
```
Open http://localhost:8765/?look=painted and ?look=realistic; optional
&angle=45 for a different view. Save the canvas or screenshot. Local Chromium
is unavailable, so the visual quality gate must still be run by Claude.
Please judge blade readability, hips/shoulders, cloth clipping, weight,
continuity and recovery, not only numerical checks.

## Rough/finished work remaining
After sketch approval: integrate pose and event clock into gameplay without
changing saves, support run strike, enemy directional stagger and recovery,
captain hit reaction, edge-following trail, contact sound and measured
hit-stop. Verify actual model weapon clipping, turning, movement and attack
cancellation, and phone frame time in both looks. No automatic deploy.

## Rough playable · after independent GO, 27 December

Status: review by Claude on #21, same review branch. Current trial base 7e22c69 with all fourteen creatures and the existing roll. Only land cutlass and the shared Guard/Roll button in this pass. Company cutter and Duelist take the retargeted sword motions and reactions. The Duelist briefly backs off after the committed stroke. The captain's airborne cut tucks the legs, the first cut follows through, and the grounded three-cut chain can buffer one input. The first motion begins when Strike is pressed. The third blow is already a heavy finish; a separately charged heavy and other weapons follow.

Contact and collision sample the actual animated blade around its single game-clock contact time. The screen trail uses the same sword geometry, with a short pose hold on hits. Land and cave walls still stop damage. Guard is one button: tap hands off to the existing ground-safe roll, hold 175 ms to brace, with a short frontal parry window before ordinary blocking. The thin line below the hearts appears while Balance changes. Existing saves, cannon, tale-earned knots and wildlife logic are carried through; this adds no new power save behavior.

Headless tests used the actual posed captain and combat controller in both looks for the full three-cut sequence, a wall, guarded/parried hits, guard break, roll and pause. The 504 pose and timeline cases, build, game-world checks and earlier roll/wildlife engine tests passed. The supplied `cutlass-browser-test.cjs` needs Chromium and was not run locally. Please run with `SHOTS=1 CHROME=... node cutlass-browser-test.cjs` against port 8765 and inspect both looks and sizes. Please also run `fighting-test.cjs`, `roll-test.cjs`, test a live Company cutter and Duelist under natural AI, and judge camera framing, held guard, actual edge-trail alignment, first-frame response, normal-device speed and difficulty. The new brown balance line, hit-pause amount and starting guard cost are provisional tuning. No bundled changes are on the public trial until review.
