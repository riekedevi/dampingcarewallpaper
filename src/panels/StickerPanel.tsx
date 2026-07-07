import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { STICKERS, STICKER_CATEGORIES } from '../data/stickers';
import type { Editor } from '../useEditor';

export function StickerPanel({ editor }: { editor: Editor }) {
  const [activeCat, setActiveCat] = useState('Obat');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let list = STICKERS.filter((s) => s.category === activeCat);
    if (search) list = STICKERS.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.emoji === search);
    return list;
  }, [activeCat, search]);

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 space-y-3">
        <input
          type="text"
          placeholder="Cari sticker..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2.5 rounded-2xl bg-white/60 border border-white/80 text-sm outline-none focus:border-damping-primary transition-colors"
        />
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {STICKER_CATEGORIES.map((cat) => (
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
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        <div className="grid grid-cols-5 gap-2">
          {filtered.map((sticker, i) => (
            <motion.button
              key={sticker.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: Math.min(i * 0.01, 0.2) }}
              onClick={() => editor.addStickerLayer(sticker.emoji)}
              className="aspect-square rounded-2xl bg-white/70 border border-white/80 flex items-center justify-center text-2xl hover:bg-white hover:shadow-md transition-all active:scale-95"
            >
              {sticker.emoji}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
