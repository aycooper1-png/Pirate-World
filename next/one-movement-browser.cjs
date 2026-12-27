// In next/: npm run build; serve on PORT; CHROME=/path node one-movement-browser.cjs
const assert = require('node:assert/strict');
const {chromium} = require('playwright');

async function test() {
  const browser = await chromium.launch({executablePath: process.env.CHROME,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  try {
    for (const [look, width, height] of [['painted', 844, 390], ['real', 390, 844]]) {
      const page = await browser.newPage({viewport: {width, height}, isMobile: true, hasTouch: true});
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      await page.addInitScript(() => {
        window.requestAnimationFrame = () => 0;
        localStorage.setItem('pirate-next.play.v1', JSON.stringify({v: 1, name: 'Rin',
          hp: 5, hull: 6, weapons: ['cutlass', 'twins', 'greatblade']}));
      });
      await page.goto('http://127.0.0.1:' + (process.env.PORT || 8765) + '/?voyage=adventure&look=' + look);
      await page.waitForFunction(() => typeof Play !== 'undefined' && Play.on && !!vista);
      await page.evaluate(() => {
        const P = Play, island = P.isle('Petalwind');
        P.fade = done => done();P.tale.leave();P.tale.land = () => {};P.story.land = () => {};
        P.ashore(island);P.foes = [];P.panel = P.talking = P.fading = false;
        for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
        document.body.classList.remove('panel', 'talking');$('tip').hidden = true;
        if (P.wild) P.wild.enabled = false;
        let site;
        for (let radius = 40; radius <= 240 && !site; radius += 5) for (let i = 0; i < 32; i++) {
          const a = i * 2.39996, x = island.x + Math.sin(a) * radius, z = island.y + Math.cos(a) * radius;
          if (!Array.from({length: 14}, (_, n) => [x + n * 2, z]).every(([u, v]) =>
            islandAt(u, v) === island && !P.wade(u, v) && vista.free(u, v) &&
            Math.abs(P.ground(u, v) - P.ground(x, z)) < 1.2)) continue;
          site = {x, z};break;
        }
        if (!site) throw Error('Could not find an open movement fixture');
        let time = 20000;
        const samples = [];
        window.advanceMovement = (count, draw = false) => {
          for (let i = 0; i < count; i++) {
            time += 1000 / 60;
            if (draw) {frame(time);samples.push(vista.motionSample());}
            else {step(1 / 60, time);P.tick(1 / 60, time);last=time;}
          }
        };
        window.movementFixture = (weapon = 'cutlass') => {
          stop();P.put(site.x, site.z);vista.landAt(player);P.ship.sync();
          P.foes = [];P.safe = 99;P.save.hp = 5;P.wait = P.swing = P.rollRest = 0;
          P.cutlassBalance = 100;P.save.weapon = weapon;P.save.weapons = ['cutlass', 'twins', 'greatblade'];
          yaw = Math.PI / 2;pitch = .25;dir = 0;eyes = false;walking = false;P.hour = 'noon';
          advanceMovement(1, true);
          samples.length = 0;
        };
        window.movementState = () => ({
          motion: P.motion?.kind, cut: P.cutlassPose?.()?.mode, weapon: P.cutlassPose?.()?.weapon,
          air: P.airMotion()?.remaining || 0, roll: P.dodge?.t, entry: P.dodge?.entry || 0,
          protected: P.rollInvulnerable(), balance: P.cutlassBalance, x: P.me().x,
        });
        window.contactTargets = () => {
          const m = P.me();
          return [3.75, 5.25, 7].flatMap((r,i) => [-.42,0,.42].map((a,j) => {
            const angle=dir+a,foe=P.spawn('duelist',m.x+r*Math.cos(angle),m.z+r*Math.sin(angle),
              {born:1,hp:20,state:'rest',t:12,size:1.2,rot:i+j});
            foe.state='rest';foe.t=12;
            return foe;
          }));
        };
        window.wallFixture = () => {
          movementFixture();
          for (const s of island.sites.filter(site=>site.kind==='town'||site.kind==='port')) {
            P.put(island.x+s.x,island.y+s.z);
            vista.landAt(player);
            for (let dz=-40;dz<=40;dz+=1.5) for (let dx=-43;dx<=42;dx+=1.5) {
              const x=island.x+s.x+dx,z=island.y+s.z+dz;
              if (islandAt(x,z)!==island||P.wade(x,z)||!vista.free(x,z)||vista.blocked(x,z)) continue;
              for(let d=.5;d<=10;d+=.5){
                if(islandAt(x+d,z)!==island||P.wade(x+d,z)||Math.abs(P.ground(x+d,z)-P.ground(x,z))>.50)break;
                if(!vista.blocked(x+d,z))continue;
                if(d<3||d>8||!vista.solid(x+d,z,.9))break;
                P.put(x,z);dir=0;yaw=Math.PI/2;advanceMovement(1,true);return {x,z,limit:x+d};
              }
            }
          }
          return null;
        };
        window.spawnContactSample = () => {window.contactSample=contactTargets();};
        window.hitContactSample = () => window.contactSample.filter(foe=>foe.hp<20).length;
        window.rollProtection = () => {
          const r = P.dodge, previous = r.t;
          const actual = [.08999, .09, .20, .33999, .34].map(sample => {
            r.t = sample;return P.rollInvulnerable();
          });
          r.t = previous;
          return actual;
        };
        window.measureBridge = () => {
          const angle = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a.reduce((p, n, i) => p + n * b[i], 0)))) * 180 / Math.PI;
          let maxJoint = 0, maxRoot = 0;
          for (let i = 1; i < samples.length; i++) {
            maxRoot = Math.max(maxRoot, angle(samples[i - 1].root, samples[i].root));
            samples[i].joints.forEach((q, j) => {maxJoint = Math.max(maxJoint, angle(samples[i - 1].joints[j], q));});
          }
          return {frames: samples.length, maxJoint, maxRoot};
        };
      });
      const reset = (weapon = 'cutlass') => page.evaluate(which => movementFixture(which), weapon);
      const advance = (n, draw = false) => page.evaluate(([steps, frames]) => advanceMovement(steps, frames), [n, draw]);
      const state = () => page.evaluate(() => movementState());
      const press = async (key) => {await page.keyboard.down(key);await page.keyboard.up(key);};
      const forwardRoll = async () => {await page.keyboard.down('w');await press('r');await page.keyboard.up('w');};
      const touchButton = async (selector) => {
        const box = await page.locator(selector).boundingBox();
        assert(box && box.width > 0 && box.height > 0, selector + ' must be visible');
        await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
      };

      await reset();await press('r');await advance(7);assert.equal((await state()).motion, 'roll');
      const protection = await page.evaluate(() => rollProtection());
      assert.deepEqual(protection, [false, true, true, true, false]);
      await reset();await press('Space');await advance(30);await press('r');await advance(13, true);
      let motion = await state();
      assert.equal(motion.motion, 'tumble');
      assert(motion.roll >= 0 && motion.roll < .24 && motion.balance < 92, JSON.stringify(motion));
      assert.deepEqual(await page.evaluate(() => rollProtection()), protection);
      const tumbleBridge = await page.evaluate(() => measureBridge());
      assert(tumbleBridge.frames === 13 && Number.isFinite(tumbleBridge.maxJoint));

      await reset();await forwardRoll();await advance(17);await press('Space');await advance(4);
      motion = await state();
      assert(motion.motion === 'spring' && motion.air > 0 && motion.roll === undefined && motion.balance < 80,
        JSON.stringify(motion));
      const springX = motion.x;
      await advance(8);assert((await state()).x > springX + 1.5);

      for (const weapon of ['cutlass', 'twins', 'greatblade']) {
        await reset(weapon);await forwardRoll();await advance(17);await press('x');await advance(7);
        motion = await state();assert(motion.cut === 'rise' && motion.weapon === weapon, JSON.stringify(motion));
        await press('x');await advance(45);

        await reset(weapon);await press('Space');await advance(9);await press('x');await advance(2);
        motion = await state();assert(motion.cut === 'turn' && motion.air > 0, JSON.stringify(motion));

        await reset(weapon);await press('Space');await advance(2);
        await page.keyboard.down('x');await advance(29);await page.keyboard.up('x');await advance(2);
        motion = await state();assert(motion.cut === 'drop' && motion.weapon === weapon, JSON.stringify(motion));
        await advance(14);motion = await state();
        assert(motion.air === 0 && motion.cut === 'drop', JSON.stringify(motion));
      }

      await reset();await press('x');await advance(5);await press('Space');
      motion = await state();assert(!motion.air, 'Jump interrupted a cut before contact');
      await advance(13);assert((await state()).air > 0, 'Recent jump press did not branch after contact');
      await reset();await forwardRoll();await advance(15);await press('Space');await press('x');await advance(9);
      motion = await state();assert(motion.cut === 'rise' && !motion.air, JSON.stringify(motion));

      await reset();await press('Space');await advance(2);await page.keyboard.down('x');await advance(29);
      await page.evaluate(() => spawnContactSample());
      await page.keyboard.up('x');await advance(22);
      const actualHits = await page.evaluate(() => hitContactSample());
      assert(actualHits > 0, 'The drawn drop-cut sweep failed to hit the nearby targets');

      await reset();await press('Space');await advance(2);await page.keyboard.down('x');await advance(29);
      await page.keyboard.up('x');
      const recovery = await page.evaluate(() => {
        const frames = [];
        for (let i = 0; i < 40; i++) {
          advanceMovement(1, true);
          const pose = Play.cutlassPose();
          if (pose?.mode !== 'drop' || Play.airMotion()) continue;
          const position = Play.me(), ground = Play.ground(position.x, position.z);
          const [front, rear] = vista.motionSample().feet;
          frames.push({phase:pose.phase,position,front,rear,ground});
        }
        return frames;
      });
      const support = recovery.filter(frame => frame.phase >= .46 && frame.phase <= .88);
      assert(support.length >= 12, 'Expected a sustained grounded recovery');
      const [first] = support;
      const frontSpan = Math.max(...support.map(({front}) => Math.hypot(front[0]-first.front[0], front[2]-first.front[2])));
      const frontLift = Math.max(...support.map(({front}) => Math.abs(front[1]-first.front[1])));
      const liftedRear = support.filter(({phase,rear,front}) => phase >= .64 && phase <= .77 && rear[1]-front[1] > .35);
      const last = recovery.at(-1);
      assert(support.every(({position}) => position.x === first.position.x && position.z === first.position.z));
      assert(frontSpan < .045 && frontLift < .10 && liftedRear.length >= 4 && last.rear[1]-last.ground < .55,
        JSON.stringify({frontSpan,frontLift,liftedRear:liftedRear.length,settledRear:last.rear[1]-last.ground}));

      const wall = await page.evaluate(() => wallFixture());
      assert(wall, 'No verified street wall found');
      await press('Space');await advance(30);await forwardRoll();await advance(38);
      const stopped = await state();
      assert(stopped.x < wall.limit + .15 && stopped.x > wall.x + .2, JSON.stringify({wall,stopped}));
      await reset();await touchButton('#jump');await advance(6);
      assert.equal(await page.locator('#roll').getAttribute('aria-disabled'), 'false');
      await touchButton('#roll');await advance(34);
      const touch = await state();assert(touch.motion === 'tumble' && touch.roll >= 0, JSON.stringify(touch));

      await reset();await press('Space');await advance(5);await press('r');await advance(13);
      await press('x');assert.equal((await state()).cut, 'turn');await advance(27);
      const lastStrike = await state();
      assert(lastStrike.roll === undefined && lastStrike.balance >= 94, JSON.stringify(lastStrike));

      await reset();await advance(102);
      await page.evaluate(() => {
        const spend=Play.cutlassSpend;
        window.rollCharges=[];
        Play.cutlassSpend=amount=>{const ok=spend(amount);if(ok)rollCharges.push(amount);return ok};
      });
      await forwardRoll();await advance(19);await press('Space');await advance(13);
      await forwardRoll();await advance(14);assert.equal((await state()).motion,'tumble');
      await advance(54);await forwardRoll();
      const fatigue = await page.evaluate(() => rollCharges);
      assert.deepEqual(fatigue,[18,8,18,30]);
      await advance(102);assert.equal(await page.evaluate(() => Play.rollCost()),18);
      assert.deepEqual(errors, []);
      console.log(JSON.stringify({look, width, height, protection, tumbleBridge, actualHits, wall, stop: stopped.x, grips: 3,
        recovery:{frontSpan,frontLift,liftedRear:liftedRear.length},
        fatigue, passes: 'early touch, tumble, roll-spring, fall-drop and rising-turn, roll-cut, post-contact gate, latest input'}));
      await page.close();
    }
  } finally { await browser.close(); }
}

test().catch(error => {console.error(error);process.exitCode = 1;});
