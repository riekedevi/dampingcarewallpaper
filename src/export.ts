import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';

export type ExportFormat = 'png-hd' | 'png-transparent' | 'jpg-hd' | 'pdf-hd';
export type ExportSize = 'original' | '2k' | '4k';
export type PdfOrientation = 'portrait' | 'landscape';

const SCALE_MAP: Record<ExportSize, number> = {
  original: 2,
  '2k': 3,
  '4k': 5,
};

const sanitizeName = (name: string) => name.replace(/[^a-zA-Z0-9_-]/g, '_').replace(/_+/g, '_');

export async function exportCanvas(
  canvasEl: HTMLElement,
  format: ExportFormat,
  size: ExportSize,
  fileName: string,
  orientation: PdfOrientation = 'portrait'
): Promise<void> {
  const scale = SCALE_MAP[size];
  const isTransparent = format === 'png-transparent';
  const isJpg = format === 'jpg-hd';
  const isPdf = format === 'pdf-hd';

  const canvas = await html2canvas(canvasEl, {
    scale,
    useCORS: true,
    backgroundColor: isTransparent ? null : isJpg ? '#FFFFFF' : undefined,
    logging: false,
    width: canvasEl.offsetWidth,
    height: canvasEl.offsetHeight,
  });

  const safeName = sanitizeName(fileName) || 'Dampingcare_Wallpaper';

  if (isPdf) {
    const w = canvas.width;
    const h = canvas.height;
    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const isLandscape = orientation === 'landscape' || w > h;
    const pdf = new jsPDF({
      orientation: isLandscape ? 'landscape' : 'portrait',
      unit: 'mm',
      format: 'a4',
    });
    const pdfW = pdf.internal.pageSize.getWidth();
    const pdfH = pdf.internal.pageSize.getHeight();
    const ratio = Math.min(pdfW / w, pdfH / h);
    const imgW = w * ratio;
    const imgH = h * ratio;
    const x = (pdfW - imgW) / 2;
    const y = (pdfH - imgH) / 2;
    pdf.addImage(imgData, 'JPEG', x, y, imgW, imgH);
    pdf.save(`${safeName}.pdf`);
    return;
  }

  const mimeType = isJpg ? 'image/jpeg' : 'image/png';
  const ext = isJpg ? 'jpg' : 'png';
  const quality = isJpg ? 0.95 : undefined;

  canvas.toBlob((blob) => {
    if (blob) {
      saveAs(blob, `${safeName}_${size === 'original' ? 'HD' : size}.${ext}`);
    }
  }, mimeType, quality);
}
