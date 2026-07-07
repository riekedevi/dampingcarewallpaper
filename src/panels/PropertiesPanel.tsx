import { motion } from 'framer-motion';
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, Type, Sticker, Square, ListChecks } from 'lucide-react';
import type { Editor } from '../useEditor';
import type { TextLayer, StickerLayer, ShapeLayer, ChecklistLayer } from '../types';

export function PropertiesPanel({ editor }: { editor: Editor }) {
  const selected = editor.layers.find((l) => l.id === editor.selectedId);

  if (!selected) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-damping-secondary/30 flex items-center justify-center mb-3">
          <Type size={24} className="text-damping-primary" />
        </div>
        <p className="text-sm text-gray-500">Pilih sebuah layer untuk mengedit propertinya</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto p-3 space-y-4">
      <div className="flex items-center gap-2 text-xs font-semibold text-[#3D2C5E]">
        {selected.type === 'text' && <Type size={14} />}
        {selected.type === 'sticker' && <Sticker size={14} />}
        {selected.type === 'shape' && <Square size={14} />}
        {selected.type === 'checklist' && <ListChecks size={14} />}
        <span className="capitalize">{selected.type}</span>
      </div>

      {/* Common: position, size, rotation, opacity */}
      <Section title="Posisi & Ukuran">
        <div className="grid grid-cols-2 gap-2">
          <NumberInput label="X" value={Math.round(selected.x)} onChange={(v) => editor.updateLayer(selected.id, { x: v })} />
          <NumberInput label="Y" value={Math.round(selected.y)} onChange={(v) => editor.updateLayer(selected.id, { y: v })} />
          <NumberInput label="W" value={Math.round(selected.width)} onChange={(v) => editor.updateLayer(selected.id, { width: Math.max(20, v) })} />
          <NumberInput label="H" value={Math.round(selected.height)} onChange={(v) => editor.updateLayer(selected.id, { height: Math.max(20, v) })} />
        </div>
        <SliderInput label="Rotasi" value={selected.rotation} min={-180} max={180} onChange={(v) => editor.updateLayer(selected.id, { rotation: v })} suffix="°" />
        <SliderInput label="Opacity" value={Math.round(selected.opacity * 100)} min={0} max={100} onChange={(v) => editor.updateLayer(selected.id, { opacity: v / 100 })} suffix="%" />
      </Section>

      {selected.type === 'text' && <TextProperties editor={editor} layer={selected as TextLayer} />}
      {selected.type === 'sticker' && <StickerProperties editor={editor} layer={selected as StickerLayer} />}
      {selected.type === 'shape' && <ShapeProperties editor={editor} layer={selected as ShapeLayer} />}
      {selected.type === 'checklist' && <ChecklistProperties editor={editor} layer={selected as ChecklistLayer} />}
    </div>
  );
}

function TextProperties({ editor, layer }: { editor: Editor; layer: TextLayer }) {
  return (
    <>
      <Section title="Teks">
        <textarea
          value={layer.text}
          onChange={(e) => editor.updateLayer(layer.id, { text: e.target.value })}
          rows={3}
          className="w-full px-3 py-2 rounded-xl bg-white/60 border border-white/80 text-sm outline-none focus:border-damping-primary resize-none"
        />
      </Section>

      <Section title="Font">
        <SliderInput label="Ukuran" value={layer.fontSize} min={8} max={72} onChange={(v) => editor.updateLayer(layer.id, { fontSize: v })} suffix="px" />
        <div className="flex items-center gap-2 mt-2">
          <button onClick={() => editor.updateLayer(layer.id, { fontWeight: layer.fontWeight >= 700 ? 400 : 700 })} className={`p-2 rounded-lg ${layer.fontWeight >= 700 ? 'bg-damping-primary text-white' : 'bg-white/60 text-gray-600'}`}>
            <Bold size={16} />
          </button>
          <button onClick={() => editor.updateLayer(layer.id, { italic: !layer.italic })} className={`p-2 rounded-lg ${layer.italic ? 'bg-damping-primary text-white' : 'bg-white/60 text-gray-600'}`}>
            <Italic size={16} />
          </button>
          <button onClick={() => editor.updateLayer(layer.id, { underline: !layer.underline })} className={`p-2 rounded-lg ${layer.underline ? 'bg-damping-primary text-white' : 'bg-white/60 text-gray-600'}`}>
            <Underline size={16} />
          </button>
          <div className="flex-1" />
          <button onClick={() => editor.updateLayer(layer.id, { align: 'left' })} className={`p-2 rounded-lg ${layer.align === 'left' ? 'bg-damping-primary text-white' : 'bg-white/60 text-gray-600'}`}>
            <AlignLeft size={16} />
          </button>
          <button onClick={() => editor.updateLayer(layer.id, { align: 'center' })} className={`p-2 rounded-lg ${layer.align === 'center' ? 'bg-damping-primary text-white' : 'bg-white/60 text-gray-600'}`}>
            <AlignCenter size={16} />
          </button>
          <button onClick={() => editor.updateLayer(layer.id, { align: 'right' })} className={`p-2 rounded-lg ${layer.align === 'right' ? 'bg-damping-primary text-white' : 'bg-white/60 text-gray-600'}`}>
            <AlignRight size={16} />
          </button>
        </div>
      </Section>

      <Section title="Warna & Efek">
        <ColorRow label="Warna" value={layer.color} onChange={(v) => editor.updateLayer(layer.id, { color: v })} />
        <ToggleRow label="Shadow" checked={layer.shadow} onChange={(v) => editor.updateLayer(layer.id, { shadow: v })} />
        {layer.shadow && <ColorRow label="Shadow" value={layer.shadowColor} onChange={(v) => editor.updateLayer(layer.id, { shadowColor: v })} />}
        <ToggleRow label="Glow" checked={layer.glow} onChange={(v) => editor.updateLayer(layer.id, { glow: v })} />
        {layer.glow && <ColorRow label="Glow" value={layer.glowColor} onChange={(v) => editor.updateLayer(layer.id, { glowColor: v })} />}
        <ToggleRow label="Outline" checked={layer.outline} onChange={(v) => editor.updateLayer(layer.id, { outline: v })} />
        {layer.outline && (
          <>
            <ColorRow label="Outline" value={layer.outlineColor} onChange={(v) => editor.updateLayer(layer.id, { outlineColor: v })} />
            <SliderInput label="Outline W" value={layer.outlineWidth} min={1} max={5} onChange={(v) => editor.updateLayer(layer.id, { outlineWidth: v })} suffix="px" />
          </>
        )}
        <ToggleRow label="BG Text" checked={layer.bgText} onChange={(v) => editor.updateLayer(layer.id, { bgText: v })} />
        {layer.bgText && <ColorRow label="BG" value={layer.bgTextColor} onChange={(v) => editor.updateLayer(layer.id, { bgTextColor: v })} />}
        <ToggleRow label="Gradient" checked={layer.gradient} onChange={(v) => editor.updateLayer(layer.id, { gradient: v })} />
        {layer.gradient && (
          <div className="grid grid-cols-2 gap-2">
            <ColorRow label="From" value={layer.gradientFrom} onChange={(v) => editor.updateLayer(layer.id, { gradientFrom: v })} />
            <ColorRow label="To" value={layer.gradientTo} onChange={(v) => editor.updateLayer(layer.id, { gradientTo: v })} />
          </div>
        )}
      </Section>

      <Section title="Spasi">
        <SliderInput label="Letter Spacing" value={layer.letterSpacing} min={-5} max={20} onChange={(v) => editor.updateLayer(layer.id, { letterSpacing: v })} suffix="px" />
        <SliderInput label="Line Height" value={Math.round(layer.lineHeight * 100)} min={80} max={250} onChange={(v) => editor.updateLayer(layer.id, { lineHeight: v / 100 })} suffix="%" />
      </Section>
    </>
  );
}

function StickerProperties({ layer }: { editor: Editor; layer: StickerLayer }) {
  return (
    <Section title="Sticker">
      <p className="text-xs text-gray-500 mb-2">Emoji: {layer.emoji}</p>
      <p className="text-xs text-gray-500">Ubah ukuran dari canvas dengan handle pojok kanan bawah</p>
    </Section>
  );
}

function ShapeProperties({ editor, layer }: { editor: Editor; layer: ShapeLayer }) {
  return (
    <Section title="Shape">
      <ColorRow label="Fill" value={layer.fill} onChange={(v) => editor.updateLayer(layer.id, { fill: v })} />
      {layer.shape !== 'circle' && layer.shape !== 'line' && (
        <SliderInput label="Radius" value={layer.radius} min={0} max={100} onChange={(v) => editor.updateLayer(layer.id, { radius: v })} suffix="px" />
      )}
    </Section>
  );
}

function ChecklistProperties({ editor, layer }: { editor: Editor; layer: ChecklistLayer }) {
  return (
    <>
      <Section title="Item">
        {layer.items.map((item) => (
          <div key={item.id} className="flex items-center gap-2 mb-2">
            <input
              type="text"
              value={item.text}
              onChange={(e) => {
                const items = layer.items.map((it) => it.id === item.id ? { ...it, text: e.target.value } : it);
                editor.updateLayer(layer.id, { items } as Partial<ChecklistLayer>);
              }}
              className="flex-1 px-2 py-1.5 rounded-lg bg-white/60 border border-white/80 text-xs outline-none"
            />
            <button
              onClick={() => {
                const items = layer.items.filter((it) => it.id !== item.id);
                editor.updateLayer(layer.id, { items, height: items.length * 36 + 20 } as Partial<ChecklistLayer>);
              }}
              className="p-1 text-red-400"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          onClick={() => {
            const items = [...layer.items, { id: `item-${Date.now()}`, text: 'Item Baru', checked: false }];
            editor.updateLayer(layer.id, { items, height: items.length * 36 + 20 } as Partial<ChecklistLayer>);
          }}
          className="w-full py-2 rounded-xl bg-damping-primary/10 text-damping-primary text-xs font-medium"
        >
          + Tambah Item
        </button>
      </Section>
      <Section title="Style">
        <SliderInput label="Font Size" value={layer.fontSize} min={10} max={28} onChange={(v) => editor.updateLayer(layer.id, { fontSize: v })} suffix="px" />
        <ColorRow label="Warna" value={layer.color} onChange={(v) => editor.updateLayer(layer.id, { color: v })} />
        <ColorRow label="Checkbox" value={layer.checkboxColor} onChange={(v) => editor.updateLayer(layer.id, { checkboxColor: v })} />
      </Section>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{title}</h4>
      {children}
    </div>
  );
}

function NumberInput({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <label className="text-[10px] text-gray-400">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full px-2 py-1.5 rounded-lg bg-white/60 border border-white/80 text-xs outline-none focus:border-damping-primary"
      />
    </div>
  );
}

function SliderInput({ label, value, min, max, onChange, suffix }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void; suffix?: string }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <label className="text-[10px] text-gray-500">{label}</label>
        <span className="text-[10px] text-gray-400">{value}{suffix}</span>
      </div>
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full" />
    </div>
  );
}

function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-[10px] text-gray-500 w-16">{label}</label>
      <input
        type="color"
        value={value.startsWith('#') ? value : '#FFFFFF'}
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-8 rounded-lg border border-white/80 cursor-pointer"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 px-2 py-1 rounded-lg bg-white/60 border border-white/80 text-[10px] outline-none"
      />
    </div>
  );
}

function ToggleRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <label className="text-[10px] text-gray-500">{label}</label>
      <button
        onClick={() => onChange(!checked)}
        className={`w-9 h-5 rounded-full transition-colors relative ${checked ? 'bg-damping-primary' : 'bg-gray-300'}`}
      >
        <motion.div
          layout
          className="absolute top-0.5 w-4 h-4 bg-white rounded-full"
          style={{ left: checked ? '18px' : '2px' }}
        />
      </button>
    </div>
  );
}
