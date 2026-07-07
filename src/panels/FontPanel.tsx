import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FONTS, FONT_CATEGORIES } from '../data/fonts';
import type { Editor } from '../useEditor';
import type { TextLayer } from '../types';

export function FontPanel({ editor }: { editor: Editor }) {
  const [activeCat, setActiveCat] = useState<typeof FONT_CATEGORIES[number]>('Cute');
  const [search, setSearch] = useState('');

  const selected = editor.layers.find((l) => l.id === editor.selectedId);
  const isText = selected?.type === 'text';

  const filtered = useMemo(() => {
    let list = FONTS.filter((f) => f.category === activeCat);
    if (search) list = FONTS.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));
    return list;
  }, [activeCat, search]);

  const applyFont = (family: string) => {
    if (isText && selected) {
      editor.updateLayer(selected.id, { fontFamily: family } as Partial<TextLayer>);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 space-y-3">
        {!isText && (
          <div className="text-xs text-amber-600 bg-amber-50 rounded-xl px-3 py-2">
            Pilih layer teks terlebih dahulu untuk mengubah font
          </div>
        )}
        <input
          type="text"
          placeholder="Cari font..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2.5 rounded-2xl bg-white/60 border border-white/80 text-sm outline-none focus:border-damping-primary transition-colors"
        />
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {FONT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${activeCat === cat ? 'bg-damping-primary text-white' : 'bg-white/60 text-damping-primary'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-2">
        {filtered.map((font, i) => (
          <motion.button
            key={font.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: Math.min(i * 0.02, 0.2) }}
            onClick={() => applyFont(font.family)}
            className={`w-full text-left px-4 py-3 rounded-2xl border transition-all ${isText && (selected as TextLayer)?.fontFamily === font.family ? 'border-damping-primary bg-damping-primary/10' : 'border-white/80 bg-white/60 hover:bg-white/80'}`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-gray-600">{font.name}</span>
              <span className="text-[10px] text-gray-400">{font.category}</span>
            </div>
            <p style={{ fontFamily: font.family }} className="text-lg text-[#3D2C5E]">{font.preview}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
