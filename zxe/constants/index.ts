// ZX Spectrum colour palette (0-7)
export const ZX_COLOURS = [
  { name: 'Black', normal: '#000000', bright: '#000000' },
  { name: 'Blue', normal: '#0000D7', bright: '#0000FF' },
  { name: 'Red', normal: '#D70000', bright: '#FF0000' },
  { name: 'Magenta', normal: '#D700D7', bright: '#FF00FF' },
  { name: 'Green', normal: '#00D700', bright: '#00FF00' },
  { name: 'Cyan', normal: '#00D7D7', bright: '#00FFFF' },
  { name: 'Yellow', normal: '#D7D700', bright: '#FFFF00' },
  { name: 'White', normal: '#D7D7D7', bright: '#FFFFFF' },
] as const;

// Default grid size: 7 characters wide x 3 characters tall (each char is 8x8 pixels)
// Max 21 characters total (ZX Spectrum UDG limit)
export const DEFAULT_CHARS_WIDTH = 7;
export const DEFAULT_CHARS_HEIGHT = 3;
export const MAX_UDG_CHARS = 21;
export const CHAR_SIZE = 8; // pixels per character dimension
export const DEFAULT_PIXEL_SIZE = 10; // default display size of each pixel

// ZX Spectrum full screen dimensions (for loading/title screens)
export const SCREEN_CHARS_WIDTH = 32;  // 256 pixels
export const SCREEN_CHARS_HEIGHT = 24; // 192 pixels
export const SCREEN_PIXEL_WIDTH = 256;
export const SCREEN_PIXEL_HEIGHT = 192;
export const SCREEN_DISPLAY_SIZE = 6144;    // bytes for pixel data
export const SCREEN_TOTAL_SIZE = 6912;      // total screen memory
export const DEFAULT_SCREEN_PIXEL_SIZE = 3; // smaller zoom for full screen

// Tile Editor constants
import { TileSize, TileSizeConfig } from '@/types';

export const TILE_SIZES: Record<TileSize, TileSizeConfig> = {
  8: { pixels: 8, chars: 1, totalChars: 1, label: '8×8' },
  16: { pixels: 16, chars: 2, totalChars: 4, label: '16×16' },
  24: { pixels: 24, chars: 3, totalChars: 9, label: '24×24' },
};

export const DEFAULT_TILE_SIZE: TileSize = 8;
export const DEFAULT_TILE_PIXEL_SIZE = 15; // larger zoom for small tiles

// Level Editor constants
export const DEFAULT_LEVEL_PIXEL_SIZE = 3; // zoom level for level editor

// Grid dimensions per tile size for level editor
// - 8×8 tiles: 32×24 grid (full ZX screen coverage)
// - 16×16 tiles: 16×12 grid
// - 24×24 tiles: 10×8 grid (with 16px unused on right, 0 on bottom)
export const LEVEL_GRID_SIZES: Record<TileSize, { cols: number; rows: number }> = {
  8: { cols: 32, rows: 24 },
  16: { cols: 16, rows: 12 },
  24: { cols: 10, rows: 8 },
};

// Software Sprite Editor constants
import { SoftwareSpriteSizeConfig, SoftwareSpriteWidth, SoftwareSpriteHeight } from '@/types';

export const SOFTWARE_SPRITE_SIZES: Record<string, SoftwareSpriteSizeConfig> = {
  '8x8':   { widthPixels: 8,  heightPixels: 8,  widthChars: 1, heightChars: 1, totalChars: 1, label: '8×8' },
  '16x16': { widthPixels: 16, heightPixels: 16, widthChars: 2, heightChars: 2, totalChars: 4, label: '16×16' },
  '16x24': { widthPixels: 16, heightPixels: 24, widthChars: 2, heightChars: 3, totalChars: 6, label: '16×24' },
  '24x24': { widthPixels: 24, heightPixels: 24, widthChars: 3, heightChars: 3, totalChars: 9, label: '24×24' },
};

export const DEFAULT_SOFTWARE_SPRITE_WIDTH: SoftwareSpriteWidth = 16;
export const DEFAULT_SOFTWARE_SPRITE_HEIGHT: SoftwareSpriteHeight = 16;
export const DEFAULT_SOFTWARE_SPRITE_PIXEL_SIZE = 12;
export const DEFAULT_ANIMATION_FPS = 10;
export const DEFAULT_FRAME_DURATION = 100;
export const MAX_ANIMATION_FRAMES = 32;
export const PRESHIFT_COUNT = 8;

// Charset Editor constants
export const CHARSET_COUNT = 96;           // ASCII 32-127
export const CHARSET_GRID_COLS = 16;       // characters per row in the overview grid
export const CHARSET_DEFAULT_PIXEL_SIZE = 32; // display px per ZX pixel in the pixel editor

// Music Editor (AY-3-8912 tracker) constants
import { NoteName } from '@/types';

export const AY_CLOCK_HZ = 1773400; // AY-3-8912 clock on the ZX Spectrum 128K
export const MUSIC_CHANNELS = 3;    // A, B, C
export const DEFAULT_PATTERN_ROWS = 32;
export const DEFAULT_TICKS_PER_ROW = 6; // 6 ticks @ 50Hz ≈ 8.3 rows/sec
export const DEFAULT_OCTAVE = 4;
export const MIN_OCTAVE = 0;
export const MAX_OCTAVE = 7;
export const DEFAULT_ENVELOPE_LENGTH = 16;

export const NOTE_NAMES: NoteName[] = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// AY tone-generator period for a given note name + octave.
// Standard tracker convention: octave 4 'A' = 440Hz (concert pitch).
export function noteToPeriod(note: NoteName, octave: number): number {
  const noteIndex = NOTE_NAMES.indexOf(note);
  const semitonesFromA4 = (octave - 4) * 12 + (noteIndex - NOTE_NAMES.indexOf('A'));
  const freq = 440 * Math.pow(2, semitonesFromA4 / 12);
  // The chip's tone period is 12 bits: notes too low for it play its lowest pitch, not a wrapped one.
  return Math.min(4095, Math.max(1, Math.round(AY_CLOCK_HZ / (16 * freq))));
}

// Which Spectrum the user is making things for
export const DEFAULT_MACHINE = '128';
export const MACHINE_STORAGE_KEY = 'zxe_machine';
// In 128 mode character codes 163 and 164 are the SPECTRUM and PLAY keywords, not UDGs.
export const UDG_LIMIT = { '48': 21, '128': 19 } as const;
