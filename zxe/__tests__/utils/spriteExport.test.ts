import { buildSpriteASM } from '@/utils/spriteExport';
import { SoftwareSpriteExportOptions, SoftwareSpriteFrame } from '@/types';

const frame = (...set: [number, number][]): SoftwareSpriteFrame => {
  const pixels = Array.from({ length: 16 }, () => Array<boolean>(16).fill(false));
  for (const [x, y] of set) pixels[y][x] = true;
  const attributes = Array.from({ length: 2 }, () => Array(2).fill({ ink: 7, paper: 0, bright: true }));
  return { id: 'f', name: 'f', pixels, attributes, duration: 100 };
};

const build = (options: Partial<SoftwareSpriteExportOptions>, ...frames: SoftwareSpriteFrame[]) => buildSpriteASM({
  spriteWidth: 16, spriteHeight: 16, frames, fileName: 'ship',
  exportOptions: {
    includePreShifts: true, includeMask: true, interleaving: 'sprite-mask', generateLookupTable: false, ...options,
  },
});

// the defb rows under a label, as numbers
const rows = (asm: string, label: string): number[][] => {
  const lines = asm.split('\n');
  const found: number[][] = [];
  for (let i = lines.indexOf(`${label}:`) + 1; lines[i]?.startsWith('    defb'); i++) {
    found.push([...lines[i].matchAll(/\$([0-9a-f]{2})/g)].map((m) => parseInt(m[1], 16)));
  }
  return found;
};

describe('buildSpriteASM', () => {
  it('writes a pixel row at a time, one byte wider than the sprite in every pre-shifted copy', () => {
    const asm = build({ includeMask: false }, frame([0, 0], [15, 0], [7, 1]));
    expect(rows(asm, 'ship_frame0_shift0')).toHaveLength(16);
    expect(rows(asm, 'ship_frame0_shift0').slice(0, 2)).toEqual([[0x80, 0x01, 0], [0x01, 0, 0]]);
    expect(rows(asm, 'ship_frame0_shift1').slice(0, 2)).toEqual([[0x40, 0x00, 0x80], [0x00, 0x80, 0]]);
    expect(rows(asm, 'ship_frame0_shift7')[0]).toEqual([0x01, 0x00, 0x02]);
  });

  it('adds no spill byte without pre-shifts', () => {
    const asm = build({ includeMask: false, includePreShifts: false }, frame([0, 0]));
    expect(rows(asm, 'ship_frame0')[0]).toEqual([0x80, 0]);
  });

  it('cuts a one pixel outline out of the mask', () => {
    const asm = build({ includePreShifts: false }, frame([5, 5]));
    const pairs = rows(asm, 'ship_frame0');
    expect(pairs.slice(3, 8).map(([mask, data]) => [mask, data])).toEqual(
      [[0xff, 0], [0xf1, 0], [0xf1, 0x04], [0xf1, 0], [0xff, 0]]);
  });

  it('carries the outline across byte boundaries and along with the shift', () => {
    const asm = build({ interleaving: 'separate-blocks' }, frame([7, 0]));
    expect(rows(asm, 'ship_frame0_shift0_mask').slice(0, 3)).toEqual(
      [[0xfc, 0x7f, 0xff], [0xfc, 0x7f, 0xff], [0xff, 0xff, 0xff]]);
    expect(rows(asm, 'ship_frame0_shift3_mask')[0]).toEqual([0xff, 0x8f, 0xff]);
  });

  it('keeps the outline inside the sprite box, so every shift has the same one', () => {
    const asm = build({ interleaving: 'separate-blocks' }, frame([0, 0], [15, 0]));
    expect(rows(asm, 'ship_frame0_shift0_mask')[0]).toEqual([0x3f, 0xfc, 0xff]);
    expect(rows(asm, 'ship_frame0_shift4_mask')[0]).toEqual([0xf3, 0xff, 0xcf]);
  });
});
