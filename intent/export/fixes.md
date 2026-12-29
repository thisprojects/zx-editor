# Intent: fix the exporters so their output can be used in a game

Status: **built** and committed (`f060475`, with the change under "Since then" in `c972498`). See "What was done" at the end; the tables below describe the
problems as they were found.

## Why

The "Graphics and Games" section planned for the Z80 beginners guide
(`Z80_Assembly_Beginners_Guide/intent/graphics-and-games.md`) builds a 128K game from this editor's
exports. That needs music that plays correctly and several exports that can sit in one program.

Related: `../tests/fuse-test-harness.md`, which proposes the way to prove these fixes. Its numbered
findings are referred to below as H1 to H7.

## Bugs

| # | Exporter | Problem | Evidence | Fix |
|---|----------|---------|----------|-----|
| E1 (H2) | Music | `ay_write` overwrites A, so the following `inc a` picks the wrong register | Emulated | Preserve A |
| E2 (H1) | Music | `ld c,b` leaves B set, so the channel offset is channel x 257 and the player overwrites itself | Emulated | Clear B before using BC as an offset |
| E3 (H3) | Music | A row appears to last `TICKS_PER_ROW + 1` frames | Read only | Measure, then correct the tick count |
| E6 (H4) | Software sprite | With "separate blocks", the mask is never applied | Read only | Apply the mask, or remove the option |
| H5 | Level | Rows 22 and 23 cannot be reached with `RST 16`, so a full map should stop with "Out of screen" | Read only | Draw straight to screen memory |
| H6, H7 | Several | Comments call routines that are not in the file, and do not say that channel 2 must be open | Read only | Correct the comments, or include the routines |

The player in `examples/music/music_player_demo.asm` is a hand-kept copy and has E1 and E2 too. (Deleted since: it was never in git.)

## Changes the game needs

| # | Change | Detail |
|---|--------|--------|
| E3n | Play instrument noise | Build the mixer from each instrument's tone and noise settings, and write the noise period |
| E4 | Library export for music | Data and player only, with no `ORG`, main loop or `END` |
| E5 | Lend a channel to sound effects | A way for the game to take one channel, and hand it back, without the player overwriting its registers or mixer bits |
| E7 | Data-only graphics export | No helper routines, and every label and constant prefixed with the file name |

Existing export formats stay available. E4 and E7 are added options.

## Order

1. E1 and E2, with a test that runs the player on an emulated Z80.
2. E3, E3n, E4, E5.
3. E7.
4. E6, H5, H6, H7.

## Done when

- A two-pattern tune using all three channels, with drums, plays at the right speed on a 128K in Fuse.
- A sound effect can interrupt one channel and the tune carries on afterwards.
- A music export, a sprite export and a tile export assemble together in one program.
- The existing Jest tests pass, with new ones for each change.

## What was done

| Item | Result |
|---|---|
| E1, E2, E3 | Fixed. A row now lasts exactly `TICKS_PER_ROW` frames |
| E3n | Noise is played. The editor preview now keeps a drum's noise on while the note is held, to match |
| E4 | "Export Library" button; saved as `name_lib.asm` |
| E5 | `music_lend`, `music_sfx_mixer`, `music_return` (A = channel) |
| E7 | "Data only" checkbox for the UDG, tile and level editors. Sprite exports already had prefixed labels and no routines |
| E6 | It was in `exportSoftwareSpriteASM`, which nothing called; deleted. The Player Sprite editor builds its file in `useSoftwareSpriteProject.ts` |
| H5 | Fixed: `draw_tile` writes straight to screen memory, all 24 rows |
| H6 | Gone: both comments were in functions nothing called, now deleted |
| H7 | Tile export now says to open channel 2 |

Found by the Fuse tests and fixed: `print_tile` left `B` changed, so `set_tile_attrs` coloured the
rows below the tile; and notes below about C#1 wrapped round to a much higher pitch.

Checked by: `npm test` (with `__tests__/asm/`) and `npm run test:fuse`. Sound was checked by reading
the chip's registers, not by ear.

## Since then

The library export's labels had no prefix, so a game could not reuse names such as `ay_write` or
`period_table`. A library now keeps fixed names only for what a game calls (`music_init`, `music_tick`,
`music_lend`, `music_sfx_mixer`, `music_return`, `music_ay_write`) and prefixes every other label and
constant with the file name. `ay_write` is now `music_ay_write` in both kinds of export, so code written
against an older export needs that name changed. One tune per program still applies.

The Player Sprite export (not yet committed) changed in two ways. It wrote a column at a time, so a shifted copy
stored and drew the byte between two columns twice; it now writes a pixel row at a time, one byte wider than the
sprite when pre-shifted (16x16: 768 bytes a frame, was 960). Its mask was only the inverse of the picture, so
masking did the same as `OR`; it now cuts a one pixel outline too. The data is built by `utils/spriteExport.ts`.
Code written against the old layout needs a new draw routine, as `examples/player/mr_soft_demo.asm` got.

## Follow-ups

- The preview can use the AY hardware envelope (`useToneEnvelope`); the Z80 player does not.
- The guide may want a sprite export with 4 shifts instead of 8 (its memory map, phase 0.3, uses 4 for enemies).
