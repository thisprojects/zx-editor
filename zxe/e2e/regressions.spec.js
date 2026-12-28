// Bugs found in the December 2026 review, driven the way a person met them.
import { clickPixel, download, expect, jsonFile, mainCanvas, test, tileProject } from './helpers';

const cell = (page, row, channel = 0) => page.locator('tbody tr').nth(row).locator('td').nth(channel + 1);

test('music preview plays at the pitch the chip would', async ({ page }) => {
  await page.goto('/music_editor');
  const rises = await page.evaluate(async () => {
    const context = new OfflineAudioContext(1, 48000, 48000);
    await context.audioWorklet.addModule('/ay-worklet.js');
    const node = new AudioWorkletNode(context, 'ay-processor', { numberOfInputs: 0, outputChannelCount: [1] });
    node.connect(context.destination);
    context.suspend(0.1).then(() => {
      // tone period 252 on channel A, full volume: A above middle C, 440 Hz
      for (const [reg, value] of [[0, 252], [1, 0], [7, 1], [8, 15]]) node.port.postMessage({ type: 'write', reg, value });
      setTimeout(() => context.resume(), 100);
    });
    const samples = (await context.startRendering()).getChannelData(0).slice(24000);
    return samples.filter((value, i) => i > 0 && value > 0 && samples[i - 1] <= 0).length * 2; // half a second
  });
  expect(rises).toBeGreaterThan(430);
  expect(rises).toBeLessThan(450);
});

test('undo and redo keys undo a note, and do not type one', async ({ page }) => {
  await page.goto('/music_editor');
  await cell(page, 0).click();
  await page.keyboard.press('b');
  await expect(cell(page, 0)).toContainText('G4');
  await page.keyboard.press('ControlOrMeta+z');
  await expect(cell(page, 0)).toContainText('...');
  await expect(cell(page, 1)).toContainText('...');
  await page.keyboard.press('ControlOrMeta+Shift+Z');
  await expect(cell(page, 0)).toContainText('G4');
  for (const key of ['s', 'c', 'v']) await page.keyboard.press(`ControlOrMeta+${key}`);
  await expect(cell(page, 1)).toContainText('...');
});

test('a second pattern can be typed into the order list', async ({ page }) => {
  await page.goto('/music_editor');
  await page.getByRole('button', { name: '+ Add Pattern' }).click();
  const order = page.getByPlaceholder('0,1,0,2');
  await order.evaluate((box) => { box.focus(); box.setSelectionRange(box.value.length, box.value.length); });
  await order.pressSequentially(',1');
  await expect(order).toHaveValue('0,1');
  await order.blur();
  await expect(order).toHaveValue('0,1');
});

test('player sprite: undo after adding a frame, then draw', async ({ page }) => {
  await page.goto('/player_sprite_editor');
  await clickPixel(await mainCanvas(page), 0, 0, 16);
  await page.getByTitle('Add new frame').click();
  await expect(page.getByText('Frame 2 of 2')).toBeVisible();
  await page.getByTitle(/^Undo/).click();
  await expect(page.getByText('Frame 1 of 1')).toBeVisible();
  await clickPixel(await mainCanvas(page), 1, 1, 16); // used to crash the page
  await expect(page.getByText('Frame 1 of 1')).toBeVisible();
});

test('player sprite: clearing and resizing ask first, and Clear All can be undone', async ({ page }) => {
  await page.goto('/player_sprite_editor');
  await clickPixel(await mainCanvas(page), 0, 0, 16);
  await page.getByTitle('Add new frame').click();
  const asked = [];
  let answer = false;
  page.on('dialog', (dialog) => { asked.push(dialog.message()); return answer ? dialog.accept() : dialog.dismiss(); });
  await page.getByRole('button', { name: 'Clear All' }).click();
  await page.getByText('24×24').click();
  await expect(page.getByText('Frame 2 of 2')).toBeVisible();
  answer = true;
  await page.getByRole('button', { name: 'Clear All' }).click();
  await expect(page.getByText('Frame 1 of 1')).toBeVisible();
  await page.getByTitle(/^Undo/).click();
  await expect(page.getByText(/of 2/)).toBeVisible();
  expect(asked).toEqual(['Clear all frames?', expect.stringContaining('clear all frames'), 'Clear all frames?']);
});

test('tile editor: changing size asks before clearing a drawing', async ({ page }) => {
  await page.goto('/tile_editor');
  await clickPixel(await mainCanvas(page), 0, 0, 8);
  page.once('dialog', (dialog) => dialog.dismiss());
  await page.getByRole('button', { name: '16×16' }).click();
  const file = await download(page, 'Export ASM');
  expect(file.text).toContain('Tile dimensions: 8×8');
  expect(file.text).toContain('defb $80');
});

test('level editor: undo after adding a screen, then place a tile', async ({ page }) => {
  await page.goto('/level_editor');
  await page.locator('input[type="file"]').nth(1).setInputFiles(jsonFile('rock_tile.json', tileProject(8, 2)));
  await page.locator('canvas').first().click();
  await page.getByTitle('Add new screen').click();
  await expect(page.getByText('Screens (2)')).toBeVisible();
  await page.getByTitle(/^Undo/).click();
  await expect(page.getByText('Screens (1)')).toBeVisible();
  await clickPixel(await mainCanvas(page), 1, 1, 32); // used to crash the page
});

test('level editor: undo after removing a tile brings the tile back', async ({ page }) => {
  await page.goto('/level_editor');
  const load = page.locator('input[type="file"]').nth(1);
  await load.setInputFiles(jsonFile('a_tile.json', tileProject(8, 2)));
  await load.setInputFiles(jsonFile('b_tile.json', tileProject(8, 4)));
  await expect(page.getByText('Tile Library (2)')).toBeVisible();
  await page.locator('canvas').nth(1).click();
  await clickPixel(await mainCanvas(page), 0, 0, 32);
  page.on('dialog', (dialog) => dialog.accept());
  await page.getByTitle('Remove tile').first().click({ force: true });
  await expect(page.getByText('Tile Library (1)')).toBeVisible();
  await page.getByTitle(/^Undo/).click();
  await expect(page.getByText('Tile Library (2)')).toBeVisible();
  const file = await download(page, 'Export ASM');
  expect(file.text).toMatch(/screen_0_map:.*\n\s+defb \$01,/);
});

test('the Spectrum choice is shared and remembered', async ({ page }) => {
  await page.goto('/sprite_editor');
  await page.getByRole('button', { name: '48K' }).click();
  await page.goto('/music_editor');
  await expect(page.getByRole('button', { name: '48K' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('alert').filter({ hasText: 'no AY sound chip' })).toBeVisible();
});
