import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FileText, Info } from 'lucide-react';
import type { Editor } from '../useEditor';
import type { FormField, TextLayer, TemplateDef } from '../types';
import { TEMPLATES } from '../data/templates';

export function FormPanel({ editor }: { editor: Editor }) {
  const [values, setValues] = useState<Record<string, string>>({});

  const currentTemplate = useMemo<TemplateDef | undefined>(() => {
    return TEMPLATES.find((t) => t.formFields && t.formFields.length > 0 && t.layers.length === editor.layers.length);
  }, [editor.layers.length]);

  useEffect(() => {
    if (!currentTemplate?.formFields) {
      setValues({});
      return;
    }
    const initial: Record<string, string> = {};
    currentTemplate.formFields.forEach((f) => {
      const layer = editor.layers[f.layerIndex];
      if (layer && layer.type === 'text') {
        const tl = layer as TextLayer;
        let val = tl.text;
        if (f.prefix) val = val.replace(f.prefix, '');
        if (f.suffix) val = val.replace(f.suffix, '');
        initial[f.key] = val;
      }
    });
    setValues(initial);
  }, [currentTemplate?.id]);

  if (!currentTemplate?.formFields) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-damping-secondary/30 flex items-center justify-center mb-3">
          <FileText size={24} className="text-damping-primary" />
        </div>
        <p className="text-sm font-medium text-[#3D2C5E] mb-1">Form Isian Cepat</p>
        <p className="text-xs text-gray-500 leading-relaxed">
          Pilih template dari tab Template terlebih dahulu, lalu kembali ke sini untuk mengisi data secara langsung.
        </p>
        <div className="mt-4 flex items-start gap-2 bg-blue-50 rounded-xl px-3 py-2 max-w-xs">
          <Info size={14} className="text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="text-[10px] text-blue-600 text-left">
            Template dengan form: Saatnya Minum Obat, Jadwal Kontrol, MCU, Suntik, Fisioterapi, Tekanan Darah, Gula Darah, Minum Air, Jadwal Makan, Tidur, Lansia, Jadwal Bayi
          </p>
        </div>
      </div>
    );
  }

  const updateField = (field: FormField, value: string) => {
    setValues((prev) => ({ ...prev, [field.key]: value }));
    const layer = editor.layers[field.layerIndex];
    if (!layer || layer.type !== 'text') return;
    const fullText = `${field.prefix ?? ''}${value}${field.suffix ?? ''}`;
    editor.updateLayer(layer.id, { text: fullText } as Partial<TextLayer>, false);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b border-white/40">
        <div className="flex items-center gap-2">
          <span className="text-lg">{currentTemplate.emoji}</span>
          <div>
            <h3 className="text-sm font-bold text-[#3D2C5E]">{currentTemplate.name}</h3>
            <p className="text-[10px] text-gray-500">Isi data di bawah, hasil langsung muncul di canvas</p>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {currentTemplate.formFields.map((field, i) => (
          <motion.div
            key={field.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.03, 0.2) }}
            className="space-y-1"
          >
            <label className="text-xs font-medium text-[#3D2C5E] flex items-center gap-1">
              {field.label}
              {field.prefix && <span className="text-[9px] text-gray-400">({field.prefix.trim()})</span>}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                value={values[field.key] ?? ''}
                onChange={(e) => updateField(field, e.target.value)}
                placeholder={field.placeholder}
                rows={3}
                className="w-full px-3 py-2.5 rounded-2xl bg-white/60 border border-white/80 text-sm outline-none focus:border-damping-primary transition-colors resize-none"
              />
            ) : field.type === 'select' ? (
              <select
                value={values[field.key] ?? ''}
                onChange={(e) => updateField(field, e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-white/60 border border-white/80 text-sm outline-none focus:border-damping-primary transition-colors"
              >
                <option value="">Pilih {field.label}</option>
                {field.options?.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : (
              <input
                type={field.type === 'time' ? 'time' : field.type === 'date' ? 'date' : field.type === 'number' ? 'number' : 'text'}
                value={values[field.key] ?? ''}
                onChange={(e) => updateField(field, e.target.value)}
                placeholder={field.placeholder}
                className="w-full px-3 py-2.5 rounded-2xl bg-white/60 border border-white/80 text-sm outline-none focus:border-damping-primary transition-colors"
              />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
