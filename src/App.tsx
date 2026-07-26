import React from 'react';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import { SeasonalThemeBar } from './components/SeasonalThemeBar';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { InteractiveHotspots } from './components/InteractiveHotspots';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AIStylistDrawer } from './components/AIStylistDrawer';
import { CartDrawer } from './components/CartDrawer';
import { CompareModal } from './components/CompareModal';
import { Footer } from './components/Footer';
import { SEASONAL_THEMES } from './data/seasonalThemes';
import { CATEGORY_DESIGN_SYSTEMS } from './data/categoryThemes';
import { CheckCircle } from 'lucide-react';

const MarketplaceApp: React.FC = () => {
  const { activeCategory, activeSeasonalTheme, toastMessage } = useMarketplace();

  const currentTheme = SEASONAL_THEMES[activeSeasonalTheme] || SEASONAL_THEMES.autumn;
  const currentDS = CATEGORY_DESIGN_SYSTEMS[activeCategory] || CATEGORY_DESIGN_SYSTEMS.home;

  return (
    <div
      className={`min-h-screen bg-[#F5F2ED] font-serif text-[#1A1A1A] transition-colors duration-500 relative selection:bg-[#1A1A1A] selection:text-[#F5F2ED] overflow-x-hidden`}
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A1A1A] border border-[#1A1A1A]/20 text-[#F5F2ED] text-xs font-sans uppercase tracking-widest py-3 px-5 rounded-none shadow-2xl flex items-center gap-2 animate-bounce">
          <CheckCircle className="w-4 h-4 text-[#F5F2ED]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Side Vertical Watermark from Artistic Flair Design */}
      <aside className="fixed top-1/2 -right-16 -translate-y-1/2 rotate-90 z-20 hidden xl:block pointer-events-none opacity-30">
        <p className="text-[10px] uppercase tracking-[0.5em] font-sans text-[#1A1A1A]">
          — Defining Excellence Since 1994 —
        </p>
      </aside>

      {/* Top Floating Seasonal Theme Switcher Bar */}
      <SeasonalThemeBar />

      {/* Header Navigation */}
      <Header />

      {/* Main Content Area */}
      <main>
        {/* Category & Seasonal Hero Banner */}
        <HeroBanner />

        {/* Interactive "Shop the Look / Room" Hotspots Stage */}
        <InteractiveHotspots />

        {/* Product Catalog Grid & Filters */}
        <ProductGrid />
      </main>

      {/* Footer */}
      <Footer />

      {/* Drawers & Modals */}
      <ProductDetailModal />
      <AIStylistDrawer />
      <CartDrawer />
      <CompareModal />
    </div>
  );
};

export default function App() {
  return (
    <MarketplaceProvider>
      <MarketplaceApp />
    </MarketplaceProvider>
  );
}
