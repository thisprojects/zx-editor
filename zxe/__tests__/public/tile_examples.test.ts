import { exportTile } from '../../tests/shared/editors';
import { examplePage, listings } from '../../tests/shared/examplePages';
import { Attribute, TileData } from '@/types';

const html = examplePage('tile');
const data = listings('tile').find((code) => code.startsWith('; ZX Spectrum Tile Data'))!;

const bytes = (label: string, count: number) =>
  data.slice(data.indexOf(`\n${label}:`)).match(/\$[0-9A-F]{2}/g)!.slice(0, count).map((b) => parseInt(b.slice(1), 16));

function tileInListing(): TileData {
  const pixels = bytes('tile_data', 32);
  const colours: Attribute[] = bytes('tile_attr_data', 4)
    .map((a) => ({ ink: a & 7, paper: (a >> 3) & 7, bright: (a & 64) !== 0 }));
  return {
    id: 'brick',
    name: 'brick',
    pixels: Array.from({ length: 16 }, (_, y) => Array.from({ length: 16 }, (_, x) =>
      (pixels[(y >> 3) * 16 + (x >> 3) * 8 + (y % 8)] & (128 >> (x % 8))) !== 0)),
    attributes: [colours.slice(0, 2), colours.slice(2)],
  };
}

describe('tile_examples.html', () => {
  it('has its title, introduction and example sections', () => {
    expect(html).toContain('<h1>Tile ASM Example</h1>');
    expect(html).toContain('<section id="introduction">');
    expect(html).toContain('<section id="tile-example">');
  });

  it('lists exactly what the Tile Editor exports today', async () => {
    const file = await exportTile('wall', 16, tileInListing());
    expect(data.trimEnd()).toBe(file.text.trimEnd());
  });

  it('shows short excerpts that are all taken from the viewer', () => {
    const [viewer] = listings('tile').filter((code) => code.startsWith('; tile_viewer.asm'));
    const excerpts = listings('tile').filter((code) => code !== viewer && code !== data && !code.startsWith('pasmo'));
    expect(excerpts.length).toBeGreaterThan(0);
    for (const excerpt of excerpts) expect(viewer).toContain(excerpt.trimEnd());
  });
});
