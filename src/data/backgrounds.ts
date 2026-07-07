import type { BackgroundStyle } from '../types';

const make = (id: string, name: string, category: string, css: string, thumb: string): BackgroundStyle => ({
  id, name, category, css, thumbnail: thumb,
});

export const BACKGROUNDS: BackgroundStyle[] = [
  // Soft Pink
  make('bg-pink-1', 'Soft Pink', 'Soft Pink', 'background: linear-gradient(135deg, #FFD6EC 0%, #FFB8D9 100%);', '#FFD6EC'),
  make('bg-pink-2', 'Rose Petal', 'Soft Pink', 'background: linear-gradient(160deg, #FFE4F0 0%, #FFC4DD 50%, #FFA8C9 100%);', '#FFC4DD'),
  make('bg-pink-3', 'Blush', 'Soft Pink', 'background: linear-gradient(135deg, #FFF0F5 0%, #FFD6EC 100%);', '#FFE4F0'),
  make('bg-pink-4', 'Cherry Blossom', 'Soft Pink', 'background: linear-gradient(145deg, #FFD6EC 0%, #FFB8D9 40%, #FF9BC4 100%);', '#FFB8D9'),
  make('bg-pink-5', 'Petal Soft', 'Soft Pink', 'background: radial-gradient(circle at 30% 30%, #FFD6EC, #FFB8D9);', '#FFC4DD'),

  // Cream
  make('bg-cream-1', 'Cream', 'Cream', 'background: linear-gradient(135deg, #FFF8E7 0%, #FFEFD5 100%);', '#FFF8E7'),
  make('bg-cream-2', 'Vanilla', 'Cream', 'background: linear-gradient(160deg, #FFF5E6 0%, #FFE8C5 100%);', '#FFE8C5'),
  make('bg-cream-3', 'Beige', 'Cream', 'background: linear-gradient(135deg, #F5F0E8 0%, #E8DCC8 100%);', '#F5F0E8'),
  make('bg-cream-4', 'Latte', 'Cream', 'background: linear-gradient(145deg, #FFF8F0 0%, #F0E0D0 100%);', '#F0E0D0'),
  make('bg-cream-5', 'Sand', 'Cream', 'background: radial-gradient(circle at 40% 40%, #FFF8E7, #E8D8C0);', '#F0E8D8'),

  // Lavender
  make('bg-lav-1', 'Lavender', 'Lavender', 'background: linear-gradient(135deg, #E6E0FF 0%, #D7C6FF 100%);', '#D7C6FF'),
  make('bg-lav-2', 'Lilac', 'Lavender', 'background: linear-gradient(160deg, #F0EAFF 0%, #D7C6FF 50%, #C4A8FF 100%);', '#D7C6FF'),
  make('bg-lav-3', 'Wisteria', 'Lavender', 'background: linear-gradient(145deg, #E6E0FF 0%, #C4A8FF 100%);', '#C4A8FF'),
  make('bg-lav-4', 'Mauve', 'Lavender', 'background: radial-gradient(circle at 30% 30%, #E6E0FF, #C4A8FF);', '#D7C6FF'),
  make('bg-lav-5', 'Periwinkle', 'Lavender', 'background: linear-gradient(135deg, #E4E4FF 0%, #C4B8FF 100%);', '#C4B8FF'),

  // Blue Pastel
  make('bg-blue-1', 'Sky Blue', 'Blue Pastel', 'background: linear-gradient(135deg, #D6EAFF 0%, #B8D9FF 100%);', '#B8D9FF'),
  make('bg-blue-2', 'Baby Blue', 'Blue Pastel', 'background: linear-gradient(160deg, #E6F3FF 0%, #C4E0FF 100%);', '#C4E0FF'),
  make('bg-blue-3', 'Powder Blue', 'Blue Pastel', 'background: linear-gradient(145deg, #D6EAFF 0%, #A8C9FF 100%);', '#A8C9FF'),
  make('bg-blue-4', 'Ocean Calm', 'Blue Pastel', 'background: radial-gradient(circle at 40% 40%, #D6EAFF, #A8C9FF);', '#B8D9FF'),
  make('bg-blue-5', 'Mist', 'Blue Pastel', 'background: linear-gradient(135deg, #F0F7FF 0%, #D6EAFF 100%);', '#D6EAFF'),

  // Purple
  make('bg-pur-1', 'Purple', 'Purple', 'background: linear-gradient(135deg, #E0C3FC 0%, #C4A8FF 100%);', '#C4A8FF'),
  make('bg-pur-2', 'Grape', 'Purple', 'background: linear-gradient(160deg, #D7C6FF 0%, #B89EFF 50%, #9B7BFF 100%);', '#B89EFF'),
  make('bg-pur-3', 'Amethyst', 'Purple', 'background: linear-gradient(145deg, #E6E0FF 0%, #B89EFF 100%);', '#B89EFF'),
  make('bg-pur-4', 'Violet', 'Purple', 'background: radial-gradient(circle at 30% 30%, #E0C3FC, #9B7BFF);', '#C4A8FF'),
  make('bg-pur-5', 'Orchid', 'Purple', 'background: linear-gradient(135deg, #F0EAFF 0%, #C4A8FF 100%);', '#D7C6FF'),

  // Glass
  make('bg-glass-1', 'Glass Pink', 'Glass', 'background: rgba(255, 214, 236, 0.4); backdrop-filter: blur(20px);', '#FFD6EC'),
  make('bg-glass-2', 'Glass Blue', 'Glass', 'background: rgba(184, 217, 255, 0.4); backdrop-filter: blur(20px);', '#B8D9FF'),
  make('bg-glass-3', 'Glass Lavender', 'Glass', 'background: rgba(215, 198, 255, 0.4); backdrop-filter: blur(20px);', '#D7C6FF'),
  make('bg-glass-4', 'Glass White', 'Glass', 'background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(20px);', '#FFFFFF'),
  make('bg-glass-5', 'Glass Mint', 'Glass', 'background: rgba(184, 255, 229, 0.4); backdrop-filter: blur(20px);', '#B8FFE5'),

  // Gradient
  make('bg-grad-1', 'Sunset', 'Gradient', 'background: linear-gradient(135deg, #FFD6EC 0%, #FFB8D9 30%, #D7C6FF 70%, #B8D9FF 100%);', '#FFD6EC'),
  make('bg-grad-2', 'Cotton Candy', 'Gradient', 'background: linear-gradient(160deg, #FFB8D9 0%, #D7C6FF 50%, #B8D9FF 100%);', '#D7C6FF'),
  make('bg-grad-3', 'Peach Sky', 'Gradient', 'background: linear-gradient(145deg, #FFE8C5 0%, #FFD6EC 50%, #D7C6FF 100%);', '#FFD6EC'),
  make('bg-grad-4', 'Dreamy', 'Gradient', 'background: linear-gradient(135deg, #E4E4FF 0%, #FFD6EC 33%, #D7C6FF 66%, #B8D9FF 100%);', '#E4E4FF'),
  make('bg-grad-5', 'Pastel Rainbow', 'Gradient', 'background: linear-gradient(135deg, #FFD6EC, #FFE8C5, #D6EAFF, #D7C6FF, #B8FFE5);', '#FFD6EC'),
  make('bg-grad-6', 'Warm Glow', 'Gradient', 'background: linear-gradient(160deg, #FFF8E7 0%, #FFD6EC 50%, #D7C6FF 100%);', '#FFD6EC'),
  make('bg-grad-7', 'Cool Breeze', 'Gradient', 'background: linear-gradient(160deg, #E4E4FF 0%, #D7C6FF 50%, #B8D9FF 100%);', '#D7C6FF'),
  make('bg-grad-8', 'Twilight', 'Gradient', 'background: linear-gradient(145deg, #D7C6FF 0%, #C4A8FF 40%, #FFB8D9 100%);', '#C4A8FF'),

  // Mesh
  make('bg-mesh-1', 'Mesh Pink', 'Mesh', 'background: radial-gradient(at 20% 20%, #FFD6EC 0px, transparent 50%), radial-gradient(at 80% 0%, #D7C6FF 0px, transparent 50%), radial-gradient(at 0% 80%, #B8D9FF 0px, transparent 50%), radial-gradient(at 80% 80%, #FFB8D9 0px, transparent 50%), #E4E4FF;', '#E4E4FF'),
  make('bg-mesh-2', 'Mesh Warm', 'Mesh', 'background: radial-gradient(at 20% 30%, #FFE8C5 0px, transparent 50%), radial-gradient(at 70% 20%, #FFD6EC 0px, transparent 50%), radial-gradient(at 50% 80%, #D7C6FF 0px, transparent 50%), #FFF8E7;', '#FFF8E7'),
  make('bg-mesh-3', 'Mesh Cool', 'Mesh', 'background: radial-gradient(at 10% 20%, #D6EAFF 0px, transparent 50%), radial-gradient(at 90% 30%, #D7C6FF 0px, transparent 50%), radial-gradient(at 50% 90%, #B8FFE5 0px, transparent 50%), #E4E4FF;', '#E4E4FF'),
  make('bg-mesh-4', 'Mesh Dream', 'Mesh', 'background: radial-gradient(at 30% 20%, #FFB8D9 0px, transparent 50%), radial-gradient(at 70% 60%, #C4A8FF 0px, transparent 50%), radial-gradient(at 20% 90%, #B8D9FF 0px, transparent 50%), #F0EAFF;', '#F0EAFF'),
  make('bg-mesh-5', 'Mesh Aurora', 'Mesh', 'background: radial-gradient(at 0% 0%, #FFD6EC 0px, transparent 50%), radial-gradient(at 100% 50%, #D7C6FF 0px, transparent 50%), radial-gradient(at 50% 100%, #B8D9FF 0px, transparent 50%), #E4E4FF;', '#E4E4FF'),

  // Aurora
  make('bg-aur-1', 'Aurora Pink', 'Aurora', 'background: linear-gradient(135deg, #FFD6EC, #D7C6FF, #B8D9FF); background-size: 200% 200%; animation: aurora 8s ease infinite;', '#FFD6EC'),
  make('bg-aur-2', 'Aurora Dream', 'Aurora', 'background: linear-gradient(145deg, #FFB8D9, #C4A8FF, #B8D9FF, #B8FFE5); background-size: 300% 300%;', '#C4A8FF'),
  make('bg-aur-3', 'Aurora Sky', 'Aurora', 'background: linear-gradient(160deg, #E4E4FF, #D7C6FF, #FFD6EC); background-size: 200% 200%;', '#D7C6FF'),
  make('bg-aur-4', 'Aurora Sunset', 'Aurora', 'background: linear-gradient(135deg, #FFE8C5, #FFD6EC, #D7C6FF); background-size: 200% 200%;', '#FFD6EC'),
  make('bg-aur-5', 'Aurora Mint', 'Aurora', 'background: linear-gradient(145deg, #B8FFE5, #B8D9FF, #D7C6FF); background-size: 200% 200%;', '#B8D9FF'),

  // Minimal White
  make('bg-white-1', 'Pure White', 'Minimal White', 'background: #FFFFFF;', '#FFFFFF'),
  make('bg-white-2', 'Off White', 'Minimal White', 'background: #FAFAFA;', '#FAFAFA'),
  make('bg-white-3', 'Snow', 'Minimal White', 'background: #F8F8FF;', '#F8F8FF'),
  make('bg-white-4', 'Ivory', 'Minimal White', 'background: #FFFFF0;', '#FFFFF0'),
  make('bg-white-5', 'Pearl', 'Minimal White', 'background: #F8F8F8;', '#F8F8F8'),

  // Floral
  make('bg-floral-1', 'Floral Pink', 'Floral', 'background: #FFF0F5; background-image: radial-gradient(circle at 20% 30%, #FFD6EC 8px, transparent 8px), radial-gradient(circle at 70% 60%, #FFB8D9 6px, transparent 6px), radial-gradient(circle at 40% 80%, #FFD6EC 10px, transparent 10px); background-size: 80px 80px;', '#FFD6EC'),
  make('bg-floral-2', 'Floral Lavender', 'Floral', 'background: #F0EAFF; background-image: radial-gradient(circle at 30% 20%, #D7C6FF 8px, transparent 8px), radial-gradient(circle at 80% 50%, #C4A8FF 6px, transparent 6px); background-size: 100px 100px;', '#D7C6FF'),
  make('bg-floral-3', 'Floral Spring', 'Floral', 'background: #F8FFF8; background-image: radial-gradient(circle at 20% 30%, #B8FFE5 8px, transparent 8px), radial-gradient(circle at 60% 70%, #FFD6EC 6px, transparent 6px); background-size: 90px 90px;', '#B8FFE5'),
  make('bg-floral-4', 'Floral Blue', 'Floral', 'background: #F0F7FF; background-image: radial-gradient(circle at 30% 30%, #B8D9FF 8px, transparent 8px), radial-gradient(circle at 70% 60%, #D6EAFF 6px, transparent 6px); background-size: 80px 80px;', '#B8D9FF'),
  make('bg-floral-5', 'Floral Cream', 'Floral', 'background: #FFF8E7; background-image: radial-gradient(circle at 20% 30%, #FFE8C5 8px, transparent 8px), radial-gradient(circle at 70% 60%, #FFD6EC 6px, transparent 6px); background-size: 90px 90px;', '#FFE8C5'),

  // Japanese
  make('bg-jp-1', 'Sakura', 'Japanese', 'background: linear-gradient(180deg, #FFF0F5 0%, #FFD6EC 100%);', '#FFD6EC'),
  make('bg-jp-2', 'Matcha', 'Japanese', 'background: linear-gradient(180deg, #F0FFF0 0%, #D6EFD6 100%);', '#D6EFD6'),
  make('bg-jp-3', 'Wagashi', 'Japanese', 'background: linear-gradient(180deg, #FFF8E7 0%, #FFE8C5 100%);', '#FFE8C5'),
  make('bg-jp-4', 'Sumi-e', 'Japanese', 'background: linear-gradient(180deg, #F8F8F8 0%, #E8E8E8 100%);', '#F0F0F0'),
  make('bg-jp-5', 'Kawaii', 'Japanese', 'background: linear-gradient(180deg, #FFE4F0 0%, #FFD6EC 50%, #D7C6FF 100%);', '#FFD6EC'),

  // Korean
  make('bg-kr-1', 'K-Pastel', 'Korean', 'background: linear-gradient(135deg, #FFD6EC 0%, #D7C6FF 50%, #B8D9FF 100%);', '#D7C6FF'),
  make('bg-kr-2', 'K-Cream', 'Korean', 'background: linear-gradient(135deg, #FFF8E7 0%, #FFE8C5 50%, #FFD6EC 100%);', '#FFE8C5'),
  make('bg-kr-3', 'K-Mint', 'Korean', 'background: linear-gradient(135deg, #E0FFF5 0%, #B8FFE5 50%, #B8D9FF 100%);', '#B8FFE5'),
  make('bg-kr-4', 'K-Soft', 'Korean', 'background: linear-gradient(160deg, #FFF0F5 0%, #E6E0FF 100%);', '#E6E0FF'),
  make('bg-kr-5', 'K-Dream', 'Korean', 'background: linear-gradient(145deg, #FFB8D9 0%, #D7C6FF 50%, #B8D9FF 100%);', '#D7C6FF'),

  // Pinterest
  make('bg-pin-1', 'Pinterest Aesthetic', 'Pinterest', 'background: linear-gradient(135deg, #F5F0E8 0%, #FFE8C5 50%, #FFD6EC 100%);', '#FFE8C5'),
  make('bg-pin-2', 'Pinterest Warm', 'Pinterest', 'background: linear-gradient(160deg, #FFF8E7 0%, #F0E0D0 100%);', '#F0E0D0'),
  make('bg-pin-3', 'Pinterest Cool', 'Pinterest', 'background: linear-gradient(160deg, #F0F7FF 0%, #E4E4FF 100%);', '#E4E4FF'),
  make('bg-pin-4', 'Pinterest Earth', 'Pinterest', 'background: linear-gradient(135deg, #F5F0E8 0%, #E8DCC8 100%);', '#E8DCC8'),
  make('bg-pin-5', 'Pinterest Soft', 'Pinterest', 'background: linear-gradient(145deg, #FFF0F5 0%, #F0EAFF 100%);', '#F0EAFF'),

  // Abstract
  make('bg-abs-1', 'Abstract Wave', 'Abstract', 'background: linear-gradient(45deg, #FFD6EC 25%, #D7C6FF 25%, #D7C6FF 50%, #B8D9FF 50%, #B8D9FF 75%, #FFD6EC 75%); background-size: 40px 40px;', '#D7C6FF'),
  make('bg-abs-2', 'Abstract Dot', 'Abstract', 'background: #E4E4FF; background-image: radial-gradient(#D7C6FF 2px, transparent 2px); background-size: 30px 30px;', '#E4E4FF'),
  make('bg-abs-3', 'Abstract Stripe', 'Abstract', 'background: repeating-linear-gradient(45deg, #FFD6EC, #FFD6EC 10px, #FFE4F0 10px, #FFE4F0 20px);', '#FFD6EC'),
  make('bg-abs-4', 'Abstract Geo', 'Abstract', 'background: conic-gradient(from 0deg at 50% 50%, #FFD6EC, #D7C6FF, #B8D9FF, #FFD6EC);', '#D7C6FF'),
  make('bg-abs-5', 'Abstract Blob', 'Abstract', 'background: #F0EAFF; background-image: radial-gradient(ellipse at 20% 30%, #FFD6EC 30%, transparent 30%), radial-gradient(ellipse at 80% 70%, #D7C6FF 30%, transparent 30%);', '#F0EAFF'),

  // Paper
  make('bg-paper-1', 'Paper White', 'Paper', 'background: #FAFAF5; background-image: repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(0,0,0,0.03) 24px, rgba(0,0,0,0.03) 25px);', '#FAFAF5'),
  make('bg-paper-2', 'Paper Cream', 'Paper', 'background: #FFF8E7; background-image: repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(200,150,100,0.05) 24px, rgba(200,150,100,0.05) 25px);', '#FFF8E7'),
  make('bg-paper-3', 'Grid Paper', 'Paper', 'background: #FAFAFA; background-image: linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px); background-size: 20px 20px;', '#FAFAFA'),
  make('bg-paper-4', 'Dotted Paper', 'Paper', 'background: #F8F8FF; background-image: radial-gradient(rgba(0,0,0,0.06) 1px, transparent 1px); background-size: 16px 16px;', '#F8F8FF'),
  make('bg-paper-5', 'Kraft', 'Paper', 'background: #E8DCC8;', '#E8DCC8'),

  // Fabric
  make('bg-fab-1', 'Linen', 'Fabric', 'background: #F5F0E8; background-image: repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 3px);', '#F5F0E8'),
  make('bg-fab-2', 'Cotton', 'Fabric', 'background: #FAFAF5; background-image: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.015) 2px, rgba(0,0,0,0.015) 3px);', '#FAFAF5'),
  make('bg-fab-3', 'Knit', 'Fabric', 'background: #F0EAFF; background-image: repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(0,0,0,0.02) 3px, rgba(0,0,0,0.02) 4px);', '#F0EAFF'),
  make('bg-fab-4', 'Denim Soft', 'Fabric', 'background: #D6EAFF; background-image: repeating-linear-gradient(60deg, transparent, transparent 3px, rgba(0,0,50,0.03) 3px, rgba(0,0,50,0.03) 4px);', '#D6EAFF'),
  make('bg-fab-5', 'Velvet', 'Fabric', 'background: linear-gradient(135deg, #D7C6FF, #C4A8FF);', '#D7C6FF'),

  // Cloud
  make('bg-cloud-1', 'Cloud Sky', 'Cloud', 'background: linear-gradient(180deg, #E6F3FF 0%, #D6EAFF 50%, #E4E4FF 100%);', '#D6EAFF'),
  make('bg-cloud-2', 'Cloud Pink', 'Cloud', 'background: linear-gradient(180deg, #FFF0F5 0%, #FFD6EC 50%, #FFE4F0 100%);', '#FFD6EC'),
  make('bg-cloud-3', 'Cloud Dream', 'Cloud', 'background: linear-gradient(180deg, #F0EAFF 0%, #D7C6FF 50%, #E4E4FF 100%);', '#D7C6FF'),
  make('bg-cloud-4', 'Cloud Mint', 'Cloud', 'background: linear-gradient(180deg, #E0FFF5 0%, #B8FFE5 50%, #E4E4FF 100%);', '#B8FFE5'),
  make('bg-cloud-5', 'Cloud Sunset', 'Cloud', 'background: linear-gradient(180deg, #FFE8C5 0%, #FFD6EC 50%, #D7C6FF 100%);', '#FFD6EC'),

  // Luxury
  make('bg-lux-1', 'Gold White', 'Luxury', 'background: linear-gradient(135deg, #FFFFFF 0%, #FFF8E7 50%, #FFE8C5 100%);', '#FFF8E7'),
  make('bg-lux-2', 'Royal', 'Luxury', 'background: linear-gradient(135deg, #F0EAFF 0%, #D7C6FF 50%, #C4A8FF 100%);', '#D7C6FF'),
  make('bg-lux-3', 'Champagne', 'Luxury', 'background: linear-gradient(135deg, #FFF8E7 0%, #F0E0D0 100%);', '#F0E0D0'),
  make('bg-lux-4', 'Pearl Lux', 'Luxury', 'background: linear-gradient(135deg, #F8F8FF 0%, #E4E4FF 100%);', '#F8F8FF'),
  make('bg-lux-5', 'Rose Gold', 'Luxury', 'background: linear-gradient(135deg, #FFE4F0 0%, #FFD6EC 50%, #FFC4DD 100%);', '#FFD6EC'),

  // Simple
  make('bg-sim-1', 'Simple Pink', 'Simple', 'background: #FFD6EC;', '#FFD6EC'),
  make('bg-sim-2', 'Simple Blue', 'Simple', 'background: #D6EAFF;', '#D6EAFF'),
  make('bg-sim-3', 'Simple Lavender', 'Simple', 'background: #D7C6FF;', '#D7C6FF'),
  make('bg-sim-4', 'Simple Cream', 'Simple', 'background: #FFF8E7;', '#FFF8E7'),
  make('bg-sim-5', 'Simple Mint', 'Simple', 'background: #B8FFE5;', '#B8FFE5'),
  make('bg-sim-6', 'Simple White', 'Simple', 'background: #FFFFFF;', '#FFFFFF'),
  make('bg-sim-7', 'Simple Gray', 'Simple', 'background: #F0F0F0;', '#F0F0F0'),
  make('bg-sim-8', 'Simple Peach', 'Simple', 'background: #FFE8C5;', '#FFE8C5'),
];

export const BG_CATEGORIES = [
  'Soft Pink', 'Cream', 'Lavender', 'Blue Pastel', 'Purple', 'Glass',
  'Gradient', 'Mesh', 'Aurora', 'Minimal White', 'Floral', 'Japanese',
  'Korean', 'Pinterest', 'Abstract', 'Paper', 'Fabric', 'Cloud', 'Luxury', 'Simple',
];
