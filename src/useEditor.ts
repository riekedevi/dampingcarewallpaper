import { useState, useCallback, useRef } from 'react';
import type { Layer, TextLayer, StickerLayer, ChecklistLayer, ShapeLayer } from './types';

let idCounter = 0;
export const genId = () => `layer-${Date.now()}-${++idCounter}`;

export interface EditorState {
  layers: Layer[];
  selectedId: string | null;
  backgroundId: string;
  canvasWidth: number;
  canvasHeight: number;
  zoom: number;
  snapEnabled: boolean;
}

const GRID_SIZE = 20;

export function useEditor(initial: { backgroundId: string; width: number; height: number }) {
  const [layers, setLayers] = useState<Layer[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [backgroundId, setBackgroundId] = useState(initial.backgroundId);
  const [canvasWidth] = useState(initial.width);
  const [canvasHeight] = useState(initial.height);
  const [zoom, setZoom] = useState(1);
  const [snapEnabled, setSnapEnabled] = useState(true);

  const historyRef = useRef<Layer[][]>([[]]);
  const historyIndex = useRef(0);

  const pushHistory = useCallback((newLayers: Layer[]) => {
    historyRef.current = historyRef.current.slice(0, historyIndex.current + 1);
    historyRef.current.push(JSON.parse(JSON.stringify(newLayers)));
    historyIndex.current = historyRef.current.length - 1;
    if (historyRef.current.length > 50) {
      historyRef.current.shift();
      historyIndex.current--;
    }
  }, []);

  const updateLayers = useCallback((updater: (prev: Layer[]) => Layer[], record = true) => {
    setLayers((prev) => {
      const next = updater(prev);
      if (record) pushHistory(next);
      return next;
    });
  }, [pushHistory]);

  const addLayer = useCallback((layer: Layer) => {
    updateLayers((prev) => [...prev, { ...layer, zIndex: prev.length }]);
    setSelectedId(layer.id);
  }, [updateLayers]);

  const addTextLayer = useCallback((partial?: Partial<TextLayer>) => {
    const layer: TextLayer = {
      id: genId(),
      type: 'text',
      text: 'Teks Baru',
      x: 60,
      y: 200,
      width: 240,
      height: 40,
      rotation: 0,
      opacity: 1,
      locked: false,
      hidden: false,
      zIndex: 0,
      fontFamily: "'Poppins', sans-serif",
      fontSize: 18,
      fontWeight: 600,
      italic: false,
      underline: false,
      color: '#3D2C5E',
      align: 'center',
      letterSpacing: 0,
      lineHeight: 1.3,
      shadow: false,
      shadowColor: 'rgba(0,0,0,0.2)',
      glow: false,
      glowColor: 'rgba(251,94,168,0.5)',
      outline: false,
      outlineColor: '#FFFFFF',
      outlineWidth: 2,
      bgText: false,
      bgTextColor: 'rgba(255,255,255,0.7)',
      gradient: false,
      gradientFrom: '#FB5EA8',
      gradientTo: '#9B7BFF',
      curve: 0,
      ...partial,
    };
    addLayer(layer);
  }, [addLayer]);

  const addStickerLayer = useCallback((emoji: string) => {
    const layer: StickerLayer = {
      id: genId(),
      type: 'sticker',
      stickerId: `s-${emoji}`,
      emoji,
      x: 140,
      y: 250,
      width: 64,
      height: 64,
      rotation: 0,
      opacity: 1,
      locked: false,
      hidden: false,
      zIndex: 0,
    };
    addLayer(layer);
  }, [addLayer]);

  const addChecklistLayer = useCallback((items?: string[]) => {
    const layer: ChecklistLayer = {
      id: genId(),
      type: 'checklist',
      items: (items ?? ['Item 1', 'Item 2', 'Item 3']).map((t) => ({ id: genId(), text: t, checked: false })),
      x: 40,
      y: 250,
      width: 280,
      height: (items?.length ?? 3) * 36 + 20,
      rotation: 0,
      opacity: 1,
      locked: false,
      hidden: false,
      zIndex: 0,
      fontFamily: "'Quicksand', sans-serif",
      fontSize: 16,
      color: '#3D2C5E',
      checkboxColor: '#FB5EA8',
    };
    addLayer(layer);
  }, [addLayer]);

  const addShapeLayer = useCallback((shape: 'rect' | 'circle' | 'line') => {
    const layer: ShapeLayer = {
      id: genId(),
      type: 'shape',
      shape,
      x: 80,
      y: 250,
      width: 200,
      height: shape === 'line' ? 4 : 120,
      rotation: 0,
      opacity: 1,
      locked: false,
      hidden: false,
      zIndex: 0,
      fill: shape === 'line' ? '#FB5EA8' : 'rgba(255,255,255,0.6)',
      radius: 16,
    };
    addLayer(layer);
  }, [addLayer]);

  const updateLayer = useCallback((id: string, patch: Partial<Layer>, record = true) => {
    updateLayers((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } as Layer : l)), record);
  }, [updateLayers]);

  const deleteLayer = useCallback((id: string) => {
    updateLayers((prev) => prev.filter((l) => l.id !== id));
    setSelectedId(null);
  }, [updateLayers]);

  const duplicateLayer = useCallback((id: string) => {
    setLayers((prev) => {
      const layer = prev.find((l) => l.id === id);
      if (!layer) return prev;
      const copy = { ...JSON.parse(JSON.stringify(layer)), id: genId(), x: layer.x + 20, y: layer.y + 20, zIndex: prev.length } as Layer;
      const next = [...prev, copy];
      pushHistory(next);
      setSelectedId(copy.id);
      return next;
    });
  }, [pushHistory]);

  const bringForward = useCallback((id: string) => {
    updateLayers((prev) => {
      const sorted = [...prev].sort((a, b) => a.zIndex - b.zIndex);
      const idx = sorted.findIndex((l) => l.id === id);
      if (idx < 0 || idx >= sorted.length - 1) return prev;
      [sorted[idx], sorted[idx + 1]] = [sorted[idx + 1], sorted[idx]];
      return sorted.map((l, i) => ({ ...l, zIndex: i }));
    });
  }, [updateLayers]);

  const sendBackward = useCallback((id: string) => {
    updateLayers((prev) => {
      const sorted = [...prev].sort((a, b) => a.zIndex - b.zIndex);
      const idx = sorted.findIndex((l) => l.id === id);
      if (idx <= 0) return prev;
      [sorted[idx], sorted[idx - 1]] = [sorted[idx - 1], sorted[idx]];
      return sorted.map((l, i) => ({ ...l, zIndex: i }));
    });
  }, [updateLayers]);

  const toggleLock = useCallback((id: string) => {
    updateLayers((prev) => prev.map((l) => (l.id === id ? { ...l, locked: !l.locked } : l)));
  }, [updateLayers]);

  const toggleHide = useCallback((id: string) => {
    updateLayers((prev) => prev.map((l) => (l.id === id ? { ...l, hidden: !l.hidden } : l)));
  }, [updateLayers]);

  const undo = useCallback(() => {
    if (historyIndex.current > 0) {
      historyIndex.current--;
      setLayers(JSON.parse(JSON.stringify(historyRef.current[historyIndex.current])));
    }
  }, []);

  const redo = useCallback(() => {
    if (historyIndex.current < historyRef.current.length - 1) {
      historyIndex.current++;
      setLayers(JSON.parse(JSON.stringify(historyRef.current[historyIndex.current])));
    }
  }, []);

  const canUndo = historyIndex.current > 0;
  const canRedo = historyIndex.current < historyRef.current.length - 1;

  const snap = useCallback((val: number) => {
    if (!snapEnabled) return val;
    return Math.round(val / GRID_SIZE) * GRID_SIZE;
  }, [snapEnabled]);

  const loadTemplate = useCallback((templateLayers: Omit<Layer, 'id' | 'zIndex'>[], bgId: string) => {
    const newLayers = templateLayers.map((l, i) => ({
      ...JSON.parse(JSON.stringify(l)),
      id: genId(),
      zIndex: i,
    } as Layer));
    setLayers(newLayers);
    setBackgroundId(bgId);
    historyRef.current = [JSON.parse(JSON.stringify(newLayers))];
    historyIndex.current = 0;
    setSelectedId(null);
  }, []);

  const clearAll = useCallback(() => {
    setLayers([]);
    setSelectedId(null);
    pushHistory([]);
  }, [pushHistory]);

  return {
    layers, selectedId, backgroundId, canvasWidth, canvasHeight, zoom, snapEnabled,
    canUndo, canRedo,
    setZoom, setSnapEnabled, setBackgroundId, setSelectedId,
    addTextLayer, addStickerLayer, addChecklistLayer, addShapeLayer,
    updateLayer, deleteLayer, duplicateLayer, bringForward, sendBackward,
    toggleLock, toggleHide, undo, redo, snap,
    loadTemplate, clearAll, updateLayers,
  };
}

export type Editor = ReturnType<typeof useEditor>;
