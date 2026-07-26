import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { ProductVariant } from '../types';
import { Studio3DViewer } from './Studio3DViewer';
import { X, Star, ShoppingBag, Heart, ShieldCheck, Truck, RefreshCw, Check, Sparkles, Layers, Compass, Eye, Box, QrCode, Banknote, CreditCard } from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, addToCart, wishlist, toggleWishlist, toggleCompare, compareList } = useMarketplace();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [is3DMode, setIs3DMode] = useState<boolean>(true);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    selectedProduct?.variants?.[0]
  );
  const [selectedSize, setSelectedSize] = useState<string>('Medium');
  const [quantity, setQuantity] = useState(1);

  if (!selectedProduct) return null;

  const isWishlisted = wishlist.includes(selectedProduct.id);
  const isCompared = compareList.includes(selectedProduct.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/60 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#F5F2ED] border border-[#1A1A1A]/15 text-[#1A1A1A] shadow-2xl overflow-y-auto p-6 sm:p-8 space-y-6">
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 p-2 border border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
          {/* Left Gallery & 3D Spatial Inspector Section */}
          <div className="md:col-span-6 space-y-4">
            {/* View Mode Toggle Bar */}
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-2">
              <div className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#1A1A1A]" />
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] font-semibold text-[#1A1A1A]">
                  Atelier Inspection Mode
                </span>
              </div>

              <div className="flex items-center gap-1 bg-[#E8E4DE] p-1 border border-[#1A1A1A]/10 text-[9px] uppercase tracking-widest font-sans">
                <button
                  onClick={() => setIs3DMode(true)}
                  className={`px-2.5 py-1 flex items-center gap-1.5 transition-all ${
                    is3DMode
                      ? 'bg-[#1A1A1A] text-[#F5F2ED] font-semibold'
                      : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A]'
                  }`}
                >
                  <Box className="w-3 h-3 text-[#D4AF37]" />
                  <span>3D Studio</span>
                </button>
                <button
                  onClick={() => setIs3DMode(false)}
                  className={`px-2.5 py-1 flex items-center gap-1.5 transition-all ${
                    !is3DMode
                      ? 'bg-[#1A1A1A] text-[#F5F2ED] font-semibold'
                      : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A]'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>2D Gallery</span>
                </button>
              </div>
            </div>

            {/* Stage Container */}
            {is3DMode ? (
              <Studio3DViewer product={selectedProduct} activeImageIdx={activeImageIdx} />
            ) : (
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E8E4DE] border border-[#1A1A1A]/10 group">
                <img
                  src={selectedProduct.images[activeImageIdx] || selectedProduct.featuredImage}
                  alt={selectedProduct.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80';
                  }}
                  className="w-full h-full object-cover object-center"
                />
                <button
                  onClick={() => setIs3DMode(true)}
                  className="absolute bottom-3 left-3 px-3 py-1.5 text-[9px] font-sans uppercase tracking-widest bg-[#1A1A1A]/90 backdrop-blur-sm text-[#F5F2ED] border border-[#F5F2ED]/20 flex items-center gap-1.5 hover:bg-black transition-colors"
                >
                  <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Switch To 3D Studio</span>
                </button>
              </div>
            )}

            {/* Thumbnail Selectors */}
            {selectedProduct.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto scrollbar-none pb-1">
                {selectedProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveImageIdx(idx);
                      if (is3DMode) {
                        // Keep 3D mode responsive to image selection
                      }
                    }}
                    className={`w-16 h-16 overflow-hidden border transition-all ${
                      activeImageIdx === idx ? 'border-[#1A1A1A] opacity-100 ring-1 ring-[#1A1A1A]' : 'border-[#1A1A1A]/20 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img 
                      src={img} 
                      alt="thumbnail" 
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80';
                      }}
                      className="w-full h-full object-cover" 
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Info Section */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-sans text-[#1A1A1A]/60">
                <span className="uppercase tracking-widest text-[9px]">{selectedProduct.brand}</span>
                <div className="flex items-center gap-1 text-[#1A1A1A] font-sans">
                  <Star className="w-3.5 h-3.5 fill-[#1A1A1A] text-[#1A1A1A]" />
                  <span>{selectedProduct.rating} ({selectedProduct.reviewCount} reviews)</span>
                </div>
              </div>

              <h2 className="font-serif font-light text-2xl sm:text-3xl text-[#1A1A1A]">
                {selectedProduct.name}
              </h2>

              <div className="flex items-baseline gap-3">
                <span className="font-serif font-light text-2xl text-[#1A1A1A]">
                  ${selectedProduct.price.toLocaleString()}
                </span>
                {selectedProduct.originalPrice && (
                  <span className="text-sm text-[#1A1A1A]/40 line-through">
                    ${selectedProduct.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed font-sans">
                {selectedProduct.description}
              </p>

              {/* Variants / Color Selection */}
              {selectedProduct.variants && selectedProduct.variants.length > 0 && (
                <div className="space-y-2 pt-2">
                  <span className="text-[9px] font-sans text-[#1A1A1A]/60 uppercase tracking-widest">
                    Select Finish / Color:
                  </span>
                  <div className="flex items-center gap-2">
                    {selectedProduct.variants.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-3 py-1.5 text-xs font-sans flex items-center gap-2 border transition-all ${
                          selectedVariant?.id === variant.id
                            ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                            : 'bg-[#E8E4DE] text-[#1A1A1A] border-[#1A1A1A]/10'
                        }`}
                      >
                        {variant.colorHex && (
                          <span
                            className="w-3 h-3 rounded-full border border-black/20"
                            style={{ backgroundColor: variant.colorHex }}
                          />
                        )}
                        <span>{variant.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Fashion Size Selector */}
              {selectedProduct.category === 'fashion' && (
                <div className="space-y-2 pt-2">
                  <span className="text-[9px] font-sans text-[#1A1A1A]/60 uppercase tracking-widest">Size Fit:</span>
                  <div className="flex items-center gap-2 text-xs font-sans">
                    {['Small', 'Medium', 'Large', 'Custom Atelier'].map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3 py-1.5 border transition-all ${
                          selectedSize === sz
                            ? 'bg-[#1A1A1A] text-[#F5F2ED] font-bold border-[#1A1A1A]'
                            : 'bg-[#E8E4DE] text-[#1A1A1A]/60 border-[#1A1A1A]/10 hover:text-[#1A1A1A]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Specs Table */}
              {selectedProduct.specs && (
                <div className="pt-3 border-t border-[#1A1A1A]/10 space-y-2">
                  <span className="text-[9px] font-sans text-[#1A1A1A]/60 uppercase tracking-widest">
                    TECHNICAL SPECIFICATIONS:
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs font-sans">
                    {Object.entries(selectedProduct.specs).map(([k, v]) => (
                      <div key={k} className="p-2 bg-[#E8E4DE] border border-[#1A1A1A]/10">
                        <span className="text-[#1A1A1A]/50 block text-[9px] uppercase tracking-wider">{k}</span>
                        <span className="text-[#1A1A1A] font-serif">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bullet Details */}
              <div className="pt-2 space-y-1.5 text-xs text-[#1A1A1A]/80 font-sans">
                {selectedProduct.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-[#1A1A1A]/10 space-y-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    addToCart(
                      selectedProduct,
                      quantity,
                      selectedVariant,
                      selectedSize,
                      selectedProduct.shadeHex
                    );
                    setSelectedProduct(null);
                  }}
                  className="flex-1 py-3.5 bg-[#1A1A1A] text-[#F5F2ED] hover:bg-black text-[10px] uppercase tracking-[0.2em] font-sans flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Bag (${(selectedProduct.price * quantity).toLocaleString()})</span>
                </button>

                <button
                  onClick={() => toggleWishlist(selectedProduct.id)}
                  className={`p-3.5 border transition-all ${
                    isWishlisted ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]' : 'bg-[#E8E4DE] text-[#1A1A1A] border-[#1A1A1A]/10'
                  }`}
                >
                  <Heart className="w-4 h-4 fill-current" />
                </button>

                <button
                  onClick={() => toggleCompare(selectedProduct.id)}
                  className={`p-3.5 border transition-all ${
                    isCompared ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]' : 'bg-[#E8E4DE] text-[#1A1A1A] border-[#1A1A1A]/10'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-2 text-[9px] text-[#1A1A1A]/60 font-sans uppercase tracking-widest text-center pt-2">
                <div className="p-2 bg-[#E8E4DE] border border-[#1A1A1A]/10 flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#1A1A1A]" />
                  <span>Verified Authenticity</span>
                </div>
                <div className="p-2 bg-[#E8E4DE] border border-[#1A1A1A]/10 flex items-center justify-center gap-1">
                  <Truck className="w-3 h-3 text-[#1A1A1A]" />
                  <span>Express Courier</span>
                </div>
                <div className="p-2 bg-[#E8E4DE] border border-[#1A1A1A]/10 flex items-center justify-center gap-1">
                  <RefreshCw className="w-3 h-3 text-[#1A1A1A]" />
                  <span>30-Day Returns</span>
                </div>
              </div>

              {/* Flexible Atelier Payment Options */}
              <div className="pt-3 border-t border-[#1A1A1A]/10 space-y-2">
                <span className="text-[9px] font-sans text-[#1A1A1A]/60 uppercase tracking-widest block">
                  ACCEPTED PAYMENT METHODS AT CHECKOUT:
                </span>
                <div className="grid grid-cols-3 gap-2 text-[9px] font-sans">
                  <div className="p-2.5 bg-[#E8E4DE] border border-[#1A1A1A]/15 flex flex-col items-center text-center gap-1">
                    <QrCode className="w-4 h-4 text-[#D4AF37]" />
                    <span className="font-bold text-[#1A1A1A]">Instant QR Pay</span>
                    <span className="text-[8px] text-[#1A1A1A]/60">Scan Apple Pay / Banking</span>
                  </div>

                  <div className="p-2.5 bg-[#E8E4DE] border border-[#1A1A1A]/15 flex flex-col items-center text-center gap-1">
                    <Banknote className="w-4 h-4 text-[#D4AF37]" />
                    <span className="font-bold text-[#1A1A1A]">Cash On Delivery</span>
                    <span className="text-[8px] text-[#1A1A1A]/60">Settlement upon courier delivery</span>
                  </div>

                  <div className="p-2.5 bg-[#E8E4DE] border border-[#1A1A1A]/15 flex flex-col items-center text-center gap-1">
                    <CreditCard className="w-4 h-4 text-[#D4AF37]" />
                    <span className="font-bold text-[#1A1A1A]">Major Cards</span>
                    <span className="text-[8px] text-[#1A1A1A]/60">Visa, Mastercard, Amex, VIP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
