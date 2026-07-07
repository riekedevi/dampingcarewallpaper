import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutGrid, FileText, Image, Type, Sticker, Layers, Settings, Download,
  Undo2, Redo2, ZoomIn, ZoomOut, Magnet, Trash2, ListChecks, Square,
  X, Sparkles,
} from 'lucide-react';
import { useEditor } from './useEditor';
import { Canvas } from './Canvas';
import { TemplatePanel } from './panels/TemplatePanel';
import { BackgroundPanel } from './panels/BackgroundPanel';
import { FontPanel } from './panels/FontPanel';
import { StickerPanel } from './panels/StickerPanel';
import { LayerPanel } from './panels/LayerPanel';
import { PropertiesPanel } from './panels/PropertiesPanel';
import { ExportPanel } from './panels/ExportPanel';
import { FormPanel } from './panels/FormPanel';

type Tab = 'template' | 'form' | 'background' | 'font' | 'sticker' | 'layer' | 'properties' | 'export';

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'template', label: 'Template', icon: <LayoutGrid size={20} /> },
  { id: 'form', label: 'Form', icon: <FileText size={20} /> },
  { id: 'background', label: 'Background', icon: <Image size={20} /> },
  { id: 'font', label: 'Font', icon: <Type size={20} /> },
  { id: 'sticker', label: 'Sticker', icon: <Sticker size={20} /> },
  { id: 'layer', label: 'Layer', icon: <Layers size={20} /> },
  { id: 'properties', label: 'Edit', icon: <Settings size={20} /> },
  { id: 'export', label: 'Export', icon: <Download size={20} /> },
];

function App() {
  const editor = useEditor({ backgroundId: 'bg-grad-1', width: 360, height: 640 });
  const canvasRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<Tab>('template');
  const [panelOpen, setPanelOpen] = useState(true);
  const [fileName, setFileName] = useState('Wallpaper_Dampingcare_2026');
  const [showHome, setShowHome] = useState(true);

  const handleStart = () => {
    setShowHome(false);
    setPanelOpen(true);
  };

  if (showHome) {
    return <Home onStart={handleStart} />;
  }

  return (
    <div className="h-screen h-[100dvh] flex flex-col bg-damping-bg overflow-hidden">
      {/* Top Bar */}
      <header className="glass-strong safe-top px-3 py-2 flex items-center gap-2 border-b border-white/40 z-20">
        <img src="/assets/logo/cropped_circle_image_(1).webp" alt="Dampingcare" className="w-8 h-8 rounded-full flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <h1 className="text-sm font-bold text-[#3D2C5E] truncate">Dampingcare</h1>
          <p className="text-[10px] text-gray-500 truncate">Wallpaper Generator</p>
        </div>
        <div className="flex items-center gap-1">
          <IconBtn onClick={editor.undo} disabled={!editor.canUndo} title="Undo"><Undo2 size={18} /></IconBtn>
          <IconBtn onClick={editor.redo} disabled={!editor.canRedo} title="Redo"><Redo2 size={18} /></IconBtn>
          <IconBtn onClick={() => editor.setSnapEnabled(!editor.snapEnabled)} active={editor.snapEnabled} title="Snap"><Magnet size={18} /></IconBtn>
          <IconBtn onClick={() => editor.setZoom(Math.max(0.3, editor.zoom - 0.1))} title="Zoom Out"><ZoomOut size={18} /></IconBtn>
          <span className="text-[10px] text-gray-500 w-8 text-center">{Math.round(editor.zoom * 100)}%</span>
          <IconBtn onClick={() => editor.setZoom(Math.min(2, editor.zoom + 0.1))} title="Zoom In"><ZoomIn size={18} /></IconBtn>
        </div>
      </header>

      {/* Canvas Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Canvas editor={editor} canvasRef={canvasRef} />

        {/* Quick Add Bar */}
        <div className="glass-strong px-3 py-2 flex items-center gap-2 border-t border-white/40 overflow-x-auto no-scrollbar">
          <button onClick={() => editor.addTextLayer()} className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-damping-primary/10 text-damping-primary text-xs font-medium whitespace-nowrap">
            <Type size={14} /> Teks
          </button>
          <button onClick={() => editor.addChecklistLayer()} className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-damping-primary/10 text-damping-primary text-xs font-medium whitespace-nowrap">
            <ListChecks size={14} /> Checklist
          </button>
          <button onClick={() => editor.addShapeLayer('rect')} className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-damping-primary/10 text-damping-primary text-xs font-medium whitespace-nowrap">
            <Square size={14} /> Shape
          </button>
          <div className="flex-1" />
          <button onClick={() => editor.clearAll()} className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-red-50 text-red-400 text-xs font-medium whitespace-nowrap">
            <Trash2 size={14} /> Clear
          </button>
        </div>
      </div>

      {/* Bottom Tab Bar */}
      <nav className="glass-strong safe-bottom border-t border-white/40 flex items-center justify-around px-1 py-1 z-20">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setPanelOpen(true); }}
            className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-all ${activeTab === tab.id && panelOpen ? 'text-damping-primary' : 'text-gray-400'}`}
          >
            {tab.icon}
            <span className="text-[9px] font-medium">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Side Panel */}
      <AnimatePresence>
        {panelOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="absolute bottom-0 left-0 right-0 top-0 z-30 flex flex-col"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <div className="flex-1 bg-damping-bg/30" onClick={() => setPanelOpen(false)} />
            <div className="glass-strong rounded-t-3xl border-t border-white/60 shadow-2xl max-h-[75%] flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/40">
                <h2 className="text-sm font-bold text-[#3D2C5E]">
                  {TABS.find((t) => t.id === activeTab)?.label}
                </h2>
                <button onClick={() => setPanelOpen(false)} className="p-1.5 rounded-lg hover:bg-white/60 text-gray-500">
                  <X size={18} />
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                {activeTab === 'template' && <TemplatePanel editor={editor} onApplied={() => setActiveTab('form')} />}
                {activeTab === 'form' && <FormPanel editor={editor} />}
                {activeTab === 'background' && <BackgroundPanel editor={editor} />}
                {activeTab === 'font' && <FontPanel editor={editor} />}
                {activeTab === 'sticker' && <StickerPanel editor={editor} />}
                {activeTab === 'layer' && <LayerPanel editor={editor} />}
                {activeTab === 'properties' && <PropertiesPanel editor={editor} />}
                {activeTab === 'export' && <ExportPanel editor={editor} canvasRef={canvasRef} fileName={fileName} setFileName={setFileName} />}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function IconBtn({ children, onClick, disabled, active, title }: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
  title?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`p-1.5 rounded-lg transition-colors ${disabled ? 'text-gray-300' : active ? 'text-damping-primary bg-damping-primary/10' : 'text-gray-500 hover:bg-white/60'}`}
    >
      {children}
    </button>
  );
}

function Home({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen h-[100dvh] bg-damping-bg flex flex-col items-center justify-center p-6 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center max-w-md w-full"
      >
        <motion.img
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          src="/assets/logo/cropped_circle_image_(1).webp"
          alt="Dampingcare"
          className="w-24 h-24 rounded-full shadow-lg mb-6"
        />
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-2xl font-bold text-[#3D2C5E] mb-2"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Wallpaper Generator
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm text-gray-600 mb-8 leading-relaxed"
        >
          Buat wallpaper pengingat kesehatan yang cantik, praktis, dan personal.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-3 gap-3 mb-8 w-full"
        >
          {[
            { emoji: '💊', label: '100+ Template' },
            { emoji: '🎨', label: '100+ Background' },
            { emoji: '✨', label: '300+ Sticker' },
            { emoji: '🔤', label: '60+ Font' },
            { emoji: '📱', label: 'Export HD' },
            { emoji: '🩺', label: 'Healthcare' },
          ].map((f, i) => (
            <div key={i} className="glass rounded-2xl p-3 flex flex-col items-center gap-1">
              <span className="text-xl">{f.emoji}</span>
              <span className="text-[10px] font-medium text-[#3D2C5E]">{f.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="w-full max-w-xs py-4 rounded-2xl bg-gradient-to-r from-damping-primary to-[#FF8AC0] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-xl"
        >
          <Sparkles size={18} />
          Mulai Membuat Wallpaper
        </motion.button>

        <p className="text-[10px] text-gray-400 mt-6">
          Tidak perlu login · Semua proses di browser · PWA Ready
        </p>
      </motion.div>
    </div>
  );
}

export default App;
