// The instructions pop-up opens by itself on a first visit, and can be closed.
import { expect, test } from '@playwright/test';
import { noAnalytics } from './helpers';

for (const editor of ['sprite', 'player_sprite', 'scene', 'tile', 'level', 'charset', 'music']) {
  test(`${editor} editor shows its instructions on a first visit`, async ({ page }) => {
    await noAnalytics(page);
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => message.type() === 'error' && !message.text().includes('ERR_FAILED') && errors.push(message.text()));
    await page.goto(`/${editor}_editor`);
    const popup = page.locator('div.fixed.inset-0');
    await expect(popup).toBeVisible();
    await popup.getByRole('button').last().click();
    await expect(popup).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

// Tailwind quietly ignores class names it does not know, so check what is painted.
test('a pop-up dims the page without hiding it', async ({ page }) => {
  await noAnalytics(page);
  await page.goto('/sprite_editor');
  const colour = await page.locator('div.fixed.inset-0').evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(colour).toMatch(/(\/ 0\.6|0\.6\))$/);
});

test('the drawing area is not hidden behind the toolbar', async ({ page }) => {
  await noAnalytics(page);
  await page.addInitScript(() => localStorage.setItem('sceneEditor_hideInstructions', 'true'));
  await page.setViewportSize({ width: 1024, height: 700 });
  await page.goto('/scene_editor');
  const canvas = await page.locator('canvas').first().boundingBox();
  const toolbar = await page.getByTitle('Close toolbar').locator('xpath=../..').boundingBox();
  expect(canvas.x).toBeGreaterThanOrEqual(toolbar.x + toolbar.width);
  expect(canvas.x + canvas.width).toBeLessThanOrEqual(1024);
  await expect(page.getByRole('button', { name: 'Export SCR' })).toBeInViewport();
});
