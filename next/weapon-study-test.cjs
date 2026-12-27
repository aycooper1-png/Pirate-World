const assert = require('node:assert/strict');

(async () => {
  const {weapons, studyContact, guardStudy, guardCost, released, input} =
    await import('./play/weapon-study.js');
  const all = Object.values(weapons);
  assert.equal(all.length, 6);
  for (const w of all) {
    assert.equal(w.light.length, 3);
    assert(w.heavy.cost > Math.max(...w.light.map(s => s.cost)));
    for (const s of [...w.light, w.heavy]) {
      assert(s.contact > 0 && s.contact < s.duration);
      assert(studyContact(s, s.reach, s.arc / 2));
      assert(!studyContact(s, s.reach + .001, 0));
      assert(!studyContact(s, s.reach, s.arc / 2 + .001));
      assert(!studyContact(s, s.reach, 0, true));
      assert(!studyContact(s, 1, Infinity));
      if (s.inner) assert(!studyContact(s, s.inner - .001, 0));
    }
  }
  const best = score => [...all].sort((a, b) => score(b) - score(a))[0];
  assert.equal(best(w => w.heavy.reach), weapons.boathook);
  assert.equal(best(w => w.heavy.poise), weapons.greatblade);
  assert.equal(best(w => w.heavy.arc), weapons.chain);
  assert.equal(best(w => -w.light[0].contact), weapons.fists);
  assert.equal(best(w => -w.light.reduce((sum, s) => sum + s.duration, 0)), weapons.twins);
  assert.equal(released('strike', input.heavyAt - .001), 'quick');
  assert.equal(released('strike', input.heavyAt), 'heavy');
  assert.equal(released('defend', input.guardAt - .001), 'roll');
  assert.equal(released('defend', input.guardAt), null);
  assert.equal(released('defend', 100, true), null);
  assert.equal(guardStudy(160, 0, 100), 'hit');
  assert.equal(guardStudy(180, 0, 8), 'parry');
  assert.equal(guardStudy(320, 0, 100), 'guard');
  assert.equal(guardStudy(210, 45, 20), 'guard');
  assert.equal(guardStudy(220, 61, 100), 'hit');
  assert.equal(guardStudy(450, 0, 20, 1.6), 'break');
  assert.equal(guardStudy(450, 0, guardCost(1.6), 1.6), 'guard');
  console.log('Six weapons, 24 attack envelopes, distinct strengths, tap/hold boundary, cancellation and guard arcs pass');
})().catch(error => {console.error(error); process.exitCode = 1;});
