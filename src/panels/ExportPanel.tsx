import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileImage, FileType, Loader2, Eye, X, Check } from 'lucide-react';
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
  const [previewing, setPreviewing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [generatingPreview, setGeneratingPreview] = useState(false);
  const previewRef = useRef<HTMLImageElement>(null);

  const generatePreview = async () => {
    if (!canvasRef.current) return;
    setGeneratingPreview(true);
    try {
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(canvasRef.current, {
        scale: 1.5,
        useCORS: true,
        backgroundColor: format === 'png-transparent' ? null : '#FFFFFF',
        logging: false,
        width: canvasRef.current.offsetWidth,
        height: canvasRef.current.offsetHeight,
      });
      setPreviewUrl(canvas.toDataURL(format === 'jpg-hd' || format === 'pdf-hd' ? 'image/jpeg' : 'image/png', 0.9));
      setPreviewing(true);
    } catch (e) {
      console.error(e);
    } finally {
      setGeneratingPreview(false);
    }
  };

  const handleExport = async () => {
    if (!canvasRef.current) return;
    setExporting(true);
    try {
      await exportCanvas(canvasRef.current, format, size, fileName, orientation);
    } catch (e) {
      console.error(e);
    } finally {
      setExporting(false);
      setPreviewing(false);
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
        onClick={generatePreview}
        disabled={generatingPreview}
        className="w-full py-3.5 rounded-2xl bg-white/80 border border-damping-primary/30 text-damping-primary font-semibold text-sm flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
      >
        {generatingPreview ? <Loader2 size={18} className="animate-spin" /> : <Eye size={18} />}
        {generatingPreview ? 'Membuat Preview...' : 'Preview Hasil'}
      </motion.button>

      <div className="text-[10px] text-gray-400 text-center">
        PNG/JPG: resolusi tinggi untuk wallpaper & cetak<br />
        PDF: ukuran A4 {orientation === 'portrait' ? 'Portrait' : 'Landscape'}
      </div>

      <AnimatePresence>
        {previewing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={() => setPreviewing(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
                <h3 className="text-sm font-bold text-[#3D2C5E]">Preview Hasil Download</h3>
                <button
                  onClick={() => setPreviewing(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 bg-gray-50 flex items-center justify-center min-h-[300px]">
                {previewUrl && (
                  <img
                    ref={previewRef}
                    src={previewUrl}
                    alt="Preview"
                    className="max-w-full max-h-[50vh] rounded-xl shadow-lg"
                  />
                )}
              </div>
              <div className="px-5 py-4 border-t border-gray-100 space-y-3">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Format: <strong className="text-[#3D2C5E]">{format.toUpperCase()}</strong></span>
                  <span>Ukuran: <strong className="text-[#3D2C5E]">{size === 'original' ? 'HD' : size.toUpperCase()}</strong></span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPreviewing(false)}
                    className="flex-1 py-3 rounded-2xl bg-gray-100 text-gray-600 font-medium text-sm hover:bg-gray-200 transition-colors"
                  >
                    Edit Lagi
                  </button>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleExport}
                    disabled={exporting}
                    className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-damping-primary to-[#FF8AC0] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg disabled:opacity-60"
                  >
                    {exporting ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                    {exporting ? 'Mengunduh...' : 'Unduh Sekarang'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
