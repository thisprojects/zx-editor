// The assembly shown to users: every example program, the music page's snippets and the snippet
// in the Scene pop-up are run, and the screen or sound chip read back. Only the parts that never
// return (halt loops, the wait for a key, the wait for the next frame) are swapped out.
import { readFileSync } from 'fs';
import path from 'path';
import { ScreenData, TileData } from '@/types';
import { exportMusic, instrument, pattern, cell } from '../shared/editors';
import { listings } from '../shared/examplePages';
import { blankScreen, differences, paint } from './expected';
import { joinScreen, runZ80, screenCases } from './harness';

const read = (file: string) => readFileSync(path.join(__dirname, '../../../examples', file), 'utf8');

function swap(source: string, part: RegExp, replacement: string) {
  if (!part.test(source)) throw new Error(`not in the viewer: ${part}`);
  return source.replace(part, replacement);
}

const callable = (source: string) => swap(swap(source, /^ +org .*$/m, ''), /^ +end +start.*$/mi, '');

const stopAtHalt = (source: string) => swap(source, /^halt_loop:\n.*\n.*$/m, '        ret');

// Stands where a program waits for the next frame: after `frames` calls it leaves the program.
const COUNT_FRAMES = `
next_frame:
        ld      hl, (frames)
        dec     hl
        ld      (frames), hl
        ld      a, h
        or      l
        ret     nz
        pop     hl
        ret
frames:         defw 0
`;

const hexBytes = (text: string) => [...text.matchAll(/\$([0-9A-Fa-f]{2})/g)].map((m) => parseInt(m[1], 16));
const pattern8 = (length: number, seed: number) => Uint8Array.from({ length }, (_, i) => (i * 37 + (i >> 5) * 11 + seed) & 255);

// The tiles as the exported data describes them, so the expected picture comes from the data.
function tileFrom(source: string, pixelLabel: string, attrLabel: string): TileData {
  const bytes = (label: string, count: number) => {
    const found = source.slice(source.indexOf(`\n${label}:`)).match(/\$[0-9A-F]{2}/g)!;
    return found.slice(0, count).map((b) => parseInt(b.slice(1), 16));
  };
  const data = bytes(pixelLabel, 32);
  const attrs = bytes(attrLabel, 4).map((a) => ({ ink: a & 7, paper: (a >> 3) & 7, bright: (a & 64) !== 0 }));
  return {
    id: pixelLabel,
    name: pixelLabel,
    pixels: Array.from({ length: 16 }, (_, y) => Array.from({ length: 16 }, (_, x) =>
      (data[Math.floor(y / 8) * 16 + Math.floor(x / 8) * 8 + (y % 8)] & (128 >> (x % 8))) !== 0)),
    attributes: [attrs.slice(0, 2), attrs.slice(2)],
  };
}

test('tile_viewer prints a row along the top and bottom, and one in the middle', async () => {
  const data = read('tile/wall_tile.asm');
  const viewer = swap(callable(read('tile/tile_viewer.asm')), /^halt_loop:\n.*\n.*$/m, '        ret');

  const results = await runZ80(screenCases('        call start'), {
    files: { 'wall_tile.asm': data, 'viewer.asm': viewer }, includes: ['viewer.asm'],
  });

  const tile = tileFrom(data, 'tile_data', 'tile_attr_data');
  const expected = blankScreen();
  for (let column = 0; column < 32; column += 2) {
    paint(expected, column, 0, tile.pixels, tile.attributes);
    paint(expected, column, 20, tile.pixels, tile.attributes);
  }
  paint(expected, 15, 10, tile.pixels, tile.attributes);
  expect(differences(joinScreen(results, 0), expected)).toEqual([]);
});

test('level_viewer shows each screen in turn and goes back to the first', async () => {
  const data = read('level/cave_level.asm');
  // Each "key press" counts down; the last one leaves the viewer.
  const viewer = swap(callable(read('level/level_viewer.asm')), /^wait_for_key:\n/m, `wait_for_key:
        ld      hl, presses
        dec     (hl)
        ret     nz
        pop     hl
        ret
presses:        defb 0
`);
  const shown = [1, 2, 3]; // how many screens have been shown when it stops
  const cases = shown.flatMap((count) => screenCases(`
        ld a,${count}
        ld (presses),a
        call start`));

  const results = await runZ80(cases, {
    files: { 'cave_level.asm': data, 'viewer.asm': viewer }, includes: ['viewer.asm'],
  });

  const tiles = [0, 1, 2].map((i) => tileFrom(data, `tile_${i}_data`, `tile_${i}_attr`));
  const screens: ScreenData[] = [0, 1].map((i) => {
    const map = [...data.slice(data.indexOf(`\nscreen_${i}_map:`)).matchAll(/defb (.*?) +; row/g)].slice(0, 12);
    return {
      name: `${i}`,
      map: map.map((row) => row[1].split(',').map((b) => (b === '$FF' ? null : parseInt(b.slice(1), 16)))),
    };
  });

  shown.forEach((count, index) => {
    const screen = screens[(count - 1) % screens.length];
    // the viewer clears to white ink on black
    const expected = [...Array(6144).fill(0), ...Array(768).fill(0x07)];
    screen.map.forEach((line, row) => line.forEach((tile, column) => {
      if (tile !== null) paint(expected, column * 2, row * 2, tiles[tile].pixels, tiles[tile].attributes);
    }));
    expect(differences(joinScreen(results, index), expected)).toEqual([]);
  });
});

test('udg_viewer draws the sprite in the middle and gives the ROM its IY back', async () => {
  const data = read('udg/udg_7_x_3.asm');
  const viewer = stopAtHalt(callable(read('udg/udg_viewer.asm')));
  const files = { 'udg_7_x_3.asm': data, 'viewer.asm': viewer };

  const results = await runZ80(
    [...screenCases('        call start'), { code: '        call start\n        ld (H_SCRATCH),iy', result: ['H_SCRATCH', 2] }],
    { files, includes: ['viewer.asm'] });

  const pixels = hexBytes(data.slice(data.indexOf('\nsprite_udg_data:'), data.indexOf('\nsprite_attr_data:')));
  const attrs = hexBytes(data.slice(data.indexOf('\nsprite_attr_data:')));
  const expected = blankScreen();
  for (let index = 0; index < 21; index++) {
    const [row, column] = [10 + Math.floor(index / 7), 12 + (index % 7)];
    for (let line = 0; line < 8; line++) expected[2048 + line * 256 + (row - 8) * 32 + column] = pixels[index * 8 + line];
    expected[6144 + row * 32 + column] = attrs[index];
  }
  expect(differences(joinScreen(results, 0), expected)).toEqual([]);
  expect(results[2]).toEqual([0x3a, 0x5c]);
});

test('charset_viewer prints the 95 characters of the font', async () => {
  const font = pattern8(768, 5);
  const viewer = stopAtHalt(callable(read('charset/charset_viewer.asm')));

  const results = await runZ80(screenCases('        call start'), {
    files: { 'myfont.chr': font, 'viewer.asm': viewer }, includes: ['viewer.asm'],
  });

  const expected = blankScreen();
  for (let index = 0; index < 95; index++) {
    const [row, column] = [Math.floor(index / 32), index % 32];
    for (let line = 0; line < 8; line++) expected[line * 256 + row * 32 + column] = font[index * 8 + line];
  }
  expect(differences(joinScreen(results, 0), expected)).toEqual([]);
});

const scene = pattern8(6912, 9);

test('scene_viewer copies the .scr file to the screen', async () => {
  const viewer = stopAtHalt(callable(read('scene/scene_viewer.asm')));

  const results = await runZ80(screenCases('        call start'), {
    files: { 'screen.scr': scene, 'viewer.asm': viewer }, includes: ['viewer.asm'],
  });

  expect(differences(joinScreen(results, 0), [...scene])).toEqual([]);
});

test('the snippet in the Scene pop-up loads the .scr file', async () => {
  const modal = readFileSync(path.join(__dirname, '../../components/SceneInstructionsModal.tsx'), 'utf8');
  const snippet = modal.match(/\{`(screen_data:[\s\S]*?)`\}/)![1];

  const results = await runZ80(screenCases('        call load_screen'), {
    files: { 'screen.scr': scene, 'snippet.asm': snippet }, includes: ['snippet.asm'],
  });

  expect(differences(joinScreen(results, 0), [...scene])).toEqual([]);
});

test('mr_soft_demo walks and animates the sprite, bouncing off both sides', async () => {
  const data = read('player/mr_soft_sprite.asm');
  const demo = swap(callable(read('player/mr_soft_demo.asm')), /^ +halt\b.*$/m, '        call    next_frame');
  // 1-9 cover all eight pixel shifts and the first change of frame; 224-226 and 449-451 the bounces.
  const drawn = [1, 2, 3, 4, 5, 6, 7, 8, 9, 40, 224, 225, 226, 449, 450, 451];
  const cases = drawn.flatMap((count) => screenCases(`
        ld hl,${count + 1}
        ld (frames),hl
        call START`));

  const results = await runZ80(cases, {
    files: { 'mr_soft_sprite.asm': data, 'demo.asm': demo + COUNT_FRAMES }, includes: ['demo.asm'], timeout: 90000,
  });

  // Each frame unshifted: 24 lines of (mask, pixels) for the left column, then the right.
  const frames = [0, 1, 2, 3, 4].map((frame) => {
    const from = data.indexOf(`\nmr_soft_frame${frame}_shift0:`);
    return hexBytes(data.slice(from, data.indexOf(`\nmr_soft_frame${frame}_shift1:`)));
  });

  drawn.forEach((count, index) => {
    let [x, direction, frame] = [232, -1, 0];
    for (let step = 1; step <= count; step++) {
      x += direction;
      if (x >= 233) [x, direction] = [232, -1];
      else if (x < 8) [x, direction] = [8, 1];
      if (step % 8 === 0) frame = (frame + 1) % 5;
    }
    const expected = blankScreen();
    for (let y = 0; y < 24; y++) {
      const row = (frames[frame][y * 2 + 1] << 8) | frames[frame][48 + y * 2 + 1];
      const shifted = row << (8 - (x % 8)); // 24 bits, across three columns
      for (let column = 0; column < 3 && (x >> 3) + column < 32; column++) {
        const offset = 2048 + (y % 8) * 256 + Math.floor(y / 8) * 32 + (x >> 3) + column;
        expected[offset] = (shifted >> (16 - column * 8)) & 255;
      }
    }
    expect({ count, wrong: differences(joinScreen(results, index), expected) }).toEqual({ count, wrong: [] });
  });
});

test('the music page\'s snippets play a tune and lend a channel to an effect', async () => {
  const [loop, effect] = listings('music');
  const tune = pattern(4);
  tune.cells[0][0] = cell({ note: 'C', instrument: 0 });
  tune.cells[1][0] = cell({ note: 'E', instrument: 0 });
  tune.cells[2][0] = cell({ note: 'G', instrument: 0 });
  const library = await exportMusic('music',
    { patterns: [tune], instruments: [instrument({ volumeEnvelope: [13] })], orderList: [0], ticksPerRow: 6 }, true);

  // The effect starts on the third frame and is returned on the sixth.
  const [borrow, giveBack] = effect.split(/^.*some frames later.*$/m);
  const game = `        call    game_frame`;
  let program = swap(callable(loop), /^ +halt\b.*$/m, '        call    next_frame');
  program = swap(program, /^.*your game code.*$/m, game);
  program = swap(program, /^ +include +"music_lib.asm".*$/m, `
game_frame:
        ld      hl, ticks
        inc     (hl)
        ld      a, (hl)
        cp      3
        jr      z, borrow
        cp      6
        ret     nz
${giveBack}
        ret
borrow:
${borrow}
        ret
ticks:          defb 0
        include "music_lib.asm"`);

  const registers = (frames: number) => ({
    code: `
        xor a
        ld (ticks),a
        ld hl,${frames + 1}
        ld (frames),hl
        call start
        local h_read
        ld hl,H_SCRATCH
        ld d,0
h_read:
        ld bc,0xFFFD
        out (c),d
        in a,(c)
        ld (hl),a
        inc hl
        inc d
        ld a,d
        cp 11
        jr nz,h_read`,
    result: ['H_SCRATCH', 11] as [string, number],
  });

  const [lent, returned] = await runZ80([registers(4), registers(8)], {
    machine: '128', files: { 'music_lib.asm': library.text, 'page.asm': program + COUNT_FRAMES }, includes: ['page.asm'],
  });

  const volumes = (r: number[]) => [r[8], r[9], r[10]].map((v) => v & 15);
  expect(volumes(lent)).toEqual([13, 13, 15]);
  expect(lent[6] & 31).toBe(20);
  expect(lent[7] & 63).toBe(0b011100); // tones A and B, noise on C
  expect(volumes(returned)).toEqual([13, 13, 13]);
  expect(returned[7] & 63).toBe(0b111000); // all three tones again
});
