// What the screen should hold, worked out from the fixtures rather than from the export.
import { Attribute } from '@/types';
import { attributeByte, rowByte } from '../shared/editors';
import { screenPosition } from './harness';

const POSITIONS = Array.from({ length: 6144 }, (_, offset) => screenPosition(offset));
const OFFSET_OF = new Map(POSITIONS.map(({ x, y }, offset) => [`${x},${y}`, offset]));

// As the harness leaves it before each case: no ink, black on white.
export const blankScreen = (): number[] => [...Array(6144).fill(0), ...Array(768).fill(0x38)];

// Puts a picture on the screen with its top left corner at character (column, row).
export function paint(screen: number[], column: number, row: number, pixels: boolean[][], attributes: Attribute[][]) {
  for (let y = 0; y < pixels.length; y++) {
    for (let x = 0; x < pixels[0].length; x += 8) {
      screen[OFFSET_OF.get(`${column * 8 + x},${row * 8 + y}`)!] = rowByte(pixels[y], x);
    }
  }
  attributes.forEach((line, y) => line.forEach((attribute, x) => {
    screen[6144 + (row + y) * 32 + column + x] = attributeByte(attribute);
  }));
}

// The first few places two byte lists differ, so that a failure is readable.
export function differences(actual: number[], expected: number[]): string[] {
  if (actual.length !== expected.length) return [`length ${actual.length}, want ${expected.length}`];
  return actual.flatMap((value, i) => (value === expected[i] ? [] : [`byte ${i}: ${value}, want ${expected[i]}`])).slice(0, 5);
}
