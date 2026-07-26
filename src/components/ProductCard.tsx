import React, { useState, useRef } from 'react';
import { Product } from '../types';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORY_DESIGN_SYSTEMS } from '../data/categoryThemes';
import { Heart, ShoppingBag, Eye, Star, Layers, Sparkles, Check, ZoomIn } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    cart,
    addToCart,
    wishlist,
    toggleWishlist,
    compareList,
    toggleCompare,
    setSelectedProduct,
  } = useMarketplace();

  const [isHovered, setIsHovered] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareList.includes(product.id);
  const isInBag = cart.some((item) => item.product.id === product.id);

  const imagesList = product.images && product.images.length > 0 ? product.images : [product.featuredImage];
  const activeImage = imagesList[currentImgIndex] || product.featuredImage;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setZoomPos({ x: 50, y: 50 });
  };

  return (
    <div
      className="group relative border border-[#1A1A1A]/10 bg-[#F5F2ED] transition-all duration-300 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Image Container with Interactive Hover-To-Zoom */}
      <div
        ref={containerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onClick={() => setSelectedProduct(product)}
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#E8E4DE] cursor-crosshair group/img"
      >
        <img
          src={activeImage}
          alt={product.name}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80';
          }}
          style={{
            transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
            transform: isHovered ? 'scale(2.2)' : 'scale(1)',
            transition: isHovered ? 'transform 0.15s ease-out' : 'transform 0.4s ease-in-out',
          }}
          className="w-full h-full object-cover object-center filter contrast-[1.02] pointer-events-none select-none"
          loading="lazy"
        />

        {/* Live Zoom Lens Indicator */}
        {isHovered && (
          <div className="absolute bottom-12 right-3 z-20 px-2 py-1 bg-[#1A1A1A]/85 backdrop-blur-md text-[#F5F2ED] text-[8px] font-mono tracking-widest uppercase flex items-center gap-1.5 pointer-events-none border border-[#F5F2ED]/20 shadow-lg animate-fadeIn">
            <ZoomIn className="w-3 h-3 text-[#F5F2ED]" />
            <span>2.2X ZOOM</span>
          </div>
        )}

        {/* Multiple Image Preview Dots on Card */}
        {imagesList.length > 1 && (
          <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1 bg-[#1A1A1A]/70 backdrop-blur-md px-2 py-1 rounded-full border border-[#F5F2ED]/20 opacity-80 group-hover/img:opacity-100 transition-opacity">
            {imagesList.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImgIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  currentImgIndex === idx ? 'bg-[#F5F2ED] w-3.5' : 'bg-[#F5F2ED]/40 hover:bg-[#F5F2ED]/80 w-1.5'
                }`}
                title={`View view ${idx + 1}`}
              />
            ))}
          </div>
        )}

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.isLimitedEdition && (
            <span className="px-2.5 py-0.5 text-[9px] font-sans uppercase tracking-widest bg-[#1A1A1A] text-[#F5F2ED]">
              Limited Edition
            </span>
          )}
          {product.isNewDrop && (
            <span className="px-2.5 py-0.5 text-[9px] font-sans uppercase tracking-widest border border-[#1A1A1A] bg-[#F5F2ED] text-[#1A1A1A]">
              New Drop
            </span>
          )}
        </div>

        {/* Top Right Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`p-2 transition-all border ${
              isWishlisted
                ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                : 'bg-[#F5F2ED]/90 text-[#1A1A1A] border-[#1A1A1A]/20 hover:bg-[#1A1A1A] hover:text-[#F5F2ED]'
            }`}
            title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart className="w-3.5 h-3.5 fill-current" />
          </button>

          {/* Compare Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(product.id);
            }}
            className={`p-2 transition-all border ${
              isCompared
                ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                : 'bg-[#F5F2ED]/90 text-[#1A1A1A] border-[#1A1A1A]/20 hover:bg-[#1A1A1A] hover:text-[#F5F2ED]'
            }`}
            title="Compare Specs"
          >
            <Layers className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quick View Floating Overlay on Hover */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-[#1A1A1A]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProduct(product);
            }}
            className="px-4 py-2 border border-[#F5F2ED] bg-transparent text-[#F5F2ED] text-[9px] uppercase font-sans tracking-[0.2em] hover:bg-[#F5F2ED] hover:text-[#1A1A1A] transition-colors flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick Inspect
          </button>
        </div>
      </div>

      {/* Card Content Details */}
      <div className="p-5 flex flex-col justify-between flex-1 gap-4 text-left">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[9px] font-sans uppercase tracking-[0.2em] text-[#1A1A1A]/50">
            <span>{product.brand}</span>
            <div className="flex items-center gap-1 text-[#1A1A1A]">
              <Star className="w-3 h-3 fill-[#1A1A1A] text-[#1A1A1A]" />
              <span className="font-serif">{product.rating}</span>
            </div>
          </div>

          <h3
            onClick={() => setSelectedProduct(product)}
            className="font-serif font-light text-base text-[#1A1A1A] hover:underline cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-[#1A1A1A]/70 line-clamp-2 leading-relaxed font-sans">
            {product.description}
          </p>

          {/* Beauty Category Shade Swatches */}
          {product.category === 'beauty' && product.shadeHex && (
            <div className="flex items-center gap-1.5 pt-1">
              <span className="text-[9px] text-[#1A1A1A]/50 uppercase font-sans tracking-widest">Shade:</span>
              <span
                className="w-3.5 h-3.5 rounded-full border border-[#1A1A1A]/30"
                style={{ backgroundColor: product.shadeHex }}
              />
            </div>
          )}

          {/* Tech / Watch Category Spec Highlights */}
          {product.specs && (
            <div className="pt-1 flex flex-wrap gap-1">
              {Object.entries(product.specs).slice(0, 2).map(([key, val]) => (
                <span key={key} className="text-[9px] font-sans uppercase tracking-widest bg-[#E8E4DE] text-[#1A1A1A] px-2 py-0.5 border border-[#1A1A1A]/10">
                  {key}: {val}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer Price & Add To Cart Button */}
        <div className="pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="font-serif font-light text-base text-[#1A1A1A]">
              ${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#1A1A1A]/40 line-through font-serif">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(product)}
            className={`px-3.5 py-1.5 border text-[10px] font-sans uppercase tracking-widest transition-all flex items-center gap-1.5 ${
              isInBag
                ? 'border-[#1A1A1A] bg-[#1A1A1A] text-[#F5F2ED]'
                : 'border-[#1A1A1A] bg-transparent text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED]'
            }`}
          >
            {isInBag ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
            <span>{isInBag ? 'In Bag' : 'Add'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
