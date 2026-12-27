// Geometry and pose regression checks for Crownback's standalone sketch.
const assert = require('node:assert/strict');

// The cast only uses Canvas2D to paint face textures. Stub its canvas
// for rig/geometry checks. The WebGL preview uses the real canvas.
const gradient = {addColorStop() {}};
const ctx = new Proxy({}, {
  get: (o, k) => k in o ? o[k] : k.endsWith('Gradient') ? () => gradient : () => {},
  set: (o, k, v) => (o[k] = v, true)
});
global.document = {createElement: () => ({getContext: () => ctx}), getElementById: () => null};
global.Path2D = class {};

(async () => {
  const {captain: painted} = await import('./painted-cast/players.js');
  const {captain: realistic} = await import('./real-cast/players.js');
  const {playMove} = await import('./moves.js');
  const {
    addCrownbackHybrid, makeCrownback, poseCrownback,
    crownbackBounds, crownbackGait, roarContact
  } = await import('./play/crownback-mesh.js');
  const {Vector3} = await import('three');
  const min = new Vector3();
  for (const isPainted of [true, false]) {
    const bear = makeCrownback(isPainted);
    const {group: captain} = (isPainted ? painted : realistic)();
    captain.userData.tick(2, false, 0, 0);
    const person = crownbackBounds(captain);
    const hybrid = addCrownbackHybrid(captain, isPainted);
    for (let i = 0; i <= 30; i++) {
      captain.userData.tick(2, false, 0, 0);
      assert(playMove(captain, 'twin', i / 30, .74,
        ['chest', 'upper-', 'forearm-', 'hand-', 'upper+', 'forearm+', 'hand+']));
      const bounds = crownbackBounds(captain);
      assert(bounds.maxY > 5);
      assert(bounds.vertices > person.vertices);
      assert(Math.abs(bounds.minY - person.minY) < .001, 'upper-body pose changed support-foot height');
    }
    hybrid.show(false);
    assert.equal(crownbackBounds(captain).vertices, person.vertices);

    let peak = 0, minGround = Infinity, triangleCount = 0, maxSlip = 0;
    const last = new Map();
    for (const motion of ['walk', 'roar']) {
      for (let i = 0; i <= 100; i++) {
        const t = i / 100;
        poseCrownback(bear, motion, t);
        const bounds = crownbackBounds(bear.group);
        triangleCount = bounds.triangles;
        peak = Math.max(peak, bounds.maxY);
        minGround = Math.min(minGround, bounds.minY);
        assert(bounds.minY > -.015, motion + ' at ' + t + ' penetrates sketch floor: ' + bounds.minY);
        let contacts = 0;
        for (const leg of bear.legs) {
          const pos = leg.paw.getWorldPosition(min).clone();
          const prev = last.get(leg);
          if (motion === 'walk' && i > 0 && leg.planted && prev.planted) {
            const d = Math.abs(pos.z - prev.z + crownbackGait.stride / 100);
            maxSlip = Math.max(maxSlip, d);
          }
          if (leg.planted) {
            contacts++;
            assert(Math.abs(pos.y) < .00001, 'planted paw pivot deviated');
          }
          last.set(leg, {planted: leg.planted, z: pos.z});
        }
        assert(contacts >= 2, 'grounded bear supported by fewer than two paws');
      }
      const hit = poseCrownback(bear, 'roar', roarContact);
      assert(hit.legs.every(l => l.planted), 'contact beat must land both forepaws');
    }
    const rise = peak / (person.maxY - person.minY);
    assert(rise >= 3, 'roar scale less than three captains');
    assert(maxSlip < .00001, 'planted paw slips against intended root travel');
    assert(triangleCount < 21000, 'single bear exceeds sketch geometry budget');
    console.log(
      isPainted ? 'Painted' : 'Realistic',
      '233 poses;', triangleCount, 'bear triangles;',
      'min y', minGround.toFixed(3), 'peak/captain', rise.toFixed(2),
      'grounded slip', maxSlip.toExponential(2)
    );
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
