import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileImage, FileType, Loader2 } from 'lucide-react';
import type { Editor } from '../useEditor';
import { exportCanvas, type ExportFormat, type ExportSize, type PdfOrientation } from '../export';

export function ExportPanel({ canvasRef, fileName, setFileName }: {
  editor: Editor;
  canvasRef: React.RefObject<HTMLDivElement>;
  fileName: string;
  setFileName: (s: string) => void;
}) {
  const [format, setFormat] = useState<ExportFormat>('png-hd');
  const [size, setSize] = useState<ExportSize>('2k');
  const [orientation, setOrientation] = useState<PdfOrientation>('portrait');
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    if (!canvasRef.current) return;
    setExporting(true);
    try {
      await exportCanvas(canvasRef.current, format, size, fileName, orientation);
    } catch (e) {
      console.error(e);
    } finally {
      setExporting(false);
    }
  };

  const formats: { id: ExportFormat; label: string; icon: React.ReactNode }[] = [
    { id: 'png-hd', label: 'PNG HD', icon: <FileImage size={18} /> },
    { id: 'png-transparent', label: 'PNG Transparan', icon: <FileImage size={18} /> },
    { id: 'jpg-hd', label: 'JPG HD', icon: <FileImage size={18} /> },
    { id: 'pdf-hd', label: 'PDF HD', icon: <FileType size={18} /> },
  ];

  const sizes: { id: ExportSize; label: string }[] = [
    { id: 'original', label: 'Original' },
    { id: '2k', label: '2K' },
    { id: '4k', label: '4K' },
  ];

  return (
    <div className="flex flex-col h-full overflow-y-auto p-4 space-y-5">
      <div>
        <h3 className="text-sm font-semibold text-[#3D2C5E] mb-3">Nama File</h3>
        <input
          type="text"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          placeholder="Wallpaper_Dampingcare_2026"
          className="w-full px-4 py-2.5 rounded-2xl bg-white/60 border border-white/80 text-sm outline-none focus:border-damping-primary"
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-[#3D2C5E] mb-3">Format</h3>
        <div className="grid grid-cols-2 gap-2">
          {formats.map((f) => (
            <button
              key={f.id}
              onClick={() => setFormat(f.id)}
              className={`flex items-center gap-2 px-3 py-3 rounded-2xl border text-xs font-medium transition-all ${format === f.id ? 'border-damping-primary bg-damping-primary/10 text-damping-primary' : 'border-white/80 bg-white/60 text-gray-600'}`}
            >
              {f.icon}
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-[#3D2C5E] mb-3">Ukuran</h3>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((s) => (
            <button
              key={s.id}
              onClick={() => setSize(s.id)}
              className={`px-3 py-2.5 rounded-2xl border text-xs font-medium transition-all ${size === s.id ? 'border-damping-primary bg-damping-primary/10 text-damping-primary' : 'border-white/80 bg-white/60 text-gray-600'}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {format === 'pdf-hd' && (
        <div>
          <h3 className="text-sm font-semibold text-[#3D2C5E] mb-3">Orientasi PDF</h3>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setOrientation('portrait')}
              className={`px-3 py-2.5 rounded-2xl border text-xs font-medium transition-all ${orientation === 'portrait' ? 'border-damping-primary bg-damping-primary/10 text-damping-primary' : 'border-white/80 bg-white/60 text-gray-600'}`}
            >
              A4 Portrait
            </button>
            <button
              onClick={() => setOrientation('landscape')}
              className={`px-3 py-2.5 rounded-2xl border text-xs font-medium transition-all ${orientation === 'landscape' ? 'border-damping-primary bg-damping-primary/10 text-damping-primary' : 'border-white/80 bg-white/60 text-gray-600'}`}
            >
              A4 Landscape
            </button>
          </div>
        </div>
      )}

      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={handleExport}
        disabled={exporting}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-damping-primary to-[#FF8AC0] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg disabled:opacity-60"
      >
        {exporting ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
        {exporting ? 'Mengekspor...' : 'Unduh Wallpaper'}
      </motion.button>

      <div className="text-[10px] text-gray-400 text-center">
        PNG/JPG: resolusi tinggi untuk wallpaper & cetak<br />
        PDF: ukuran A4 {orientation === 'portrait' ? 'Portrait' : 'Landscape'}
      </div>
    </div>
  );
}
