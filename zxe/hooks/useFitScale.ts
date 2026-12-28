import { useState, useSyncExternalStore } from 'react';

const TAKEN_WIDTH = 264 + 64; // toolbar and margins
const TAKEN_HEIGHT = 40 + 120; // navbar, margins and the hints under the canvas

const subscribe = (changed: () => void) => {
  window.addEventListener('resize', changed);
  return () => window.removeEventListener('resize', changed);
};

/**
 * Screen pixels per Spectrum pixel for a canvas `width` by `height`: as large as fits in the
 * window, until a size is chosen. A choice lasts until the canvas changes shape.
 */
export function useFitScale(width: number, height: number, max: number, fallback: number): [number, (scale: number) => void] {
  const fit = useSyncExternalStore(
    subscribe,
    () => Math.max(1, Math.min(max, Math.floor(Math.min(
      (window.innerWidth - TAKEN_WIDTH) / width,
      (window.innerHeight - TAKEN_HEIGHT) / height,
    )))),
    () => fallback,
  );
  const shape = `${width}x${height}`;
  const [chosen, setChosen] = useState<{ shape: string; scale: number } | null>(null);
  return [chosen?.shape === shape ? chosen.scale : fit, (scale) => setChosen({ shape, scale })];
}
