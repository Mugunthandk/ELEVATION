import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { MOCK_HOTSPOTS, MOCK_PRODUCTS } from '../data/mockData';
import { Category } from '../types';
import { ShoppingBag, Eye, Sparkles } from 'lucide-react';

export const InteractiveHotspots: React.FC = () => {
  const { activeCategory, setSelectedProduct, addToCart } = useMarketplace();

  const hotspotData = MOCK_HOTSPOTS[activeCategory] || MOCK_HOTSPOTS.fashion;

  const [activePinId, setActivePinId] = useState<string | null>(hotspotData.hotspots[0]?.id || null);

  const currentHotspots = hotspotData.hotspots;
  const activeHotspot = currentHotspots.find((h) => h.id === activePinId) || currentHotspots[0];
  const matchedProduct = MOCK_PRODUCTS.find((p) => p.id === activeHotspot?.productId);

  return (
    <section className="py-12 bg-[#F5F2ED] border-t border-b border-[#1A1A1A]/10 text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <span className="text-[10px] font-sans font-medium text-[#1A1A1A]/60 tracking-[0.25em] uppercase flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#1A1A1A]" />
            INTERACTIVE CURATED SPACES
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light italic text-[#1A1A1A]">
            {hotspotData.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#1A1A1A]/70 font-sans">
            Select interactive pin markers on the editorial composition to view specifications and add directly to your bag.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#E8E4DE]/60 p-4 sm:p-6 border border-[#1A1A1A]/10">
          {/* Left Hotspot Image Stage */}
          <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden border border-[#1A1A1A]/10 group">
            <img
              src={hotspotData.image}
              alt={hotspotData.title}
              className="w-full h-full object-cover object-center"
            />

            {/* Clickable Pins */}
            {hotspotData.hotspots.map((pin) => {
              const isSelected = pin.id === activePinId;
              return (
                <button
                  key={pin.id}
                  onClick={() => setActivePinId(pin.id)}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full transition-all duration-300 z-20 focus:outline-none ${
                    isSelected
                      ? 'bg-[#1A1A1A] text-[#F5F2ED] scale-125 shadow-lg'
                      : 'bg-[#F5F2ED]/90 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] scale-100'
                  }`}
                  title={pin.title}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-current block relative z-10" />
                </button>
              );
            })}
          </div>

          {/* Right Selected Pin Product Preview Card */}
          <div className="lg:col-span-4 flex flex-col justify-between p-5 bg-[#F5F2ED] border border-[#1A1A1A]/10 space-y-4 text-left">
            {matchedProduct ? (
              <>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[10px] uppercase font-sans tracking-widest text-[#1A1A1A]/60">
                    <span>Hotspot Spotlight</span>
                    <span className="px-2 py-0.5 bg-[#1A1A1A] text-[#F5F2ED] font-bold font-serif">
                      ${matchedProduct.price.toLocaleString()}
                    </span>
                  </div>

                  <div className="aspect-[4/3] overflow-hidden border border-[#1A1A1A]/10">
                    <img
                      src={matchedProduct.featuredImage}
                      alt={matchedProduct.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  <div>
                    <span className="text-[9px] font-sans text-[#1A1A1A]/50 uppercase tracking-widest">{matchedProduct.brand}</span>
                    <h3 className="font-serif font-light text-base text-[#1A1A1A]">{matchedProduct.name}</h3>
                    <p className="text-xs text-[#1A1A1A]/70 line-clamp-2 leading-relaxed mt-1 font-sans">
                      {matchedProduct.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1A1A1A]/10 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedProduct(matchedProduct)}
                    className="flex-1 py-2 px-3 border border-[#1A1A1A]/30 text-[#1A1A1A] text-[10px] uppercase tracking-widest font-sans hover:border-[#1A1A1A] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Inspect</span>
                  </button>

                  <button
                    onClick={() => addToCart(matchedProduct)}
                    className="flex-1 py-2 px-3 border border-[#1A1A1A] bg-[#1A1A1A] text-[#F5F2ED] text-[10px] uppercase tracking-widest font-sans hover:bg-transparent hover:text-[#1A1A1A] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </>
            ) : (
              <p className="text-xs text-[#1A1A1A]/50 italic">Select a pin on the image to view product details.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
