'use client';

import { useState } from 'react';
import { useFitScale } from '@/hooks/useFitScale';
import { useInstructions } from '@/hooks/useInstructions';
import { useSoftwareSpriteDrawing } from '@/hooks/useSoftwareSpriteDrawing';
import { useSoftwareSpriteProject } from '@/hooks/useSoftwareSpriteProject';
import { useUndoRedoShortcuts } from '@/hooks/useUndoRedoShortcuts';
import { EditorToolbar } from '@/components/EditorToolbar';
import { PlayerSpriteToolbarContent } from '@/components/PlayerSpriteToolbarContent';
import { PlayerSpriteCanvas } from '@/components/PlayerSpriteCanvas';
import { FileNameModal } from '@/components/FileNameModal';
import { PlayerSpriteInstructionsModal, shouldShowPlayerSpriteInstructions } from '@/components/PlayerSpriteInstructionsModal';
import { DEFAULT_SOFTWARE_SPRITE_PIXEL_SIZE } from '@/constants';

export default function PlayerSpriteEditorPage() {
  const [fileName, setFileName] = useState('player');
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<'save' | 'export' | null>(null);
  const [toolbarOpen, setToolbarOpen] = useState(true);
  const [showInstructions, setShowInstructions] = useInstructions(shouldShowPlayerSpriteInstructions);

  const drawing = useSoftwareSpriteDrawing();
  const [pixelSize, setPixelSize] = useFitScale(drawing.spriteWidth, drawing.spriteHeight, 32, DEFAULT_SOFTWARE_SPRITE_PIXEL_SIZE);

  useUndoRedoShortcuts({ onUndo: drawing.undo, onRedo: drawing.redo });

  const { projectInputRef, ...project } = useSoftwareSpriteProject({
    spriteWidth: drawing.spriteWidth,
    spriteHeight: drawing.spriteHeight,
    frames: drawing.frames,
    currentFrameIndex: drawing.currentFrameIndex,
    animationFps: drawing.animationFps,
    loopAnimation: drawing.loopAnimation,
    fileName,
    setFileName,
    loadProjectData: drawing.loadProjectData,
  });

  const openSaveModal = (action: 'save' | 'export') => {
    setModalAction(action);
    setShowModal(true);
  };

  const handleModalConfirm = () => {
    if (modalAction === 'save') {
      project.saveProject();
    } else if (modalAction === 'export') {
      project.exportASM();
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
        title="Player Sprite"
        infoId="player-sprite-editor-info"
        infoDescription="Create animated software sprites. Sizes: 8x8, 16x16, 16x24, or 24x24 pixels. Monochrome only (ink colour set at runtime). Supports multiple animation frames, masks for transparency, and pre-shifted versions for smooth pixel movement."
      >
        <PlayerSpriteToolbarContent
          // Sprite size
          spriteWidth={drawing.spriteWidth}
          spriteHeight={drawing.spriteHeight}
          onSizeChange={drawing.setSpriteSize}
          // Drawing tools
          currentTool={drawing.currentTool}
          onSelectTool={drawing.selectTool}
          currentInk={drawing.currentInk}
          onInkChange={drawing.setCurrentInk}
          currentBright={drawing.currentBright}
          onBrightChange={drawing.setCurrentBright}
          // Frame management
          frames={drawing.frames}
          currentFrameIndex={drawing.currentFrameIndex}
          onFrameSelect={drawing.setCurrentFrameIndex}
          onAddFrame={drawing.addFrame}
          onDuplicateFrame={drawing.duplicateFrame}
          onDeleteFrame={drawing.deleteFrame}
          onRenameFrame={drawing.renameFrame}
          // Animation
          isPlaying={drawing.isPlaying}
          animationFps={drawing.animationFps}
          onFpsChange={drawing.setAnimationFps}
          loopAnimation={drawing.loopAnimation}
          onLoopChange={drawing.setLoopAnimation}
          onTogglePlayback={drawing.togglePlayback}
          onStopPlayback={drawing.stopPlayback}
          // Onion skinning
          onionSkinEnabled={drawing.onionSkinEnabled}
          onOnionSkinChange={drawing.setOnionSkinEnabled}
          onionSkinOpacity={drawing.onionSkinOpacity}
          onOnionSkinOpacityChange={drawing.setOnionSkinOpacity}
          // Background image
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
          // Export options
          exportOptions={project.exportOptions}
          onExportOptionsChange={project.setExportOptions}
          // History
          onUndo={drawing.undo}
          onRedo={drawing.redo}
          canUndo={drawing.canUndo}
          canRedo={drawing.canRedo}
          historyIndex={drawing.historyIndex}
          // Scale
          pixelSize={pixelSize}
          onPixelSizeChange={setPixelSize}
          // File operations
          onLoad={project.triggerLoadDialog}
          onSave={() => openSaveModal('save')}
          onExport={() => openSaveModal('export')}
          onClearFrame={drawing.clearFrame}
          onClearAll={drawing.clearAllFrames}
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
        <PlayerSpriteCanvas
          pixels={drawing.pixels}
          attributes={drawing.attributes}
          spriteWidth={drawing.canvasWidth}
          spriteHeight={drawing.canvasHeight}
          widthChars={drawing.widthChars}
          heightChars={drawing.heightChars}
          pixelSize={pixelSize}
          currentTool={drawing.currentTool}
          lineStart={drawing.lineStart}
          linePreview={drawing.linePreview}
          isDrawing={drawing.isDrawing}
          isPlaying={drawing.isPlaying}
          onionSkinEnabled={drawing.onionSkinEnabled}
          onionSkinOpacity={drawing.onionSkinOpacity}
          previousFramePixels={drawing.previousFramePixels}
          backgroundImage={drawing.backgroundImage}
          backgroundOpacity={drawing.backgroundOpacity}
          backgroundEnabled={drawing.backgroundEnabled}
          backgroundX={drawing.backgroundX}
          backgroundY={drawing.backgroundY}
          backgroundScale={drawing.backgroundScale}
          backgroundAdjustMode={drawing.backgroundAdjustMode}
          currentFrameIndex={drawing.currentFrameIndex}
          totalFrames={drawing.frames.length}
          onStrokeStart={drawing.pushHistory}
          onSetIsDrawing={drawing.setIsDrawing}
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
        fileName={fileName}
        onFileNameChange={setFileName}
        onConfirm={handleModalConfirm}
        onCancel={handleModalCancel}
        docsLink={{
          href: '/player_sprite_examples.html',
          description:
            'the Player Sprite ASM example shows how to animate and display the exported data on real Z80 hardware using pasmo with --tapbas and fuse with --auto-load.',
        }}
      />

      {/* Instructions Modal */}
      <PlayerSpriteInstructionsModal
        isOpen={showInstructions}
        onClose={() => setShowInstructions(false)}
      />
    </>
  );
}
