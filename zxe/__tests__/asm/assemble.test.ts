/**
 * Every editor's export, with every option, assembles with pasmo; and exports meant to be used
 * together assemble in one program. `npm run test:fuse` runs them on a Spectrum.
 */
import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { TileSize } from '@/types';
import {
  cell, exportLevel, exportMusic, exportSoftwareSprite, exportTile, exportUdg, instrument, makeAttributes,
  makePixels, makeScreens, makeTile, pattern, SPRITE_SIZES,
} from '../../tests/shared/editors';

const hasPasmo = (() => {
  try { execFileSync('which', ['pasmo'], { stdio: 'ignore' }); return true; } catch { return false; }
})();
const withPasmo = hasPasmo ? describe : describe.skip;

function assemble(files: Record<string, string>, includes = Object.keys(files)) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'zxe-asm-'));
  try {
    Object.entries(files).forEach(([name, text]) => fs.writeFileSync(path.join(folder, name), text));
    const main = '        org $8000\n' + includes.map((name) => `        include "${name}"\n`).join('');
    fs.writeFileSync(path.join(folder, 'main.asm'), main);
    execFileSync('pasmo', ['main.asm', 'main.bin'], { cwd: folder, stdio: 'pipe' });
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
}

const udg = (name: string, dataOnly: boolean) => exportUdg(name, makePixels(16, 16, 3), makeAttributes(2, 2, 3), dataOnly);
const tile = (name: string, size: TileSize, dataOnly: boolean) => exportTile(name, size, makeTile(size, 1), dataOnly);
const level = (name: string, size: TileSize, dataOnly: boolean) => {
  const tiles = [makeTile(size, 1), makeTile(size, 2)];
  return exportLevel(name, size, tiles, makeScreens(size, 2), dataOnly);
};
const tune = () => {
  const p = pattern(4);
  p.cells[0][0] = cell({ note: 'C', instrument: 0 });
  return { patterns: [p], instruments: [instrument()], orderList: [0], ticksPerRow: 6 };
};

withPasmo('every export assembles', () => {
  it.each([false, true])('UDG sprite, data only: %s', async (dataOnly) => {
    assemble({ 'a.asm': (await udg('ship', dataOnly)).text });
  });

  it.each([8, 16, 24] as TileSize[])('tile and level, %i pixels, full and data only', async (size) => {
    for (const dataOnly of [false, true]) {
      assemble({ 'a.asm': (await tile('rock', size, dataOnly)).text });
      assemble({ 'a.asm': (await level('cave', size, dataOnly)).text });
    }
  });

  it.each(SPRITE_SIZES)('player sprite %ix%i with every option', async (width, height) => {
    for (const includePreShifts of [false, true]) {
      for (const includeMask of [false, true]) {
        for (const interleaving of ['sprite-mask', 'separate-blocks'] as const) {
          for (const generateLookupTable of [false, true]) {
            const options = { includePreShifts, includeMask, interleaving, generateLookupTable };
            assemble({ 'a.asm': (await exportSoftwareSprite('hero', width, height, options)).text });
          }
        }
      }
    }
  });

  it('music, as a library and as a program', async () => {
    assemble({ 'a.asm': (await exportMusic('tune', tune(), true)).text });
    assemble({ 'a.asm': (await exportMusic('tune', tune(), false)).text }, []);
  });

  it('a game can reuse the inner names of the music library', async () => {
    const own = ['ay_write', 'AY_SEL', 'AY_DATA', 'period_table', 'order_table', 'cur_row', 'NOTE_OFF', '_mt_count'];
    assemble({
      'game.asm': own.map((name) => `${name}:\n        ret\n`).join(''),
      'tune.asm': (await exportMusic('tune', tune(), true)).text,
    });
  });

  it('a game can include several at once', async () => {
    const files = {
      'ship.asm': (await udg('ship', true)).text,
      'alien.asm': (await udg('alien', true)).text,
      'rock.asm': (await tile('rock', 16, true)).text,
      'cave.asm': (await level('cave', 16, false)).text,
      'town.asm': (await level('town', 16, true)).text,
      'hero.asm': (await exportSoftwareSprite('hero', 16, 16, {
        includePreShifts: true, includeMask: true, interleaving: 'sprite-mask', generateLookupTable: true,
      })).text,
      'tune.asm': (await exportMusic('tune', tune(), true)).text,
    };
    assemble(files);
  });
});
