import { execFileSync } from 'child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import path from 'path';
import { exportMusic, instrument, pattern } from '../../tests/shared/editors';
import { examplePage, listings } from '../../tests/shared/examplePages';

const html = examplePage('music');

const hasPasmo = (() => {
  try { execFileSync('which', ['pasmo'], { stdio: 'ignore' }); return true; } catch { return false; }
})();

describe('music_examples.html', () => {
  it('has its title', () => {
    expect(html).toContain('<h1>AY-3-8912 Music Export</h1>');
  });

  it('tells the reader to run it on a 128K', () => {
    expect(html).toContain('fuse --machine 128 music.tap');
  });

  (hasPasmo ? it : it.skip)('has snippets that assemble against an exported library', async () => {
    const [main, effect] = listings('music');
    const library = await exportMusic(
      'music', { patterns: [pattern(4)], instruments: [instrument()], orderList: [0], ticksPerRow: 6 }, true);
    const work = mkdtempSync(path.join(tmpdir(), 'zxe-music-page-'));
    try {
      writeFileSync(path.join(work, 'music_lib.asm'), library.text);
      writeFileSync(path.join(work, 'game.asm'), main.replace('; ... your game code ...', `\n${effect}\n`));
      execFileSync('pasmo', ['--tapbas', 'game.asm', 'game.tap'], { cwd: work, stdio: 'pipe' });
    } finally {
      rmSync(work, { recursive: true, force: true });
    }
  });
});
