import { useEffect } from 'react';

interface UseUndoRedoShortcutsProps {
  onUndo: () => void;
  onRedo: () => void;
  enabled?: boolean;
}

export function useUndoRedoShortcuts({
  onUndo,
  onRedo,
  enabled = true,
}: UseUndoRedoShortcutsProps): void {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Check for modifiers
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const modifier = isMac ? e.metaKey : e.ctrlKey;
      const key = e.key.toLowerCase(); // with Shift held the browser sends 'Z'

      // Undo: Ctrl+Z (Windows/Linux) or Cmd+Z (Mac)
      if (modifier && key === 'z' && !e.shiftKey) {
        e.preventDefault();
        onUndo();
        return;
      }

      // Redo: Ctrl+Y, or Ctrl/Cmd+Shift+Z
      if ((e.ctrlKey && key === 'y') || (modifier && key === 'z' && e.shiftKey)) {
        e.preventDefault();
        onRedo();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onUndo, onRedo, enabled]);
}
