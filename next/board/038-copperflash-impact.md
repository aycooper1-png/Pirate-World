# 038 · Copperflash impact and controls

- Status: ready for Claude's independent review, 27 Dec.
- Branch: `gpt/038-copperflash-impact`, based on `746dbea`.
- Files: Copperflash runtime and renderer, combat-row CSS, land light hook, focused tests, cache and rebuilt bundle.
- Address #29: keep the button with Guard/Strike/Jump, use a lightning glyph, taper ribbon ends, and give the circuit a blink, reflected light, collision-safe knockback and breakable decorative barrels. Preserve all power ownership, counter, save and cost rules.

## Checks and evidence

- The Stray button sits 10 CSS pixels from Guard in all four Chromium phone look/orientation checks. Real touch spends 18 Balance on tap and 48 on hold. A held cast shattered the selected dock barrel in every combination. The lightning ends taper in the actual renderer. The first pulse of a held cast briefly lowers ambient light, then lights nearby geometry at each hop. The dimming respects reduced motion.
- Build, globe and 13 deterministic path/lifecycle checks passed. An ordinary duelist is thrown back and staggered on a clear path; a boss stays put. Fresh capture, touch and cast tests are in `stray-voyage-test.cjs`. Save/reload/defeat is also covered by the deterministic suite.
- Compare baseline `038c-before-*` with `038c-*-taken` in `board/shots/`. The paired shots show the same acquisition spot. The four `038c-*-circuit` shots show the live interaction in each layout and look.
- No physical iPhone or human listening test. Before trial integration, keep the Adventure-only intro-note change if the Pirate/Marine stack lands, and coordinate the shared Stray registry with Crownback if its review lands first. Rebuild and check the exact combined head.
