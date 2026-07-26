import { SeasonalTheme } from '../types';

export const SEASONAL_THEMES: Record<string, SeasonalTheme> = {
  spring: {
    id: 'spring',
    name: 'Spring Blossom',
    subtitle: 'Rebirth, Soft Pastels & Ethereal Botanical Collections',
    accentColor: '#ec4899', // pink-500
    secondaryAccent: '#a855f7', // purple-500
    bgGradient: 'from-pink-950/20 via-stone-900 to-purple-950/20',
    bannerImage: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1600&q=80',
    ambientGlow: 'rgba(236,72,153,0.15)',
    particleType: 'blossoms',
    editorialHeadline: 'BLOOM & REBIRTH: THE VERNAL EDIT',
    editorialDescription: 'Discover weightless silk tailoring, sheer botanical beauty, and fresh interior color palettes inspired by morning dew.'
  },
  summer: {
    id: 'summer',
    name: 'Summer Solstice',
    subtitle: 'Golden Hour Radiance, High Sun & Seaside Luxury',
    accentColor: '#f59e0b', // amber-500
    secondaryAccent: '#f97316', // orange-500
    bgGradient: 'from-amber-950/20 via-stone-900 to-orange-950/20',
    bannerImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
    ambientGlow: 'rgba(245,158,11,0.18)',
    particleType: 'sunflares',
    editorialHeadline: 'HIGH SUN SOLSTICE: COASTAL LUXURY',
    editorialDescription: 'Immerse in bronze sun care, coastal watch dials, breezy linen resort wear, and golden hour living aesthetics.'
  },
  autumn: {
    id: 'autumn',
    name: 'Autumn Eclipse',
    subtitle: 'Rich Amber, Deep Espresso & Moody Editorial Layers',
    accentColor: '#d97706', // amber-600
    secondaryAccent: '#9a3412', // orange-800
    bgGradient: 'from-amber-950/30 via-stone-900 to-stone-950',
    bannerImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
    ambientGlow: 'rgba(217,119,6,0.18)',
    particleType: 'falling-leaves',
    editorialHeadline: 'THE HARVEST EQUINOX & DARK TONES',
    editorialDescription: 'Structured double-breasted coats, warm cedar home scents, velvet lip palettes, and mechanical chronograph precision.'
  },
  winter: {
    id: 'winter',
    name: 'Winter Royale',
    subtitle: 'Frosted Silver, Velvet Burgundy & Holiday Grandeur',
    accentColor: '#38bdf8', // sky-400
    secondaryAccent: '#e2e8f0', // slate-200
    bgGradient: 'from-slate-950 via-blue-950/30 to-stone-950',
    bannerImage: 'https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1600&q=80',
    ambientGlow: 'rgba(56,189,248,0.15)',
    particleType: 'frost',
    editorialHeadline: 'CRYSTALLINE WINTER & HOLIDAY ATELIER',
    editorialDescription: 'High jewelry diamonds, cashmere loungewear, luminous winter hydrators, and obsidian smart hardware.'
  },
  cyber: {
    id: 'cyber',
    name: 'Cyber Neon Drop',
    subtitle: 'Limited Event Drop, Matrix Holograms & Futuristic Tech',
    accentColor: '#22d3ee', // cyan-400
    secondaryAccent: '#a855f7', // purple-500
    bgGradient: 'from-cyan-950/40 via-black to-purple-950/40',
    bannerImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1600&q=80',
    ambientGlow: 'rgba(34,211,238,0.25)',
    particleType: 'neon-grid',
    editorialHeadline: 'NEON PROTOCOL: LIMITED CAPACITY DROP',
    editorialDescription: 'Hyper-functional techwear, OLED wrist displays, glowing mechanical keyboards, and titanium timepieces.'
  }
};
