const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    for (const [look, width, height] of [['painted', 844, 390], ['real', 390, 844]]) {
      const page = await browser.newPage({ viewport: { width, height }, isMobile: true, hasTouch: true });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`http://127.0.0.1:${process.env.PORT || 8765}/combat-controls-sketch.html?look=${look}`);
      await page.waitForFunction(() => Boolean(window.combatControlsSketch), null, { timeout: 8000 });
      const snapshot = () => page.evaluate(() => window.combatControlsSketch);
      const shot = async label => {
        if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${look}-${label}.jpg`, quality: 92 });
      };
      const buttons = await page.getByRole('button').all();
      for (const button of buttons) {
        const box = await button.boundingBox();
        assert(box && box.width >= 48 && box.height >= 44);
        assert(box.x >= 0 && box.y >= 0 && box.x + box.width <= width && box.y + box.height <= height);
      }
      await shot('line');
      for (const shape of ['cone', 'circle']) {
        await page.locator(`[data-shape="${shape}"]`).tap();
        const state = await snapshot();
        assert.equal(state.shape, shape);
        assert(state.valid && state.vertices >= 120);
        await shot(shape);
      }
      await page.getByRole('button', { name: 'Blocked' }).tap();
      assert.equal((await snapshot()).valid, false);
      await shot('blocked');
      await page.getByRole('button', { name: 'Focus' }).tap();
      assert.equal((await snapshot()).focused, false);
      await page.getByRole('button', { name: 'Focus' }).tap();
      assert.equal((await snapshot()).focused, true);
      await page.getByRole('button', { name: 'Blocked' }).tap();
      await page.locator('[data-shape="line"]').tap();
      let previous = 0;
      for (const phase of [1, 2, 3]) {
        await page.getByRole('button', { name: 'Step pose' }).tap();
        const state = await snapshot();
        assert.equal(state.phase, phase);
        assert(state.step > previous && state.step <= 3);
        previous = state.step;
        await shot(`step-${phase}`);
      }
      await page.getByRole('button', { name: 'Step pose' }).tap();
      assert.equal((await snapshot()).step, 0);
      assert.deepEqual(errors, []);
      await page.close();
      console.log(`PASS ${look} ${width}×${height}: touch controls, three resolved outlines, invalid state, focus and four step poses`);
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
