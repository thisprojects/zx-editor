import { Attribute, SoftwareSpriteExportOptions, SoftwareSpriteFrame, SoftwareSpriteHeight, SoftwareSpriteWidth } from '@/types';
import { CHAR_SIZE, PRESHIFT_COUNT, SOFTWARE_SPRITE_SIZES } from '@/constants';

export interface SpriteExportParams {
  spriteWidth: SoftwareSpriteWidth;
  spriteHeight: SoftwareSpriteHeight;
  frames: SoftwareSpriteFrame[];
  exportOptions: SoftwareSpriteExportOptions;
  fileName: string;
}

const hex = (byte: number) => `$${byte.toString(16).padStart(2, '0')}`;

// The pixels a mask cuts out of the background: the sprite and a one pixel outline round it, so that
// it stays readable on a busy background. The outline stops at the edge of the sprite's own box.
function withOutline(pixels: boolean[][]): boolean[][] {
  return pixels.map((row, y) => row.map((_, x) =>
    [-1, 0, 1].some((dy) => [-1, 0, 1].some((dx) => !!pixels[y + dy]?.[x + dx]))));
}

// `count` bytes of one pixel row moved right by `shift` pixels. Pixels from outside the row are unset.
function rowBytes(row: boolean[], shift: number, count: number): number[] {
  return Array.from({ length: count }, (_, column) => {
    let byte = 0;
    for (let bit = 0; bit < CHAR_SIZE; bit++) {
      if (row[column * CHAR_SIZE + bit - shift]) byte |= 0x80 >> bit;
    }
    return byte;
  });
}

// Data is written a pixel row at a time, left to right. Every pre-shifted copy, the unshifted one
// included, is one byte wider than the sprite, so one draw routine handles them all.
export function buildSpriteASM({ spriteWidth, spriteHeight, frames, exportOptions, fileName }: SpriteExportParams): string {
  const sizeConfig = SOFTWARE_SPRITE_SIZES[`${spriteWidth}x${spriteHeight}`];
  const { includePreShifts, includeMask, interleaving, generateLookupTable } = exportOptions;
  const interleaved = includeMask && interleaving === 'sprite-mask';
  const rowWidth = sizeConfig.widthChars + (includePreShifts ? 1 : 0);
  const label = fileName.replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase();
  const lines: string[] = [];

  lines.push('; Software Sprite Export');
  lines.push(`; Size: ${sizeConfig.label} (${sizeConfig.widthChars}x${sizeConfig.heightChars} chars)`);
  lines.push(`; Frames: ${frames.length}`);
  if (includePreShifts) {
    lines.push(`; Pre-shifts: ${PRESHIFT_COUNT} (0-7 pixels)`);
  }
  lines.push(`; Layout: a pixel row at a time, ${rowWidth} ${interleaved ? 'mask/sprite pairs' : 'bytes'} per row`);
  if (includeMask) {
    lines.push(`; Mask: ${interleaved ? 'Interleaved (mask, sprite pairs)' : 'Separate blocks'}`);
    lines.push('; A 0 bit in the mask clears the screen: under the sprite and a one pixel outline.');
  }
  lines.push('');

  frames.forEach((frame, frameIdx) => {
    const cover = withOutline(frame.pixels);

    for (let shift = 0; shift < (includePreShifts ? PRESHIFT_COUNT : 1); shift++) {
      const name = `${label}_frame${frameIdx}` + (includePreShifts ? `_shift${shift}` : '');
      const data = frame.pixels.map((row) => rowBytes(row, shift, rowWidth));
      const mask = cover.map((row) => rowBytes(row, shift, rowWidth).map((byte) => ~byte & 0xff));

      lines.push(`${name}:`);
      data.forEach((row, y) => {
        const bytes = interleaved ? row.flatMap((byte, column) => [mask[y][column], byte]) : row;
        lines.push(`    defb ${bytes.map(hex).join(', ')}`);
      });
      if (includeMask && !interleaved) {
        lines.push(`${name}_mask:`);
        mask.forEach((row) => lines.push(`    defb ${row.map(hex).join(', ')}`));
      }
      lines.push('');
    }
  });

  if (generateLookupTable) {
    lines.push(`${label}_frames:`);
    for (let frameIdx = 0; frameIdx < frames.length; frameIdx++) {
      lines.push(`    defw ${label}_frame${frameIdx}${includePreShifts ? '_shift0' : ''}`);
    }
    lines.push(`${label}_frame_count: equ ${frames.length}`);
    lines.push('');

    if (includePreShifts) {
      // Lookup table for pre-shifted versions
      for (let frameIdx = 0; frameIdx < frames.length; frameIdx++) {
        lines.push(`${label}_frame${frameIdx}_shifts:`);
        for (let shift = 0; shift < PRESHIFT_COUNT; shift++) {
          lines.push(`    defw ${label}_frame${frameIdx}_shift${shift}`);
        }
      }
    }
  }

  // Attributes: each cell takes the colour of the first frame that draws in it.
  lines.push('');
  lines.push(`${label}_attr:`);

  const cellHasPixels = (frame: SoftwareSpriteFrame, charX: number, charY: number): boolean =>
    frame.pixels.slice(charY * CHAR_SIZE, (charY + 1) * CHAR_SIZE)
      .some((row) => row.slice(charX * CHAR_SIZE, (charX + 1) * CHAR_SIZE).some(Boolean));

  // Find a fallback attribute from any cell that has pixels (across all frames)
  let fallbackAttr: Attribute | null = null;
  for (const frame of frames) {
    for (let charY = 0; charY < sizeConfig.heightChars && !fallbackAttr; charY++) {
      for (let charX = 0; charX < sizeConfig.widthChars && !fallbackAttr; charX++) {
        if (cellHasPixels(frame, charX, charY)) {
          fallbackAttr = frame.attributes[charY]?.[charX] || null;
        }
      }
    }
    if (fallbackAttr) break;
  }

  for (let charY = 0; charY < sizeConfig.heightChars; charY++) {
    const attrBytes: string[] = [];
    for (let charX = 0; charX < sizeConfig.widthChars; charX++) {
      const drawnIn = frames.find((frame) => cellHasPixels(frame, charX, charY));
      const attr = drawnIn?.attributes[charY]?.[charX] || fallbackAttr || { ink: 7, paper: 0, bright: true };
      attrBytes.push(hex((attr.bright ? 0x40 : 0) | (attr.paper << 3) | attr.ink));
    }
    lines.push(`    defb ${attrBytes.join(', ')}`);
  }

  return lines.join('\n');
}
