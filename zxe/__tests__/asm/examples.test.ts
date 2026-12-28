// The programs printed on the example pages: they assemble, and match the copies in examples/.
import { execFileSync } from 'child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import path from 'path';
import { listings } from '../../tests/shared/examplePages';

const repo = path.join(__dirname, '../../..');

// Without blank lines, trailing spaces or the choice of dash in comments.
const tidy = (source: string) => source.replace(/—/g, '--').split('\n').map((l) => l.trimEnd()).filter(Boolean).join('\n');

const hasPasmo = (() => {
  try { execFileSync('which', ['pasmo'], { stdio: 'ignore' }); return true; } catch { return false; }
})();

const programs = [
  { page: 'asm', folder: 'udg', main: 'udg_viewer.asm', data: 'udg_7_x_3.asm' },
  { page: 'player_sprite', folder: 'player', main: 'mr_soft_demo.asm', data: 'mr_soft_sprite.asm' },
  { page: 'tile', folder: 'tile', main: 'tile_viewer.asm', data: 'wall_tile.asm' },
  { page: 'level', folder: 'level', main: 'level_viewer.asm', data: 'cave_level.asm' },
  { page: 'charset', folder: 'charset', main: 'charset_viewer.asm', binary: ['myfont.chr', 768] as const },
  { page: 'scene', folder: 'scene', main: 'scene_viewer.asm', binary: ['screen.scr', 6912] as const },
];

describe('example programs', () => {
  for (const { page, folder, main, data, binary } of programs) {
    const onPage = (first: RegExp) => listings(page).find((code) => first.test(code))!;
    const sources = () => ({
      [main]: onPage(new RegExp(`^; ${main.replace('.', '\\.')}|MR SOFT SPRITE DEMO`, 'm')),
      ...(data ? { [data]: onPage(/^; (ZX Spectrum UDG Sprite Data|Software Sprite Export|ZX Spectrum (Tile|Level) Data)/) } : {}),
    });

    it(`${main}: the page and examples/${folder} agree`, () => {
      for (const [name, source] of Object.entries(sources())) {
        expect(tidy(source)).toBe(tidy(readFileSync(path.join(repo, 'examples', folder, name), 'utf8')));
      }
    });

    (hasPasmo ? it : it.skip)(`${main}: assembles as printed`, () => {
      const work = mkdtempSync(path.join(tmpdir(), 'zxe-example-'));
      try {
        for (const [name, source] of Object.entries(sources())) writeFileSync(path.join(work, name), source);
        if (binary) writeFileSync(path.join(work, binary[0]), Buffer.alloc(binary[1]));
        execFileSync('pasmo', ['--tapbas', main, 'out.tap'], { cwd: work, stdio: 'pipe' });
      } finally {
        rmSync(work, { recursive: true, force: true });
      }
    });
  }

  // Shorter listings must be taken from a program that is run, so that they are tested too.
  it.each(programs)('$page page: every excerpt comes from $main', ({ page, folder, main, data }) => {
    const whole = [main, data].filter(Boolean).map((name) => tidy(readFileSync(path.join(repo, 'examples', folder, name!), 'utf8')));
    const code = (source: string) => tidy(source).split('\n').map((l) => l.split(';')[0].trim()).filter(Boolean);
    const lines = new Set(whole.flatMap(code));
    for (const listing of listings(page)) {
      // Commands and notes in a code box are not assembly: they have no instruction in them.
      const isCode = /^(\w+:)?\s+(org|ld|call|jp|jr|add|and|or|out|in|ldir|halt|defb|incbin|include)\s/m.test(listing);
      if (!isCode || whole.includes(tidy(listing))) continue;
      expect(code(listing).filter((line) => !lines.has(line))).toEqual([]);
    }
  });
});
