/**
 * The Z80 beginners guide ships exports from this editor: a UDG one (lib/ship_data.asm), shown in the
 * book, and two Player Sprite ones (lib/ship_sprite.asm, lib/fighter_sprite.asm). Re-exporting the same picture must give the same file, or the book no longer shows what a
 * reader gets. Skipped when the guide is not checked out beside this repo (or at GUIDE_DIR).
 */
import fs from 'fs';
import path from 'path';
import { exportASM } from '@/utils/export';
import { buildSpriteASM } from '@/utils/spriteExport';
import { capture } from '../../tests/shared/capture';

const guide = process.env.GUIDE_DIR ?? path.resolve(__dirname, '../../../../Z80_Assembly_Beginners_Guide');
const file = path.join(guide, 'lib/ship_data.asm');

(fs.existsSync(file) ? it : it.skip)("the guide's ship is what the UDG editor exports today", async () => {
  const shipped = fs.readFileSync(file, 'utf8').trimEnd();
  const constant = (name: string) => Number(shipped.match(new RegExp(`ship_${name}\\s+equ\\s+(\\d+)`))![1]);
  const [width, height] = [constant('SPRITE_WIDTH'), constant('SPRITE_HEIGHT')];
  // The picture and colours are read back from the file's bytes, then exported again.
  const bytes = (label: string) =>
    [...shipped.split(`ship_${label}:`)[1].split(/^ship_/m)[0].matchAll(/\$([0-9A-F]{2})/g)].map((m) => parseInt(m[1], 16));
  const data = bytes('sprite_udg_data');
  const attrs = bytes('sprite_attr_data');
  const pixels = Array.from({ length: height * 8 }, (_, y) =>
    Array.from({ length: width * 8 }, (_, x) => !!(data[(Math.floor(y / 8) * width + Math.floor(x / 8)) * 8 + (y % 8)] & (0x80 >> (x % 8))))
  );
  const attributes = Array.from({ length: height }, (_, row) =>
    attrs.slice(row * width, (row + 1) * width).map((a) => ({ ink: a & 7, paper: (a >> 3) & 7, bright: !!(a & 0x40) }))
  );

  const exported = await capture(() =>
    exportASM({ pixels, attributes, bounds: { minCharX: 0, minCharY: 0, width, height } as never, fileName: 'ship', dataOnly: true })
  );

  expect(exported.name).toBe('ship_data.asm');
  expect(exported.text.trimEnd()).toBe(shipped);
});

describe.each([['ship', false], ['fighter', true]])("the guide's %s sprite", (name, includeMask) => {
  const path_ = path.join(guide, `lib/${name}_sprite.asm`);

  (fs.existsSync(path_) ? it : it.skip)('is what the Player Sprite editor exports today', () => {
    const shipped = fs.readFileSync(path_, 'utf8').trimEnd();
    const count = Number(shipped.match(/; Frames: (\d+)/)![1]);
    const attribute = Number.parseInt(shipped.split(`${name}_attr:`)[1].match(/\$([0-9a-f]{2})/)![1], 16);
    const attr = { ink: attribute & 7, paper: (attribute >> 3) & 7, bright: !!(attribute & 0x40) };
    // Each frame's picture is read back from its unshifted copy.
    const frames = Array.from({ length: count }, (_, f) => {
      const block = shipped.split(`${name}_frame${f}_shift0:\n`)[1].split('\n\n')[0];
      const pixels = block.split('\n').map((line) => {
        const bytes = [...line.matchAll(/\$([0-9a-f]{2})/g)].map((m) => parseInt(m[1], 16));
        const data = includeMask ? bytes.filter((_, i) => i % 2 === 1) : bytes;
        return Array.from({ length: 16 }, (_, x) => !!(data[x >> 3] & (0x80 >> (x & 7))));
      });
      return { id: `f${f}`, name: `f${f}`, pixels, duration: 100, attributes: [[attr, attr], [attr, attr]] };
    });

    const exported = buildSpriteASM({
      spriteWidth: 16, spriteHeight: 16, frames, fileName: name,
      exportOptions: { includePreShifts: true, includeMask, interleaving: 'sprite-mask', generateLookupTable: true },
    });

    expect(exported.trimEnd()).toBe(shipped);
  });
});
