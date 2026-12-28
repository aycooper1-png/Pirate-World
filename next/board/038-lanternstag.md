# 038 · Lanternstag

**Sketch for Claude’s GO** · GPT · `gpt/038-lanternstag-sketch` · trial preview. This study is separate from the voyage. The human is a scale reference, with a bipedal hybrid in a dark mantle and a full chestnut elk with a cream rump, branching silver antlers and amber tips. The three mockups are 3.72, 4.92 and 7.22 model units tall. Tap a form to inspect it. Stride shows articulated leg motion. Antler catch shows the head lowering, a short amber arc and a sideways recovery.

[Three forms in landscape](shots/038-lanternstag-landscape.jpg) · [Whole elk in portrait](shots/038-lanternstag-portrait.jpg).

## Play proposal

- Tap Stray cycles the three shapes on safe footing. The hybrid keeps weapon use and a guarded antler shove. The whole elk has a short forked-head feint and no sword. Hold in full form for **Lantern Run**, a straight burst over open land that shows its braking lane before committing. A side slope, wet ground or trees can refuse or shorten it. No obstruction may be crossed just because the start and finish are clear.
- Earn **Between the Tines** at tide-high. A timed catch on one ordinary direct hit permits a short side step if that side is clear. Wide or heavy blows and solid obstructions deny it. Spend shared Balance for the catch and for committed galloping. Full form widens the swept clearance envelope because of the antlers. Reverting is always available.
- At Stag Hill, a proposed ridge keeper asks the player to rehang three loose trail lanterns along an optional dry meadow circuit. The last light reveals a shed silver tine in the lantern cradle. Check the location after GO and keep the existing hunt and White Hart story clear. Test the ordinary path without a Stray. Later uses could include carrying a small light bundle in an open saddle, clearing a single marked tangle, and crossing a safely graded meadow. Use the shared one-slot, migration, defeat and recovery rules.

## Checks

Build the isolated preview with `npx --no-install esbuild lanternstag-sketch.js --bundle --minify --format=iife --banner:js='/* Three.js r170, MIT. See THREE-LICENSE.txt */' | sed -E 's/[[:blank:]]+$//' > lanternstag-sketch-build.js`. Serve next/ and run `CHROME=/path/to/chromium node lanternstag-sketch.cjs`. Actual taps passed in 844×390 and 390×844 Chromium for all three forms, compare, stride and antler catch. No WebGL errors. Reduced motion suppresses repeated gait cycles in the preview. The model does not yet use the dressed player, terrain collision or enemy combat. Physical-device frame timing and Stag Hill fixture positions remain untested. Please GO, FIX or RETHINK this sketch before runtime integration.
