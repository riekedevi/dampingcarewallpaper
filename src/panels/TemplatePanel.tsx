import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { TEMPLATES } from '../data/templates';
import { TEMPLATE_CATEGORIES } from '../data/categories';
import type { Editor } from '../useEditor';
import type { TemplateDef } from '../types';

export function TemplatePanel({ editor, onApplied }: { editor: Editor; onApplied?: () => void }) {
  const [activeCat, setActiveCat] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let list = TEMPLATES;
    if (activeCat !== 'all') list = list.filter((t) => t.category === activeCat);
    if (search) list = list.filter((t) => t.name.toLowerCase().includes(search.toLowerCase()));
    return list;
  }, [activeCat, search]);

  const apply = (tpl: TemplateDef) => {
    editor.loadTemplate(tpl.layers, tpl.backgroundId);
    if (tpl.formFields && tpl.formFields.length > 0 && onApplied) onApplied();
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 space-y-3">
        <input
          type="text"
          placeholder="Cari template..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2.5 rounded-2xl bg-white/60 border border-white/80 text-sm outline-none focus:border-damping-primary transition-colors"
        />
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => setActiveCat('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${activeCat === 'all' ? 'bg-damping-primary text-white' : 'bg-white/60 text-damping-primary'}`}
          >
            Semua
          </button>
          {TEMPLATE_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCat(c.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${activeCat === c.id ? 'bg-damping-primary text-white' : 'bg-white/60 text-damping-primary'}`}
            >
              {c.emoji} {c.name}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((tpl, i) => (
            <motion.button
              key={tpl.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.02, 0.3) }}
              onClick={() => apply(tpl)}
              className="group relative rounded-2xl overflow-hidden bg-white/70 border border-white/80 shadow-sm hover:shadow-md transition-all text-left"
            >
              <div className="aspect-[9/16] flex flex-col items-center justify-center p-3" style={{ background: getBgPreview(tpl.backgroundId) }}>
                <span className="text-2xl mb-1">{tpl.emoji}</span>
                <span className="text-[10px] font-semibold text-center text-[#3D2C5E] line-clamp-2">{tpl.name}</span>
              </div>
              <div className="px-2 py-1.5 bg-white/80">
                <p className="text-[10px] text-gray-500 truncate">{tpl.name}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

function getBgPreview(bgId: string): string {
  const bg = TEMPLATES.length > 0 ? bgId : bgId;
  const bgMap: Record<string, string> = {
    'bg-pink-1': 'linear-gradient(135deg, #FFD6EC, #FFB8D9)',
    'bg-pink-2': 'linear-gradient(160deg, #FFE4F0, #FFC4DD, #FFA8C9)',
    'bg-lav-1': 'linear-gradient(135deg, #E6E0FF, #D7C6FF)',
    'bg-lav-2': 'linear-gradient(160deg, #F0EAFF, #D7C6FF, #C4A8FF)',
    'bg-blue-1': 'linear-gradient(135deg, #D6EAFF, #B8D9FF)',
    'bg-cream-1': 'linear-gradient(135deg, #FFF8E7, #FFEFD5)',
    'bg-grad-1': 'linear-gradient(135deg, #FFD6EC, #FFB8D9, #D7C6FF, #B8D9FF)',
    'bg-grad-2': 'linear-gradient(160deg, #FFB8D9, #D7C6FF, #B8D9FF)',
    'bg-mesh-1': 'radial-gradient(at 20% 20%, #FFD6EC, transparent), radial-gradient(at 80% 0%, #D7C6FF, transparent), #E4E4FF',
    'bg-aur-1': 'linear-gradient(135deg, #FFD6EC, #D7C6FF, #B8D9FF)',
    'bg-floral-1': '#FFF0F5',
    'bg-paper-1': '#FAFAF5',
  };
  return bgMap[bg] ?? 'linear-gradient(135deg, #E4E4FF, #FFD6EC)';
}
