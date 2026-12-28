import { exportLevel } from '../../tests/shared/editors';
import { examplePage, listings } from '../../tests/shared/examplePages';
import { Attribute, ScreenData, TileData } from '@/types';

const html = examplePage('level');
const data = listings('level').find((code) => code.startsWith('; ZX Spectrum Level Data'))!;

const from = (label: string) => data.slice(data.indexOf(`\n${label}:`) + 1);
const numbers = (text: string) => text.match(/\$[0-9A-F]{2}/g)!.map((b) => parseInt(b.slice(1), 16));
const nameAt = (label: string) => from(label).split('\n')[0].match(/"(.*)"/)![1];

function tileInListing(index: number): TileData {
  const pixels = numbers(from(`tile_${index}_data`)).slice(0, 32);
  const colours: Attribute[] = numbers(from(`tile_${index}_attr`).split('\n')[0])
    .map((a) => ({ ink: a & 7, paper: (a >> 3) & 7, bright: (a & 64) !== 0 }));
  return {
    id: `${index}`,
    name: nameAt(`tile_${index}_data`),
    pixels: Array.from({ length: 16 }, (_, y) => Array.from({ length: 16 }, (_, x) =>
      (pixels[(y >> 3) * 16 + (x >> 3) * 8 + (y % 8)] & (128 >> (x % 8))) !== 0)),
    attributes: [colours.slice(0, 2), colours.slice(2)],
  };
}

function screenInListing(index: number): ScreenData {
  const rows = from(`screen_${index}_map`).split('\n').slice(1, 13);
  return {
    name: nameAt(`screen_${index}_map`),
    map: rows.map((row) => numbers(row).map((value) => (value === 255 ? null : value))),
  };
}

describe('level_examples.html', () => {
  it('has its title, introduction and example sections', () => {
    expect(html).toContain('<h1>Level ASM Example</h1>');
    expect(html).toContain('<section id="introduction">');
    expect(html).toContain('<section id="level-example">');
  });

  it('lists exactly what the Level Editor exports today', async () => {
    const file = await exportLevel('cave', 16, [0, 1, 2].map(tileInListing), [0, 1].map(screenInListing));
    expect(data.trimEnd()).toBe(file.text.trimEnd());
  });

  it('shows short excerpts that are all taken from the viewer', () => {
    const [viewer] = listings('level').filter((code) => code.startsWith('; level_viewer.asm'));
    const excerpts = listings('level').filter((code) => code !== viewer && code !== data && !code.startsWith('pasmo'));
    expect(excerpts.length).toBeGreaterThan(0);
    for (const excerpt of excerpts) expect(viewer).toContain(excerpt.trimEnd());
  });
});
