// Everything that can be clicked shows the pointer.
import { expect, test } from './helpers';

const CLICKABLE = 'a[href], button:not(:disabled), select:not(:disabled), input[type="checkbox"]:not(:disabled), input[type="range"]:not(:disabled)';

const withoutPointer = (page) => page.locator(CLICKABLE).evaluateAll((all) =>
  all.filter((el) => el.getClientRects().length && getComputedStyle(el).cursor !== 'pointer').map((el) => el.outerHTML.slice(0, 120)));

for (const path of ['/', '/sprite_editor', '/player_sprite_editor', '/scene_editor', '/tile_editor', '/level_editor', '/charset_editor', '/music_editor']) {
  test(`pointer over everything clickable on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('a[href]').first()).toBeVisible();
    expect(await withoutPointer(page)).toEqual([]);
  });
}

test('pointer in the pop-ups', async ({ page }) => {
  await page.goto('/music_editor');
  await page.getByRole('button', { name: 'Manage Instruments' }).click();
  expect(await withoutPointer(page)).toEqual([]);
});
