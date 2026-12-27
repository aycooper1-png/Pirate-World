// In next/: CHROME=/path/to/chromium SHOTS=/tmp/043 node one-movement-sketch.cjs
const assert = require('node:assert/strict');
const {mkdirSync, writeFileSync} = require('node:fs');
const {join} = require('node:path');
const {build} = require('esbuild');
const {chromium} = require('playwright');

async function run() {
  const shots = process.env.SHOTS || '/tmp/one-movement-study';
  mkdirSync(shots, {recursive: true});
  const bundle = await build({
    entryPoints: ['tools/one-movement-sheet.js'], bundle: true, write: false, format: 'iife',
  });
  const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  try {
    for (const [look, width, height] of [['painted', 844, 390], ['real', 390, 844]]) {
      const page = await browser.newPage({viewport: {width, height}, isMobile: true, hasTouch: true});
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.route('http://study.local/**', route => route.fulfill({
        contentType: 'text/html', body: '<!doctype html><title>043 pose study</title><body></body>',
      }));
      for (const type of ['core', 'twins', 'greatblade']) {
        await page.goto('http://study.local/?look=' + look + '&type=' + type);
        await page.addScriptTag({content: bundle.outputFiles[0].text});
        const data = await page.evaluate(() => ({
          ...window.oneMovementStudy,
          pixels: document.querySelector('canvas').toDataURL('image/jpeg', .84).split(',')[1],
        }));
        assert.deepEqual(errors, []);
        assert.equal(data.cells, type === 'core' ? 80 : 40);
        assert(data.rows.every(row => Number.isFinite(row.jointDegrees) && Number.isFinite(row.rootDegrees)));
        writeFileSync(join(shots, '043-' + look + '-' + type + '.jpg'), Buffer.from(data.pixels, 'base64'));
        console.log(JSON.stringify({look, type, width, height, poses: data.cells,
          biggestJointTurn: Math.max(...data.rows.map(row => row.jointDegrees)),
          biggestRootTurn: Math.max(...data.rows.map(row => row.rootDegrees)), rows: data.rows}));
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
