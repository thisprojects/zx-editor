// Each editor: make something with the mouse or keyboard, export it, and check the file.
// (`npm run test:fuse` checks what the files do on a Spectrum.)
import { assembles, clickPixel, download, expect, jsonFile, mainCanvas, test, tileProject } from './helpers';

test('UDG sprite editor', async ({ page }) => {
  await page.goto('/sprite_editor');
  await clickPixel(await mainCanvas(page), 0, 0, 40);
  const file = await download(page, 'Export ASM');
  expect(file.text).toContain('defb $80,$00,$00,$00,$00,$00,$00,$00');
  assembles(file.text);
});

test('tile editor', async ({ page }) => {
  await page.goto('/tile_editor');
  await clickPixel(await mainCanvas(page), 7, 0, 8);
  const file = await download(page, 'Export ASM');
  expect(file.text).toContain('defb $01,$00,$00,$00,$00,$00,$00,$00');
  assembles(file.text);
});

test('level editor', async ({ page }) => {
  await page.goto('/level_editor');
  await page.locator('input[type="file"]').nth(1).setInputFiles(jsonFile('rock_tile.json', tileProject(8, 2)));
  await expect(page.getByText('Tile Library (1)')).toBeVisible();
  await page.locator('canvas').first().click(); // the tile in the library
  await clickPixel(await mainCanvas(page), 1, 0, 32);
  const file = await download(page, 'Export ASM');
  expect(file.text).toMatch(/screen_0_map:.*\n\s+defb \$FF,\$00,\$FF/);
  assembles(file.text);
});

test('player sprite editor', async ({ page }) => {
  await page.goto('/player_sprite_editor');
  await clickPixel(await mainCanvas(page), 0, 0, 16);
  const file = await download(page, 'Export ASM');
  expect(file.text).toContain('player_frame0_shift0:');
  // a row of three mask and sprite pairs; the mask cuts out the pixel and the one beside it
  expect(file.text).toContain('defb $3f, $80, $ff, $00, $ff, $00');
  assembles(file.text);
});

test('screen editor', async ({ page }) => {
  await page.goto('/scene_editor');
  await clickPixel(await mainCanvas(page), 0, 0, 256);
  const file = await download(page, 'Export SCR');
  expect(file.name).toBe('screen.scr');
  expect(file.bytes).toHaveLength(6912);
  expect(file.bytes[0]).toBe(0x80); // the top left pixel
});

test('charset editor', async ({ page }) => {
  await page.goto('/charset_editor');
  await clickPixel(page.locator('canvas').last(), 0, 0, 8); // the enlarged character, not the grid
  const file = await download(page, 'Export CHR');
  expect(file.name).toMatch(/\.chr$/);
  expect(file.bytes).toHaveLength(96 * 8);
  expect(file.bytes[0]).toBe(0x80);
});

for (const [button, name] of [['Export ASM', 'music.asm'], ['Export Library', 'music_lib.asm']]) {
  test(`music editor: ${button}`, async ({ page }) => {
    await page.goto('/music_editor');
    await page.locator('tbody tr').first().locator('td').nth(1).click();
    await page.keyboard.press('b');
    const file = await download(page, button);
    expect(file.name).toBe(name);
    expect(file.text).toContain('; row 0');
    assembles(file.text);
  });
}
