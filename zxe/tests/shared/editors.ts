// One function per editor: it drives the editor's own project hook and returns the file that the
// Export button downloads. Fixtures are made here too, and are never symmetrical, so that a
// mirrored or row-swapped result fails.
import { renderHook, act } from '@testing-library/react';
import { useProject } from '@/hooks/useProject';
import { useTileProject } from '@/hooks/useTileProject';
import { useLevelProject } from '@/hooks/useLevelProject';
import { useSoftwareSpriteProject } from '@/hooks/useSoftwareSpriteProject';
import { useSceneProject } from '@/hooks/useSceneProject';
import { useCharsetProject } from '@/hooks/useCharsetProject';
import { useMusicProject } from '@/hooks/useMusicProject';
import {
  Attribute, MusicCell, MusicInstrument, MusicPattern, ScreenData, SoftwareSpriteExportOptions,
  SoftwareSpriteHeight, SoftwareSpriteWidth, TileData, TileSize,
} from '@/types';
import { capture } from './capture';

const noop = () => {};

// A repeatable "random" sequence.
function random(seed: number) {
  let state = seed * 2654435761 % 4294967296 || 1;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return Math.floor(state / 65536);
  };
}

export function makePixels(width: number, height: number, seed: number): boolean[][] {
  const next = random(seed);
  return Array.from({ length: height }, () => Array.from({ length: width }, () => (next() & 1) === 1));
}

export function makeAttributes(width: number, height: number, seed: number): Attribute[][] {
  const next = random(seed + 1000);
  return Array.from({ length: height }, () => Array.from({ length: width }, () => ({
    ink: next() % 8, paper: next() % 8, bright: next() % 2 === 1,
  })));
}

export const attributeByte = (a: Attribute) => (a.bright ? 64 : 0) + a.paper * 8 + a.ink;

// The byte for pixels x..x+7 of a row, leftmost pixel first.
export const rowByte = (row: boolean[] | undefined, x: number) =>
  Array.from({ length: 8 }, (_, bit) => (row?.[x + bit] ? 128 >> bit : 0)).reduce((a, b) => a + b, 0);

export function exportUdg(fileName: string, pixels: boolean[][], attributes: Attribute[][], dataOnly = false) {
  const { result } = renderHook(() => useProject({
    pixels, attributes, fileName, charsWidth: pixels[0].length / 8, charsHeight: pixels.length / 8,
    setFileName: noop, loadProjectData: noop,
  }));
  return capture(() => act(() => result.current.exportASM(dataOnly)));
}

export function makeTile(size: TileSize, seed: number): TileData {
  return {
    id: `t${seed}`, name: `tile ${seed}`,
    pixels: makePixels(size, size, seed), attributes: makeAttributes(size / 8, size / 8, seed),
  };
}

export function exportTile(fileName: string, size: TileSize, tile: TileData, dataOnly = false) {
  const { result } = renderHook(() => useTileProject({
    tileSize: size, pixels: tile.pixels, attributes: tile.attributes, fileName,
    setFileName: noop, loadProjectData: noop,
  }));
  return capture(() => act(() => result.current.exportASM(dataOnly)));
}

export const GRID: Record<TileSize, [number, number]> = { 8: [32, 24], 16: [16, 12], 24: [10, 8] };

export function makeScreens(size: TileSize, tiles: number): ScreenData[] {
  const [width, height] = GRID[size];
  const next = random(size);
  const grid = (empty: boolean) => Array.from({ length: height }, () => Array.from({ length: width }, () => {
    const value = next() % (tiles + (empty ? 1 : 0));
    return value === tiles ? null : value;
  }));
  return [{ name: 'with gaps', map: grid(true) }, { name: 'full', map: grid(false) }];
}

export function exportLevel(fileName: string, size: TileSize, tileLibrary: TileData[], screens: ScreenData[], dataOnly = false) {
  const { result } = renderHook(() => useLevelProject({
    tileSize: size, tileLibrary, screens, currentScreenIndex: 0, fileName,
    setFileName: noop, addTile: noop, loadProjectData: noop,
  }));
  return capture(() => act(() => result.current.exportASM(dataOnly)));
}

export const SPRITE_SIZES: [SoftwareSpriteWidth, SoftwareSpriteHeight][] = [[8, 8], [16, 16], [16, 24], [24, 24]];

export const makeFrames = (width: number, height: number) => [1, 2].map((seed) => ({
  id: `f${seed}`, name: `frame ${seed}`, duration: 100,
  pixels: makePixels(width, height, seed), attributes: makeAttributes(width / 8, height / 8, seed),
}));

export function exportSoftwareSprite(
  fileName: string, width: SoftwareSpriteWidth, height: SoftwareSpriteHeight, options: SoftwareSpriteExportOptions
) {
  const frames = makeFrames(width, height);
  const { result } = renderHook(() => useSoftwareSpriteProject({
    spriteWidth: width, spriteHeight: height, frames, currentFrameIndex: 0, animationFps: 10,
    loopAnimation: true, fileName, setFileName: noop, loadProjectData: noop,
  }));
  act(() => result.current.setExportOptions(options));
  return capture(() => act(() => result.current.exportASM()));
}

export function exportScene(fileName: string, pixels: boolean[][], attributes: Attribute[][]) {
  const { result } = renderHook(() => useSceneProject({
    pixels, attributes, fileName, setFileName: noop, loadProjectData: noop,
  }));
  return capture(() => act(() => result.current.saveSCR()));
}

export function exportCharset(fileName: string, chars: boolean[][][]) {
  const { result } = renderHook(() => useCharsetProject({
    chars, fileName, setFileName: noop, loadCharsetData: noop,
  }));
  return capture(() => act(() => result.current.exportChr()));
}

export function cell(overrides: Partial<MusicCell> = {}): MusicCell {
  return { note: null, octave: 4, instrument: null, volume: null, effect: 'none', effectParam: 0, ...overrides };
}

export function instrument(overrides: Partial<MusicInstrument> = {}): MusicInstrument {
  return {
    id: 'i', name: 'i', volumeEnvelope: [13], loopStart: 0, useNoise: false,
    noisePeriod: 16, ...overrides,
  };
}

export function pattern(rows: number): MusicPattern {
  return { id: 'p', name: 'p', rows, cells: [0, 1, 2].map(() => Array.from({ length: rows }, () => cell())) };
}

export function exportMusic(
  fileName: string,
  music: { patterns: MusicPattern[]; instruments: MusicInstrument[]; orderList: number[]; ticksPerRow: number },
  library: boolean
) {
  const { result } = renderHook(() => useMusicProject({ ...music, fileName, setFileName: noop, loadMusicData: noop }));
  return capture(() => act(() => (library ? result.current.exportLibrary() : result.current.exportAsm())));
}
