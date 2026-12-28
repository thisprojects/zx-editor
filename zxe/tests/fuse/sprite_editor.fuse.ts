// UDG sprite editor: the export is included, and the sprite is printed as UDGs.
import { exportUdg, makeAttributes, makePixels } from '../shared/editors';
import { blankScreen, differences, paint } from './expected';
import { joinScreen, runZ80, screenCases } from './harness';

const BLANK = { ink: 7, paper: 0, bright: true }; // the editor's untouched cell

// A canvas of blank margin with a drawing in the middle: only the drawing is exported.
function canvas(width: number, height: number, margin: number, seed: number) {
  const art = makePixels(width * 8, height * 8, seed);
  const colours = makeAttributes(width, height, seed);
  const pixels = Array.from({ length: (height + 2 * margin) * 8 }, (_, y) =>
    Array.from({ length: (width + 2 * margin) * 8 }, (_, x) => art[y - margin * 8]?.[x - margin * 8] ?? false));
  const attributes = Array.from({ length: height + 2 * margin }, (_, y) =>
    Array.from({ length: width + 2 * margin }, (_, x) => colours[y - margin]?.[x - margin] ?? BLANK));
  return { art, colours, pixels, attributes };
}

// Draws a canvas, exports it, and returns how the screen differs from the drawing.
async function printed(width: number, height: number, margin: number, machine: '48' | '128') {
  const { art, colours, pixels, attributes } = canvas(width, height, margin, width * 10 + height);
  const file = await exportUdg('ship', pixels, attributes);
  const print = Array.from({ length: height }, (_, row) => `
        ld a,22
        rst 16
        ld a,${5 + row}
        rst 16
        ld a,9
        rst 16
        ${Array.from({ length: width }, (_, column) => `ld a,${144 + row * width + column}\n        rst 16`).join('\n        ')}
        ld hl,sprite_attr_data+${row * width}
        ld de,${0x5800 + (5 + row) * 32 + 9}
        ld bc,${width}
        ldir`).join('');
  const code = `
        ld a,2
        call 0x1601
        ld hl,sprite_udg_data
        ld (23675),hl
${print}`;

  const results = await runZ80(screenCases(code), {
    machine, files: { 'export.asm': file.text }, includes: ['export.asm'],
  });

  const expected = blankScreen();
  paint(expected, 9, 5, art, colours);
  return differences(joinScreen(results, 0), expected);
}

test.each([
  ['one character', 1, 1, 0, '48'],
  ['3x2 inside a margin', 3, 2, 1, '48'],
  ['21 characters, all the UDGs of a 48K', 7, 3, 0, '48'],
  ['19 characters, all the UDGs of a 128K', 19, 1, 0, '128'],
] as const)('%s', async (_name, width, height, margin, machine) => {
  expect(await printed(width, height, margin, machine)).toEqual([]);
});

// Why the editor warns above 19: the 20th is fine on a 48K and is not a UDG on a 128K.
test('a 20th character prints on a 48K and not on a 128K', async () => {
  expect(await printed(20, 1, 0, '48')).toEqual([]);
  expect(await printed(20, 1, 0, '128')).not.toEqual([]);
});
