const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
  });
  try {
    for (const viewport of [{ width: 844, height: 390 }, { width: 390, height: 844 }]) {
      const page = await browser.newPage({ viewport, hasTouch: true, isMobile: true });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('http://127.0.0.1:' + (process.env.PORT || 8766) + '/castle-sketch.html');
      const canvas = page.locator('canvas');
      const hash = async () => createHash('sha256').update(await canvas.evaluate(c => c.toDataURL())).digest('hex');
      const states = new Set();
      for (const [name, caption, stem] of [
        ['Exterior', /open gate/, 'exterior'],
        ['Hall cutaway', /open-sky combat court/, 'hall'],
        ['Wall walk', /Two broad stairs/, 'wall']
      ]) {
        const control = page.getByRole('button', { name, exact: true });
        await control.tap();
        assert.equal(await control.getAttribute('aria-pressed'), 'true');
        assert.match(await page.locator('output').innerText(), caption);
        states.add(await hash());
        if (process.env.SHOTS) {
          await page.screenshot({ path: process.env.SHOTS + '/051-' + viewport.width + '-' + stem + '.jpg', quality: 88 });
        }
      }
      await page.getByRole('button', { name: 'Turn view' }).tap();
      states.add(await hash());
      assert.equal(states.size, 4);
      const accessible = await page.locator('button').evaluateAll(buttons => buttons.every(button => {
        const rect = button.getBoundingClientRect();
        return rect.height >= 44 && rect.left >= 0 && rect.right <= innerWidth && rect.bottom <= innerHeight;
      }));
      assert.equal(accessible, true);
      assert.deepEqual(errors, []);
      console.log(viewport.width + '×' + viewport.height + ': all three views and rotation changed canvas pixels');
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
