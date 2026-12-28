// Serve next/ with npm dependencies available. CHROME and SHOTS are optional overrides.
const assert = require('node:assert/strict');
const {mkdirSync} = require('node:fs');
const {join} = require('node:path');
const {chromium} = require('playwright');

const port = process.env.PORT || 8765;
const shots = process.env.SHOTS || '/tmp/driftgrain-sketch';
const variants = [
  ['painted', 844, 390], ['painted', 390, 844],
  ['real', 844, 390], ['real', 390, 844],
];
const views = ['Bare ground', 'Wind gauge', 'Sill Slip', 'Divide the Lee'];

async function placeSketch(page) {
  return page.evaluate(async views => {
    const {windGauge, intakeFlag, sandLane} = await import('/tools/driftgrain-art.mjs');
    const P = Play;
    const island = P.isle('Sunspill');
    P.fade = move => move();
    P.tale.leave();
    P.tale.land = () => {};
    P.ashore(island);
    P.ship.sync();
    P.foes = [];
    P.safe = 60;
    P.talking = P.panel = P.fading = false;
    for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
    document.body.classList.remove('talking', 'panel');
    $('tip').hidden = true;
    $('postcard').style.display = 'none';
    if (P.wild) P.wild.enabled = false;
    const shore = P.shore(island);
    const ground = (x, z) => P.ground(x, z);
    const dryAndClear = (x, z) =>
      islandAt(x, z) === island && !P.wade?.(x, z) &&
      !vista.blocked(x, z) && !vista.solid(x, z, 1.25);

    let position;
    for (let index = 0; index < 420 && !position; index++) {
      const angle = index * 2.39996;
      const distance = 186 + index * .62;
      const x = shore.x + Math.cos(angle) * distance;
      const z = shore.y + Math.sin(angle) * distance;
      if (islandAt(x, z) !== island) continue;
      P.put(x, z);
      vista.landAt(player);
      if (Math.hypot(player.x - x, player.y - z) > .25) continue;
      const surveyed = [
        [0, 0], [-3, -2], [3, -2], [-5, -8], [5, -8], [-4, -14], [4, -14],
        [0, -19], [0, -13], [3, -13], [-3, -13], [-3, -5], [4, -4], [4, -11],
      ];
      const height = ground(x, z);
      if (surveyed.every(([dx, dz]) => dryAndClear(x + dx, z + dz) &&
        Math.abs(ground(x + dx, z + dz) - height) < 2.4)) position = {x, z, distance};
    }
    if (!position) throw new Error('No suitable dry survey site in Sunspill');
    P.hour = 'noon';
    yaw = .08;
    dir = yaw - Math.PI / 2;
    pitch = .32;
    eyes = false;
    zoom = 1;

    const gauge = windGauge(ground, position.x + 3.7, position.z - 11);
    const flags = [[-3, -5], [4, -4], [3, -10]].map(([dx, dz], index) =>
      intakeFlag(ground, position.x + dx, position.z + dz, index));
    const start = {x: position.x, z: position.z - 4};
    const slip = sandLane(ground, {x: start.x - 3.3, z: start.z}, false);
    const split = sandLane(ground, start, true);
    if (split.geometry.length !== 2 || slip.geometry.length !== 1) throw new Error('Lane count');
    for (const lane of split.geometry) {
      if (!lane.boundary.every(edge => edge.inner > 1.7)) throw new Error('No clear visible center');
      const {array} = lane.solid.geometry.getAttribute('position');
      for (let index = 0; index < array.length; index += 3) {
        if (!Number.isFinite(array[index + 1]) ||
          array[index + 1] + .005 < ground(array[index], array[index + 2])) {
          throw new Error('Part of the travelling sand has dropped below the ground');
        }
      }
    }

    const groups = [gauge, ...flags, slip.group, split.group];
    vista.stage.group.add(...groups);
    const selector = document.createElement('section');
    selector.setAttribute('aria-label', 'Driftgrain staged views');
    Object.assign(selector.style, {
      position: 'fixed', top: '7px', left: '50%', transform: 'translateX(-50%)',
      background: '#20252d', padding: '4px', display: 'flex', gap: '4px', zIndex: '1200',
    });
    let time = 20000;
    window.paintDriftgrain = () => {
      time += 16;
      if (slip.group.visible) slip.trickle(time / 1000);
      if (split.group.visible) split.trickle(time / 1000);
      frame(time);
    };
    function choose(index) {
      P.foes = [];
      for (const group of groups) group.visible = false;
      if (index === 1) for (const group of [gauge, ...flags]) group.visible = true;
      if (index >= 2) {
        const guards = index === 2 ? [[-3.3, -12]] : [[-4.5, -10], [4.5, -14]];
        for (const [dx, dz] of guards) {
          P.spawn('duelist', position.x + dx, position.z + dz, {
            hp: 20, born: 1, state: 'rest', t: 30, rot: Math.PI,
          });
        }
        (index === 2 ? slip.group : split.group).visible = true;
      }
      selector.dataset.active = views[index];
      window.paintDriftgrain();
    }
    for (const [index, name] of views.entries()) {
      const button = document.createElement('button');
      button.textContent = name;
      Object.assign(button.style, {fontSize: '10px', padding: '7px', minWidth: '66px', color: 'white'});
      button.addEventListener('click', () => choose(index));
      selector.append(button);
    }
    document.body.append(selector);
    choose(0);
    return {island: island.name, distance: Math.round(position.distance),
      survey: position, minHalfGap: Math.min(...split.geometry[0].boundary.map(edge => edge.inner))};
  }, views);
}

async function run() {
  mkdirSync(shots, {recursive: true});
  const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  try {
    for (const [look, width, height] of variants) {
      const page = await browser.newPage({viewport: {width, height}, isMobile: true, hasTouch: true});
      try {
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
        await page.addInitScript(() => {
          window.requestAnimationFrame = () => 0;
          localStorage.setItem('pirate-next.play.v1', JSON.stringify({v: 1, name: 'Rin', coins: 40, hp: 5, hull: 6}));
        });
        await page.goto('http://localhost:' + port + '/?voyage=adventure&look=' + look, {timeout: 90000});
        await page.waitForFunction(() => typeof Play !== 'undefined' && Play.on && !!vista);
        const fixture = await placeSketch(page);
        assert.equal(fixture.island, 'Sunspill');
        assert(fixture.distance >= 186 && fixture.minHalfGap > 1.7, JSON.stringify(fixture));
        const selector = page.getByRole('region', {name: 'Driftgrain staged views'});
        for (const [index, view] of views.entries()) {
          const button = await selector.getByRole('button', {name: view, exact: true}).boundingBox();
          assert(button, 'Expected touch target for ' + view);
          await page.touchscreen.tap(button.x + button.width / 2, button.y + button.height / 2);
          await page.waitForFunction(name => document.querySelector('[aria-label="Driftgrain staged views"]').dataset.active === name, view);
          await selector.evaluate(element => { element.style.display = 'none'; });
          await page.evaluate(() => window.paintDriftgrain());
          await page.screenshot({
            path: join(shots, `038d-${look}-${width}-${index}.jpg`), quality: 82, timeout: 90000,
          });
          await page.evaluate(() => { document.querySelector('[aria-label="Driftgrain staged views"]').style.display = 'flex'; });
        }
        assert.deepEqual(errors, []);
        console.log('PASS', look, width, height, JSON.stringify(fixture), '4 touch-switched captures');
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => {console.error(error); process.exitCode = 1;});
