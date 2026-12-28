import { act, renderHook } from '@testing-library/react';
import { useFitScale } from '@/hooks/useFitScale';

const resize = (width: number, height: number) => act(() => {
  Object.assign(window, { innerWidth: width, innerHeight: height });
  window.dispatchEvent(new Event('resize'));
});

describe('useFitScale', () => {
  beforeEach(() => { resize(1440, 900); });

  it('takes the largest scale that fits, and follows the window', () => {
    const { result } = renderHook(() => useFitScale(256, 192, 10, 3));
    expect(result.current[0]).toBe(3); // (900 - 160) / 192
    resize(1920, 1200);
    expect(result.current[0]).toBe(5);
  });

  it('stays between 1 and the maximum', () => {
    expect(renderHook(() => useFitScale(8, 8, 48, 15)).result.current[0]).toBe(48);
    resize(400, 300);
    expect(renderHook(() => useFitScale(256, 192, 10, 3)).result.current[0]).toBe(1);
  });

  it('keeps a chosen scale until the canvas changes shape', () => {
    const { result, rerender } = renderHook(({ size }) => useFitScale(size, size, 48, 15), { initialProps: { size: 16 } });
    act(() => { result.current[1](7); });
    resize(1920, 1200);
    expect(result.current[0]).toBe(7);
    rerender({ size: 24 });
    expect(result.current[0]).toBe(43); // (1200 - 160) / 24
  });
});
