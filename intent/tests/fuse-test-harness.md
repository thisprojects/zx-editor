# Intent: Fuse test harness for the generated assembly

Status: **built** and committed (`f060475`), in `zxe/tests/fuse/` with `npm run test:fuse`. It differs from
the design below: it is written in TypeScript under Jest, so it calls the editors' own hooks, and it
reads results the way Space Miner does (bytes shown as pixels, with a checksum) instead of decoding
colours. It also covers the `.scr` and `.chr` files. The rest of this document is the original plan.

## Goal

Show that the `.asm` files this editor exports work on a ZX Spectrum, not only that they contain the
expected text. For each exporter: generate a file, assemble it with `pasmo`, run it in the Fuse
emulator, and compare what the machine did with what the user drew or composed.

The approach is the one already used by the Z80 trainer (`assembly_trainers/z80_trainer`,
`tools/fuse/`, described under "Testing in Fuse" in its `CLAUDE.md`).

## Where we are

- `zxe/utils/export.ts` exports UDG sprites, full screens, tiles, levels and software sprites.
  `zxe/utils/musicExport.ts` exports an AY music player with its data.
- `zxe/__tests__/utils/export.test.ts` and `musicExport.test.ts` check the generated text. No test
  assembles or runs it.
- The charset export is binary, not assembly, so it is out of scope. So are the code blocks in
  `zxe/public/*.html` and the hand-written programs in `examples/`.

## What a first look found

Sample files from all six exporters were generated outside the repository. All 19 assembled with
`pasmo` 0.5.5. Assembling is therefore not enough: these problems are all in files that assemble.

| # | Exporter | Problem | How we know |
|---|----------|---------|-------------|
| 1 | Music | `_mt_play_channel` and `_mt_apply_channel` do `ld c,b`, so `BC` is channel x 257, not the channel. Channels B and C read and write inside the player's own code. The first `music_tick` with notes on all three channels never returned. | Run on an emulated Z80 (Python `z80` package) |
| 2 | Music | `ay_write` overwrites `A`, so the `inc a` after it gives the wrong register. The first write was register 0, the next was register 253 instead of 1. The coarse tone period is never set. | Run on an emulated Z80 |
| 3 | Music | A row appears to last `TICKS_PER_ROW + 1` frames. | Reading only |
| 4 | Software sprite, mask with separate blocks | The routine computes `(sprite AND screen) OR sprite`, which is just the sprite. The mask block is never read. | Reading only |
| 5 | Level | A full map covers character rows 0 to 23. `draw_tile` prints with `RST 16` and `AT`, which cannot reach rows 22 and 23 of the upper screen, so the ROM should stop with "Out of screen". | Reading only |
| 6 | Software sprite, screen | Usage comments call `get_screen_addr` and `wait_key`, which the file does not contain. | Reading only |
| 7 | Tile, level | The routines print with `RST 16` but do not say that channel 2 must be opened first (`CALL $1601`). | Reading only, check in Fuse |

Also from reading: including two exports in one program would clash (`load_screen` in screen and
level, `_ds_row` in sprite and level, `TILE_CHARS` in tile and level).

Items 3 to 7 are suspicions until the harness has run them.

## Design

### Layout

```
zxe/tools/fuse/
  run.py       entry point: all cases, named cases, or --self-test
  export.js    calls the real exporters with fixtures, writes the .asm and expected values
  harness.py   builds the tape for each case
  screen.py    decodes a screenshot of the Fuse window
  winid.swift  finds the window to capture
```

Copy `run.py`, `harness.py`, `screen.py` and `winid.swift` from the trainer and adapt them. The two
repositories are separate, so sharing the code would cost more than copying it. `cankey.swift` and
`keypost.swift` are not needed, because no export reads the keyboard.

### Rules

- **The exported file is never edited.** Anything the test needs goes around it.
- **Use the real exporters.** They build a string and then download it, so `export.js` stubs `Blob`,
  `URL` and `document` to catch the text. It transpiles the TypeScript with the `typescript` package
  already installed. No app code changes and no new packages.
- **Expected values come from the fixture**, never from the exporter or `encodeSCR`. For example, the
  pixel at (x, y) on screen must equal `pixels[y][x]`.
- **Fixtures must not be symmetrical.** A mirrored, rotated or row-swapped result must fail.
- **Generate fresh on every run** into a temporary folder. No golden `.asm` files are committed (the
  root `.gitignore` ignores `*.asm`).

### Driving each export

The trainer's files are complete programs. Most of ours are not, so each type needs a driver.

| Export | Driver | Compare |
|--------|--------|---------|
| UDG | `include` the data, point `UDG` (23675) at it, print characters from 144 | Pixels and colours of the block |
| Screen | `include`, `CALL load_screen` | All 256x192 pixels and 768 attributes |
| Tile | `include`, open channel 2, `CALL print_tile` and `set_tile_attrs` | Pixels and colours at a chosen position |
| Level | `include`, open channel 2, `CALL load_screen` with `A` = screen number | The whole map, empty tiles left blank |
| Software sprite | `include`, set `IX` and `HL`, call the draw routine over a patterned background | Sprite, and background showing through the mask |
| Music | Assemble unchanged, copy the image into a loader, call `music_init` and `music_tick` by symbol (as the trainer does) | AY registers after chosen ticks |

The music file has its own `org` and `end`, so it cannot be included. It also needs one smoke test
that loads its own tape as its header describes, on a 128K machine.

### Assembling with pasmo

Each case gets its own temporary folder. Run `pasmo` from inside it, so that `include` finds the
export. The third argument writes the symbol file, with lines such as `load_screen EQU 09B0DH`.

For a graphics export, `harness.py` writes `drv.asm` next to the export. For example:

```
        ORG 0x8000
h_start: DI
        LD SP,0x7F00
        CALL load_screen
        LD A,5
        OUT (0xFE),A            ; border marker: finished
h_stop: JR h_stop
        include "scene_screen.asm"
        END h_start
```

```sh
pasmo --tapbas drv.asm drv.tap drv.sym
```

This driver was tried with a sample screen export: it assembles. It has not been run in Fuse. Start
every driver label with `h_`, so none can clash with a label in the export. `END` with a label is
what makes the tape start by itself. Drivers that print with `RST 16` must keep interrupts on and
`IY` at `0x5C3A`, so they must not start with `DI`.

For music, assemble the export alone, then build the loader around the image:

```sh
pasmo --bin    music.asm music.bin music.sym    # image and addresses of music_init, music_tick
pasmo --tapbas h.asm     h.tap                  # loader, with the image as DB lines
pasmo --tapbas music.asm smoke.tap              # smoke test, as the file's header says
```

A `pasmo` error fails that case and prints its message. Warnings about unused labels are normal.

### Running in Fuse

As in the trainer's `run.py`:

```sh
/Applications/Fuse.app/Contents/MacOS/Fuse --machine 48 --no-sound --speed=1000 --tape drv.tap
```

Music uses `--machine 128`. For each case:

1. Start Fuse on the tape, which loads and runs by itself.
2. Every half second, find the window with `winid <pid>`, capture it with
   `screencapture -x -o -l <window>`, and convert it to BMP with `sips`.
3. Stop when `screen.py` sees the finished marker (the border colour, or the dump's magic bytes for
   music).
4. Capture once more, then kill that Fuse process.
5. Compare with the expected values, and report `PASS`, or `FAIL` with the first difference.

A case fails as "did not finish" after 20 seconds. One that crashes or opens no window is tried four
times. Up to three cases run at once. The screenshots stay in the temporary folder, whose path is
printed at the start. A screen with a finished marker already in its picture data cannot set it off,
because the marker is the border.

Commands for the finished harness:

```sh
python3 -I tools/fuse/run.py                  # every case
python3 -I tools/fuse/run.py screen music     # only these exporters
python3 -I tools/fuse/run.py --self-test      # wrong expected values; each must be caught
```

### Reading the result

The trainer writes its results to screen rows 21 to 23. Our exports use the whole screen, so that
would overwrite what we want to check.

- **Graphics:** the screen is the result. The driver sets the border to a marker colour when it has
  finished, then loops. `screen.py` waits for the marker and reads the picture.
- **Colour:** `screen.py` only tells dark from light today. It needs to read ink, paper and bright
  for each cell. Black has no bright form, and a cell with equal ink and paper shows no pixels, so
  fixtures use contrasting colours.
- **Music:** run on `--machine 48` for graphics and `--machine 128` for music. The driver reads each
  AY register back (select on `$FFFD`, then `IN` from the same port), and then draws the values as a
  memory dump, as the trainer does. Mask the unused bits when comparing.

### Cases

- UDG: 1x1, 7x3 (the default) and 21 characters (the limit).
- Screen: pattern crossing all three thirds, with bright and normal cells.
- Tile: 8, 16 and 24 pixels, including a position in the right-hand and bottom cells that are legal.
- Level: each tile size, two screens, some empty cells, and one completely full map.
- Software sprite: all eight combinations of pre-shift, mask and interleaving at 16x16; then each
  other size once; pre-shift 0 and 7; a draw that crosses a character row and a screen third.
- Music: one channel, then all three; a note above and below period 255; note off; envelope looping;
  fixed volume; a change of pattern; the order list wrapping.

## Plan

Each step ends with something that runs.

1. **Prove the risky part.** One screen case end to end, including colour decoding from a screenshot.
   Done when the case passes, and fails after one fixture pixel is flipped.
2. **Graphics exports.** UDG, tile, level, software sprite. Done when every case above reports pass or
   fail with a reason.
3. **Music.** AY read-back and the tape smoke test.
4. **Self-test.** `run.py --self-test` gives a wrong expected value to every kind of check, and each
   one must be caught.
5. **Fix the exporters.** One change per problem, each starting from a failing case. Add an ordinary
   Jest test where the fault can be caught from the text.
6. **Document.** Add a "Testing in Fuse" section to `zxe/README.md` and an `npm run test:fuse` script.

Steps 1 to 4 do not change the exporters. Failures found there are recorded, not silenced.

## Requirements and limits

- macOS, `/Applications/Fuse.app` (or set `FUSE`), `pasmo`, `node`, `swiftc`, `python3`.
- Not part of `npm test`: it opens windows that may take focus, and it is slow. Run one copy at a time.
- Fuse 1.5.6 sometimes crashes while opening its window. Keep the trainer's retries.
- The harness does not check how the music sounds, its timing within a frame, or how long a routine
  takes to draw.

## To check early

- Can single pixels be read reliably from the screenshot at Fuse's default window size? The trainer
  matches whole characters and tolerates a blurred dot or two, which is not enough here.
- Does the screenshot allow bright and normal colours to be told apart for all seven colours?
- Does Fuse return AY registers when they are read back? If not, record the writes with a debugger
  port breakpoint, as the trainer does for the speaker.

## Decisions for the owner

- **Fix the music player before or after the harness?** Recommended: after step 3, so the harness is
  shown to catch a real fault first. If people are using the music export now, fix items 1 and 2
  straight away.
- **Full-height levels:** make `draw_tile` write to screen memory directly, or limit maps to 22 rows.
  Recommended: write to screen memory, so the editor's grid stays as it is.
- **Using several exports together:** prefix the labels per file, or say in the usage comments that
  only one can be included.

## Appendix: how the trainer's harness works, and how to build ours from it

Source: `/Users/genehunt/assembly_trainers/z80_trainer/tools/fuse/`. Where this appendix and that
code differ, the code is right.

### Set up

1. Check the tools: `ls /Applications/Fuse.app`, `pasmo`, `node --version`, `swiftc --version`,
   `python3 --version`. No Python packages are needed.
2. `mkdir -p zxe/tools/fuse`, then copy the files:

   ```sh
   T=/Users/genehunt/assembly_trainers/z80_trainer/tools/fuse
   cp $T/run.py $T/harness.py $T/screen.py $T/winid.swift zxe/tools/fuse/
   ```
3. Edit each one as below, and write `export.js`.
4. `macOS` may ask to let the terminal record the screen (System Settings > Privacy & Security >
   Screen Recording). Without it, `screencapture` cannot read the Fuse window.

### What to change in each file

| File | Keep | Remove | Add |
|------|------|--------|-----|
| `winid.swift` | All of it | Nothing | Nothing |
| `run.py` | `capture`, the run loop, four tries, thread pool of three, report lines, `results.json`, exit codes | `KEY_CODES`, `press`, `press_keys`, `cankey`, `keypost`, `SKIP`, the beeper and register checks | `--machine` per case, the new checks, `node export.js` in `prepare`, a `zxe-fuse-` temporary folder prefix |
| `harness.py` | `pasmo`, `db`, `copy`, `fill`, the dump-drawing code, `debugger_commands` if AY read-back fails | Register set-up, key waiting, `LEFTOVER` junk | One driver builder per export type |
| `screen.py` | `read_bmp`, `point`, `bits`, `cell`, `byte`, `border` | `text`, the glyph table and `FONT_ROM` | `pixels()` for 192 rows of 256, `attributes()` for 24 rows of 32 |

`run.py` must keep `sys.path.insert(0, HERE)`: `python3 -I` leaves the script's folder off the path.
It compiles the helper each run: `swiftc -O winid.swift -o <temp>/winid`.

### From export to case

The trainer's `export.mjs` writes `cases.json`, and `run.py` reads it. Do the same:
`node export.js <temp>/cases.json`. Each case is:

```json
{"id": "screen", "name": "all thirds", "machine": 48, "file": "scene_screen.asm",
 "source": "<the exported text>", "driver": "screen", "args": {},
 "expect": {"pixels": [], "attributes": [], "border": 5}}
```

`export.js` loads the TypeScript like this:

1. Set `require.extensions['.ts']` to compile with `require('typescript').transpileModule`
   (CommonJS), resolving the modules from `zxe/node_modules`.
2. Map imports starting `@/` to the `zxe` folder.
3. Set `global.Blob` to keep the text passed to it, `global.URL` to two empty functions, and
   `global.document.createElement` to return an object whose `click()` records the text and
   `this.download`, the file name.
4. Call each exporter with its fixtures.

### Reading the window

These values are calibrated in the trainer, against Fuse's default window:

- Fuse draws 320x240, border included, below the title bar. `scale = image width / 320` and
  `top = image height - 240 * scale - 0.9`.
- Point (x, y) of that picture is image pixel `((x + .5) * scale, top + (y + .5) * scale)`.
- The 256x192 screen starts at (32, 24). The border is sampled at (8, 120).
- A dot is ink when red + green + blue is below 330. This only works for black on white, so it is
  what `pixels()` and `attributes()` must replace for coloured cells.
- The border number is `blue > 100` + 2 x `red > 100` + 4 x `green > 100`.

### The loader and the dump (music)

The trainer's layout, which leaves `0x8000` free for the code under test:

| Address | Use |
|---------|-----|
| `0x8000` | The assembled image, copied into place with `LDIR` |
| `0xF200` | Loader code |
| `0xF700` | What the debugger records |
| `0xF800` | Dump buffer, built before drawing |
| `0xFE00` | Loader stack |
| `0x50A0` | Screen address of row 21, where the dump is drawn |

The loader copies the image, calls `CALL 0x0DAF` to clear the screen, runs the case, and fills the
buffer. The buffer starts with the magic bytes `0x5A, 0x38`, followed by the values to check. It then
sets the attributes of rows 21 to 23 to black on white (`0x38` at `0x5AA0`, 96 bytes), copies the
buffer to the screen eight times (one per pixel line, adding one to `D` each time), and loops. Each
byte appears as eight dots. Three rows hold up to 768 bytes. `run.py` waits 0.3 seconds after seeing
the magic bytes and captures again, because the screen is drawn a line at a time.

For music the loader does: `CALL music_init`, then `EI`, then `HALT` and `CALL music_tick` as many
times as the case asks, then reads AY registers 0 to 13 into the buffer. Addresses of the two
routines come from `music.sym`.

### Debugger commands, if needed

The trainer passes `--debugger-command` with newline-separated Fuse debugger commands. Each
breakpoint is numbered from 1 in the order it is made:

```
br port write 0x00fe
com 1
set 0xf706 [0xf706] + 1
continue
end
```

The AY data port is `0xBFFD`. The exact port breakpoint form for a 16-bit port is one of the things
to check early.

### Self-test

For each kind of check (`pixels`, `attributes`, `border`, AY registers), take one passing case,
change one expected value, and run it. It counts as caught only if the case fails on the comparison,
not because Fuse crashed, opened no window or did not finish.
