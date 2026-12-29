// Music editor: the player is run on a 128K, and the sound chip's registers are read back.
import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { NOTE_OFF, NoteName } from '@/types';
import { cell, exportMusic, instrument, pattern } from '../shared/editors';
import { Case, runZ80 } from './harness';

const NOTES: NoteName[] = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
// The chip's tone period for a note: its clock is 1.7734 MHz, divided by 16.
function period(note: NoteName, octave: number) {
  const frequency = 440 * 2 ** (((octave + 1) * 12 + NOTES.indexOf(note) - 69) / 12);
  return Math.min(4095, Math.round(1773400 / 16 / frequency));
}

// Registers 0 to 10 after `ticks` frames, with `before(tick)` run ahead of each.
function after(ticks: number, before: (tick: number) => string = () => ''): Case {
  const run = Array.from({ length: ticks }, (_, tick) => `${before(tick)}\n        call music_tick`).join('\n');
  // The chip keeps its registers from one case to the next, so they are cleared first.
  return {
    code: `
        local h_wipe, h_read
        ld d,0
h_wipe:
        ld bc,0xFFFD
        out (c),d
        ld b,0xBF
        xor a
        out (c),a
        inc d
        ld a,d
        cp 14
        jr nz,h_wipe
        call music_init
${run}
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
    result: ['H_SCRATCH', 11],
  };
}

function registers(bytes: number[]) {
  return {
    tone: [0, 1, 2].map((c) => bytes[c * 2] + 256 * (bytes[c * 2 + 1] & 15)),
    noise: bytes[6] & 31,
    mixer: bytes[7] & 63, // a 0 bit is on
    volume: [0, 1, 2].map((c) => bytes[8 + c] & 15),
  };
}

async function play(music: Parameters<typeof exportMusic>[1], cases: Case[]) {
  const file = await exportMusic('tune', music, true);
  expect(file.name).toBe('tune_lib.asm');
  const results = await runZ80(cases, { machine: '128', files: { 'export.asm': file.text }, includes: ['export.asm'] });
  return results.map(registers);
}

const lead = instrument({ volumeEnvelope: [13] });
const bass = instrument({ volumeEnvelope: [9] });
const drum = instrument({ volumeEnvelope: [11], useNoise: true, noisePeriod: 21 });

test('three channels, high and low notes, rows of the right length, note off', async () => {
  const p = pattern(4);
  p.cells[0][0] = cell({ note: 'C', octave: 4, instrument: 0 });
  p.cells[1][0] = cell({ note: 'D', octave: 2, instrument: 1 }); // a period over 255
  p.cells[2][0] = cell({ note: 'B', octave: 7, instrument: 0, volume: 4 });
  p.cells[0][1] = cell({ note: 'E', octave: 4, instrument: 0 });
  p.cells[1][2] = cell({ note: NOTE_OFF });
  p.cells[2][3] = cell({ note: 'C', octave: 0, instrument: 0 }); // below the chip's range
  const [first, lastOfRow0, row1, row2, row3] = await play(
    { patterns: [p], instruments: [lead, bass], orderList: [0], ticksPerRow: 3 },
    [after(1), after(3), after(4), after(7), after(10)]
  );
  expect(first).toMatchObject({
    tone: [period('C', 4), period('D', 2), period('B', 7)], volume: [13, 9, 4], mixer: 0b111000,
  });
  expect(lastOfRow0.tone[0]).toBe(period('C', 4));
  expect(row1.tone[0]).toBe(period('E', 4));
  expect(row2).toMatchObject({ volume: [13, 0, 4], mixer: 0b111010 });
  expect(row3.tone[2]).toBe(period('C', 0));
});

test('an envelope plays to its end, then loops', async () => {
  const steps = [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 9]; // 16, as the editor makes them
  const p = pattern(4);
  p.cells[0][0] = cell({ note: 'A', octave: 3, instrument: 0 });
  const ticks = [1, 2, 15, 16, 17, 18, 19, 20];
  const results = await play(
    { patterns: [p], instruments: [instrument({ volumeEnvelope: steps, loopStart: 13 })], orderList: [0], ticksPerRow: 30 },
    ticks.map((t) => after(t))
  );
  expect(results.map((r) => r.volume[0])).toEqual([15, 14, 1, 9, 2, 1, 9, 2]);
});

test('noise sounds, and the order list moves on and wraps', async () => {
  const a = pattern(4);
  a.cells[0][0] = cell({ note: 'A', octave: 3, instrument: 0 });
  a.cells[1][0] = cell({ note: 'C', octave: 3, instrument: 1 });
  const b = pattern(4);
  b.cells[0][0] = cell({ note: 'G', octave: 5, instrument: 0 });
  const [first, second, third, again] = await play(
    { patterns: [a, b], instruments: [lead, drum], orderList: [0, 1, 1], ticksPerRow: 2 },
    [after(1), after(9), after(17), after(25)]
  );
  expect(first).toMatchObject({ noise: 21, mixer: 0b101100 }); // tone A, tone and noise B
  expect(second.tone[0]).toBe(period('G', 5));
  expect(third.tone[0]).toBe(period('G', 5));
  expect(again.tone[0]).toBe(period('A', 3));
});

test('a channel lent to a sound effect is left alone, then given back', async () => {
  const p = pattern(4);
  p.cells[0][0] = cell({ note: 'C', instrument: 0 });
  p.cells[2][0] = cell({ note: 'G', instrument: 0 });
  p.cells[2][1] = cell({ note: 'A', instrument: 0 });
  const effect = (tick: number) => (tick === 1 ? `
        ld a,2
        call music_lend
        ld a,4
        ld e,77
        call music_ay_write
        ld a,5
        ld e,0
        call music_ay_write
        ld a,10
        ld e,15
        call music_ay_write` : '');
  const back = (tick: number) => effect(tick) + (tick === 8 ? '\n        ld a,2\n        call music_return' : '');
  const [during, returned] = await play(
    { patterns: [p], instruments: [lead], orderList: [0], ticksPerRow: 6 },
    [after(8, effect), after(9, back)]
  );
  expect(during.tone).toEqual([period('C', 4), 0, 77]);
  expect(during.volume).toEqual([13, 0, 15]);
  expect(returned.tone[2]).toBe(period('A', 4));
  expect(returned.volume).toEqual([13, 0, 13]);
});

// "Export ASM" writes a whole program with its own ORG, so it cannot be included. It is
// assembled on its own, copied to where it expects to be, and called by its symbols.
test('the standalone program plays', async () => {
  const p = pattern(4);
  p.cells[1][0] = cell({ note: 'F', octave: 3, instrument: 0 });
  const file = await exportMusic('solo', { patterns: [p], instruments: [lead], orderList: [0], ticksPerRow: 6 }, false);
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'zxe-solo-'));
  fs.writeFileSync(path.join(folder, 'solo.asm'), file.text);
  execFileSync('pasmo', ['--tapbas', 'solo.asm', 'solo.tap'], { cwd: folder, stdio: 'pipe' });
  execFileSync('pasmo', ['--bin', 'solo.asm', 'solo.bin', 'solo.sym'], { cwd: folder, stdio: 'pipe' });
  const image = fs.readFileSync(path.join(folder, 'solo.bin'));
  const symbols = fs.readFileSync(path.join(folder, 'solo.sym'), 'utf8');
  fs.rmSync(folder, { recursive: true, force: true });
  const address = (name: string) => `0x${symbols.match(new RegExp(`^${name}\\s+EQU\\s+([0-9A-F]+)H`, 'm'))![1]}`;

  const playOne = after(1);
  playOne.code = `
        ld hl,image
        ld de,0x8000
        ld bc,${image.length}
        ldir
${playOne.code.replace(/call (music_\w+)/g, (_, name) => `call ${address(name)}`)}`;
  const [result] = await runZ80([playOne], {
    machine: '128', org: 0xa000,
    files: { 'image.bin': image, 'data.asm': 'image: incbin "image.bin"\n' },
    includes: ['data.asm'],
  });
  expect(registers(result)).toMatchObject({ tone: [0, period('F', 3), 0], volume: [0, 13, 0] });
});
