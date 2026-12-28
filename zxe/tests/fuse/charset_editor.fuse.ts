// Charset editor: CHARS is pointed at the .chr file, and the ROM prints every character.
import { CHARSET_COUNT } from '@/constants';
import { exportCharset, makePixels } from '../shared/editors';
import { blankScreen, differences, paint } from './expected';
import { joinScreen, runZ80, screenCases } from './harness';

test('every character prints as drawn', async () => {
  const chars = Array.from({ length: CHARSET_COUNT }, (_, i) => makePixels(8, 8, i + 1));
  const file = await exportCharset('font', chars);
  expect(file.bytes).toHaveLength(CHARSET_COUNT * 8);
  const code = `
        ld a,2
        call 0x1601
        ld hl,font-256
        ld (23606),hl
        ld a,22
        rst 16
        xor a
        rst 16
        xor a
        rst 16
        ld a,32
h_char:
        push af
        rst 16
        pop af
        inc a
        cp ${32 + CHARSET_COUNT}
        jr nz,h_char
        ld hl,0x3C00
        ld (23606),hl`;

  const results = await runZ80(screenCases(code), {
    files: { 'font.chr': file.bytes, 'data.asm': 'font: incbin "font.chr"\n' },
    includes: ['data.asm'],
  });

  const expected = blankScreen();
  chars.forEach((glyph, i) => paint(expected, i % 32, Math.floor(i / 32), glyph, []));
  expect(differences(joinScreen(results, 0), expected)).toEqual([]);
});
