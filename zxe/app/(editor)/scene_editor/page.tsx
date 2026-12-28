'use client';

import { useState } from 'react';
import { useFitScale } from '@/hooks/useFitScale';
import { useInstructions } from '@/hooks/useInstructions';
import { useSceneDrawing } from '@/hooks/useSceneDrawing';
import { useSceneProject } from '@/hooks/useSceneProject';
import { useUndoRedoShortcuts } from '@/hooks/useUndoRedoShortcuts';
import { EditorToolbar } from '@/components/EditorToolbar';
import { SceneToolbarContent } from '@/components/SceneToolbarContent';
import { SceneCanvas } from '@/components/SceneCanvas';
import { FileNameModal } from '@/components/FileNameModal';
import { SceneInstructionsModal, shouldShowSceneInstructions } from '@/components/SceneInstructionsModal';
import { DEFAULT_SCREEN_PIXEL_SIZE } from '@/constants';

export default function SceneEditorPage() {
  const [fileName, setFileName] = useState('screen');
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<'save' | 'exportScr' | null>(null);
  const [toolbarOpen, setToolbarOpen] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [showInstructions, setShowInstructions] = useInstructions(shouldShowSceneInstructions);

  const drawing = useSceneDrawing();
  const [pixelSize, setPixelSize] = useFitScale(256, 192, 5, DEFAULT_SCREEN_PIXEL_SIZE);

  useUndoRedoShortcuts({ onUndo: drawing.undo, onRedo: drawing.redo });

  const { projectInputRef, scrInputRef, ...project } = useSceneProject({
    pixels: drawing.pixels,
    attributes: drawing.attributes,
    fileName,
    setFileName,
    loadProjectData: drawing.loadProjectData,
  });

  const openSaveModal = (action: 'save' | 'exportScr') => {
    setModalAction(action);
    setShowModal(true);
  };

  const handleModalConfirm = () => {
    if (modalAction === 'save') {
      project.saveProject();
    } else if (modalAction === 'exportScr') {
      project.saveSCR();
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
        title="Scene Editor"
        infoId="scene-editor-info"
        infoDescription="Draw full ZX Spectrum screens (256x192 pixels, 32x24 characters). Each 8x8 character cell can have 1 ink and 1 paper colour. The grid shows character cell boundaries to help avoid colour clash."
      >
        <SceneToolbarContent
          currentTool={drawing.currentTool}
          onSelectTool={drawing.selectTool}
          currentInk={drawing.currentInk}
          onInkChange={drawing.setCurrentInk}
          currentBright={drawing.currentBright}
          onBrightChange={drawing.setCurrentBright}
          pixelSize={pixelSize}
          onPixelSizeChange={setPixelSize}
          showGrid={showGrid}
          onToggleGrid={() => setShowGrid(!showGrid)}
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
          onLoadSCR={project.triggerLoadSCRDialog}
          onExportSCR={() => openSaveModal('exportScr')}
          onClear={drawing.clearCanvas}
        />
      </EditorToolbar>

      {/* Hidden file inputs */}
      <input
        ref={projectInputRef}
        type="file"
        accept=".json"
        onChange={project.loadProject}
        className="hidden"
      />
      <input
        ref={scrInputRef}
        type="file"
        accept=".scr"
        onChange={project.loadSCR}
        className="hidden"
      />

      {/* Main Canvas Area */}
      <div
        className={`min-h-screen transition-all duration-300 ${
          toolbarOpen ? 'ml-[264px]' : 'ml-0'
        }`}
      >
        <SceneCanvas
          pixels={drawing.pixels}
          attributes={drawing.attributes}
          pixelSize={pixelSize}
          currentTool={drawing.currentTool}
          lineStart={drawing.lineStart}
          linePreview={drawing.linePreview}
          isDrawing={drawing.isDrawing}
          showGrid={showGrid}
          backgroundImage={drawing.backgroundImage}
          backgroundOpacity={drawing.backgroundOpacity}
          backgroundEnabled={drawing.backgroundEnabled}
          backgroundX={drawing.backgroundX}
          backgroundY={drawing.backgroundY}
          backgroundScale={drawing.backgroundScale}
          backgroundAdjustMode={drawing.backgroundAdjustMode}
          onStrokeStart={drawing.pushHistory}
          onSetIsDrawing={drawing.setIsDrawing}
          onSetPixel={drawing.setPixel}
          onDrawLine={drawing.drawLine}
          onSetLineStart={drawing.setLineStart}
          onSetLinePreview={drawing.setLinePreview}
          onBucketFill={drawing.bucketFill}
          onPixelSizeChange={setPixelSize}
          onBackgroundMove={(x, y) => {
            drawing.setBackgroundX(x);
            drawing.setBackgroundY(y);
          }}
          onBackgroundScale={drawing.setBackgroundScale}
        />
      </div>

      {/* Save/Export Modal */}
      <FileNameModal
        isOpen={showModal}
        action={modalAction}
        fileName={fileName}
        onFileNameChange={setFileName}
        onConfirm={handleModalConfirm}
        onCancel={handleModalCancel}
        docsLink={{
          href: '/scene_examples.html',
          description:
            'the Scene ASM example shows how to load an exported .scr file straight into screen memory using INCBIN.',
        }}
      />

      {/* Instructions Modal */}
      <SceneInstructionsModal
        isOpen={showInstructions}
        onClose={() => setShowInstructions(false)}
      />
    </>
  );
}
