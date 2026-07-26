import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORY_DESIGN_SYSTEMS } from '../data/categoryThemes';
import { SEASONAL_THEMES } from '../data/seasonalThemes';
import { Sparkles, ArrowRight } from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const {
    activeCategory,
    activeSeasonalTheme,
    setIsAiStylistOpen,
    setAiStylistMode,
  } = useMarketplace();

  const ds = CATEGORY_DESIGN_SYSTEMS[activeCategory] || CATEGORY_DESIGN_SYSTEMS.home;
  const theme = SEASONAL_THEMES[activeSeasonalTheme] || SEASONAL_THEMES.autumn;

  return (
    <section className="relative overflow-hidden bg-[#F5F2ED] border-b border-[#1A1A1A]/10 text-[#1A1A1A]">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px]">
        {/* LEFT MAIN EDITORIAL HERO STAGE */}
        <div className="lg:col-span-7 bg-[#E8E4DE] p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#1A1A1A]/10">
          {/* Top Editorial Floating Card */}
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] font-sans opacity-60 mb-2">
                {ds.editorialHeader}
              </p>
              <span className="inline-block border border-[#1A1A1A]/20 bg-[#F5F2ED]/60 px-3 py-1 text-[9px] uppercase tracking-widest font-sans">
                {theme.editorialHeadline}
              </span>
            </div>

            <div className="hidden sm:flex w-36 h-28 bg-[#D1C9BC] border border-[#1A1A1A]/10 shadow-lg items-center justify-center italic text-[11px] text-[#1A1A1A]/60 font-serif">
              Editorial Nº 42
            </div>
          </div>

          {/* Center Heading Title */}
          <div className="my-8 sm:my-12 space-y-6">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight font-light italic font-serif text-[#2A2A2A]">
              {activeCategory === 'home' && (
                <>
                  The Silence <br />
                  <span className="not-italic">of Form</span>
                </>
              )}
              {activeCategory === 'fashion' && (
                <>
                  Sculptural <br />
                  <span className="not-italic">Atelier Silhouettes</span>
                </>
              )}
              {activeCategory === 'beauty' && (
                <>
                  Organic <br />
                  <span className="not-italic">Luminosity & Glow</span>
                </>
              )}
              {activeCategory === 'tech' && (
                <>
                  Monolith <br />
                  <span className="not-italic">Precision Gear</span>
                </>
              )}
              {activeCategory === 'living' && (
                <>
                  Living Space <br />
                  <span className="not-italic">& Sanctuaries</span>
                </>
              )}
              {activeCategory === 'watches' && (
                <>
                  Legacy of Time <br />
                  <span className="not-italic">& Horology</span>
                </>
              )}
              {activeCategory === 'dresses' && (
                <>
                  Haute Couture <br />
                  <span className="not-italic">Evening Gowns & Silk</span>
                </>
              )}
              {activeCategory === 'electronics' && (
                <>
                  Consumer <br />
                  <span className="not-italic">Electronics & Gear</span>
                </>
              )}
              {activeCategory === 'kids' && (
                <>
                  Little Atelier <br />
                  <span className="not-italic">& Junior Luxury</span>
                </>
              )}
              {activeCategory === 'posts' && (
                <>
                  Editorial Posts <br />
                  <span className="not-italic">& Lookbook Feed</span>
                </>
              )}
            </h1>

            <p className="text-xs sm:text-sm text-[#1A1A1A]/70 max-w-lg leading-relaxed font-sans">
              {ds.tagline}. {theme.editorialDescription} Elevating artisanal heritage with modern precision.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <button
                onClick={() => {
                  const gridEl = document.getElementById('product-catalog');
                  if (gridEl) gridEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border border-[#1A1A1A] bg-transparent text-[#1A1A1A] px-8 py-3 text-[10px] uppercase tracking-[0.2em] font-sans hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors flex items-center gap-2"
              >
                <span>Explore the Look</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  if (activeCategory === 'fashion') setAiStylistMode('outfit');
                  else if (activeCategory === 'beauty') setAiStylistMode('shade');
                  else if (activeCategory === 'living') setAiStylistMode('room');
                  else if (activeCategory === 'tech') setAiStylistMode('tech');
                  else setAiStylistMode('watch');
                  setIsAiStylistOpen(true);
                }}
                className="border border-[#1A1A1A]/30 bg-[#F5F2ED]/80 text-[#1A1A1A] px-6 py-3 text-[10px] uppercase tracking-[0.2em] font-sans hover:border-[#1A1A1A] transition-colors flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Launch {ds.specialWidget.replace('_', ' ')} AI</span>
              </button>
            </div>
          </div>

          {/* Bottom References */}
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-sans opacity-60">
            <span>Curation:</span>
            <div className="flex gap-3 font-serif italic text-xs">
              {ds.inspiration.map((brand) => (
                <span key={brand}>{brand}</span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT EDITORIAL MAISON SECTION */}
        <div className="lg:col-span-5 bg-[#171614] text-[#F5F2ED] relative overflow-hidden flex flex-col justify-between min-h-[520px]">
          {/* High-End Editorial Photography Background with Subtle Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Maison ELEVATION Sanctuary"
              className="w-full h-full object-cover opacity-25 filter brightness-75 contrast-110 transform scale-105 transition-transform duration-1000 hover:scale-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171614] via-[#171614]/80 to-transparent"></div>
          </div>

          {/* Content Layer */}
          <div className="relative z-10 p-8 sm:p-10 flex flex-col justify-between h-full space-y-6">
            {/* Header / Brand Philosophy Header */}
            <div>
              <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-3 mb-5">
                <span className="text-[9px] uppercase tracking-[0.35em] font-sans font-semibold text-[#D4AF37]">
                  MAISON ELEVATION — EDITORIAL
                </span>
                <span className="text-[9px] uppercase tracking-widest font-mono text-[#F5F2ED]/50">
                  VOL. IV
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#F5F2ED] leading-snug mb-3">
                The Art of <span className="italic font-normal text-[#D4AF37]">Quiet Elegance</span> & Architectural Form
              </h2>

              <p className="text-xs text-[#F5F2ED]/75 font-sans leading-relaxed">
                Maison ELEVATION stands at the intersection of heritage atelier craftsmanship and modern spatial harmony. Every piece is curated as an enduring investment in aesthetic discipline.
              </p>
            </div>

            {/* Curated Maison Pillars with High-End Photography Vignettes */}
            <div className="space-y-3.5 my-2">
              <div className="group relative overflow-hidden bg-black/40 border border-white/10 p-3.5 rounded-sm hover:border-[#D4AF37]/60 transition-all duration-300">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 shrink-0 rounded overflow-hidden border border-white/10">
                    <img
                      src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=300&q=80"
                      alt="L'Art de Vivre"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <h4 className="text-xs font-serif text-[#F5F2ED] font-medium tracking-wide">
                        I. L&apos;Art de Vivre
                      </h4>
                      <span className="text-[9px] font-sans text-[#D4AF37] uppercase tracking-widest">
                        Sanctuary
                      </span>
                    </div>
                    <p className="text-[11px] text-[#F5F2ED]/60 font-sans truncate">
                      Sculptural furnishings, honed travertine, and warm ambient light.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden bg-black/40 border border-white/10 p-3.5 rounded-sm hover:border-[#D4AF37]/60 transition-all duration-300">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 shrink-0 rounded overflow-hidden border border-white/10">
                    <img
                      src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=300&q=80"
                      alt="Haute Savoir-Faire"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <h4 className="text-xs font-serif text-[#F5F2ED] font-medium tracking-wide">
                        II. Haute Savoir-Faire
                      </h4>
                      <span className="text-[9px] font-sans text-[#D4AF37] uppercase tracking-widest">
                        Couture
                      </span>
                    </div>
                    <p className="text-[11px] text-[#F5F2ED]/60 font-sans truncate">
                      Hand-finished Mongolian cashmere & structured runway silhouettes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden bg-black/40 border border-white/10 p-3.5 rounded-sm hover:border-[#D4AF37]/60 transition-all duration-300">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 shrink-0 rounded overflow-hidden border border-white/10">
                    <img
                      src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80"
                      alt="Monolith Precision"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <h4 className="text-xs font-serif text-[#F5F2ED] font-medium tracking-wide">
                        III. Monolith Precision
                      </h4>
                      <span className="text-[9px] font-sans text-[#D4AF37] uppercase tracking-widest">
                        Acoustics
                      </span>
                    </div>
                    <p className="text-[11px] text-[#F5F2ED]/60 font-sans truncate">
                      Titanium spatial audio gear and high horology precision tools.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Quote & Heritage Hallmark */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-sans text-[#F5F2ED]/60 uppercase tracking-widest">
              <span>Authenticity Verified</span>
              <span className="font-serif italic text-[#D4AF37] text-xs">Atelier ELEVATION Paris</span>
              <span>Global Concierge</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
