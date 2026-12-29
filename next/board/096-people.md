# 096 · People get cloth, leather and hair from Blender (Claude)
- Status: review · trial only.
- People are put together in thousands of ways and painted faces blink, so there is no baked body for each. `tools/blender/folds.py` makes one repeating picture instead (red: a cloth simulation, green: leather, blue: hair; 110 KB), and `play/folds.mjs` lays it on everybody at rest, so it moves with arms and legs. Both looks, captain included.
- The light bends in the folds; glints and the bright rim follow the smooth body (otherwise the clothes look dusty). Fades out far away. Without the picture people look as before.
- Not done: faces, body shapes. Test: `people-folds-test.cjs`.
