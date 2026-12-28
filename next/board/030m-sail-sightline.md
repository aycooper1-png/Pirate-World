# 030m · See a threat through the sail

The cutter's cloth fades when it lies between the camera and a nearby enemy in view. When the lane clears, the cloth becomes opaque again. The hull, yard, wheel, rigging and flag stay visible. The ray uses the actual sails, so turning the wheel or reefing the canvas moves the obstruction. The initial implementation reads the ordinary sea-threat list and ignores underwater and peaceful creatures.

`sail-sightline-browser.cjs` passed in Chromium in Painted landscape and Real portrait. A normally spawned enemy cutter behind the sail drew the cloth to 18% opacity, and its depth no longer covered the enemy. Panning away, submerging the actor or substituting a peaceful crowned whale restored full opacity. The wheel stayed opaque through each case. This part follows the [20 m cutter](https://github.com/aycooper1-png/Pirate-World/pull/132).
