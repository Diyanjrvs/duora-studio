const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const { statSync } = require('node:fs');
const { pathToFileURL } = require('node:url');

async function check(browser, width, lab) {
  const page = await browser.newPage({
    locale: 'en-US', viewport: { width, height: 850 },
    reducedMotion: lab ? 'reduce' : 'no-preference'
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('requestfailed', r => errors.push(r.url()));
  // Chrome can omit file: subresources from Resource Timing.
  const files = new Set();
  page.on('request', request => files.add(request.url()));
  const entry = pathToFileURL(lab ? 'docs/index.html' : 'index.html');
  await page.goto(entry.href);
  await page.waitForFunction(() => performance.getEntriesByName('first-contentful-paint').length);
  const paint = await page.evaluate(() => performance.getEntriesByName('first-contentful-paint')[0].startTime);
  for (const asset of lab ? ['lab.css', 'lab.js', 'rules.js', 'duora.svg', 'mark.png'] : ['motion.css', 'motion.js']) {
    assert.ok(files.has(new URL(asset, entry).href), 'Missing request for ' + asset);
  }
  const bytes = [...files].reduce((sum, url) => sum + statSync(new URL(url)).size, 0);
  console.log(entry.pathname.split('/').slice(-2).join('/'), width, bytes, 'bytes', files.size, 'files', Math.round(paint), 'ms FCP');
  assert.ok(files.size <= (lab ? 10 : 4), 'Too many initial files');
  assert.ok(bytes <= (lab ? 100 : 8) * 1024, 'Initial payload exceeded');
  assert.ok(paint < 2500, 'Slow first contentful paint on local files');

  async function layout() {
    assert.equal(await page.locator('h1:visible').count(), 1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Horizontal overflow');
  }
  await layout();
  if (lab) {
    for (const locale of ['en', 'fa']) {
      if (locale === 'fa') {
        await page.locator('#lang').focus();
        await page.keyboard.press('Enter');
      }
      assert.equal(await page.locator('html').getAttribute('lang'), locale);
      assert.equal(await page.locator('html').getAttribute('dir'), locale === 'fa' ? 'rtl' : 'ltr');
      for (const id of ['motion', 'frames', 'quote', 'identity']) {
        await page.locator('nav a[href="#' + id + '"]').focus();
        await page.keyboard.press('Enter');
        await page.locator('#' + id).waitFor();
        assert.equal(await page.locator('nav [aria-current="page"]').getAttribute('href'), '#' + id);
        await layout();
        if (id === 'motion') {
          const toggle = page.locator('#pause');
          const play = locale === 'fa' ? 'پخش' : 'Play';
          // Compare rendered frames so a correct button label cannot mask moving artwork.
          const motionChanged = () => page.locator('#motion canvas').evaluate(async canvas => {
            const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
            await frame();
            const before = canvas.toDataURL();
            await frame();
            await frame();
            return before !== canvas.toDataURL();
          });
          assert.equal(await toggle.innerText(), play);
          assert.equal(await motionChanged(), false, 'Motion started despite reduced motion');
          await toggle.focus();
          await page.keyboard.press('Enter');
          assert.equal(await toggle.innerText(), locale === 'fa' ? 'توقف' : 'Pause');
          assert.equal(await motionChanged(), true, 'Play did not animate the canvas');
          await page.keyboard.press('Space');
          assert.equal(await toggle.innerText(), play);
          assert.equal(await motionChanged(), false, 'Canvas kept moving after Pause');
        }
      }
    }
    assert.ok(await page.evaluate(() => [...document.images].every(img => img.naturalWidth && img.hasAttribute('alt'))));
  } else {
    const button = page.getByRole('button', { name: 'Pause motion' });
    await page.keyboard.press('Tab');
    assert.ok(await button.evaluate(el => el.matches(':focus-visible') && getComputedStyle(el).outlineStyle !== 'none'));
    for (const [key, pressed] of [['Space', true], ['Enter', false]]) {
      await page.keyboard.press(key);
      assert.equal(await button.getAttribute('aria-pressed'), String(pressed));
      const states = await page.evaluate(() => document.getAnimations().map(a => a.playState));
      assert.ok(states.length && states.every(s => s === (pressed ? 'paused' : 'running')));
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.ok(await button.isHidden());
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  }
  assert.deepEqual(errors, []);
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || '/usr/bin/google-chrome' });
  try {
    for (const width of [375, 1440]) {
      for (const lab of [false, true]) await check(browser, width, lab);
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
