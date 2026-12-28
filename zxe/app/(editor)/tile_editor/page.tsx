'use client';

import { useState } from 'react';
import { useFitScale } from '@/hooks/useFitScale';
import { useInstructions } from '@/hooks/useInstructions';
import { useTileDrawing } from '@/hooks/useTileDrawing';
import { useTileProject } from '@/hooks/useTileProject';
import { useUndoRedoShortcuts } from '@/hooks/useUndoRedoShortcuts';
import { EditorToolbar } from '@/components/EditorToolbar';
import { TileToolbarContent } from '@/components/TileToolbarContent';
import { TileCanvas } from '@/components/TileCanvas';
import { FileNameModal } from '@/components/FileNameModal';
import { TileInstructionsModal, shouldShowTileInstructions } from '@/components/TileInstructionsModal';
import { DEFAULT_TILE_PIXEL_SIZE } from '@/constants';

export default function TileEditorPage() {
  const [fileName, setFileName] = useState('tile');
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<'save' | 'export' | null>(null);
  const [dataOnly, setDataOnly] = useState(false);
  const [toolbarOpen, setToolbarOpen] = useState(true);
  const [showInstructions, setShowInstructions] = useInstructions(shouldShowTileInstructions);

  const drawing = useTileDrawing();
  const [pixelSize, setPixelSize] = useFitScale(drawing.tileSize, drawing.tileSize, 48, DEFAULT_TILE_PIXEL_SIZE);

  useUndoRedoShortcuts({ onUndo: drawing.undo, onRedo: drawing.redo });

  const { projectInputRef, ...project } = useTileProject({
    tileSize: drawing.tileSize,
    pixels: drawing.pixels,
    attributes: drawing.attributes,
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
      project.exportASM(dataOnly);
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
        title="Tile Editor"
        infoId="tile-editor-info"
        infoDescription="Create reusable tiles for the ZX Spectrum. Tiles can be 8x8 (1 char), 16x16 (4 chars), or 24x24 (9 chars). Each 8x8 character cell has 1 ink and 1 paper colour. Use tiles in the Level Editor to build game screens."
      >
        <TileToolbarContent
          tileSize={drawing.tileSize}
          onTileSizeChange={drawing.setTileSize}
          hasDrawing={
            drawing.pixels.some((row) => row.some(Boolean)) ||
            drawing.attributes.some((row) => row.some((a) => a.ink !== 7 || a.paper !== 0 || !a.bright))
          }
          currentTool={drawing.currentTool}
          onSelectTool={drawing.selectTool}
          currentInk={drawing.currentInk}
          onInkChange={drawing.setCurrentInk}
          currentBright={drawing.currentBright}
          onBrightChange={drawing.setCurrentBright}
          pixelSize={pixelSize}
          onPixelSizeChange={setPixelSize}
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
        <TileCanvas
          pixels={drawing.pixels}
          attributes={drawing.attributes}
          tileSize={drawing.tileSize}
          charsWidth={drawing.charsWidth}
          charsHeight={drawing.charsHeight}
          pixelSize={pixelSize}
          currentTool={drawing.currentTool}
          lineStart={drawing.lineStart}
          linePreview={drawing.linePreview}
          isDrawing={drawing.isDrawing}
          onStrokeStart={drawing.pushHistory}
          onSetIsDrawing={drawing.setIsDrawing}
          onSetPixel={drawing.setPixel}
          onDrawLine={drawing.drawLine}
          onSetLineStart={drawing.setLineStart}
          onSetLinePreview={drawing.setLinePreview}
          onBucketFill={drawing.bucketFill}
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
      />

      {/* Instructions Modal */}
      <TileInstructionsModal
        isOpen={showInstructions}
        onClose={() => setShowInstructions(false)}
      />
    </>
  );
}
