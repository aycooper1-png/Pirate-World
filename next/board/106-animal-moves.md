# 106 · Four-legged animals with joints
- status: review · Claude · 29 Dec. The owner asked for movements from Mesh2Motion (rigs and animations CC0, credited) for our animals.
- Hound, big cat, rat, lizard, beach fox, dust hound, boar, bull, stag, rimehorn. Before, each leg was one stiff piece; now a back that bends, neck, head, tail in two parts, and legs with knee and heel: nineteen joints (`play/four-legs.mjs`).
- `animal-data.js` (66 KB): thirteen movements of a fox and a horse, made by `node tools/animal-moves.mjs <assets>`. Only turns are taken; the bodies are ours, from Blender as before.
- Walk turns into a gallop with the real speed over the ground, so a standing foot stays behind. The lowest sole stands on the ground. Very fast little animals stop at three strides a second.
- Before a blow: paws crouch, hooves pull the head back, a slam rears up; then the rest of the same movement. After a miss the head hangs (that was the tilt before). The old squashing is gone for these ten. Rules, damage and times are untouched.
- When nobody bothers them: boar, bull and stag graze, the ones on paws shake themselves.
- `tools/moves.mjs` now shares `tools/glb-read.mjs`; its output is byte for byte the same.
- Test: `four-legs-test.cjs` (LOOK, KINDS). Not yet: birds, snake, spider, crab, whole bear, the people's horses; nothing on a real phone.
