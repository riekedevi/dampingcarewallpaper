import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BACKGROUNDS, BG_CATEGORIES } from '../data/backgrounds';
import type { Editor } from '../useEditor';

export function BackgroundPanel({ editor }: { editor: Editor }) {
  const [activeCat, setActiveCat] = useState('Soft Pink');

  const filtered = useMemo(() => BACKGROUNDS.filter((b) => b.category === activeCat), [activeCat]);

  return (
    <div className="flex flex-col h-full">
      <div className="p-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {BG_CATEGORIES.map((cat) => (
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
        <div className="grid grid-cols-3 gap-2">
          {filtered.map((bg, i) => (
            <motion.button
              key={bg.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: Math.min(i * 0.02, 0.2) }}
              onClick={() => editor.setBackgroundId(bg.id)}
              className={`relative rounded-2xl overflow-hidden border-2 transition-all aspect-[3/4] ${editor.backgroundId === bg.id ? 'border-damping-primary shadow-md' : 'border-white/80'}`}
              style={parseBg(bg.css)}
            >
              <div className="absolute bottom-0 left-0 right-0 bg-white/70 px-1 py-0.5">
                <span className="text-[9px] text-gray-600 truncate block">{bg.name}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

function parseBg(css: string): React.CSSProperties {
  const style: React.CSSProperties = {};
  const m1 = css.match(/background:\s*([^;]+);/);
  if (m1) style.background = m1[1].trim();
  const m2 = css.match(/background-image:\s*([^;]+);/);
  if (m2) style.backgroundImage = m2[1].trim();
  const m3 = css.match(/background-size:\s*([^;]+);/);
  if (m3) style.backgroundSize = m3[1].trim();
  return style;
}
