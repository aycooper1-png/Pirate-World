# 063e · Rimeward frost and frozen opponents
- Builder: GPT. Independent review: Claude.
- Branch: `gpt/063e-rimeward-motion`.
- [Owner's ice notes](https://github.com/aycooper1-png/Pirate-World/blob/8e64b400d3ae1ad7106a4dd084372bbd925798a2/next/board/references.md#ice-rimeward-28-dec-1115-eight-short-clips).

This visual sketch grows a fan of branching needles at different speeds from one origin. The crust between the branches follows terrain and lingers after the front passes. The water profile runs 1.86 times farther and grows taller needles at its far end. The land front is one mesh and contains 180 needle groups.

The opponent study uses a duelist from the trial scene. Frost edges are the first read. The second is a clear forearm shell. The third renders the whole opponent as a pale, jointed ice statue. Red cracks belong to the forearm shell when a strong target breaks free. The captain retains his silhouette and colours in this study.

The first two sheets show six moments of the frost front in the open at the Test Island gate. The other sheets crop the original frames around the duelist for inspection. Order is frost edges, one bound limb, statue, red cracks before breakout.

[Painted front](shots/063e-rimeward-front-painted.webp) · [Realistic front](shots/063e-rimeward-front-real.webp)
[Painted duelist](shots/063e-rimeward-foe-painted.webp) · [Realistic duelist](shots/063e-rimeward-foe-real.webp)

To reproduce, serve `next/` and run `CHROME=/path/to/chromium PORT=8799 SHOTS=/path/to/frames node rimeward-front-sketch.cjs`. The sketch manually steps the effect in the real trial scene at 844×390 Painted and 390×844 Realistic. The renderer and stage-layer assertions are separate from gameplay. The two casts, ready stance and breath, icicles removed from the captain, contact response, water travel and frozen wave still need their playable pass after review.

## Playable pass

Frost tap spreads a ragged front. Hold grows a wider field. Icicle tap opens the captain's shoulder as the ice leaves, then the shoulder closes. Holding Icicles keeps the fast land glide and adds a short near-shore glide on a frozen wave. A reachable opposite bank becomes the landing. Across open water the glide arcs out and comes back. The save position stays on dry ground until a clear landing is confirmed.

On a qualifying ordinary hit, the captain stays upright and the attacker's arm briefly freezes. Weak targets can progress to a full statue, and strong targets show a limb shell with red cracks. The captain has frost along one side of the head and periodically exhales mist. A full statue is only applied to the opponent model.

Run `rimeward-performance-browser.cjs` with the same environment as the sketch. It operates the actual touch buttons, checks the growing front, weak and strong enemy stages, the shoulder opening, both glides and clean return from the real coast. The near-shore proof covers an out-and-back. A landing on a second shore and physical iPhone performance still need independent checks.

[Painted actions](shots/063e-rimeward-live-painted.webp) · [Realistic actions](shots/063e-rimeward-live-real.webp)
