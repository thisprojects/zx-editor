import { useState, useCallback } from 'react';
import { useHistory } from './useHistory';
import { TileSize, TileData, ScreenData } from '@/types';
import { DEFAULT_TILE_SIZE, LEVEL_GRID_SIZES } from '@/constants';

interface UseLevelDrawingProps {
  initialTileSize?: TileSize;
}

// Create an empty screen map for a given grid size
function createEmptyScreenMap(cols: number, rows: number): (number | null)[][] {
  return Array(rows)
    .fill(null)
    .map(() => Array(cols).fill(null));
}

export function useLevelDrawing({
  initialTileSize = DEFAULT_TILE_SIZE,
}: UseLevelDrawingProps = {}) {
  const [tileSize, setTileSizeState] = useState<TileSize>(initialTileSize);
  const {
    state: screensState,
    setState: setScreensState,
    push: pushHistory,
    undo,
    redo,
    canUndo,
    canRedo,
    historyIndex,
    clearHistory,
  } = useHistory<{ tiles: TileData[]; screens: ScreenData[] }>({ tiles: [], screens: [{
    name: 'Screen 1',
    map: createEmptyScreenMap(LEVEL_GRID_SIZES[initialTileSize].cols, LEVEL_GRID_SIZES[initialTileSize].rows),
  }] });

  const { tiles: tileLibrary, screens } = screensState;
  const setScreens = useCallback((value: ScreenData[] | ((prev: ScreenData[]) => ScreenData[])) => {
    setScreensState((prev) => ({ ...prev, screens: value instanceof Function ? value(prev.screens) : value }));
  }, [setScreensState]);
  const setTileLibrary = useCallback((value: TileData[] | ((prev: TileData[]) => TileData[])) => {
    setScreensState((prev) => ({ ...prev, tiles: value instanceof Function ? value(prev.tiles) : value }));
  }, [setScreensState]);

  const [screenSelection, setCurrentScreenIndex] = useState(0);
  const [tileSelection, setSelectedTileIndex] = useState<number | null>(null);
  // Undo can remove what was selected.
  const currentScreenIndex = Math.min(screenSelection, screens.length - 1);
  const selectedTileIndex = tileSelection !== null && tileSelection < tileLibrary.length ? tileSelection : null;
  const [hoverCell, setHoverCell] = useState<{ col: number; row: number } | null>(null);

  // Get current screen
  const currentScreen = screens[currentScreenIndex];
  const gridSize = LEVEL_GRID_SIZES[tileSize];

  // Add a tile to the library
  const addTile = useCallback((tile: TileData) => {
    pushHistory();
    setTileLibrary((prev) => {
      // Check if tile with same ID already exists
      if (prev.some((t) => t.id === tile.id)) {
        // Generate a new unique ID
        const newTile = {
          ...tile,
          id: `${tile.id}_${Date.now()}`,
        };
        return [...prev, newTile];
      }
      return [...prev, tile];
    });
  }, [pushHistory, setTileLibrary]);

  // Remove a tile from the library
  const removeTile = useCallback((tileIndex: number) => {
    pushHistory();
    setTileLibrary((prev) => {
      const newLibrary = prev.filter((_, idx) => idx !== tileIndex);
      return newLibrary;
    });

    // Update all screens to remove references to this tile
    setScreens((prev) =>
      prev.map((screen) => ({
        ...screen,
        map: screen.map.map((row) =>
          row.map((cellIndex) => {
            if (cellIndex === null) return null;
            if (cellIndex === tileIndex) return null;
            if (cellIndex > tileIndex) return cellIndex - 1;
            return cellIndex;
          })
        ),
      }))
    );

    // Reset selected tile if it was the removed one
    setSelectedTileIndex((prev) => {
      if (prev === null) return null;
      if (prev === tileIndex) return null;
      if (prev > tileIndex) return prev - 1;
      return prev;
    });
  }, [pushHistory, setTileLibrary, setScreens]);

  // Place a tile on the current screen
  const placeTile = useCallback((col: number, row: number) => {
    if (selectedTileIndex === null) return;

    setScreens((prev) => {
      const newScreens = [...prev];
      const screen = { ...newScreens[currentScreenIndex] };
      const newMap = screen.map.map((r) => [...r]);

      if (row >= 0 && row < newMap.length && col >= 0 && col < newMap[0].length) {
        newMap[row][col] = selectedTileIndex;
      }

      screen.map = newMap;
      newScreens[currentScreenIndex] = screen;
      return newScreens;
    });
  }, [selectedTileIndex, currentScreenIndex, setScreens]);

  // Clear a cell on the current screen
  const clearCell = useCallback((col: number, row: number) => {
    setScreens((prev) => {
      const newScreens = [...prev];
      const screen = { ...newScreens[currentScreenIndex] };
      const newMap = screen.map.map((r) => [...r]);

      if (row >= 0 && row < newMap.length && col >= 0 && col < newMap[0].length) {
        newMap[row][col] = null;
      }

      screen.map = newMap;
      newScreens[currentScreenIndex] = screen;
      return newScreens;
    });
  }, [currentScreenIndex, setScreens]);

  // Add a new screen
  const addScreen = useCallback(() => {
    const gridSize = LEVEL_GRID_SIZES[tileSize];
    const newScreen: ScreenData = {
      name: `Screen ${screens.length + 1}`,
      map: createEmptyScreenMap(gridSize.cols, gridSize.rows),
    };
    pushHistory();
    setScreens((prev) => [...prev, newScreen]);
    setCurrentScreenIndex(screens.length);
  }, [tileSize, screens.length, pushHistory, setScreens]);

  // Remove a screen
  const removeScreen = useCallback((screenIndex: number) => {
    if (screens.length <= 1) return; // Must have at least one screen

    pushHistory();
    setScreens((prev) => prev.filter((_, idx) => idx !== screenIndex));
    setCurrentScreenIndex((prev) => {
      if (prev >= screenIndex && prev > 0) {
        return prev - 1;
      }
      return prev;
    });
  }, [screens.length, pushHistory, setScreens]);

  // Rename a screen
  const renameScreen = useCallback((screenIndex: number, newName: string) => {
    pushHistory();
    setScreens((prev) => {
      const newScreens = [...prev];
      newScreens[screenIndex] = {
        ...newScreens[screenIndex],
        name: newName,
      };
      return newScreens;
    });
  }, [pushHistory, setScreens]);

  // Change tile size (clears all screens and tile library)
  const setTileSize = useCallback((newSize: TileSize) => {
    const gridSize = LEVEL_GRID_SIZES[newSize];
    setTileSizeState(newSize);
    setTileLibrary([]);
    setScreens([{
      name: 'Screen 1',
      map: createEmptyScreenMap(gridSize.cols, gridSize.rows),
    }]);
    clearHistory();
    setCurrentScreenIndex(0);
    setSelectedTileIndex(null);
  }, [setScreens, setTileLibrary, clearHistory]);

  // Clear current screen
  const clearCurrentScreen = useCallback(() => {
    const gridSize = LEVEL_GRID_SIZES[tileSize];
    pushHistory();
    setScreens((prev) => {
      const newScreens = [...prev];
      newScreens[currentScreenIndex] = {
        ...newScreens[currentScreenIndex],
        map: createEmptyScreenMap(gridSize.cols, gridSize.rows),
      };
      return newScreens;
    });
  }, [tileSize, currentScreenIndex, pushHistory, setScreens]);

  // Clear all screens
  const clearAllScreens = useCallback(() => {
    const gridSize = LEVEL_GRID_SIZES[tileSize];
    pushHistory();
    setScreens([{
      name: 'Screen 1',
      map: createEmptyScreenMap(gridSize.cols, gridSize.rows),
    }]);
    setCurrentScreenIndex(0);
  }, [tileSize, pushHistory, setScreens]);

  // Load project data
  const loadProjectData = useCallback((
    loadedTileSize: TileSize,
    loadedTileLibrary: TileData[],
    loadedScreens: ScreenData[],
    loadedCurrentScreenIndex: number
  ) => {
    setTileSizeState(loadedTileSize);
    setTileLibrary(loadedTileLibrary);
    setScreens(loadedScreens);
    clearHistory();
    setCurrentScreenIndex(loadedCurrentScreenIndex);
    setSelectedTileIndex(null);
    setHoverCell(null);
  }, [setScreens, setTileLibrary, clearHistory]);

  return {
    // Tile size
    tileSize,
    setTileSize,
    gridSize,

    // Tile library
    tileLibrary,
    addTile,
    removeTile,
    selectedTileIndex,
    setSelectedTileIndex,

    // Screens
    screens,
    currentScreenIndex,
    currentScreen,
    setCurrentScreenIndex,
    addScreen,
    removeScreen,
    renameScreen,

    // Cell operations
    placeTile,
    clearCell,
    hoverCell,
    setHoverCell,

    // Clear operations
    clearCurrentScreen,
    clearAllScreens,

    // Project loading
    loadProjectData,

    // History
    pushHistory,
    undo,
    redo,
    canUndo,
    canRedo,
    historyIndex,
  };
}
