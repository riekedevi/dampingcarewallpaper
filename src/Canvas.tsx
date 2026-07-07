import { useRef, useCallback, useEffect, useState } from 'react';
import type { Editor } from './useEditor';
import type { Layer, TextLayer, StickerLayer, ChecklistLayer, ShapeLayer } from './types';
import { BACKGROUNDS } from './data/backgrounds';

interface Props {
  editor: Editor;
  canvasRef: React.RefObject<HTMLDivElement>;
}

export function Canvas({ editor, canvasRef }: Props) {
  const { layers, selectedId, backgroundId, canvasWidth, canvasHeight, zoom, snap, setSelectedId, updateLayer } = editor;
  const containerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ id: string; startX: number; startY: number; origX: number; origY: number; mode: 'move' | 'resize' | 'rotate'; handle?: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const bg = BACKGROUNDS.find((b) => b.id === backgroundId) ?? BACKGROUNDS[0];

  const onPointerDown = useCallback((e: React.PointerEvent, layer: Layer, mode: 'move' | 'resize' | 'rotate', handle?: string) => {
    if (layer.locked) return;
    e.stopPropagation();
    e.preventDefault();
    setSelectedId(layer.id);
    dragState.current = { id: layer.id, startX: e.clientX, startY: e.clientY, origX: layer.x, origY: layer.y, mode, handle };
    setIsDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [setSelectedId]);

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: PointerEvent) => {
      const ds = dragState.current;
      if (!ds) return;
      const layer = editor.layers.find((l) => l.id === ds.id);
      if (!layer) return;
      const dx = (e.clientX - ds.startX) / zoom;
      const dy = (e.clientY - ds.startY) / zoom;

      if (ds.mode === 'move') {
        updateLayer(ds.id, { x: snap(ds.origX + dx), y: snap(ds.origY + dy) }, false);
      } else if (ds.mode === 'resize') {
        const newW = Math.max(20, snap(layer.width + dx));
        const newH = Math.max(20, snap(layer.height + dy));
        updateLayer(ds.id, { width: newW, height: newH }, false);
      } else if (ds.mode === 'rotate') {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const cx = rect.left + (layer.x + layer.width / 2) * zoom;
        const cy = rect.top + (layer.y + layer.height / 2) * zoom;
        const angle = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI + 90;
        updateLayer(ds.id, { rotation: Math.round(angle) }, false);
      }
    };
    const onUp = () => {
      dragState.current = null;
      setIsDragging(false);
      editor.updateLayers((prev) => prev, true);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [isDragging, zoom, snap, updateLayer, editor]);

  return (
    <div className="flex-1 flex items-center justify-center overflow-auto p-4 no-scrollbar">
      <div
        ref={containerRef}
        className="relative shadow-2xl"
        style={{
          width: canvasWidth * zoom,
          height: canvasHeight * zoom,
        }}
        onPointerDown={() => setSelectedId(null)}
      >
        <div
          ref={canvasRef}
          className="absolute top-0 left-0"
          style={{
            width: canvasWidth,
            height: canvasHeight,
            transform: `scale(${zoom})`,
            transformOrigin: 'top left',
            ...parseBg(bg.css),
          }}
        >
          {layers.sort((a, b) => a.zIndex - b.zIndex).map((layer) => (
            !layer.hidden && (
              <LayerView
                key={layer.id}
                layer={layer}
                selected={layer.id === selectedId}
                onPointerDown={onPointerDown}
                onToggleCheck={(itemId) => {
                  if (layer.type === 'checklist') {
                    const items = (layer as ChecklistLayer).items.map((it) =>
                      it.id === itemId ? { ...it, checked: !it.checked } : it
                    );
                    updateLayer(layer.id, { items } as Partial<ChecklistLayer>, false);
                  }
                }}
              />
            )
          ))}
        </div>
      </div>
    </div>
  );
}

function parseBg(css: string): React.CSSProperties {
  const style: React.CSSProperties = {};
  if (css.includes('background:')) {
    const match = css.match(/background:\s*([^;]+);/);
    if (match) style.background = match[1].trim();
  }
  if (css.includes('background-image:')) {
    const match = css.match(/background-image:\s*([^;]+);/);
    if (match) style.backgroundImage = match[1].trim();
  }
  if (css.includes('background-size:')) {
    const match = css.match(/background-size:\s*([^;]+);/);
    if (match) style.backgroundSize = match[1].trim();
  }
  return style;
}

interface LayerViewProps {
  layer: Layer;
  selected: boolean;
  onPointerDown: (e: React.PointerEvent, layer: Layer, mode: 'move' | 'resize' | 'rotate', handle?: string) => void;
  onToggleCheck: (itemId: string) => void;
}

function LayerView({ layer, selected, onPointerDown, onToggleCheck }: LayerViewProps) {
  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    left: layer.x,
    top: layer.y,
    width: layer.width,
    height: layer.height,
    transform: `rotate(${layer.rotation}deg)`,
    opacity: layer.opacity,
    cursor: layer.locked ? 'default' : 'move',
    touchAction: 'none',
  };

  let content: React.ReactNode = null;

  if (layer.type === 'text') {
    const tl = layer as TextLayer;
    const textStyle: React.CSSProperties = {
      fontFamily: tl.fontFamily,
      fontSize: tl.fontSize,
      fontWeight: tl.fontWeight,
      fontStyle: tl.italic ? 'italic' : 'normal',
      textDecoration: tl.underline ? 'underline' : 'none',
      color: tl.color,
      textAlign: tl.align,
      letterSpacing: `${tl.letterSpacing}px`,
      lineHeight: tl.lineHeight,
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: tl.align === 'left' ? 'flex-start' : tl.align === 'right' ? 'flex-end' : 'center',
      wordBreak: 'break-word',
      padding: '4px 8px',
      boxSizing: 'border-box',
      ...(tl.shadow ? { textShadow: `2px 2px 4px ${tl.shadowColor}` } : {}),
      ...(tl.glow ? { textShadow: `0 0 8px ${tl.glowColor}, 0 0 16px ${tl.glowColor}` } : {}),
      ...(tl.outline ? { WebkitTextStroke: `${tl.outlineWidth}px ${tl.outlineColor}` } : {}),
      ...(tl.bgText ? { background: tl.bgTextColor, borderRadius: '8px', padding: '8px 12px' } : {}),
      ...(tl.gradient ? {
        background: `linear-gradient(135deg, ${tl.gradientFrom}, ${tl.gradientTo})`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      } : {}),
    };
    content = <div style={textStyle}>{tl.text}</div>;
  } else if (layer.type === 'sticker') {
    const sl = layer as StickerLayer;
    content = <div style={{ fontSize: Math.min(sl.width, sl.height) * 0.8, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>{sl.emoji}</div>;
  } else if (layer.type === 'checklist') {
    const cl = layer as ChecklistLayer;
    content = (
      <div style={{ fontFamily: cl.fontFamily, fontSize: cl.fontSize, color: cl.color, width: '100%', height: '100%', overflow: 'hidden' }}>
        {cl.items.map((item) => (
          <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }} onPointerDown={(e) => e.stopPropagation()}>
            <div
              style={{
                width: '20px', height: '20px', borderRadius: '6px',
                border: `2px solid ${cl.checkboxColor}`, background: item.checked ? cl.checkboxColor : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '14px', flexShrink: 0,
                cursor: 'pointer',
              }}
              onPointerDown={(e) => { e.stopPropagation(); onToggleCheck(item.id); }}
            >
              {item.checked ? '✓' : ''}
            </div>
            <span style={{ textDecoration: item.checked ? 'line-through' : 'none', opacity: item.checked ? 0.6 : 1 }}>{item.text}</span>
          </div>
        ))}
      </div>
    );
  } else if (layer.type === 'shape') {
    const sl = layer as ShapeLayer;
    content = <div style={{ width: '100%', height: '100%', background: sl.fill, borderRadius: sl.shape === 'circle' ? '50%' : `${sl.radius}px` }} />;
  }

  return (
    <div
      style={baseStyle}
      onPointerDown={(e) => onPointerDown(e, layer, 'move')}
    >
      {content}
      {selected && !layer.locked && (
        <>
          <div style={{ position: 'absolute', inset: '-2px', border: '2px solid #FB5EA8', borderRadius: '4px', pointerEvents: 'none' }} />
          <div
            style={{ position: 'absolute', bottom: '-6px', right: '-6px', width: '14px', height: '14px', background: '#FB5EA8', borderRadius: '3px', cursor: 'nwse-resize', touchAction: 'none' }}
            onPointerDown={(e) => onPointerDown(e, layer, 'resize')}
          />
          <div
            style={{ position: 'absolute', top: '-28px', left: '50%', transform: 'translateX(-50%)', width: '14px', height: '14px', background: '#FB5EA8', borderRadius: '50%', cursor: 'grab', touchAction: 'none' }}
            onPointerDown={(e) => onPointerDown(e, layer, 'rotate')}
          />
        </>
      )}
      {selected && layer.locked && (
        <div style={{ position: 'absolute', inset: '-2px', border: '2px dashed #9B7BFF', borderRadius: '4px', pointerEvents: 'none' }} />
      )}
    </div>
  );
}
