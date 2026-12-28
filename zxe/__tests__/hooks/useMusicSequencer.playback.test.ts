import { act, renderHook } from '@testing-library/react';
import { useMusicSequencer } from '@/hooks/useMusicSequencer';

const chip = {
  init: jest.fn(), resume: jest.fn(), silence: jest.fn(), close: jest.fn(),
  setTonePeriod: jest.fn(), setNoisePeriod: jest.fn(), setMixer: jest.fn(), setVolume: jest.fn(),
};
jest.mock('@/utils/ayEmulator', () => ({ AYEmulator: jest.fn(() => chip), buildMixer: jest.fn(() => 0) }));

const sounding = () => chip.setVolume.mock.calls.filter(([channel, volume]) => channel === 0 && volume > 0).length;
const tick = (ticks: number) => act(() => { jest.advanceTimersByTime(ticks * 20); });

describe('useMusicSequencer playback', () => {
  beforeEach(() => { jest.useFakeTimers(); jest.clearAllMocks(); });
  afterEach(() => jest.useRealTimers());

  it('keeps notes on their instrument when one above it is removed', () => {
    const { result } = renderHook(() => useMusicSequencer());
    act(() => { result.current.addInstrument(); });
    act(() => { result.current.addInstrument(); });
    act(() => { result.current.updateInstrument(2, { name: 'Mine' }); });
    act(() => { result.current.setChannelInstrument(0, 2); });
    act(() => { result.current.enterNote(0, 0, 'C', 4); });
    act(() => { result.current.removeInstrument(1); });
    const used = result.current.selectedPattern.cells[0][0].instrument!;
    expect(result.current.instruments[used].name).toBe('Mine');
    expect(result.current.channelInstrument[0]).toBe(used);
  });

  it('plays a note that has no instrument chosen with the first one', async () => {
    const { result } = renderHook(() => useMusicSequencer());
    act(() => { result.current.enterNote(0, 0, 'C', 4); });
    act(() => { result.current.setCell(0, 0, { note: 'C', octave: 4, instrument: null }); });
    await act(() => result.current.play());
    tick(2);
    expect(sounding()).toBeGreaterThan(0);
  });

  it('does not carry a held note into the next run', async () => {
    const { result } = renderHook(() => useMusicSequencer());
    act(() => { result.current.updateInstrument(0, { volumeEnvelope: Array(16).fill(12) }); });
    act(() => { result.current.enterNote(0, 1, 'C', 4); });
    await act(() => result.current.play());
    tick(8); // past row 1, so the note is being held
    act(() => { result.current.stop(); });
    chip.setVolume.mockClear();
    await act(() => result.current.play()); // row 0 is empty
    tick(2);
    expect(sounding()).toBe(0);
  });

  it('plays a note typed while the tune is running', async () => {
    const { result } = renderHook(() => useMusicSequencer());
    await act(() => result.current.play());
    act(() => { result.current.enterNote(0, 2, 'C', 4); });
    expect(sounding()).toBe(0);
    tick(14);
    expect(sounding()).toBeGreaterThan(0);
  });
});
