import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { expect, test as base } from '@playwright/test';

const HIDDEN = [
  'udgEditor_hideInstructions', 'tileEditor_hideInstructions', 'levelEditor_hideInstructions',
  'playerSpriteEditor_hideInstructions', 'musicEditor_hideInstructions', 'sceneEditor_hideInstructions',
  'charsetEditor_hideInstructions',
];

// Tests must not count as visits to the site.
export const noAnalytics = (page) => page.route(/cloudflareinsights\.com/, (route) => route.abort());

// Every test starts with the instruction pop-ups turned off, and fails on an error in the page.
export const test = base.extend({
  page: async ({ page }, run) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await noAnalytics(page);
    await page.addInitScript((keys) => keys.forEach((key) => localStorage.setItem(key, 'true')), HIDDEN);
    await run(page);
    expect(errors).toEqual([]);
  },
});
export { expect };

// The canvas being drawn on: the biggest one (toolbars have thumbnails).
export async function mainCanvas(page) {
  const canvases = page.locator('canvas');
  await canvases.first().waitFor();
  const widths = await canvases.evaluateAll((all) => all.map((c) => c.getBoundingClientRect().width));
  return canvases.nth(widths.indexOf(Math.max(...widths)));
}

// Clicks the middle of pixel (x, y) of a canvas that shows `width` pixels across.
export async function clickPixel(canvas, x, y, width) {
  const box = await canvas.boundingBox();
  const size = box.width / width;
  await canvas.click({ position: { x: (x + 0.5) * size, y: (y + 0.5) * size } });
}

// Presses the export button, confirms the file name box if there is one, and returns the file.
export async function download(page, button) {
  const started = page.waitForEvent('download');
  await page.getByRole('button', { name: button, exact: true }).click();
  const popup = page.locator('div.fixed.inset-0');
  if (await popup.count()) await popup.getByRole('button').last().click(); // its confirm button
  const file = await started;
  const bytes = fs.readFileSync(await file.path());
  return { name: file.suggestedFilename(), bytes, text: bytes.toString('utf8') };
}

export function assembles(source) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'zxe-e2e-'));
  try {
    fs.writeFileSync(path.join(folder, 'a.asm'), source);
    execFileSync('pasmo', ['a.asm', 'a.bin'], { cwd: folder, stdio: 'pipe' });
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
}

export const jsonFile = (name, data) => ({ name, mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(data)) });

export function tileProject(size, ink) {
  return {
    version: 1, type: 'tile', tileSize: size,
    pixels: Array.from({ length: size }, (_, y) => Array.from({ length: size }, (_, x) => x === y)),
    attributes: Array.from({ length: size / 8 }, () => Array.from({ length: size / 8 }, () => ({ ink, paper: 0, bright: true }))),
  };
}
