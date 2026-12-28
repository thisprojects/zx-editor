// Runs Z80 test cases in the Fuse emulator (macOS). Needs pasmo, Fuse.app and swiftc.
// Ported from space_miner/tools/fuse: one program runs every case, then shows the bytes each
// case asked for as pixels, with a checksum. A screenshot is decoded back into bytes, so
// colours and registers are read exactly.
import { execFile, execFileSync, spawn } from 'child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import path from 'path';
import { promisify } from 'util';

const FUSE = process.env.FUSE ?? '/Applications/Fuse.app/Contents/MacOS/Fuse';
const run = promisify(execFile);

export const SCRATCH = 0xf400; // 256 bytes that cases may use
const RESULTS = 0xdc00;
const PROGRAM_LIMIT = 0xbb00; // above are the stack and bank 7's screen
const SHOW_BANK_5 = 0x17; // 48K ROM, normal screen, bank 7 at 0xC000 (ignored by a 48K)
const HEADER = 4; // two marker bytes and a 16-bit checksum
const CAPACITY = 6144 - HEADER; // result bytes that fit on one screen
const CASES_PER_PROGRAM = 100;
const MARKER = [0x5a, 0x38];

export interface Case {
  code: string; // Z80 instructions, which must fall through at the end
  result: [number | string, number]; // address and length to read afterwards
}

export interface Options {
  files?: Record<string, string | Uint8Array>; // written beside the program
  includes?: string[]; // assembled after the cases
  machine?: '48' | '128';
  org?: number;
  timeout?: number;
}

// Where byte `offset` of the Spectrum bitmap (from 0x4000) appears on the screen.
export function screenPosition(offset: number) {
  return {
    x: (offset & 31) << 3,
    y: ((offset >> 11) << 6) | (((offset >> 5) & 7) << 3) | ((offset >> 8) & 7),
  };
}

function batches(cases: Case[]): Case[][] {
  const groups: Case[][] = [];
  let size = 0;
  for (const testCase of cases) {
    const length = testCase.result[1];
    if (length > CAPACITY) throw new RangeError(`a result of ${length} bytes is too big`);
    const last = groups[groups.length - 1];
    if (!last || size + length > CAPACITY || last.length >= CASES_PER_PROGRAM) {
      groups.push([testCase]);
      size = length;
    } else {
      last.push(testCase);
      size += length;
    }
  }
  return groups;
}

function programSource(cases: Case[], includes: string[], org: number): string {
  const runs = cases.map(({ code, result: [address, length] }) => `
        call h_clear
        PROC
${code}
        ENDP
        di
        ld sp, 0xC000
        ld iy, 0x5C3A
        ld hl, ${address}
        ld de, (h_next)
        ld bc, ${length}
        ldir
        ld (h_next), de`).join('\n');
  const total = cases.reduce((sum, { result }) => sum + result[1], 0);
  return `H_SCRATCH       EQU ${SCRATCH}

        ORG ${org}
h_start:
        di
        ld sp, 0xC000
        ld bc, 0x7FFD
        ld a, ${SHOW_BANK_5}
        out (c), a
${runs}

        ld bc, 0x7FFD
        ld a, ${SHOW_BANK_5}
        out (c), a
        call h_clear                    ; black ink on white paper
        ld hl, ${RESULTS}
        ld de, ${0x4000 + HEADER}
        ld bc, ${total}
        ldir
        ld hl, ${RESULTS}               ; checksum: the sum of the result bytes
        ld bc, ${total}
        ld de, 0
h_sum:
        ld a, (hl)
        add a, e
        ld e, a
        jr nc, h_no_carry
        inc d
h_no_carry:
        inc hl
        dec bc
        ld a, b
        or c
        jr nz, h_sum
        ld (0x4002), de
        ld hl, ${MARKER[0] | (MARKER[1] << 8)}        ; written last: the results are complete
        ld (0x4000), hl
h_stop:
        jr h_stop

h_clear:
        ld hl, 0x4000
        ld de, 0x4001
        ld bc, 6143
        ld (hl), 0
        ldir
        inc hl
        inc de
        ld (hl), 0x38
        ld bc, 767
        ldir
        ret

h_next:
        DEFW ${RESULTS}

${includes.map((file) => `        INCLUDE "${file}"`).join('\n')}
h_end:
        IF h_end > ${PROGRAM_LIMIT}
        .ERROR the test program is too big
        ENDIF

        END h_start
`;
}

// Fuse smooths the picture when its window is not a whole multiple of 320x240, so several
// sample positions and darkness limits are tried: the checksum says which read it correctly.
const OFFSETS = [-0.9, -0.55, -0.2];
const DARKNESS = [250, 300, 350];

function screensFrom(file: string) {
  const data = readFileSync(file);
  const start = data.readUInt32LE(10);
  const width = data.readInt32LE(18);
  const height = data.readInt32LE(22);
  const size = data.readUInt16LE(28) >> 3;
  const stride = (width * size + 3) & ~3;
  const scale = width / 320; // Fuse draws 320x240, border included, below its title bar
  return OFFSETS.flatMap((offset) => DARKNESS.map((limit) => (x: number, y: number) => {
    const top = Math.abs(height) - 240 * scale + offset;
    const column = Math.floor((32 + x + 0.5) * scale);
    const line = Math.floor(top + (24 + y + 0.5) * scale);
    const row = height > 0 ? height - 1 - line : line;
    const at = start + row * stride + column * size;
    return data[at] + data[at + 1] + data[at + 2] < limit;
  }));
}

function readResults(ink: (x: number, y: number) => boolean, cases: Case[]): number[][] | null {
  const byte = (offset: number) => {
    const { x, y } = screenPosition(offset);
    let value = 0;
    for (let bit = 0; bit < 8; bit++) value = (value << 1) | (ink(x + bit, y) ? 1 : 0);
    return value;
  };
  if (byte(0) !== MARKER[0] || byte(1) !== MARKER[1]) return null;
  let offset = HEADER;
  let sum = 0;
  const results = cases.map(({ result: [, length] }) => Array.from({ length }, () => {
    const value = byte(offset++);
    sum = (sum + value) & 0xffff;
    return value;
  }));
  return sum === (byte(2) | (byte(3) << 8)) ? results : null;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function attempt(tape: string, cases: Case[], finder: string, folder: string, machine: string, timeout: number) {
  const fuse = spawn(FUSE, ['--machine', machine, '--no-sound', '--speed=1000', '--tape', tape], { stdio: 'ignore' });
  const exited = () => fuse.exitCode !== null || fuse.signalCode !== null;
  try {
    const started = Date.now();
    let seen = 0;
    while (Date.now() - started < timeout) {
      await sleep(500);
      if (exited()) return { reason: 'crashed' };
      try {
        const window = (await run(finder, [String(fuse.pid)], { timeout: 10000 })).stdout.trim();
        if (!window) continue;
        const png = path.join(folder, 'shot.png');
        const bmp = path.join(folder, 'shot.bmp');
        await run('screencapture', ['-x', '-o', '-l', window, png], { timeout: 10000 });
        await run('sips', ['-s', 'format', 'bmp', png, '--out', bmp], { timeout: 10000 });
        seen++;
        for (const ink of screensFrom(bmp)) {
          const results = readResults(ink, cases);
          if (results) return { results };
        }
      } catch {
        // the window is not there yet: look again
      }
    }
    return { reason: `did not finish (the window was seen ${seen} times)` };
  } finally {
    if (!exited()) {
      const gone = new Promise((resolve) => fuse.once('exit', resolve));
      fuse.kill('SIGKILL'); // only the Fuse started here
      await gone;
    }
  }
}

// Fuse 1.5.6 sometimes crashes while opening its window, so a crash is tried again.
async function launch(tape: string, cases: Case[], finder: string, folder: string, machine: string, timeout: number) {
  for (let tries = 1; ; tries++) {
    const { results, reason } = await attempt(tape, cases, finder, folder, machine, timeout);
    if (results) return results;
    if (reason !== 'crashed' || tries === 8) throw new Error(`Fuse run ${reason}`);
  }
}

// Runs the cases and resolves to the bytes each one asked for.
export async function runZ80(cases: Case[], options: Options = {}): Promise<number[][]> {
  const { files = {}, includes = [], machine = '48', org = 0x8000, timeout = 40000 } = options;
  if (!existsSync(FUSE)) throw new Error(`Fuse is not installed at ${FUSE} (set FUSE)`);
  const folder = mkdtempSync(path.join(tmpdir(), 'zxe-fuse-'));
  try {
    const finder = path.join(folder, 'winid');
    execFileSync('swiftc', ['-O', path.join(__dirname, 'winid.swift'), '-o', finder], { stdio: 'pipe' });
    for (const [name, content] of Object.entries(files)) writeFileSync(path.join(folder, name), content);
    const results: number[][] = [];
    for (const batch of batches(cases)) {
      writeFileSync(path.join(folder, 'test.asm'), programSource(batch, includes, org));
      execFileSync('pasmo', ['--tapbas', 'test.asm', 'test.tap'], { cwd: folder, stdio: 'pipe' });
      results.push(...await launch(path.join(folder, 'test.tap'), batch, finder, folder, machine, timeout));
    }
    return results;
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

// The whole display, bitmap then attributes. It is more than one screen of results, so it takes
// two cases, each running `code` afresh. Join the pair with `joinScreen`.
export function screenCases(code: string): Case[] {
  return [
    { code, result: [0x4000, 6000] },
    { code, result: [0x4000 + 6000, 912] },
  ];
}
export const joinScreen = (results: number[][], index: number) => [...results[index * 2], ...results[index * 2 + 1]];
