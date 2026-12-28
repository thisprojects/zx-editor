import { useCallback, useSyncExternalStore } from 'react';
import { Machine } from '@/types';
import { DEFAULT_MACHINE, MACHINE_STORAGE_KEY } from '@/constants';

// Which Spectrum the user is making things for. One setting, shared by the editors and
// remembered between visits.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener); // changed in another tab
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

const read = (): Machine => (localStorage.getItem(MACHINE_STORAGE_KEY) === '48' ? '48' : DEFAULT_MACHINE);

export function useMachine() {
  const machine = useSyncExternalStore<Machine>(subscribe, read, () => DEFAULT_MACHINE);
  const setMachine = useCallback((next: Machine) => {
    localStorage.setItem(MACHINE_STORAGE_KEY, next);
    listeners.forEach((listener) => listener());
  }, []);
  return { machine, setMachine };
}
