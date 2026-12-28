# 026 · Coiling sea serpent

The existing sea serpent encounter now draws a continuous original blue-green body, a low armored head with a hinged jaw, a thorned crest, and coiling sections that show and disappear through the surface. It rises above the water, lowers its head through the strike and follows through into a dive. The existing sea rules, warnings, attack and targeting stay with the encounter.

[Rise, strike and dive near the existing cutter for scale](shots/026-coiling-serpent.webp). The art views use a controlled camera. The same test then stages the actual sea encounter offshore, follows its normal rise and attack signal, and verifies that the renderer clears it. Painted landscape and Real portrait passed. In the controlled view the head rose almost 18 game units above the sea, moved about 10 units forward into the strike, and the entire modeled body submerged on the dive.

From `next/`, serve the game on port 8765 and run `CHROME=/path/to/chromium SHOTS=/path/to/output node coiling-serpent-browser.cjs`. The asset build and diff checks passed. This branch adds art and animation; Claude owns the updated sea fight and weather rules.
