# zxe: ZX Spectrum editors

Browser editors for ZX Spectrum games and demos, built with Next.js. Draw graphics or write a tune,
then export a file to use in your own Z80 program.

| Editor | Makes | Exports |
|---|---|---|
| UDG (`/sprite_editor`) | User defined graphics, up to 21 characters (19 on a 128K in 128 mode) | `.asm` data |
| Player Sprite (`/player_sprite_editor`) | Animated software sprites, with optional masks and pre-shifts | `.asm` data |
| Scene (`/scene_editor`) | A full screen | `.scr` (6912 bytes) |
| Tile (`/tile_editor`) | 8x8, 16x16 or 24x24 tiles | `.asm`, with printing routines |
| Level (`/level_editor`) | Screens built from tiles | `.asm`, with drawing routines |
| Charset (`/charset_editor`) | A 96-character font | `.chr` (768 bytes) |
| Music (`/music_editor`) | Three-channel tunes for the 128K's AY chip | `.asm`, as a program or a library |

Each editor also saves and loads its own project file. Work is not kept between visits, so save it.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Using an export

The exports are for the [Pasmo](https://pasmo.speccy.org/) assembler:

```bash
pasmo --tapbas game.asm game.tap
fuse --machine 128 game.tap     # music needs a 128K; graphics run on either
```

The app's Documentation menu has a worked example for each editor. Copies of the graphics programs are in [`../examples/`](../examples); a test keeps them the
same as the pages.

## Layout

| Folder | Contents |
|---|---|
| `app/` | One page for each editor |
| `components/`, `hooks/` | Toolbars, canvases and editor state |
| `utils/` | The exporters and the browser's AY emulator |
| `public/` | The example pages and the audio worklet |
| `__tests__/`, `e2e/`, `tests/` | Unit, browser and emulator tests |

## Testing

```bash
npm test            # unit tests, with coverage
npm run lint
npm run e2e         # browser tests
npm run test:fuse   # runs exports on an emulated Spectrum
```

### Unit tests

With `pasmo` on the path they also assemble every editor's export, with every option, and the
programs on the example pages. Without it those are skipped.

### Browser tests

`npm run e2e` builds the app, serves it on port 3123 and drives it with Playwright in headless
Chromium. It needs `pasmo`. Once on a new machine: `npx playwright install chromium`. Playwright is
pinned to 1.60.0 because newer releases do not support macOS 13.

- `e2e/exports.spec.js`: draws or types in each editor, exports, and checks the file.
- `e2e/regressions.spec.js`: bugs found by hand, kept fixed.
- `e2e/instructions.spec.js`: the instructions pop-ups, and that nothing hides the drawing area.
- `e2e/cursor.spec.js`: everything clickable shows the pointer.

### Emulator tests

`npm run test:fuse` runs each editor's export on a ZX Spectrum in the Fuse emulator and compares
what the machine did with what was drawn or composed. It needs macOS, `pasmo`, Fuse.app (or set
`FUSE`) and `swiftc`, and the terminal needs permission to record the screen. Fuse windows open and
close while it runs, and may take focus. Run one copy at a time.

The tests are in `tests/fuse/`, one file for each editor, and
`examples.fuse.ts` for the programs and snippets on the example pages and pop-ups. `harness.ts` runs the Z80 and reads
results back exactly, by showing them as pixels with a checksum. It does not check how music
sounds, or how long anything takes.
