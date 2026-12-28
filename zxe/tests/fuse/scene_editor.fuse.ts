// Scene editor: the .scr file is copied onto the screen.
import { exportScene, makeAttributes, makePixels } from '../shared/editors';
import { blankScreen, differences, paint } from './expected';
import { joinScreen, runZ80, screenCases } from './harness';

test('a full screen, all three thirds, every colour', async () => {
  const pixels = makePixels(256, 192, 7);
  const attributes = makeAttributes(32, 24, 7);
  const file = await exportScene('title', pixels, attributes);
  expect(file.name).toBe('title.scr');
  const code = `
        ld hl,picture
        ld de,0x4000
        ld bc,6912
        ldir`;

  const results = await runZ80(screenCases(code), {
    files: { 'title.scr': file.bytes, 'data.asm': 'picture: incbin "title.scr"\n' },
    includes: ['data.asm'],
  });

  const expected = blankScreen();
  paint(expected, 0, 0, pixels, attributes);
  expect(differences(joinScreen(results, 0), expected)).toEqual([]);
});
