'use client';

import { useState, useCallback, useRef } from 'react';
import { useInstructions } from '@/hooks/useInstructions';
import { useMusicSequencer } from '@/hooks/useMusicSequencer';
import { useMusicProject } from '@/hooks/useMusicProject';
import { useUndoRedoShortcuts } from '@/hooks/useUndoRedoShortcuts';
import { EditorToolbar } from '@/components/EditorToolbar';
import { MusicToolbarContent } from '@/components/MusicToolbarContent';
import { MusicPatternCanvas, KEY_TO_NOTE_BASE, KEY_TO_NOTE_UP } from '@/components/MusicPatternCanvas';
import { ManageInstrumentsModal } from '@/components/ManageInstrumentsModal';
import { MusicInstructionsModal, shouldShowMusicInstructions } from '@/components/MusicInstructionsModal';
import { FileNameModal } from '@/components/FileNameModal';
import { MachineToggle } from '@/components/MachineToggle';
import { useMachine } from '@/hooks/useMachine';
import { MUSIC_CHANNELS } from '@/constants';

const NO_AY = 'A 48K Spectrum has no AY sound chip, so an exported tune would be silent. Choose 128K to export.';

export default function MusicEditorPage() {
  const [fileName, setFileName] = useState('music');
  const [toolbarOpen, setToolbarOpen] = useState(true);
  const [showInstructions, setShowInstructions] = useInstructions(shouldShowMusicInstructions);
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<'save' | 'export' | null>(null);
  const [showInstrumentManager, setShowInstrumentManager] = useState(false);

  const seq = useMusicSequencer();
  useUndoRedoShortcuts({ onUndo: seq.undo, onRedo: seq.redo });

  const { projectInputRef, ...project } = useMusicProject({
    patterns: seq.patterns,
    instruments: seq.instruments,
    orderList: seq.orderList,
    ticksPerRow: seq.ticksPerRow,
    fileName,
    setFileName,
    loadMusicData: seq.loadMusicData,
  });

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return; // a shortcut, not a note

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        seq.setCursorRow(Math.max(0, seq.cursorRow - 1));
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        seq.setCursorRow(Math.min(seq.selectedPattern.rows - 1, seq.cursorRow + 1));
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        seq.setCursorChannel(Math.max(0, seq.cursorChannel - 1));
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        seq.setCursorChannel(Math.min(MUSIC_CHANNELS - 1, seq.cursorChannel + 1));
        return;
      }
      if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        seq.clearCell(seq.cursorChannel, seq.cursorRow);
        return;
      }
      if (e.key === '1') {
        e.preventDefault();
        seq.enterNoteOff(seq.cursorChannel, seq.cursorRow);
        return;
      }

      const key = e.key.toLowerCase();
      if (KEY_TO_NOTE_BASE[key]) {
        e.preventDefault();
        seq.enterNote(seq.cursorChannel, seq.cursorRow, KEY_TO_NOTE_BASE[key]);
        seq.setCursorRow(Math.min(seq.selectedPattern.rows - 1, seq.cursorRow + 1));
      } else if (KEY_TO_NOTE_UP[key]) {
        e.preventDefault();
        const upOctave = Math.min(7, (seq.channelOctave[seq.cursorChannel] ?? 4) + 1);
        seq.enterNote(seq.cursorChannel, seq.cursorRow, KEY_TO_NOTE_UP[key], upOctave);
        seq.setCursorRow(Math.min(seq.selectedPattern.rows - 1, seq.cursorRow + 1));
      }
    },
    [seq]
  );

  const exportAsLibrary = useRef(false);
  const { machine, setMachine } = useMachine();

  const openExport = (library: boolean) => {
    if (machine === '48') {
      alert(NO_AY);
      return;
    }
    exportAsLibrary.current = library;
    setModalAction('export');
    setShowModal(true);
  };

  const handleModalConfirm = () => {
    if (modalAction === 'save') {
      project.saveProject();
    } else if (modalAction === 'export') {
      if (exportAsLibrary.current) project.exportLibrary();
      else project.exportAsm();
    }
    setShowModal(false);
    setModalAction(null);
  };

  const handleModalCancel = () => {
    setShowModal(false);
    setModalAction(null);
  };

  return (
    <>
      <EditorToolbar
        isOpen={toolbarOpen}
        onToggle={() => setToolbarOpen(!toolbarOpen)}
        title="Music Editor"
        infoId="music-editor-info"
        infoDescription="Compose AY-3-8912 tracker music for the ZX Spectrum 128K across 3 channels. Preview live in your browser, then export as assembly to run on real hardware or in Fuse."
      >
        <MachineToggle machine={machine} onChange={setMachine} warning={machine === '48' ? NO_AY : null} />
        <MusicToolbarContent
          patterns={seq.patterns}
          instruments={seq.instruments}
          orderList={seq.orderList}
          selectedPatternIndex={seq.selectedPatternIndex}
          onSelectPattern={seq.setSelectedPatternIndex}
          onAddPattern={seq.addPattern}
          onManageInstruments={() => setShowInstrumentManager(true)}
          ticksPerRow={seq.ticksPerRow}
          onTicksPerRowChange={seq.setTicksPerRow}
          onOrderListChange={seq.setOrderList}
          isPlaying={seq.isPlaying}
          onPlay={seq.play}
          onStop={seq.stop}
          onUndo={seq.undo}
          onRedo={seq.redo}
          canUndo={seq.canUndo}
          canRedo={seq.canRedo}
          historyIndex={seq.historyIndex}
          onLoad={project.triggerLoadDialog}
          onSave={() => { setModalAction('save'); setShowModal(true); }}
          onExportAsm={() => openExport(false)}
          onExportLibrary={() => openExport(true)}
        />
      </EditorToolbar>

      <input
        ref={projectInputRef}
        type="file"
        accept=".json"
        onChange={project.loadProject}
        className="hidden"
      />

      <div
        className={`min-h-[calc(100vh-40px)] bg-gray-950 transition-all duration-300 ${toolbarOpen ? 'ml-[264px]' : 'ml-0'}`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <div className="p-6 flex flex-col gap-6">
          <div>
            <div className="text-sm text-gray-400 mb-2 text-right">
              {seq.selectedPattern.name} · click a cell, then play notes on your keyboard (Z-M / Q-U)
            </div>
            <MusicPatternCanvas
              pattern={seq.selectedPattern}
              instruments={seq.instruments}
              channelInstrument={seq.channelInstrument}
              onChannelInstrumentChange={seq.setChannelInstrument}
              channelOctave={seq.channelOctave}
              onChannelOctaveChange={seq.setChannelOctave}
              cursorRow={seq.cursorRow}
              cursorChannel={seq.cursorChannel}
              playingRow={seq.isPlaying ? seq.playingRow : null}
              onSetCursor={(channel, row) => { seq.setCursorChannel(channel); seq.setCursorRow(row); }}
              onClearCell={seq.clearCell}
              onSetCell={seq.setCell}
            />
          </div>

        </div>
      </div>

      <FileNameModal
        isOpen={showModal}
        action={modalAction}
        fileName={fileName}
        onFileNameChange={setFileName}
        onConfirm={handleModalConfirm}
        onCancel={handleModalCancel}
        docsLink={{
          href: '/music_examples.html',
          description: 'the Music ASM example shows how to assemble and run an exported track with pasmo and fuse.',
        }}
      />

      <ManageInstrumentsModal
        isOpen={showInstrumentManager}
        onClose={() => setShowInstrumentManager(false)}
        instruments={seq.instruments}
        editingInstrumentIndex={seq.editingInstrumentIndex}
        onSetEditingIndex={seq.setEditingInstrumentIndex}
        onAddInstrument={seq.addInstrument}
        onRemoveInstrument={seq.removeInstrument}
        onSetStep={(instrumentIndex, step, level) => seq.setEnvelopeStep(instrumentIndex, step, level)}
        onUpdate={(instrumentIndex, update) => seq.updateInstrument(instrumentIndex, update)}
      />

      <MusicInstructionsModal
        isOpen={showInstructions}
        onClose={() => setShowInstructions(false)}
      />
    </>
  );
}
