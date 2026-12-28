// The example pages are reachable from the app and from each other.
import { test as firstVisit } from '@playwright/test';
import { expect, noAnalytics, test } from './helpers';

const PAGES = ['asm', 'player_sprite', 'scene', 'tile', 'level', 'charset', 'music'].map((name) => `/${name}_examples.html`);

test('the Documentation menu lists every example, and each one opens', async ({ page, request }) => {
  await page.goto('/sprite_editor');
  await page.getByRole('button', { name: /documentation/i }).click();
  const links = await page.getByRole('link', { name: /^ASM Example/ }).evaluateAll((all) => all.map((a) => a.getAttribute('href')));
  expect(links.sort()).toEqual([...PAGES].sort());
  for (const path of links) expect((await request.get(path)).status()).toBe(200);
});

for (const path of PAGES) {
  test(`${path} links to the other examples`, async ({ page }) => {
    await page.goto(path);
    const links = await page.locator('a[href$="_examples.html"]').evaluateAll((all) => all.map((a) => a.getAttribute('href')));
    for (const other of PAGES.filter((p) => p !== path && p !== '/music_examples.html')) expect(links).toContain(other);
    if (path !== '/music_examples.html') expect(links).toContain('/music_examples.html');
    for (const link of links) expect(PAGES).toContain(link);
  });
}

for (const [editor, example] of [['tile_editor', 'tile'], ['level_editor', 'level']]) {
  // The pop-up only shows until it is dismissed for good, so visit as someone new.
  firstVisit(`the ${example} instructions link to their example`, async ({ page }) => {
    await noAnalytics(page);
    await page.goto(`/${editor}`);
    const opened = page.waitForEvent('popup');
    await page.getByRole('link', { name: `See the ${example[0].toUpperCase()}${example.slice(1)} ASM example` }).click();
    const tab = await opened;
    await expect(tab.getByRole('heading', { name: `${example[0].toUpperCase()}${example.slice(1)} ASM Example` })).toBeVisible();
  });
}
