'use client';

import { useState } from 'react';
import { useFitScale } from '@/hooks/useFitScale';
import { useInstructions } from '@/hooks/useInstructions';
import { useDrawing } from '@/hooks/useDrawing';
import { useProject } from '@/hooks/useProject';
import { useUndoRedoShortcuts } from '@/hooks/useUndoRedoShortcuts';
import { EditorToolbar } from '@/components/EditorToolbar';
import { SpriteToolbarContent } from '@/components/SpriteToolbarContent';
import { Canvas } from '@/components/Canvas';
import { FileNameModal } from '@/components/FileNameModal';
import { UDGInstructionsModal, shouldShowUDGInstructions } from '@/components/UDGInstructionsModal';
import { MachineToggle } from '@/components/MachineToggle';
import { useMachine } from '@/hooks/useMachine';
import { getDrawnBounds } from '@/utils/drawing';
import { DEFAULT_PIXEL_SIZE, MAX_UDG_CHARS, UDG_LIMIT } from '@/constants';

export default function SpriteEditorPage() {
  const [fileName, setFileName] = useState('udg');
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<'save' | 'export' | null>(null);
  const [dataOnly, setDataOnly] = useState(false);
  const [toolbarOpen, setToolbarOpen] = useState(true);
  const [showInstructions, setShowInstructions] = useInstructions(shouldShowUDGInstructions);

  const drawing = useDrawing();
  const [pixelSize, setPixelSize] = useFitScale(drawing.charsWidth * 8, drawing.charsHeight * 8, 20, DEFAULT_PIXEL_SIZE);

  useUndoRedoShortcuts({ onUndo: drawing.undo, onRedo: drawing.redo });

  const { projectInputRef, ...project } = useProject({
    pixels: drawing.pixels,
    attributes: drawing.attributes,
    charsWidth: drawing.charsWidth,
    charsHeight: drawing.charsHeight,
    fileName,
    setFileName,
    loadProjectData: drawing.loadProjectData,
  });

  const { machine, setMachine } = useMachine();
  const bounds = getDrawnBounds(drawing.pixels, drawing.charsWidth, drawing.charsHeight, drawing.attributes);
  const drawnChars = bounds ? bounds.width * bounds.height : 0;
  // Over 21 the export itself refuses, so this is only for what fits a 48K and not a 128K.
  const udgWarning = drawnChars > UDG_LIMIT[machine] && drawnChars <= MAX_UDG_CHARS
    ? `${drawnChars} characters: a 128K only has ${UDG_LIMIT[machine]} UDGs in 128 mode. The rest print as keywords.`
    : null;

  const openSaveModal = (action: 'save' | 'export') => {
    setModalAction(action);
    setShowModal(true);
  };

  const handleModalConfirm = () => {
    if (modalAction === 'save') {
      project.saveProject();
    } else if (modalAction === 'export') {
      if (!udgWarning || window.confirm(`${udgWarning}\n\nExport anyway?`)) {
        project.exportASM(dataOnly);
      }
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
        title="UDG Editor"
        infoId="sprite-editor-info"
        infoDescription="Create sprites for the ZX Spectrum. Each 8x8 character cell can have 1 ink and 1 paper colour. Bright mode makes colours more vivid. Maximum canvas size is 21 characters total; a 128K in 128 mode can only use 19 of them."
      >
        <MachineToggle machine={machine} onChange={setMachine} warning={udgWarning} />
        <SpriteToolbarContent
          currentTool={drawing.currentTool}
          onSelectTool={drawing.selectTool}
          currentInk={drawing.currentInk}
          onInkChange={drawing.setCurrentInk}
          currentBright={drawing.currentBright}
          onBrightChange={drawing.setCurrentBright}
          charsWidth={drawing.charsWidth}
          charsHeight={drawing.charsHeight}
          onResize={drawing.resizeCanvas}
          pixelSize={pixelSize}
          onPixelSizeChange={setPixelSize}
          backgroundImage={drawing.backgroundImage}
          backgroundEnabled={drawing.backgroundEnabled}
          backgroundOpacity={drawing.backgroundOpacity}
          backgroundScale={drawing.backgroundScale}
          backgroundAdjustMode={drawing.backgroundAdjustMode}
          onBackgroundEnabledChange={drawing.setBackgroundEnabled}
          onBackgroundOpacityChange={drawing.setBackgroundOpacity}
          onBackgroundScaleChange={drawing.setBackgroundScale}
          onBackgroundAdjustModeChange={drawing.setBackgroundAdjustMode}
          onLoadBackgroundImage={drawing.loadBackgroundImage}
          onClearBackgroundImage={drawing.clearBackgroundImage}
          onUndo={drawing.undo}
          onRedo={drawing.redo}
          canUndo={drawing.canUndo}
          canRedo={drawing.canRedo}
          historyIndex={drawing.historyIndex}
          onLoad={project.triggerLoadDialog}
          onSave={() => openSaveModal('save')}
          onExport={() => openSaveModal('export')}
          onClear={drawing.clearCanvas}
        />
      </EditorToolbar>

      {/* Hidden file input */}
      <input
        ref={projectInputRef}
        type="file"
        accept=".json"
        onChange={project.loadProject}
        className="hidden"
      />

      {/* Main Canvas Area */}
      <div
        className={`min-h-screen transition-all duration-300 ${
          toolbarOpen ? 'ml-[264px]' : 'ml-0'
        }`}
      >
        <Canvas
          pixels={drawing.pixels}
          attributes={drawing.attributes}
          charsWidth={drawing.charsWidth}
          charsHeight={drawing.charsHeight}
          pixelSize={pixelSize}
          currentTool={drawing.currentTool}
          lineStart={drawing.lineStart}
          linePreview={drawing.linePreview}
          isDrawing={drawing.isDrawing}
          backgroundImage={drawing.backgroundImage}
          backgroundOpacity={drawing.backgroundOpacity}
          backgroundEnabled={drawing.backgroundEnabled}
          backgroundX={drawing.backgroundX}
          backgroundY={drawing.backgroundY}
          backgroundScale={drawing.backgroundScale}
          backgroundAdjustMode={drawing.backgroundAdjustMode}
          onSetIsDrawing={drawing.setIsDrawing}
          onStrokeStart={drawing.pushHistory}
          onSetPixel={drawing.setPixel}
          onDrawLine={drawing.drawLine}
          onSetLineStart={drawing.setLineStart}
          onSetLinePreview={drawing.setLinePreview}
          onBucketFill={drawing.bucketFill}
          onBackgroundMove={(x, y) => {
            drawing.setBackgroundX(x);
            drawing.setBackgroundY(y);
          }}
          onBackgroundScale={drawing.setBackgroundScale}
          onPixelSizeChange={setPixelSize}
        />
      </div>

      {/* Save/Export Modal */}
      <FileNameModal
        isOpen={showModal}
        action={modalAction}
        dataOnly={dataOnly}
        onDataOnlyChange={setDataOnly}
        fileName={fileName}
        onFileNameChange={setFileName}
        onConfirm={handleModalConfirm}
        onCancel={handleModalCancel}
        docsLink={{
          href: '/asm_examples.html',
          description:
            'the UDG ASM example shows you how to implement the ASM output in Z80 using pasmo with --tapbas and fuse with --auto-load.',
        }}
      />

      {/* Instructions Modal */}
      <UDGInstructionsModal
        isOpen={showInstructions}
        onClose={() => setShowInstructions(false)}
      />
    </>
  );
}
