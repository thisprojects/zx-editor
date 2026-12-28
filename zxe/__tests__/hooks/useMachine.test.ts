import { renderHook, act } from '@testing-library/react';
import { useMachine } from '@/hooks/useMachine';

beforeEach(() => localStorage.clear());

describe('useMachine', () => {
  it('starts as a 128K', () => {
    expect(renderHook(() => useMachine()).result.current.machine).toBe('128');
  });

  it('is shared by every editor and remembered', () => {
    const first = renderHook(() => useMachine());
    const second = renderHook(() => useMachine());
    act(() => first.result.current.setMachine('48'));
    expect(second.result.current.machine).toBe('48');
    expect(renderHook(() => useMachine()).result.current.machine).toBe('48');
  });
});
