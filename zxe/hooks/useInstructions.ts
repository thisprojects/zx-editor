import { useState, useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * Whether an editor's instructions pop-up is open. It opens by itself on the first visit:
 * `shouldShow` reads that from the browser once, and it is always closed in the server's render.
 */
export function useInstructions(shouldShow: () => boolean): [boolean, (open: boolean) => void] {
  const [readOnce] = useState(() => {
    let first: boolean | undefined;
    return () => (first ??= shouldShow());
  });
  const firstVisit = useSyncExternalStore(subscribe, readOnce, () => false);
  const [chosen, setChosen] = useState<boolean | null>(null);
  return [chosen ?? firstVisit, setChosen];
}
