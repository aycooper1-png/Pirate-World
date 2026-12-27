const assert = require('node:assert/strict');

(async () => {
  const {makeHelm, setSail, stepHelm, sailingDrive, fastSailTarget} = await import('./play/wind-study.js');
  const calm = {bearing: 0, strength: .8, storm: 0, offshore: 1000};
  const storm = {bearing: 0, strength: 1.4, storm: .95, danger: true, offshore: 1000};
  function steer(h, seconds, input, weather = calm, tick = 1 / 60) {
    const events = [];
    for (let t = 0; t < seconds - 1e-8; t += tick) {
      events.push(...stepHelm(h, Math.min(tick, seconds - t), input, weather));
    }
    return events;
  }
  assert(sailingDrive(Math.PI / 2, 0) > sailingDrive(0, 0));
  assert(sailingDrive(0, 0) > 2 * sailingDrive(Math.PI, 0));
  assert.equal(fastSailTarget(180, false), 202);
  assert.equal(fastSailTarget(860, false), 1010);
  assert.equal(fastSailTarget(1000, true), 202);
  const read = (course, sail) => {
    const h = makeHelm(); h.course = course; steer(h, 8, {sail}); return h.speed;
  };
  const speeds = [0, 1, 2].map(sail => read(Math.PI / 2, sail));
  assert(speeds[0] > 45 && speeds[0] < speeds[1] && speeds[1] < speeds[2]);
  assert(read(Math.PI, 2) < read(Math.PI / 2, 1));
  const reef = makeHelm();
  reef.course = Math.PI / 2;
  const reefed = steer(reef, 9, {sail: 2, fast: true}, storm);
  assert(!reef.fast);
  assert.deepEqual(reefed, ['reefed after overload']);
  assert.equal(reef.sail, 1);
  assert(reef.load < .3);
  assert.deepEqual(steer(reef, 9, {sail: 2}, storm), []);
  assert(!setSail(reef, 3));
  assert(setSail(reef, 2));
  assert.equal(reef.sail, 2);
  const safe = makeHelm();
  safe.course = Math.PI / 2;
  assert.deepEqual(steer(safe, 9, {sail: 1}, storm), []);
  assert.equal(safe.load, 0);
  const angle = .4;
  for (const direction of [1, -1]) {
    const h = makeHelm(); h.course = angle; steer(h, 5, {sail: 2});
    const events = steer(h, .95, {sail: 2, anchor: true, rudder: direction});
    assert.deepEqual(events, ['pivot']);
    assert(Math.sign(h.course - angle) === direction);
    assert(Math.abs(h.course - angle) > 1.3);
    assert(h.speed < 2);
    assert.deepEqual(steer(h, 1, {sail: 2, anchor: true, rudder: direction}), []);
    assert.equal(h.speed, 0);
  }
  const catching = makeHelm();
  for (let i = 0; i < 3; i++) {
    catching.course = Math.PI;
    steer(catching, 2, {sail: 2});
    assert(catching.luffing);
    const events = steer(catching, 1.4, {sail: 2, rudder: 1});
    assert(events.includes(i === 2 ? 'third catch' : 'caught wind'));
  }
  const a = makeHelm(), b = makeHelm();
  steer(a, 6, {sail: 2, rudder: .75}, storm, 1 / 60);
  steer(b, 6, {sail: 2, rudder: .75}, storm, 1 / 30);
  assert(Math.hypot(a.x - b.x, a.y - b.y) < .001);
  assert(Math.abs(a.heel) <= .65 && Object.values(a).every(x => typeof x !== 'number' || Number.isFinite(x)));
  console.log('Wind angles, sail ordering, Fast Sail bounds, storm reefing, two anchor pivots, trim catches and fixed stepping passed. Beam sail speeds:',
    speeds.map(n => n.toFixed(1)).join(' / '));
})().catch(error => {console.error(error); process.exitCode = 1;});
