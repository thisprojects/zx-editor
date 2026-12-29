// Player (software) sprite editor: every size, with every export option.
import { MaskInterleaving, SoftwareSpriteExportOptions } from '@/types';
import { attributeByte, exportSoftwareSprite, makeFrames, rowByte, SPRITE_SIZES } from '../shared/editors';
import { BLIT } from './draw_sprite';
import { differences } from './expected';
import { Case, runZ80 } from './harness';

const OR = 0xb6; // or (hl)
const AND = 0xa6; // and (hl)

const OPTIONS: [string, boolean, boolean, MaskInterleaving][] = [
  ['no mask', false, false, 'sprite-mask'],
  ['interleaved mask', false, true, 'sprite-mask'],
  ['separate mask', false, true, 'separate-blocks'],
  ['pre-shifted, no mask', true, false, 'sprite-mask'],
  ['pre-shifted, interleaved mask', true, true, 'sprite-mask'],
  ['pre-shifted, separate mask', true, true, 'separate-blocks'],
];

describe.each(SPRITE_SIZES)('%ix%i', (width, height) => {
  test.each(OPTIONS)('%s', async (_name, includePreShifts, includeMask, interleaving) => {
    const options: SoftwareSpriteExportOptions = { includePreShifts, includeMask, interleaving, generateLookupTable: true };
    const file = await exportSoftwareSprite('hero', width, height, options);
    const frames = makeFrames(width, height);
    const columns = width / 8;
    const interleaved = includeMask && interleaving === 'sprite-mask';
    const cases: Case[] = [];
    const wanted: number[][] = [];

    frames.forEach((frame, f) => {
      for (let shift = 0; shift < (includePreShifts ? 8 : 1); shift++) {
        const label = `hero_frame${f}` + (includePreShifts ? `_shift${shift}` : '');
        // the sprite moved right by `shift` pixels, in a 32 pixel wide box
        const picture = frame.pixels.map((row) => Array.from({ length: 32 }, (_, x) => row[x - shift] ?? false));
        const rowWidth = columns + (includePreShifts ? 1 : 0);
        // the mask cuts out the sprite and a one pixel outline, but nothing outside the sprite's own box
        const near = (x: number, y: number) => x >= shift && x < shift + width
          && [-1, 0, 1].some((dy) => [-1, 0, 1].some((dx) => picture[y + dy]?.[x + dx]));
        const cut = picture.map((row, y) => row.map((_, x) => near(x, y)));
        const layer = (mask: boolean) => Array.from({ length: height * 4 }, (_, i) => {
          const column = i % 4;
          const byte = rowByte((mask ? cut : picture)[Math.floor(i / 4)], column * 8);
          if (!mask) return byte;
          return column < rowWidth ? 255 - byte : 255;
        });
        const add = (source: string, op: number, fill: number, expected: number[]) => {
          cases.push({
            code: `
        ld hl,H_SCRATCH
        ld de,H_SCRATCH+1
        ld bc,${height * 4 - 1}
        ld (hl),${fill}
        ldir
        ld a,${rowWidth}
        ld (blit_cols),a
        ld a,${height}
        ld (blit_rows),a
        ld a,${interleaved ? 2 : 1}
        ld (blit_step),a
        ld a,${op}
        ld (blit_op),a
        ld ix,${source}
        ld hl,H_SCRATCH
        call blit`,
            result: ['H_SCRATCH', height * 4],
          });
          wanted.push(expected);
        };
        add(interleaved ? `${label}+1` : label, OR, 0, layer(false));
        if (includeMask) add(interleaved ? label : `${label}_mask`, AND, 255, layer(true));
      }
    });

    // attributes, and the lookup tables
    const cells = (width / 8) * (height / 8);
    cases.push({ code: '', result: ['hero_attr', cells] });
    // each cell takes its colour from the first frame that draws in it; these fixtures draw
    // in every cell of the first frame
    wanted.push(frames[0].attributes.flat().map(attributeByte));
    const address = (labels: string[]) => labels.flatMap((label, i) => [`ld hl,${label}`, `ld (H_SCRATCH+${i * 2}),hl`]);
    const tables: [string, string[]][] = [['hero_frames', frames.map((_, f) => `hero_frame${f}${includePreShifts ? '_shift0' : ''}`)]];
    if (includePreShifts) tables.push(['hero_frame1_shifts', Array.from({ length: 8 }, (_, s) => `hero_frame1_shift${s}`)]);
    for (const [table, labels] of tables) {
      cases.push({ code: '', result: [table, labels.length * 2] });
      cases.push({ code: address(labels).join('\n'), result: ['H_SCRATCH', labels.length * 2] });
    }

    const results = await runZ80(cases, {
      files: { 'export.asm': file.text, 'blit.asm': BLIT },
      includes: ['blit.asm', 'export.asm'],
    });

    wanted.forEach((expected, i) => expect([i, differences(results[i], expected)]).toEqual([i, []]));
    for (let i = wanted.length; i < results.length; i += 2) expect(results[i]).toEqual(results[i + 1]);
  });
});
