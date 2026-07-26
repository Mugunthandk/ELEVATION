export type Category = 'home' | 'fashion' | 'beauty' | 'tech' | 'living' | 'watches' | 'dresses' | 'electronics' | 'kids' | 'posts';

export type SeasonalThemeId = 'spring' | 'summer' | 'autumn' | 'winter' | 'cyber';

export interface Hotspot {
  id: string;
  x: number; // percentage from left (0-100)
  y: number; // percentage from top (0-100)
  productId: string;
  title: string;
  price: number;
  image: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  colorHex?: string;
  image?: string;
  spec?: string;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  originalPrice?: number;
  description: string;
  details: string[];
  images: string[];
  featuredImage: string;
  rating: number;
  reviewCount: number;
  season: SeasonalThemeId[];
  isNewDrop?: boolean;
  isLimitedEdition?: boolean;
  tags: string[];
  specs?: Record<string, string>;
  variants?: ProductVariant[];
  shadeHex?: string;
  skinType?: string[];
  fitType?: string;
  has3DPreview?: boolean;
}

export interface CategoryDesignSystem {
  id: Category;
  name: string;
  tagline: string;
  editorialHeader: string;
  themeMode: 'light' | 'dark' | 'luxury';
  fontHeading: string;
  fontBody: string;
  colorPalette: {
    bg: string;
    cardBg: string;
    accent: string;
    accentHover: string;
    textPrimary: string;
    textSecondary: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    glow?: string;
  };
  gridStyle: 'cinematic-editorial' | 'asymmetric-fashion' | 'glass-glam' | 'cyber-blueprint' | 'warm-organic' | 'obsidian-gold';
  heroStyle: 'video-cinematic' | 'streetwear-glitch' | 'soft-glow' | 'technical-hud' | 'architectural-spread' | 'loupe-magnifier';
  specialWidget: 'ai_outfit' | 'shade_finder' | 'room_planner' | 'tech_configurator' | 'watch_loupe' | 'none';
  inspiration: string[];
}

export interface SeasonalTheme {
  id: SeasonalThemeId;
  name: string;
  subtitle: string;
  accentColor: string;
  secondaryAccent: string;
  bgGradient: string;
  bannerImage: string;
  ambientGlow: string;
  particleType: 'blossoms' | 'sunflares' | 'falling-leaves' | 'frost' | 'neon-grid';
  editorialHeadline: string;
  editorialDescription: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: ProductVariant;
  selectedSize?: string;
  selectedShade?: string;
}

export interface FilterState {
  category: Category | 'all';
  seasonalTheme: SeasonalThemeId | 'all';
  searchQuery: string;
  priceRange: [number, number];
  brand: string;
  isLimitedOnly: boolean;
}

export interface AiRecommendation {
  title: string;
  summary: string;
  stylingNotes: string[];
  suggestedProductIds: string[];
  seasonalPairingTip: string;
}
