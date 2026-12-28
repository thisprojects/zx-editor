// Level editor: both screens of a level are drawn with the exported load_screen.
import { TileSize } from '@/types';
import { exportLevel, makeScreens, makeTile } from '../shared/editors';
import { blankScreen, differences, paint } from './expected';
import { joinScreen, runZ80, screenCases } from './harness';

test.each([8, 16, 24] as TileSize[])('%i pixel tiles: a screen with gaps and a completely full one', async (size) => {
  const tiles = [1, 2, 3].map((seed) => makeTile(size, seed));
  const screens = makeScreens(size, tiles.length);
  const file = await exportLevel('cave', size, tiles, screens);
  const cases = screens.flatMap((_, index) => screenCases(`
        ld a,${index}
        call load_screen`));

  const results = await runZ80(cases, { files: { 'export.asm': file.text }, includes: ['export.asm'] });

  screens.forEach((screen, index) => {
    const expected = blankScreen();
    screen.map.forEach((line, row) => line.forEach((tile, column) => {
      if (tile !== null) paint(expected, column * size / 8, row * size / 8, tiles[tile].pixels, tiles[tile].attributes);
    }));
    expect(differences(joinScreen(results, index), expected)).toEqual([]);
  });
});
