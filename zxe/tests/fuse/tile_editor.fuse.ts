// Tile editor: the export is included and used as its own usage comments say.
import { TileSize } from '@/types';
import { exportTile, makeTile } from '../shared/editors';
import { blankScreen, differences, paint } from './expected';
import { joinScreen, runZ80, screenCases } from './harness';

test.each([8, 16, 24] as TileSize[])('%i pixel tile, at the top left and the lowest place it can print', async (size) => {
  const tile = makeTile(size, size);
  const chars = size / 8;
  const places = [[0, 0], [22 - chars, 32 - chars]];
  const file = await exportTile('rock', size, tile);
  const draw = places.map(([row, column]) => `
        ld b,${row}
        ld c,${column}
        call print_tile
        call set_tile_attrs`).join('');
  const code = `
        ld hl,tile_data
        ld (23675),hl
        ld a,2
        call 0x1601
${draw}`;

  const results = await runZ80(screenCases(code), { files: { 'export.asm': file.text }, includes: ['export.asm'] });

  const expected = blankScreen();
  places.forEach(([row, column]) => paint(expected, column, row, tile.pixels, tile.attributes));
  expect(differences(joinScreen(results, 0), expected)).toEqual([]);
});
