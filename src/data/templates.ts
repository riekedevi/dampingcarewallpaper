import type { TemplateDef, Layer, TextLayer, StickerLayer, ChecklistLayer, ShapeLayer } from '../types';

let layerCounter = 0;
const lid = () => `l${++layerCounter}`;

const text = (partial: Partial<TextLayer> & { text: string; x: number; y: number }): Omit<TextLayer, 'id' | 'zIndex' | 'type'> & { type: 'text' } => ({
  type: 'text',
  text: partial.text,
  x: partial.x,
  y: partial.y,
  width: partial.width ?? 280,
  height: partial.height ?? 40,
  rotation: partial.rotation ?? 0,
  opacity: partial.opacity ?? 1,
  locked: false,
  hidden: false,
  fontFamily: partial.fontFamily ?? "'Poppins', sans-serif",
  fontSize: partial.fontSize ?? 18,
  fontWeight: partial.fontWeight ?? 600,
  italic: partial.italic ?? false,
  underline: partial.underline ?? false,
  color: partial.color ?? '#3D2C5E',
  align: partial.align ?? 'center',
  letterSpacing: partial.letterSpacing ?? 0,
  lineHeight: partial.lineHeight ?? 1.3,
  shadow: partial.shadow ?? false,
  shadowColor: partial.shadowColor ?? 'rgba(0,0,0,0.2)',
  glow: partial.glow ?? false,
  glowColor: partial.glowColor ?? 'rgba(251,94,168,0.5)',
  outline: partial.outline ?? false,
  outlineColor: partial.outlineColor ?? '#FFFFFF',
  outlineWidth: partial.outlineWidth ?? 2,
  bgText: partial.bgText ?? false,
  bgTextColor: partial.bgTextColor ?? 'rgba(255,255,255,0.7)',
  gradient: partial.gradient ?? false,
  gradientFrom: partial.gradientFrom ?? '#FB5EA8',
  gradientTo: partial.gradientTo ?? '#9B7BFF',
  curve: partial.curve ?? 0,
});

const sticker = (emoji: string, x: number, y: number, size = 48): Omit<StickerLayer, 'id' | 'zIndex' | 'type'> & { type: 'sticker' } => ({
  type: 'sticker',
  stickerId: `s-${emoji}`,
  emoji,
  x,
  y,
  width: size,
  height: size,
  rotation: 0,
  opacity: 1,
  locked: false,
  hidden: false,
});

const checklist = (items: string[], x: number, y: number): Omit<ChecklistLayer, 'id' | 'zIndex' | 'type'> & { type: 'checklist' } => ({
  type: 'checklist',
  items: items.map((t) => ({ id: lid(), text: t, checked: false })),
  x,
  y,
  width: 260,
  height: items.length * 36 + 20,
  rotation: 0,
  opacity: 1,
  locked: false,
  hidden: false,
  fontFamily: "'Quicksand', sans-serif",
  fontSize: 16,
  color: '#3D2C5E',
  checkboxColor: '#FB5EA8',
});

const shape = (s: 'rect' | 'circle' | 'line', x: number, y: number, w: number, h: number, fill: string, radius = 16): Omit<ShapeLayer, 'id' | 'zIndex' | 'type'> & { type: 'shape' } => ({
  type: 'shape',
  shape: s,
  x, y, width: w, height: h,
  rotation: 0, opacity: 1, locked: false, hidden: false,
  fill, radius,
});

const W = 360;
const H = 640;

const buildLayers = (layers: Array<Omit<Layer, 'id' | 'zIndex'> & { type: any }>): Omit<Layer, 'id' | 'zIndex'>[] => {
  return layers.map((l, i) => ({ ...l, id: lid(), zIndex: i } as any));
};

// Helper to create many template variants
const makeTemplates = (): TemplateDef[] => {
  const templates: TemplateDef[] = [];

  // ===== OBAT (Pengingat Minum Obat) =====
  templates.push({
    id: 'tpl-obat-1', name: 'Saatnya Minum Obat', category: 'obat', emoji: '💊',
    description: 'Pengingat minum obat dengan jadwal Pagi, Siang, Sore, Malam',
    backgroundId: 'bg-pink-1', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.6)', 24),
      sticker('💊', 150, 100, 56),
      text({ text: 'Saatnya Minum Obat', x: 40, y: 180, fontSize: 22, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: 'Paracetamol 500mg', x: 40, y: 220, fontSize: 16, fontWeight: 500 }),
      text({ text: '2 tablet · Sesudah makan', x: 40, y: 250, fontSize: 14, fontWeight: 400, color: '#7A6B8E' }),
      text({ text: '☀️ Pagi    07:00', x: 40, y: 300, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '🌤 Siang   13:00', x: 40, y: 340, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '🌇 Sore    18:00', x: 40, y: 380, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '🌙 Malam   21:00', x: 40, y: 420, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '💊 Antibiotik · Obat Rutin', x: 40, y: 480, fontSize: 14, fontWeight: 500, color: '#FB5EA8' }),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, fontWeight: 400, color: '#9B7BFF' }),
    ]),
    formFields: [
      { key: 'title', label: 'Judul', type: 'text', placeholder: 'Saatnya Minum Obat', layerIndex: 2 },
      { key: 'medicine', label: 'Nama Obat & Dosis', type: 'text', placeholder: 'Paracetamol 500mg', layerIndex: 3 },
      { key: 'info', label: 'Jumlah & Aturan', type: 'text', placeholder: '2 tablet · Sesudah makan', layerIndex: 4 },
      { key: 'pagi', label: 'Jam Pagi', type: 'time', layerIndex: 5, prefix: '☀️ Pagi    ' },
      { key: 'siang', label: 'Jam Siang', type: 'time', layerIndex: 6, prefix: '🌤 Siang   ' },
      { key: 'sore', label: 'Jam Sore', type: 'time', layerIndex: 7, prefix: '🌇 Sore    ' },
      { key: 'malam', label: 'Jam Malam', type: 'time', layerIndex: 8, prefix: '🌙 Malam   ' },
      { key: 'catatan', label: 'Catatan Obat', type: 'text', placeholder: 'Antibiotik · Obat Rutin', layerIndex: 9 },
    ],
  });

  templates.push({
    id: 'tpl-obat-2', name: 'Pengingat Obat Pagi', category: 'obat', emoji: '💊',
    description: 'Pengingat obat pagi hari',
    backgroundId: 'bg-grad-1', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 440, 'rgba(255,255,255,0.65)', 24),
      sticker('☀️', 150, 120, 56),
      text({ text: 'Jangan Lupa Minum Obat!', x: 40, y: 200, fontSize: 20, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: 'Vitamin C 1000mg', x: 40, y: 250, fontSize: 16, fontWeight: 600 }),
      text({ text: '1 tablet · Sesudah sarapan', x: 40, y: 280, fontSize: 14, color: '#7A6B8E' }),
      text({ text: '⏰ 07:30 Pagi', x: 40, y: 340, fontSize: 18, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: 'Dampingcare', x: 40, y: 500, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  templates.push({
    id: 'tpl-obat-3', name: 'Jadwal Obat Harian', category: 'obat', emoji: '💊',
    description: 'Jadwal obat harian lengkap',
    backgroundId: 'bg-lav-1', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.6)', 24),
      sticker('💊', 150, 100, 50),
      text({ text: 'Jadwal Obat Harian', x: 40, y: 170, fontSize: 20, fontWeight: 700, color: '#9B7BFF' }),
      text({ text: 'Amoxicillin 500mg', x: 40, y: 210, fontSize: 15, fontWeight: 600 }),
      text({ text: '3x sehari · Sesudah makan', x: 40, y: 235, fontSize: 13, color: '#7A6B8E' }),
      text({ text: '☐ Pagi   08:00', x: 40, y: 290, fontSize: 16, align: 'left' }),
      text({ text: '☐ Siang  14:00', x: 40, y: 330, fontSize: 16, align: 'left' }),
      text({ text: '☐ Malam  20:00', x: 40, y: 370, fontSize: 16, align: 'left' }),
      text({ text: 'Antibiotik · 7 hari', x: 40, y: 430, fontSize: 14, color: '#FB5EA8' }),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  templates.push({
    id: 'tpl-obat-4', name: 'Obat Rutin', category: 'obat', emoji: '💊',
    description: 'Pengingat obat rutin harian',
    backgroundId: 'bg-cream-1', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 420, 'rgba(255,255,255,0.7)', 24),
      sticker('💊', 150, 120, 50),
      text({ text: 'Obat Rutin', x: 40, y: 190, fontSize: 22, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: 'Metformin 500mg', x: 40, y: 240, fontSize: 16, fontWeight: 600 }),
      text({ text: '2x sehari · Saat makan', x: 40, y: 270, fontSize: 14, color: '#7A6B8E' }),
      text({ text: '🌅 Pagi  07:00', x: 40, y: 320, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '🌙 Malam 19:00', x: 40, y: 360, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 480, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  templates.push({
    id: 'tpl-obat-5', name: 'Insulin Reminder', category: 'obat', emoji: '💉',
    description: 'Pengingat insulin',
    backgroundId: 'bg-blue-1', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 420, 'rgba(255,255,255,0.65)', 24),
      sticker('💉', 150, 120, 50),
      text({ text: 'Waktunya Insulin', x: 40, y: 190, fontSize: 20, fontWeight: 700, color: '#5EAFFB' }),
      text({ text: 'Insulin 10 unit', x: 40, y: 240, fontSize: 16, fontWeight: 600 }),
      text({ text: 'Subcutan · Sebelum makan', x: 40, y: 270, fontSize: 14, color: '#7A6B8E' }),
      text({ text: '⏰ 06:45', x: 40, y: 320, fontSize: 18, fontWeight: 700, color: '#5EAFFB' }),
      text({ text: 'Dampingcare', x: 40, y: 480, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // ===== KONTROL (Jadwal Kontrol Dokter) =====
  templates.push({
    id: 'tpl-kontrol-1', name: 'Jadwal Kontrol Dokter', category: 'kontrol', emoji: '🩺',
    description: 'Jadwal kontrol dokter lengkap',
    backgroundId: 'bg-lav-2', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('🩺', 150, 100, 56),
      text({ text: 'Jadwal Kontrol', x: 40, y: 180, fontSize: 22, fontWeight: 700, color: '#9B7BFF' }),
      text({ text: 'Dr. Andi Wijaya, SpPD', x: 40, y: 220, fontSize: 16, fontWeight: 600 }),
      text({ text: 'RS Harapan Sehat', x: 40, y: 250, fontSize: 14, color: '#7A6B8E' }),
      text({ text: 'Poliklinik Penyakit Dalam', x: 40, y: 275, fontSize: 14, color: '#7A6B8E' }),
      text({ text: '📅 Selasa, 15 Juli 2026', x: 40, y: 320, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '⏰ 09:30 WIB', x: 40, y: 355, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '🎫 Nomor Antrian: B-024', x: 40, y: 390, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '📍 Lantai 3, Ruang 305', x: 40, y: 425, fontSize: 14, align: 'left' }),
      text({ text: 'Bawa kartu & hasil lab', x: 40, y: 470, fontSize: 13, color: '#FB5EA8' }),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
    formFields: [
      { key: 'title', label: 'Judul', type: 'text', placeholder: 'Jadwal Kontrol', layerIndex: 2 },
      { key: 'doctor', label: 'Nama Dokter', type: 'text', placeholder: 'Dr. Andi Wijaya, SpPD', layerIndex: 3 },
      { key: 'hospital', label: 'Rumah Sakit', type: 'text', placeholder: 'RS Harapan Sehat', layerIndex: 4 },
      { key: 'poly', label: 'Poliklinik', type: 'text', placeholder: 'Poliklinik Penyakit Dalam', layerIndex: 5 },
      { key: 'date', label: 'Tanggal', type: 'text', placeholder: 'Selasa, 15 Juli 2026', layerIndex: 6, prefix: '📅 ' },
      { key: 'time', label: 'Jam', type: 'time', layerIndex: 7, prefix: '⏰ ', suffix: ' WIB' },
      { key: 'queue', label: 'Nomor Antrian', type: 'text', placeholder: 'B-024', layerIndex: 8, prefix: '🎫 Nomor Antrian: ' },
      { key: 'location', label: 'Lokasi', type: 'text', placeholder: 'Lantai 3, Ruang 305', layerIndex: 9, prefix: '📍 ' },
      { key: 'note', label: 'Catatan', type: 'text', placeholder: 'Bawa kartu & hasil lab', layerIndex: 10 },
    ],
  });

  templates.push({
    id: 'tpl-kontrol-2', name: 'Kontrol Jantung', category: 'kontrol', emoji: '❤️',
    description: 'Jadwal kontrol jantung',
    backgroundId: 'bg-pink-2', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 440, 'rgba(255,255,255,0.65)', 24),
      sticker('❤️', 150, 120, 56),
      text({ text: 'Kontrol Jantung', x: 40, y: 200, fontSize: 20, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: 'Dr. Sari, SpJP', x: 40, y: 250, fontSize: 16, fontWeight: 600 }),
      text({ text: 'RS Jantung Harapan', x: 40, y: 280, fontSize: 14, color: '#7A6B8E' }),
      text({ text: '📅 Jumat, 18 Juli 2026', x: 40, y: 330, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '⏰ 10:00 WIB', x: 40, y: 365, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 500, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  templates.push({
    id: 'tpl-kontrol-3', name: 'Kontrol Anak', category: 'kontrol', emoji: '👶',
    description: 'Jadwal kontrol anak',
    backgroundId: 'bg-blue-2', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 440, 'rgba(255,255,255,0.65)', 24),
      sticker('👶', 150, 120, 50),
      text({ text: 'Kontrol Anak', x: 40, y: 200, fontSize: 20, fontWeight: 700, color: '#5EAFFB' }),
      text({ text: 'Dr. Rina, SpA', x: 40, y: 250, fontSize: 16, fontWeight: 600 }),
      text({ text: 'RS Ibu & Anak', x: 40, y: 280, fontSize: 14, color: '#7A6B8E' }),
      text({ text: '📅 Sabtu, 20 Juli 2026', x: 40, y: 330, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '⏰ 11:00 WIB', x: 40, y: 365, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 500, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // ===== RAWAT JALAN =====
  templates.push({
    id: 'tpl-rawat-1', name: 'Rawat Jalan', category: 'rawat-jalan', emoji: '🏥',
    description: 'Jadwal rawat jalan',
    backgroundId: 'bg-blue-3', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('🏥', 150, 100, 56),
      text({ text: 'Rawat Jalan', x: 40, y: 180, fontSize: 22, fontWeight: 700, color: '#5EAFFB' }),
      text({ text: 'RS Sehat Sentosa', x: 40, y: 220, fontSize: 16, fontWeight: 600 }),
      text({ text: 'Poliklinik Umum', x: 40, y: 250, fontSize: 14, color: '#7A6B8E' }),
      text({ text: '📅 Rabu, 16 Juli 2026', x: 40, y: 300, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '⏰ 08:00 - 12:00', x: 40, y: 335, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '📍 Lantai 2, Poli Umum', x: 40, y: 370, fontSize: 14, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  templates.push({
    id: 'tpl-rawat-2', name: 'Rawat Jalan Bedah', category: 'rawat-jalan', emoji: '🏥',
    description: 'Jadwal rawat jalan bedah',
    backgroundId: 'bg-mesh-1', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 440, 'rgba(255,255,255,0.65)', 24),
      sticker('🏥', 150, 120, 50),
      text({ text: 'Rawat Jalan Bedah', x: 40, y: 200, fontSize: 20, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: 'Dr. Budi, SpB', x: 40, y: 250, fontSize: 16, fontWeight: 600 }),
      text({ text: 'RS Umum Daerah', x: 40, y: 280, fontSize: 14, color: '#7A6B8E' }),
      text({ text: '📅 Kamis, 17 Juli 2026', x: 40, y: 330, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '⏰ 13:00 WIB', x: 40, y: 365, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 500, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // ===== MCU =====
  templates.push({
    id: 'tpl-mcu-1', name: 'Medical Check Up', category: 'mcu', emoji: '🧪',
    description: 'Jadwal medical check up',
    backgroundId: 'bg-pur-1', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('🧪', 150, 100, 56),
      text({ text: 'Medical Check Up', x: 40, y: 180, fontSize: 20, fontWeight: 700, color: '#9B7BFF' }),
      text({ text: 'RS Sehat Lab', x: 40, y: 220, fontSize: 16, fontWeight: 600 }),
      text({ text: '📅 Senin, 14 Juli 2026', x: 40, y: 270, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '⏰ 07:00 WIB', x: 40, y: 305, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '📍 Lantai 1, Lab MCU', x: 40, y: 340, fontSize: 14, align: 'left' }),
      text({ text: '⚠️ Puasa 10 jam', x: 40, y: 390, fontSize: 15, fontWeight: 600, color: '#FB5EA8', align: 'left' }),
      text({ text: 'Bawa: KTP, BPJS, kartu', x: 40, y: 430, fontSize: 13, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
    formFields: [
      { key: 'title', label: 'Judul', type: 'text', placeholder: 'Medical Check Up', layerIndex: 2 },
      { key: 'location', label: 'Lokasi', type: 'text', placeholder: 'RS Sehat Lab', layerIndex: 3 },
      { key: 'date', label: 'Tanggal', type: 'text', placeholder: 'Senin, 14 Juli 2026', layerIndex: 4, prefix: '📅 ' },
      { key: 'time', label: 'Jam', type: 'time', layerIndex: 5, prefix: '⏰ ', suffix: ' WIB' },
      { key: 'room', label: 'Ruang', type: 'text', placeholder: 'Lantai 1, Lab MCU', layerIndex: 6, prefix: '📍 ' },
      { key: 'fast', label: 'Puasa', type: 'text', placeholder: 'Puasa 10 jam', layerIndex: 7, prefix: '⚠️ ' },
      { key: 'bring', label: 'Bawa Dokumen', type: 'text', placeholder: 'KTP, BPJS, kartu', layerIndex: 8, prefix: 'Bawa: ' },
    ],
  });

  templates.push({
    id: 'tpl-mcu-2', name: 'MCU Tahunan', category: 'mcu', emoji: '🧪',
    description: 'MCU tahunan',
    backgroundId: 'bg-grad-2', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 440, 'rgba(255,255,255,0.65)', 24),
      sticker('🧪', 150, 120, 50),
      text({ text: 'MCU Tahunan', x: 40, y: 200, fontSize: 20, fontWeight: 700, color: '#9B7BFF' }),
      text({ text: 'Prodia Lab', x: 40, y: 250, fontSize: 16, fontWeight: 600 }),
      text({ text: '📅 14 Juli 2026', x: 40, y: 300, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '⏰ 07:00 WIB', x: 40, y: 335, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: 'Puasa 8-10 jam', x: 40, y: 380, fontSize: 14, color: '#FB5EA8' }),
      text({ text: 'Dampingcare', x: 40, y: 500, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // ===== SUNTIK =====
  templates.push({
    id: 'tpl-suntik-1', name: 'Jadwal Suntik', category: 'suntik', emoji: '💉',
    description: 'Jadwal suntik',
    backgroundId: 'bg-cream-2', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 440, 'rgba(255,255,255,0.7)', 24),
      sticker('💉', 150, 120, 56),
      text({ text: 'Jadwal Suntik', x: 40, y: 200, fontSize: 20, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: 'Vaksin Influenza', x: 40, y: 250, fontSize: 16, fontWeight: 600 }),
      text({ text: '📅 22 Juli 2026', x: 40, y: 300, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '⏰ 09:00 WIB', x: 40, y: 335, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '📍 Klinik Sehat', x: 40, y: 370, fontSize: 14, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 500, fontSize: 12, color: '#9B7BFF' }),
    ]),
    formFields: [
      { key: 'title', label: 'Judul', type: 'text', placeholder: 'Jadwal Suntik', layerIndex: 2 },
      { key: 'type', label: 'Jenis Suntikan', type: 'text', placeholder: 'Vaksin Influenza', layerIndex: 3 },
      { key: 'date', label: 'Tanggal', type: 'text', placeholder: '22 Juli 2026', layerIndex: 4, prefix: '📅 ' },
      { key: 'time', label: 'Jam', type: 'time', layerIndex: 5, prefix: '⏰ ', suffix: ' WIB' },
      { key: 'location', label: 'Lokasi', type: 'text', placeholder: 'Klinik Sehat', layerIndex: 6, prefix: '📍 ' },
    ],
  });

  templates.push({
    id: 'tpl-suntik-2', name: 'Suntik Vaksin Bayi', category: 'suntik', emoji: '💉',
    description: 'Jadwal vaksin bayi',
    backgroundId: 'bg-blue-4', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 440, 'rgba(255,255,255,0.65)', 24),
      sticker('👶', 150, 120, 50),
      text({ text: 'Vaksin Bayi', x: 40, y: 200, fontSize: 20, fontWeight: 700, color: '#5EAFFB' }),
      text({ text: 'Vaksin BCG', x: 40, y: 250, fontSize: 16, fontWeight: 600 }),
      text({ text: '📅 25 Juli 2026', x: 40, y: 300, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '⏰ 10:00 WIB', x: 40, y: 335, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '📍 Posyandu Melati', x: 40, y: 370, fontSize: 14, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 500, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // ===== FISIOTERAPI =====
  templates.push({
    id: 'tpl-fisio-1', name: 'Jadwal Fisioterapi', category: 'fisio', emoji: '🦴',
    description: 'Jadwal fisioterapi',
    backgroundId: 'bg-lav-3', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 440, 'rgba(255,255,255,0.65)', 24),
      sticker('🦴', 150, 120, 56),
      text({ text: 'Fisioterapi', x: 40, y: 200, fontSize: 20, fontWeight: 700, color: '#9B7BFF' }),
      text({ text: 'Klinik Rehabilitasi', x: 40, y: 250, fontSize: 16, fontWeight: 600 }),
      text({ text: '📅 Selasa & Kamis', x: 40, y: 300, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '⏰ 15:00 - 16:00', x: 40, y: 335, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '📍 Lantai 2, Ruang Fisio', x: 40, y: 370, fontSize: 14, align: 'left' }),
      text({ text: 'Durasi: 60 menit', x: 40, y: 410, fontSize: 14, color: '#FB5EA8' }),
      text({ text: 'Dampingcare', x: 40, y: 500, fontSize: 12, color: '#9B7BFF' }),
    ]),
    formFields: [
      { key: 'title', label: 'Judul', type: 'text', placeholder: 'Fisioterapi', layerIndex: 2 },
      { key: 'location', label: 'Lokasi', type: 'text', placeholder: 'Klinik Rehabilitasi', layerIndex: 3 },
      { key: 'days', label: 'Hari', type: 'text', placeholder: 'Selasa & Kamis', layerIndex: 4, prefix: '📅 ' },
      { key: 'time', label: 'Jam', type: 'text', placeholder: '15:00 - 16:00', layerIndex: 5, prefix: '⏰ ' },
      { key: 'room', label: 'Ruang', type: 'text', placeholder: 'Lantai 2, Ruang Fisio', layerIndex: 6, prefix: '📍 ' },
      { key: 'duration', label: 'Durasi', type: 'text', placeholder: '60 menit', layerIndex: 7, prefix: 'Durasi: ' },
    ],
  });

  // ===== TEKANAN DARAH =====
  templates.push({
    id: 'tpl-tek-1', name: 'Tekanan Darah', category: 'tekanan', emoji: '❤️',
    description: 'Catatan tekanan darah harian',
    backgroundId: 'bg-pink-3', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('❤️', 150, 100, 56),
      text({ text: 'Tekanan Darah', x: 40, y: 180, fontSize: 22, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: 'Target: 120/80 mmHg', x: 40, y: 220, fontSize: 14, fontWeight: 500, color: '#7A6B8E' }),
      text({ text: '🌅 Pagi', x: 40, y: 270, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '___ / ___ mmHg', x: 40, y: 300, fontSize: 18, fontWeight: 700, align: 'left', color: '#FB5EA8' }),
      text({ text: '🌙 Malam', x: 40, y: 350, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '___ / ___ mmHg', x: 40, y: 380, fontSize: 18, fontWeight: 700, align: 'left', color: '#FB5EA8' }),
      text({ text: 'Catatan: ___________', x: 40, y: 440, fontSize: 14, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
    formFields: [
      { key: 'title', label: 'Judul', type: 'text', placeholder: 'Tekanan Darah', layerIndex: 2 },
      { key: 'target', label: 'Target', type: 'text', placeholder: '120/80 mmHg', layerIndex: 3, prefix: 'Target: ' },
      { key: 'pagiVal', label: 'Tekanan Pagi', type: 'text', placeholder: '___ / ___ mmHg', layerIndex: 5 },
      { key: 'malamVal', label: 'Tekanan Malam', type: 'text', placeholder: '___ / ___ mmHg', layerIndex: 7 },
      { key: 'note', label: 'Catatan', type: 'text', placeholder: '___________', layerIndex: 8, prefix: 'Catatan: ' },
    ],
  });

  // ===== GULA DARAH =====
  templates.push({
    id: 'tpl-gula-1', name: 'Gula Darah', category: 'gula', emoji: '🩸',
    description: 'Catatan gula darah',
    backgroundId: 'bg-pink-4', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('🩸', 150, 100, 56),
      text({ text: 'Gula Darah', x: 40, y: 180, fontSize: 22, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: 'Sebelum Sarapan', x: 40, y: 230, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '___ mg/dL', x: 40, y: 260, fontSize: 18, fontWeight: 700, align: 'left', color: '#FB5EA8' }),
      text({ text: 'Sesudah Sarapan', x: 40, y: 310, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '___ mg/dL', x: 40, y: 340, fontSize: 18, fontWeight: 700, align: 'left', color: '#FB5EA8' }),
      text({ text: 'Sebelum Tidur', x: 40, y: 390, fontSize: 15, fontWeight: 600, align: 'left' }),
      text({ text: '___ mg/dL', x: 40, y: 420, fontSize: 18, fontWeight: 700, align: 'left', color: '#FB5EA8' }),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
    formFields: [
      { key: 'title', label: 'Judul', type: 'text', placeholder: 'Gula Darah', layerIndex: 2 },
      { key: 'before', label: 'Sebelum Sarapan', type: 'text', placeholder: '___ mg/dL', layerIndex: 4 },
      { key: 'after', label: 'Sesudah Sarapan', type: 'text', placeholder: '___ mg/dL', layerIndex: 6 },
      { key: 'night', label: 'Sebelum Tidur', type: 'text', placeholder: '___ mg/dL', layerIndex: 8 },
    ],
  });

  // ===== AIR (Minum Air) =====
  templates.push({
    id: 'tpl-air-1', name: 'Target Minum Air', category: 'air', emoji: '💧',
    description: 'Target minum 8 gelas air',
    backgroundId: 'bg-blue-1', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('💧', 150, 100, 56),
      text({ text: 'Target Minum Air', x: 40, y: 180, fontSize: 22, fontWeight: 700, color: '#5EAFFB' }),
      text({ text: '8 Gelas per Hari', x: 40, y: 220, fontSize: 16, fontWeight: 600 }),
      text({ text: '💧 💧 💧 💧', x: 40, y: 270, fontSize: 28, align: 'center' }),
      text({ text: '💧 💧 💧 💧', x: 40, y: 320, fontSize: 28, align: 'center' }),
      text({ text: 'Progress: 0 / 8', x: 40, y: 390, fontSize: 18, fontWeight: 700, color: '#5EAFFB' }),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
    formFields: [
      { key: 'title', label: 'Judul', type: 'text', placeholder: 'Target Minum Air', layerIndex: 2 },
      { key: 'target', label: 'Target', type: 'text', placeholder: '8 Gelas per Hari', layerIndex: 3 },
      { key: 'progress', label: 'Progress', type: 'text', placeholder: '0 / 8', layerIndex: 6, prefix: 'Progress: ' },
    ],
  });

  templates.push({
    id: 'tpl-air-2', name: 'Hydration Tracker', category: 'air', emoji: '💧',
    description: 'Tracker hidrasi harian',
    backgroundId: 'bg-cloud-1', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 440, 'rgba(255,255,255,0.65)', 24),
      sticker('💧', 150, 120, 50),
      text({ text: 'Hydration Tracker', x: 40, y: 200, fontSize: 20, fontWeight: 700, color: '#5EAFFB' }),
      text({ text: 'Target: 2000 ml', x: 40, y: 250, fontSize: 16, fontWeight: 600 }),
      text({ text: '☐ ☐ ☐ ☐ ☐', x: 40, y: 300, fontSize: 24, align: 'center' }),
      text({ text: '☐ ☐ ☐ ☐ ☐', x: 40, y: 340, fontSize: 24, align: 'center' }),
      text({ text: 'Dampingcare', x: 40, y: 500, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // ===== MAKAN =====
  templates.push({
    id: 'tpl-makan-1', name: 'Jadwal Makan', category: 'makan', emoji: '🍽',
    description: 'Jadwal makan harian',
    backgroundId: 'bg-cream-3', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.7)', 24),
      sticker('🍽', 150, 100, 56),
      text({ text: 'Jadwal Makan', x: 40, y: 180, fontSize: 22, fontWeight: 700, color: '#FFB84D' }),
      text({ text: '🌅 Sarapan  07:00', x: 40, y: 230, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '🍪 Snack    10:00', x: 40, y: 270, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '☀️ Makan Siang 12:30', x: 40, y: 310, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '🍪 Snack    15:30', x: 40, y: 350, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '🌙 Makan Malam 19:00', x: 40, y: 390, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
    formFields: [
      { key: 'title', label: 'Judul', type: 'text', placeholder: 'Jadwal Makan', layerIndex: 2 },
      { key: 'sarapan', label: 'Sarapan', type: 'text', placeholder: 'Sarapan  07:00', layerIndex: 3, prefix: '🌅 ' },
      { key: 'snack1', label: 'Snack Pagi', type: 'text', placeholder: 'Snack    10:00', layerIndex: 4, prefix: '🍪 ' },
      { key: 'siang', label: 'Makan Siang', type: 'text', placeholder: 'Makan Siang 12:30', layerIndex: 5, prefix: '☀️ ' },
      { key: 'snack2', label: 'Snack Sore', type: 'text', placeholder: 'Snack    15:30', layerIndex: 6, prefix: '🍪 ' },
      { key: 'malam', label: 'Makan Malam', type: 'text', placeholder: 'Makan Malam 19:00', layerIndex: 7, prefix: '🌙 ' },
    ],
  });

  // ===== TIDUR =====
  templates.push({
    id: 'tpl-tidur-1', name: 'Jadwal Tidur', category: 'tidur', emoji: '😴',
    description: 'Jadwal tidur ideal',
    backgroundId: 'bg-lav-4', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 440, 'rgba(255,255,255,0.65)', 24),
      sticker('😴', 150, 120, 56),
      text({ text: 'Jadwal Tidur', x: 40, y: 200, fontSize: 20, fontWeight: 700, color: '#9B7BFF' }),
      text({ text: '🌙 Tidur: 22:00', x: 40, y: 250, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '⏰ Bangun: 06:00', x: 40, y: 290, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: 'Target: 8 jam', x: 40, y: 340, fontSize: 18, fontWeight: 700, color: '#9B7BFF' }),
      text({ text: 'Dampingcare', x: 40, y: 500, fontSize: 12, color: '#9B7BFF' }),
    ]),
    formFields: [
      { key: 'title', label: 'Judul', type: 'text', placeholder: 'Jadwal Tidur', layerIndex: 2 },
      { key: 'tidur', label: 'Jam Tidur', type: 'time', layerIndex: 3, prefix: '🌙 Tidur: ' },
      { key: 'bangun', label: 'Jam Bangun', type: 'time', layerIndex: 4, prefix: '⏰ Bangun: ' },
      { key: 'target', label: 'Target', type: 'text', placeholder: '8 jam', layerIndex: 5, prefix: 'Target: ' },
    ],
  });

  // ===== LANSIA =====
  templates.push({
    id: 'tpl-lansia-1', name: 'Checklist Lansia', category: 'lansia', emoji: '👵',
    description: 'Checklist harian untuk lansia',
    backgroundId: 'bg-pink-5', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('👵', 150, 100, 56),
      text({ text: 'Checklist Lansia', x: 40, y: 180, fontSize: 22, fontWeight: 700, color: '#FB5EA8' }),
      checklist(['Minum Obat', 'Sarapan', 'Minum Air', 'Jalan Pagi', 'Vitamin', 'Tidur Siang'], 40, 230),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
    formFields: [
      { key: 'title', label: 'Judul', type: 'text', placeholder: 'Checklist Lansia', layerIndex: 2 },
    ],
  });

  // ===== ANAK =====
  templates.push({
    id: 'tpl-anak-1', name: 'Jadwal Bayi', category: 'anak', emoji: '👶',
    description: 'Jadwal harian bayi',
    backgroundId: 'bg-blue-5', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('👶', 150, 100, 56),
      text({ text: 'Jadwal Bayi', x: 40, y: 180, fontSize: 22, fontWeight: 700, color: '#5EAFFB' }),
      text({ text: '🍼 Susu 06:00', x: 40, y: 230, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '🥣 MPASI 10:00', x: 40, y: 270, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '💊 Vitamin 12:00', x: 40, y: 310, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '😴 Tidur 13:00', x: 40, y: 350, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '🩺 Kontrol 15:00', x: 40, y: 390, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: '💉 Imunisasi 16:00', x: 40, y: 430, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
    formFields: [
      { key: 'title', label: 'Judul', type: 'text', placeholder: 'Jadwal Bayi', layerIndex: 2 },
      { key: 'susu', label: 'Jadwal Susu', type: 'text', placeholder: 'Susu 06:00', layerIndex: 3, prefix: '🍼 ' },
      { key: 'mpasi', label: 'MPASI', type: 'text', placeholder: 'MPASI 10:00', layerIndex: 4, prefix: '🥣 ' },
      { key: 'vitamin', label: 'Vitamin', type: 'text', placeholder: 'Vitamin 12:00', layerIndex: 5, prefix: '💊 ' },
      { key: 'tidur', label: 'Tidur', type: 'text', placeholder: 'Tidur 13:00', layerIndex: 6, prefix: '😴 ' },
      { key: 'kontrol', label: 'Kontrol', type: 'text', placeholder: 'Kontrol 15:00', layerIndex: 7, prefix: '🩺 ' },
      { key: 'imun', label: 'Imunisasi', type: 'text', placeholder: 'Imunisasi 16:00', layerIndex: 8, prefix: '💉 ' },
    ],
  });

  // ===== AKTIVITAS =====
  templates.push({
    id: 'tpl-akt-1', name: 'Aktivitas Harian', category: 'aktivitas', emoji: '🚶',
    description: 'Daftar aktivitas harian',
    backgroundId: 'bg-grad-3', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('🚶', 150, 100, 56),
      text({ text: 'Aktivitas Harian', x: 40, y: 180, fontSize: 22, fontWeight: 700, color: '#FB5EA8' }),
      checklist(['Olahraga Pagi', 'Minum Air', 'Makan Teratur', 'Jalan Kaki', 'Stretching', 'Meditasi'], 40, 230),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // ===== PLANNER =====
  templates.push({
    id: 'tpl-plan-1', name: 'Weekly Planner', category: 'planner', emoji: '📅',
    description: 'Planner mingguan',
    backgroundId: 'bg-mesh-2', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('📅', 150, 100, 50),
      text({ text: 'Weekly Planner', x: 40, y: 170, fontSize: 22, fontWeight: 700, color: '#9B7BFF' }),
      text({ text: 'Sen: ___________', x: 40, y: 220, fontSize: 15, align: 'left' }),
      text({ text: 'Sel: ___________', x: 40, y: 255, fontSize: 15, align: 'left' }),
      text({ text: 'Rab: ___________', x: 40, y: 290, fontSize: 15, align: 'left' }),
      text({ text: 'Kam: ___________', x: 40, y: 325, fontSize: 15, align: 'left' }),
      text({ text: 'Jum: ___________', x: 40, y: 360, fontSize: 15, align: 'left' }),
      text({ text: 'Sab: ___________', x: 40, y: 395, fontSize: 15, align: 'left' }),
      text({ text: 'Min: ___________', x: 40, y: 430, fontSize: 15, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  templates.push({
    id: 'tpl-plan-2', name: 'To Do List', category: 'planner', emoji: '📝',
    description: 'To do list harian',
    backgroundId: 'bg-paper-1', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.8)', 24),
      sticker('📝', 150, 100, 50),
      text({ text: 'To Do List', x: 40, y: 170, fontSize: 22, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: 'Prioritas Hari Ini', x: 40, y: 210, fontSize: 14, color: '#7A6B8E' }),
      checklist(['Tugas 1', 'Tugas 2', 'Tugas 3', 'Tugas 4', 'Tugas 5'], 40, 250),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // ===== HABIT TRACKER =====
  templates.push({
    id: 'tpl-habit-1', name: 'Habit Tracker', category: 'habit', emoji: '⭐',
    description: 'Habit tracker harian',
    backgroundId: 'bg-aur-1', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('⭐', 150, 100, 56),
      text({ text: 'Habit Tracker', x: 40, y: 180, fontSize: 22, fontWeight: 700, color: '#FB5EA8' }),
      checklist(['Minum Air 8 gelas', 'Olahraga 30 min', 'Vitamin', 'Tidur Tepat Waktu', 'Membaca 10 min', 'Meditasi'], 40, 230),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // ===== MOOD TRACKER =====
  templates.push({
    id: 'tpl-mood-1', name: 'Mood Tracker', category: 'mood', emoji: '🌸',
    description: 'Tracker mood harian',
    backgroundId: 'bg-floral-1', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('🌸', 150, 100, 56),
      text({ text: 'Mood Tracker', x: 40, y: 180, fontSize: 22, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: '😊 😊 😊 😊 😊 😊 😊', x: 40, y: 240, fontSize: 24, align: 'center' }),
      text({ text: 'Sen Sel Rab Kam Jum Sab Min', x: 40, y: 290, fontSize: 11, align: 'center', color: '#7A6B8E' }),
      text({ text: 'Mood Hari Ini: _______', x: 40, y: 350, fontSize: 16, fontWeight: 600, align: 'left' }),
      text({ text: 'Catatan: ___________', x: 40, y: 390, fontSize: 14, align: 'left' }),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // ===== SELF CARE =====
  templates.push({
    id: 'tpl-care-1', name: 'Self Care', category: 'selfcare', emoji: '❤️',
    description: 'Self care harian',
    backgroundId: 'bg-grad-4', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
      sticker('❤️', 150, 100, 56),
      text({ text: 'Self Care Hari Ini', x: 40, y: 180, fontSize: 20, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: 'Affirmation:', x: 40, y: 230, fontSize: 14, fontWeight: 600, align: 'left' }),
      text({ text: '"Saya cukup, saya berharga"', x: 40, y: 260, fontSize: 16, fontWeight: 600, color: '#9B7BFF', italic: true }),
      checklist(['Minum Air', 'Tidur Cukup', 'Olahraga', 'Meditasi', 'Skincare'], 40, 320),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // ===== AFFIRMATION =====
  templates.push({
    id: 'tpl-aff-1', name: 'Daily Motivation', category: 'affirmation', emoji: '📖',
    description: 'Motivasi harian',
    backgroundId: 'bg-aur-2', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 440, 'rgba(255,255,255,0.65)', 24),
      sticker('📖', 150, 120, 50),
      text({ text: 'Daily Motivation', x: 40, y: 200, fontSize: 20, fontWeight: 700, color: '#9B7BFF' }),
      text({ text: '"Setiap hari adalah kesempatan baru untuk menjadi versi terbaik dirimu."', x: 40, y: 260, fontSize: 16, fontWeight: 500, italic: true, lineHeight: 1.5 }),
      text({ text: 'Dampingcare', x: 40, y: 480, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  templates.push({
    id: 'tpl-aff-2', name: 'Daily Affirmation', category: 'affirmation', emoji: '📖',
    description: 'Afirmasi positif harian',
    backgroundId: 'bg-floral-2', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 100, 300, 440, 'rgba(255,255,255,0.65)', 24),
      sticker('🌸', 150, 120, 50),
      text({ text: 'Daily Affirmation', x: 40, y: 200, fontSize: 20, fontWeight: 700, color: '#FB5EA8' }),
      text({ text: '"Saya sehat, saya kuat, saya bahagia."', x: 40, y: 260, fontSize: 18, fontWeight: 600, italic: true, lineHeight: 1.5 }),
      text({ text: 'Dampingcare', x: 40, y: 480, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // ===== CHECKLIST =====
  templates.push({
    id: 'tpl-chk-1', name: 'Daily Checklist', category: 'checklist', emoji: '📝',
    description: 'Checklist harian',
    backgroundId: 'bg-paper-2', width: W, height: H,
    layers: buildLayers([
      shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.8)', 24),
      sticker('📝', 150, 100, 50),
      text({ text: 'Daily Checklist', x: 40, y: 170, fontSize: 22, fontWeight: 700, color: '#5EAFFB' }),
      checklist(['Bangun Tepat Waktu', 'Sarapan Sehat', 'Minum 8 Gelas Air', 'Olahraga', 'Makan Teratur', 'Tidur Tepat Waktu'], 40, 220),
      text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
    ]),
  });

  // Generate more variants for each category to reach 100+
  const bgPool = ['bg-pink-1','bg-pink-2','bg-lav-1','bg-lav-2','bg-blue-1','bg-blue-2','bg-cream-1','bg-cream-2','bg-grad-1','bg-grad-2','bg-mesh-1','bg-mesh-2','bg-aur-1','bg-aur-2','bg-floral-1','bg-floral-2','bg-jp-1','bg-kr-1','bg-pin-1','bg-cloud-1'];
  const emojiPool: Record<string, string[]> = {
    'obat': ['💊','💉','🩹','🌡'],
    'kontrol': ['🩺','🏥','❤️','🧪'],
    'rawat-jalan': ['🏥','🚑','🩺','📋'],
    'mcu': ['🧪','🏥','🩸','💉'],
    'suntik': ['💉','💊','🏥','🧬'],
    'fisio': ['🦴','💪','🏃','🧘'],
    'tekanan': ['❤️','💓','🩺','⭐'],
    'gula': ['🩸','🍬','💉','🍎'],
    'air': ['💧','💦','🌊','🥤'],
    'makan': ['🍽','🍎','🥗','🥛'],
    'tidur': ['😴','🌙','⭐','🛏'],
    'lansia': ['👵','👴','🧓','💊'],
    'anak': ['👶','🍼','🧸','🧒'],
    'aktivitas': ['🚶','🏃','🧘','💪'],
    'planner': ['📅','📝','📋','🗓'],
    'habit': ['⭐','✅','🌟','💫'],
    'mood': ['🌸','😊','🦋','💕'],
    'selfcare': ['❤️','🌸','🧘','✨'],
    'affirmation': ['📖','🌸','⭐','💫'],
    'checklist': ['📝','✅','📋','☑️'],
  };
  const titlePool: Record<string, string[]> = {
    'obat': ['Pengingat Obat Siang','Obat Malam','Vitamin Harian','Obat Sakit Kepala','Tetes Mata','Inhaler','Antibiotik 5 Hari','Obat Maag','Obat Flu','Suplemen'],
    'kontrol': ['Kontrol Mata','Kontrol Gigi','Kontrol Kulit','Kontrol Saraf','Kontrol THT','Kontrol Ortopedi','Kontrol Kandungan','Kontrol Anak 2','Kontrol BBL','Kontrol Gigi 2'],
    'rawat-jalan': ['Rawat Jalan Anak','Rawat Jalan Saraf','Rawat Jalan Kulit','Rawat Jalan THT','Rawat Jalan Mata','Rawat Jalan Gigi','Rawat Jalan Paru','Rawat Jalan Jantung 2','Rawat Jalan Umum 2','Rawat Jalan Fisio'],
    'mcu': ['MCU Karyawan','MCU Sehat','MCU Lab','MCU Premium','MCU Heart','MCU Diabetes','MCU Lansia','MCU Anak','MCU Pra-Nikah','MCU Tahunan 2'],
    'suntik': ['Suntik Vitamin B','Suntik Steroid','Suntik Hormon','Suntik Alergi','Suntik Imunisasi 2','Suntik Booster','Suntik Rabies','Suntik Hepatitis','Suntik Tetanus','Suntik COVID'],
    'fisio': ['Fisio Lutut','Fisio Punggung','Fisio Bahu','Fisio Leher','Fisio Pergelangan','Fisio Rehab','Fisio Stroke','Fisio Olahraga','Fisio Pasca Operasi','Fisio 2'],
    'tekanan': ['Tekanan Darah 2','Tekanan Darah 3','Tekanan Darah Pagi','Tekanan Darah Malam','Tekanan Darah Mingguan','Tekanan Darah Lansia','Tekanan Darah Olahraga','Tekanan Darah 4','Tekanan Darah 5','Tekanan Darah 6'],
    'gula': ['Gula Darah 2','Gula Darah 3','Gula Darah Pagi','Gula Darah Malam','Gula Darah Mingguan','Gula Darah Lansia','Gula Darah Diabetes','Gula Darah 4','Gula Darah 5','Gula Darah 6'],
    'air': ['Minum Air 2','Minum Air 3','Minum Air Pagi','Minum Air Siang','Minum Air Malam','Minum Air 2L','Minum Air 3L','Minum Air 4','Minum Air 5','Minum Air 6'],
    'makan': ['Makan Sehat','Diet Menu','Menu Harian','Makan Lansia','Makan Anak','Makan Diet','Makan 2','Makan 3','Makan 4','Makan 5'],
    'tidur': ['Tidur Nyenyak','Tidur Sehat','Tidur 8 Jam','Tidur 2','Tidur 3','Tidur 4','Tidur 5','Tidur 6','Tidur 7','Tidur 8'],
    'lansia': ['Checklist Lansia 2','Lansia Sehat','Lansia Aktif','Lansia 2','Lansia 3','Lansia 4','Lansia 5','Lansia 6','Lansia 7','Lansia 8'],
    'anak': ['Jadwal Bayi 2','Jadwal Anak','Jadwal Balita','Jadwal Bayi 3','Jadwal Bayi 4','Jadwal Bayi 5','Jadwal Bayi 6','Jadwal Bayi 7','Jadwal Bayi 8','Jadwal Bayi 9'],
    'aktivitas': ['Aktivitas Pagi','Aktivitas Sehat','Aktivitas 2','Aktivitas 3','Aktivitas 4','Aktivitas 5','Aktivitas 6','Aktivitas 7','Aktivitas 8','Aktivitas 9'],
    'planner': ['Daily Planner','Monthly Planner','Planner 2','Planner 3','Planner 4','Planner 5','Planner 6','Planner 7','Planner 8','Planner 9'],
    'habit': ['Habit 2','Habit 3','Habit 4','Habit 5','Habit 6','Habit 7','Habit 8','Habit 9','Habit 10','Habit 11'],
    'mood': ['Mood 2','Mood 3','Mood 4','Mood 5','Mood 6','Mood 7','Mood 8','Mood 9','Mood 10','Mood 11'],
    'selfcare': ['Self Care 2','Self Care 3','Self Care 4','Self Care 5','Self Care 6','Self Care 7','Self Care 8','Self Care 9','Self Care 10','Self Care 11'],
    'affirmation': ['Motivasi 2','Motivasi 3','Motivasi 4','Motivasi 5','Motivasi 6','Motivasi 7','Motivasi 8','Motivasi 9','Motivasi 10','Motivasi 11'],
    'checklist': ['Checklist 2','Checklist 3','Checklist 4','Checklist 5','Checklist 6','Checklist 7','Checklist 8','Checklist 9','Checklist 10','Checklist 11'],
  };

  const cats = Object.keys(titlePool);
  cats.forEach((cat) => {
    titlePool[cat].forEach((title, idx) => {
      const bgId = bgPool[(templates.length) % bgPool.length];
      const emoji = emojiPool[cat][idx % emojiPool[cat].length];
      templates.push({
        id: `tpl-${cat}-${idx + 10}`, name: title, category: cat, emoji,
        description: title,
        backgroundId: bgId, width: W, height: H,
        layers: buildLayers([
          shape('rect', 30, 80, 300, 520, 'rgba(255,255,255,0.65)', 24),
          sticker(emoji, 150, 100, 50),
          text({ text: title, x: 40, y: 180, fontSize: 20, fontWeight: 700, color: '#FB5EA8' }),
          text({ text: 'Dampingcare', x: 40, y: 560, fontSize: 12, color: '#9B7BFF' }),
        ]),
      });
    });
  });

  return templates;
};

export const TEMPLATES: TemplateDef[] = makeTemplates();
