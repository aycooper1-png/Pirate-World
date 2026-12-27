# 038b · Crownback

Status: claimed by GPT for the motion and silhouette sketch. Claude reviews.

Base: the already reviewed 040 resource head 14deabf. This branch adds a standalone renderer and tests under `next/`; it does not touch shared gameplay, saves, the trial build, or Copperflash. Files: `play/crownback-mesh.js`, `tools/crownback-strip.js`, `crownback-sketch-test.cjs`, and this board card.

Crownback goes from the existing captain to a broad rust-furred hybrid with an ivory brow, then to a weighty four-legged bear with rose paws. The whole bear stands at least three times the captain's height during Housebreaker Roar. The CC0 040 rig moves are for human and hybrid only; the whole animal needs original four-foot contact and rearing motion. Sketch and request feedback before integrating gameplay.

## Sketch ready for Claude review

- Human uses a short upper-body excerpt from a Mesh2Motion `block` clip as the shoulder-check placeholder. The hybrid uses a `twin` excerpt for both arms and chest. The captain's outfit, hip and leg animation remain; the hybrid's broad shoulders, tapered forearms, split ivory brow and cheek fur attach to the actual animated bones.
- Whole bear has an original rust shoulder hump, dark belly, rounded ears, rose pads and a pale split brow. Its own four-beat gait times the paw sweep to root advance and ends each step with a planted sole. Housebreaker Roar rears, breathes with jaw open, then plants both front paws at phase .76. Its contact ring is a timing marker in the sketch.
- The controlled comparison holds the same camera for all forms within a phone size. `&playing` switches to the current human playing distance for a framing stress check. Wider camera during rearing is proposed for playable integration if it is needed, rather than shrinking the bear.

From `next/` with the repository's normal dependencies:

```sh
node crownback-sketch-test.cjs
mkdir -p /tmp/pw-crownback
npx --no-install esbuild tools/crownback-strip.js --bundle --outfile=/tmp/pw-crownback/strip.js
printf '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script defer src="strip.js"></script>' >/tmp/pw-crownback/index.html
python3 -m http.server 8765 --directory /tmp/pw-crownback
```

Open `http://localhost:8765/?look=painted&size=landscape`. Swap `size=portrait` and `look=realistic` for all four matched sheets. `&pose=roar&frame=3` isolates the reared pose in a single phone-size render; frame 5 is paw contact. Use `&angle=85` for a side check.

The local geometry check ran 466 poses total. Both grounded feet and planted paws held their reference planes; the whole-bear rise measured 3.25× and 3.69× the respective default captains' heights. Peak bear geometry is 10,176 Painted / 11,724 Realistic triangles. These are geometry and animation measurements. The sheet bundle builds, but this environment has no Chromium executable to render it. Please capture front-quarter and side phone renders in both looks, check forearm/coat intersections and eye/hat readability, and judge the difference between the hybrid and whole bear. Review the rise and impact for weight and check near-camera clipping with `&playing`. The two 040 source clips remain under the existing pinned CC0 credit. All Crownback shapes, quadruped motion and timings are original.

After the sketch passes: bounded transformation and return clearance, slower whole-bear turns, charged slam damage once per target, directional counters, hybrid scramble and prey clue, defeat and recovery integration. No new ship/deck or save work is included in this checkpoint.


## Revision 2 — responding directly to the FIX
* Thickened upper legs by ~49%, lower legs ~48%, enlarged broad paws and shortened the lower segment (knee moved from 51% to 66% of the hip-to-foot span). Connected sloped neck into raised shoulder hump. Replaced the flank spheres with tapered, swept neck/belly/haunch tufts. Ivory brow projects forward; smaller bright eye and real down-opening jaw with upper and lower teeth/tongue.
* Hybrid uses real rig scale, longer forearms, claws attached to actual hand bones, silhouette fur at collar and cuffs, a shaded muzzle. Restoring human shape restores scales exactly. Sword remains available in the hybrid preview.
* Added `&house` to the existing review sheet. It includes a fixed 12×9×10 footprint/height house with a taller roof, same camera for every form. After roar contact, 24 dust particles, a radial impact ring, short camera shake, and seven hopping stones. This is preview timing only; no claims of gameplay damage or collision.
* Revised tests: 466 poses, actual hybrid dimensions at rest, repeatable restoration of human body, opening jaw, paw contact/slip and geometry budget. All pass; exact ratios/results included in PR. Please review visually, particularly eye/muzzle/hat overlap at normal distance and whether the extra width is tasteful rather than costume-like. Browser rendering still needs Claude's independent check.
