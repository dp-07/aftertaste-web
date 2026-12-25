// Accessibility audit: axe-core (WCAG 2.0/2.1/2.2 A + AA rules) on every page
// in light and dark, then keyboard checks of the interactive pieces. Runs
// against dist/ served with production headers, in the system Google Chrome.
// Usage: npm run audit:a11y
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { ROOT, requireDist } from './lib.mjs';

requireDist();
const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const PAGES = [
  '/',
  '/log',
  '/today',
  '/receipt',
  '/digested',
  '/taste-report',
  '/remember-what-you-ordered',
  '/food-diary-no-calories',
  '/restaurant-journal-india',
  '/privacy',
  '/terms',
  '/content-guidelines',
  '/support',
  '/patron',
  '/404',
];
const PORT = 4500 + Math.floor(Math.random() * 300);
const server = spawn(process.execPath, [join(ROOT, 'scripts/serve-dist.mjs'), String(PORT)], { stdio: 'pipe' });
await new Promise((r) => server.stdout.once('data', r));
const base = `http://localhost:${PORT}`;
const browser = await chromium.launch({ channel: 'chrome' });
const problems = [];

try {
  for (const colorScheme of ['light', 'dark']) {
    for (const width of [375, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme });
      for (const path of PAGES) {
        await page.goto(base + path, { waitUntil: 'networkidle' });
        await page.waitForTimeout(1500);
        // Bring motion to rest (stamps, prints) so axe sees final colours.
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 500) {
            scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 30));
          }
          scrollTo(0, 0);
        });
        await page.waitForTimeout(3200);
        await page.evaluate(axeSource); // via DevTools, so the page CSP does not apply
        const result = await page.evaluate(() =>
          axe.run(document, {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
          }),
        );
        for (const v of result.violations) {
          problems.push(
            `${path} ${colorScheme} ${width}: ${v.id} (${v.impact}) × ${v.nodes.length}: ${v.nodes[0]?.target}`,
          );
        }
        console.log(
          `${path.padEnd(9)} ${colorScheme.padEnd(5)} ${width}: ${result.violations.length} violation(s), ${result.passes.length} rules passed`,
        );
      }
      await page.close();
    }
  }

  // Keyboard: every interactive piece works without a pointer.
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });

  // Home: the seal opens with Enter, Tab reaches a tag, Escape closes and returns focus.
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.focus('[data-seal-btn]');
  await page.keyboard.press('Enter');
  const sealOpen = await page.getAttribute('[data-seal-btn]', 'aria-expanded');
  await page.waitForTimeout(150); // a human's next keypress: the tags become visible on the next frame
  await page.keyboard.press('Tab');
  const tagFocused = await page.evaluate(() => document.activeElement?.closest('#seal-tags') !== null);
  await page.keyboard.press('Escape');
  const sealAfter = await page.evaluate(() => [
    document.querySelector('[data-seal-btn]').getAttribute('aria-expanded'),
    document.activeElement?.hasAttribute('data-seal-btn'),
  ]);
  if (sealOpen !== 'true' || !tagFocused || sealAfter[0] !== 'false' || !sealAfter[1])
    problems.push(`seal via keyboard: open=${sealOpen} tag=${tagFocused} after=${sealAfter}`);
  else console.log('seal via keyboard: opens, tags reachable, Escape closes and returns focus');

  // Home: the theme toggle.
  await page.focus('[data-theme-set="dark"]');
  await page.keyboard.press('Enter');
  const theme = await page.evaluate(() => [
    document.documentElement.dataset.theme,
    localStorage.getItem('aftertaste-theme'),
  ]);
  if (theme[0] !== 'dark' || theme[1] !== 'dark') problems.push(`theme toggle via keyboard failed: ${theme}`);
  else console.log('theme toggle via keyboard: dark, persisted');
  await page.reload();
  const after = await page.evaluate(() => [
    document.documentElement.dataset.theme,
    document.querySelector('[data-theme-set="dark"]').getAttribute('aria-pressed'),
  ]);
  if (after[0] !== 'dark' || after[1] !== 'true') problems.push(`theme not restored on reload: ${after}`);
  else console.log('theme restored on reload, toggle state announced');

  // Header: the Features menu opens with Enter and closes with Escape.
  await page.focus('.wide summary');
  await page.keyboard.press('Enter');
  const menuOpen = await page.evaluate(() => document.querySelector('.wide details').open);
  await page.keyboard.press('Escape');
  const menuClosed = await page.evaluate(() => !document.querySelector('.wide details').open);
  if (!menuOpen || !menuClosed) problems.push(`Features menu via keyboard: open=${menuOpen} closed=${menuClosed}`);
  else console.log('Features menu via keyboard: opens and closes');

  // /today: Pick for me and Another pick (the v1.22 sheet has one print, no photo track).
  await page.goto(base + '/today', { waitUntil: 'networkidle' });
  await page.focus('[data-pick-btn]');
  await page.keyboard.press('Enter');
  const status = await page.textContent('[data-status]');
  if (!status?.startsWith('Tonight: ')) problems.push(`demo: live region not updated by keyboard (got "${status}")`);
  else console.log(`demo via keyboard: "${status}"`);
  await page.keyboard.press('Space');
  const status2 = await page.textContent('[data-status]');
  if (status2 === status) problems.push('demo: second pick repeated the first');
  await page.focus('[data-another]');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  const another = await page.textContent('[data-pick-status]');
  if (!another?.startsWith('Another pick: ')) problems.push(`Another pick via keyboard: "${another}"`);
  else console.log(`Another pick via keyboard: "${another}"`);

  // /digested: the story steps with the keyboard and the receipt's switch toggles.
  await page.goto(base + '/digested', { waitUntil: 'networkidle' });
  await page.focus('[data-digest-next]');
  await page.keyboard.press('Enter');
  const card = await page.textContent('[data-digest-status]');
  if (!card?.startsWith('Card 2 of ')) problems.push(`Digested story via keyboard: "${card}"`);
  else console.log(`Digested story via keyboard: "${card}"`);
  await page.focus('[data-plate-hide]');
  await page.keyboard.press('Space');
  const hidden = await page.$eval('[data-plate]', (p) => p.classList.contains('hide-places'));
  if (!hidden) problems.push('Digested Hide places switch: Space did not hide the places');
  else console.log('Digested Hide places via keyboard: places hidden');

  // Home: the beta banner dismisses.
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.focus('[data-banner-dismiss]');
  await page.keyboard.press('Enter');
  const banner = await page.evaluate(() => [
    getComputedStyle(document.querySelector('.beta-banner')).display,
    document.activeElement?.id,
  ]);
  if (banner[0] !== 'none' || banner[1] !== 'main') problems.push(`banner dismiss via keyboard failed: ${banner}`);
  else console.log('beta banner dismissed via keyboard, focus moved to main');
  await page.close();
} finally {
  await browser.close();
  server.kill();
}

for (const p of problems) console.log(`✗ ${p}`);
console.log(problems.length ? `${problems.length} problem(s)` : '✓ no accessibility problems found');
process.exit(problems.length ? 1 : 0);
