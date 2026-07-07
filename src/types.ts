export type LayerType = 'text' | 'sticker' | 'shape' | 'checklist';

export interface BaseLayer {
  id: string;
  type: LayerType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  locked: boolean;
  hidden: boolean;
  zIndex: number;
}

export interface TextLayer extends BaseLayer {
  type: 'text';
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  italic: boolean;
  underline: boolean;
  color: string;
  align: 'left' | 'center' | 'right';
  letterSpacing: number;
  lineHeight: number;
  shadow: boolean;
  shadowColor: string;
  glow: boolean;
  glowColor: string;
  outline: boolean;
  outlineColor: string;
  outlineWidth: number;
  bgText: boolean;
  bgTextColor: string;
  gradient: boolean;
  gradientFrom: string;
  gradientTo: string;
  curve: number;
}

export interface StickerLayer extends BaseLayer {
  type: 'sticker';
  stickerId: string;
  emoji: string;
}

export interface ShapeLayer extends BaseLayer {
  type: 'shape';
  shape: 'rect' | 'circle' | 'line';
  fill: string;
  radius: number;
}

export interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
}

export interface ChecklistLayer extends BaseLayer {
  type: 'checklist';
  items: ChecklistItem[];
  fontFamily: string;
  fontSize: number;
  color: string;
  checkboxColor: string;
}

export type Layer = TextLayer | StickerLayer | ShapeLayer | ChecklistLayer;

export interface BackgroundStyle {
  id: string;
  name: string;
  category: string;
  css: string;
  thumbnail: string;
}

export interface FontDef {
  name: string;
  family: string;
  category: 'Cute' | 'Modern' | 'Elegant' | 'Serif' | 'Script' | 'Handwriting' | 'Pixel' | 'Korean';
  weights: number[];
  preview: string;
}

export interface StickerDef {
  id: string;
  emoji: string;
  name: string;
  category: string;
}

export type FormFieldType = 'text' | 'time' | 'date' | 'select' | 'textarea' | 'number';

export interface FormField {
  key: string;
  label: string;
  type: FormFieldType;
  placeholder?: string;
  options?: string[];
  layerIndex: number;
  prefix?: string;
  suffix?: string;
}

export interface TemplateDef {
  id: string;
  name: string;
  category: string;
  emoji: string;
  description: string;
  backgroundId: string;
  layers: Omit<Layer, 'id' | 'zIndex'>[];
  width: number;
  height: number;
  formFields?: FormField[];
}

export interface CategoryDef {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export type ExportFormat = 'png-hd' | 'png-transparent' | 'jpg-hd' | 'pdf-hd';
export type ExportSize = 'original' | '2k' | '4k';
export type PdfOrientation = 'portrait' | 'landscape';
