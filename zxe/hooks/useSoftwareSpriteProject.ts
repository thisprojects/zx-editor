import { useRef, useCallback, useState } from 'react';
import {
  SoftwareSpriteWidth,
  SoftwareSpriteHeight,
  SoftwareSpriteFrame,
  SoftwareSpriteProjectData,
  SoftwareSpriteExportOptions,
  Attribute,
} from '@/types';
import { SOFTWARE_SPRITE_SIZES } from '@/constants';
import { buildSpriteASM } from '@/utils/spriteExport';

interface UseSoftwareSpriteProjectProps {
  spriteWidth: SoftwareSpriteWidth;
  spriteHeight: SoftwareSpriteHeight;
  frames: SoftwareSpriteFrame[];
  currentFrameIndex: number;
  animationFps: number;
  loopAnimation: boolean;
  fileName: string;
  setFileName: (name: string) => void;
  loadProjectData: (
    loadedWidth: SoftwareSpriteWidth,
    loadedHeight: SoftwareSpriteHeight,
    loadedFrames: SoftwareSpriteFrame[],
    loadedFrameIndex: number,
    loadedFps: number,
    loadedLoop: boolean
  ) => void;
}

const DEFAULT_EXPORT_OPTIONS: SoftwareSpriteExportOptions = {
  includePreShifts: true,
  includeMask: true,
  interleaving: 'sprite-mask',
  generateLookupTable: false,
};

export function useSoftwareSpriteProject({
  spriteWidth,
  spriteHeight,
  frames,
  currentFrameIndex,
  animationFps,
  loopAnimation,
  fileName,
  setFileName,
  loadProjectData,
}: UseSoftwareSpriteProjectProps) {
  const projectInputRef = useRef<HTMLInputElement>(null);
  const [exportOptions, setExportOptions] = useState<SoftwareSpriteExportOptions>(DEFAULT_EXPORT_OPTIONS);

  // Save project file
  const saveProject = useCallback(() => {
    const project: SoftwareSpriteProjectData = {
      version: 1,
      type: 'software_sprite',
      spriteWidth,
      spriteHeight,
      frames,
      currentFrameIndex,
      animationFps,
      loopAnimation,
      exportOptions,
    };

    const blob = new Blob([JSON.stringify(project)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName}_sprite.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [spriteWidth, spriteHeight, frames, currentFrameIndex, animationFps, loopAnimation, exportOptions, fileName]);

  // Export as ASM
  const exportASM = useCallback(() => {
    if (!SOFTWARE_SPRITE_SIZES[`${spriteWidth}x${spriteHeight}`]) return;

    // Check if there's anything to export
    const hasContent = frames.some(frame =>
      frame.pixels.some(row => row.some(pixel => pixel))
    );
    if (!hasContent) {
      alert('Nothing to export - draw something first!');
      return;
    }

    const asmContent = buildSpriteASM({ spriteWidth, spriteHeight, frames, exportOptions, fileName });
    const blob = new Blob([asmContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName}_sprite.asm`;
    a.click();
    URL.revokeObjectURL(url);
  }, [spriteWidth, spriteHeight, frames, exportOptions, fileName]);

  // Load project file
  const loadProject = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const loadedName = file.name.replace(/(_sprite)?\.json$/, '');
    setFileName(loadedName);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const project = JSON.parse(event.target?.result as string);

        if (project.type !== 'software_sprite') {
          alert('This is not a software sprite file. Please use the appropriate editor.');
          return;
        }

        const loadedWidth = project.spriteWidth as SoftwareSpriteWidth;
        const loadedHeight = project.spriteHeight as SoftwareSpriteHeight;

        // Validate dimensions
        const sizeKey = `${loadedWidth}x${loadedHeight}`;
        if (!SOFTWARE_SPRITE_SIZES[sizeKey]) {
          alert(`Invalid sprite size: ${loadedWidth}x${loadedHeight}`);
          return;
        }

        const sizeConfig = SOFTWARE_SPRITE_SIZES[sizeKey];

        // Load and validate frames
        const loadedFrames: SoftwareSpriteFrame[] = [];
        if (project.frames && Array.isArray(project.frames)) {
          for (const frame of project.frames) {
            // Validate and reconstruct frame pixels
            const pixels: boolean[][] = Array(sizeConfig.heightPixels)
              .fill(null)
              .map(() => Array(sizeConfig.widthPixels).fill(false));

            if (frame.pixels && Array.isArray(frame.pixels)) {
              for (let y = 0; y < Math.min(frame.pixels.length, sizeConfig.heightPixels); y++) {
                for (let x = 0; x < Math.min(frame.pixels[y]?.length || 0, sizeConfig.widthPixels); x++) {
                  pixels[y][x] = !!frame.pixels[y][x];
                }
              }
            }

            // Validate and reconstruct frame attributes
            const attributes: Attribute[][] = Array(sizeConfig.heightChars)
              .fill(null)
              .map(() =>
                Array(sizeConfig.widthChars)
                  .fill(null)
                  .map(() => ({ ink: 7, paper: 0, bright: true }))
              );

            if (frame.attributes && Array.isArray(frame.attributes)) {
              for (let y = 0; y < Math.min(frame.attributes.length, sizeConfig.heightChars); y++) {
                for (let x = 0; x < Math.min(frame.attributes[y]?.length || 0, sizeConfig.widthChars); x++) {
                  const attr = frame.attributes[y][x];
                  if (attr) {
                    attributes[y][x] = {
                      ink: attr.ink ?? 7,
                      paper: attr.paper ?? 0,
                      bright: attr.bright ?? true,
                    };
                  }
                }
              }
            }

            loadedFrames.push({
              id: frame.id || `frame_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
              name: frame.name || `Frame ${loadedFrames.length + 1}`,
              pixels,
              attributes,
              duration: frame.duration || 100,
            });
          }
        }

        if (loadedFrames.length === 0) {
          alert('No valid frames found in the file.');
          return;
        }

        // Load export options if present
        if (project.exportOptions) {
          setExportOptions({
            includePreShifts: project.exportOptions.includePreShifts ?? false,
            includeMask: project.exportOptions.includeMask ?? true,
            interleaving: project.exportOptions.interleaving ?? 'sprite-mask',
            generateLookupTable: project.exportOptions.generateLookupTable ?? false,
          });
        }

        loadProjectData(
          loadedWidth,
          loadedHeight,
          loadedFrames,
          Math.min(project.currentFrameIndex || 0, loadedFrames.length - 1),
          project.animationFps || 10,
          project.loopAnimation ?? true
        );
      } catch (err) {
        console.error('Failed to load sprite file:', err);
        alert('Failed to load sprite file. Make sure it is a valid JSON sprite file.');
      }
    };
    reader.readAsText(file);

    if (projectInputRef.current) {
      projectInputRef.current.value = '';
    }
  }, [setFileName, loadProjectData]);

  const triggerLoadDialog = useCallback(() => {
    projectInputRef.current?.click();
  }, []);

  return {
    projectInputRef,
    saveProject,
    exportASM,
    loadProject,
    triggerLoadDialog,
    exportOptions,
    setExportOptions,
  };
}
