import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Eye, EyeOff, Copy, Trash2, ChevronUp, ChevronDown, Type, ListChecks, Square } from 'lucide-react';
import type { Editor } from '../useEditor';
import type { Layer } from '../types';

export function LayerPanel({ editor }: { editor: Editor }) {
  const sorted = [...editor.layers].sort((a, b) => b.zIndex - a.zIndex);

  const icon = (layer: Layer) => {
    if (layer.type === 'text') return <Type size={14} />;
    if (layer.type === 'sticker') return <span className="text-sm">{(layer as any).emoji}</span>;
    if (layer.type === 'checklist') return <ListChecks size={14} />;
    return <Square size={14} />;
  };

  const label = (layer: Layer) => {
    if (layer.type === 'text') return (layer as any).text?.slice(0, 20) || 'Teks';
    if (layer.type === 'sticker') return (layer as any).emoji + ' Sticker';
    if (layer.type === 'checklist') return `Checklist (${(layer as any).items.length})`;
    return 'Shape';
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-3">
        <h3 className="text-sm font-semibold text-[#3D2C5E] mb-2">Layer ({editor.layers.length})</h3>
      </div>
      <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-1.5">
        <AnimatePresence>
          {sorted.map((layer) => (
            <motion.div
              key={layer.id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              onClick={() => editor.setSelectedId(layer.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border cursor-pointer transition-all ${editor.selectedId === layer.id ? 'border-damping-primary bg-damping-primary/10' : 'border-white/80 bg-white/60'}`}
            >
              <span className="flex-shrink-0 text-damping-primary">{icon(layer)}</span>
              <span className="flex-1 text-xs text-gray-700 truncate">{label(layer)}</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => { e.stopPropagation(); editor.bringForward(layer.id); }}
                  className="p-1 rounded hover:bg-white/80 text-gray-500"
                >
                  <ChevronUp size={14} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); editor.sendBackward(layer.id); }}
                  className="p-1 rounded hover:bg-white/80 text-gray-500"
                >
                  <ChevronDown size={14} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); editor.toggleLock(layer.id); }}
                  className={`p-1 rounded hover:bg-white/80 ${layer.locked ? 'text-damping-primary' : 'text-gray-400'}`}
                >
                  {layer.locked ? <Lock size={14} /> : <Unlock size={14} />}
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); editor.toggleHide(layer.id); }}
                  className={`p-1 rounded hover:bg-white/80 ${layer.hidden ? 'text-gray-300' : 'text-gray-500'}`}
                >
                  {layer.hidden ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); editor.duplicateLayer(layer.id); }}
                  className="p-1 rounded hover:bg-white/80 text-gray-500"
                >
                  <Copy size={14} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); editor.deleteLayer(layer.id); }}
                  className="p-1 rounded hover:bg-red-50 text-red-400"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {editor.layers.length === 0 && (
          <div className="text-center text-xs text-gray-400 py-8">
            Belum ada layer. Tambahkan teks, sticker, atau pilih template.
          </div>
        )}
      </div>
    </div>
  );
}
