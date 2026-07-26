import React, { useState, useMemo } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { MOCK_PRODUCTS } from '../data/mockData';
import { ProductCard } from './ProductCard';
import { CATEGORY_DESIGN_SYSTEMS } from '../data/categoryThemes';
import { SlidersHorizontal, Grid, LayoutGrid, Sparkles, Filter, X } from 'lucide-react';

export const ProductGrid: React.FC = () => {
  const { activeCategory, filterState, setFilterState, wishlist } = useMarketplace();
  const ds = CATEGORY_DESIGN_SYSTEMS[activeCategory] || CATEGORY_DESIGN_SYSTEMS.home;

  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(60000);
  const [isLimitedOnly, setIsLimitedOnly] = useState<boolean>(false);
  const [gridColumns, setGridColumns] = useState<3 | 4>(3);

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((p) => {
      const rawQuery = filterState.searchQuery ? filterState.searchQuery.trim().toLowerCase() : '';

      if (rawQuery) {
        if (rawQuery === 'wishlist') {
          if (!wishlist.includes(p.id)) return false;
        } else {
          // Normalize query for typos like botential -> botanical, serm -> serum
          const q = rawQuery.replace(/botential/g, 'botanical').replace(/serm/g, 'serum');

          const matchName = p.name.toLowerCase().includes(q) || p.name.toLowerCase().includes(rawQuery);
          const matchBrand = p.brand.toLowerCase().includes(q) || p.brand.toLowerCase().includes(rawQuery);
          const matchTag = p.tags.some((t) => t.toLowerCase().includes(q) || t.toLowerCase().includes(rawQuery));
          const matchCategory = p.category.toLowerCase().includes(q) || p.category.toLowerCase().includes(rawQuery);
          const matchDesc = p.description.toLowerCase().includes(q) || p.description.toLowerCase().includes(rawQuery);
          const matchDetails = p.details.some((d) => d.toLowerCase().includes(q) || d.toLowerCase().includes(rawQuery));

          if (!matchName && !matchBrand && !matchTag && !matchCategory && !matchDesc && !matchDetails) {
            return false;
          }
        }
      } else {
        // Strict category filter when no search query is active
        if (activeCategory !== 'home' && p.category !== activeCategory) {
          return false;
        }
      }

      if (p.price > maxPrice) return false;
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
      if (isLimitedOnly && !p.isLimitedEdition) return false;

      return true;
    });
  }, [activeCategory, filterState.searchQuery, maxPrice, selectedBrand, isLimitedOnly, wishlist]);

  const availableBrands = useMemo(() => {
    const brands = MOCK_PRODUCTS.filter((p) => activeCategory === 'home' || p.category === activeCategory).map(
      (p) => p.brand
    );
    return Array.from(new Set(brands));
  }, [activeCategory]);

  const recommendedProducts = useMemo(() => {
    // Category interest logic:
    // If activeCategory is specific, select top items from that category AND complementary categories
    // (e.g., if activeCategory is 'dresses', recommend 'fashion' & 'beauty' & 'watches'; if 'electronics', recommend 'tech' & 'living')
    let picks = MOCK_PRODUCTS.filter((p) => {
      if (activeCategory === 'home') {
        return p.isNewDrop || p.isLimitedEdition || p.rating >= 4.9;
      }
      if (activeCategory === 'dresses') {
        return ['dresses', 'fashion', 'beauty', 'watches'].includes(p.category);
      }
      if (activeCategory === 'electronics') {
        return ['electronics', 'tech', 'living'].includes(p.category);
      }
      if (activeCategory === 'kids') {
        return ['kids', 'fashion', 'home'].includes(p.category);
      }
      if (activeCategory === 'fashion') {
        return ['fashion', 'dresses', 'beauty', 'watches'].includes(p.category);
      }
      if (activeCategory === 'tech') {
        return ['tech', 'electronics', 'living'].includes(p.category);
      }
      if (activeCategory === 'beauty') {
        return ['beauty', 'fashion', 'dresses'].includes(p.category);
      }
      if (activeCategory === 'watches') {
        return ['watches', 'fashion', 'dresses', 'tech'].includes(p.category);
      }
      return p.category === activeCategory || p.rating >= 4.8;
    });

    // Ensure variety and pick top 4 items
    if (picks.length < 4) {
      picks = MOCK_PRODUCTS;
    }
    return picks.slice(0, 4);
  }, [activeCategory]);

  return (
    <section id="product-catalog" className="py-16 bg-[#F5F2ED] text-[#1A1A1A] min-h-[600px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header & Control Toolbar */}
        <div className="flex flex-col space-y-4 pb-6 border-b border-[#1A1A1A]/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-1 text-left">
              <span className="text-[10px] font-sans uppercase tracking-[0.3em] opacity-60 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                {ds.name} Collection
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light italic text-[#1A1A1A]">
                Curated Catalog ({filteredProducts.length} Items)
              </h2>
            </div>

            {/* Quick Filter Bar */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Brand Filter */}
              <div className="flex items-center gap-2 bg-[#E8E4DE] px-3.5 py-1.5 border border-[#1A1A1A]/15 text-[10px] uppercase font-sans tracking-widest">
                <span className="opacity-60">Brand:</span>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="bg-transparent text-[#1A1A1A] font-bold focus:outline-none cursor-pointer"
                >
                  <option value="all" className="bg-[#F5F2ED]">
                    All Brands
                  </option>
                  {availableBrands.map((b) => (
                    <option key={b} value={b} className="bg-[#F5F2ED]">
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Max Slider */}
              <div className="flex items-center gap-2 bg-[#E8E4DE] px-3.5 py-1.5 border border-[#1A1A1A]/15 text-[10px] uppercase font-sans tracking-widest">
                <span className="opacity-60">Max:</span>
                <span className="font-bold text-[#1A1A1A]">${maxPrice.toLocaleString()}</span>
                <input
                  type="range"
                  min="100"
                  max="60000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-20 accent-[#1A1A1A] cursor-pointer"
                />
              </div>

              {/* Limited Edition Toggle */}
              <button
                onClick={() => setIsLimitedOnly(!isLimitedOnly)}
                className={`px-3.5 py-1.5 text-[10px] uppercase font-sans tracking-widest transition-all border ${
                  isLimitedOnly
                    ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                    : 'bg-[#E8E4DE] text-[#1A1A1A]/70 border-[#1A1A1A]/15 hover:text-[#1A1A1A]'
                }`}
              >
                Limited Only
              </button>

              {/* Reset Filters */}
              {(selectedBrand !== 'all' || maxPrice < 60000 || isLimitedOnly || filterState.searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedBrand('all');
                    setMaxPrice(60000);
                    setIsLimitedOnly(false);
                    setFilterState((prev) => ({ ...prev, searchQuery: '' }));
                  }}
                  className="p-1.5 bg-[#E8E4DE] text-[#1A1A1A] border border-[#1A1A1A]/20 hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors"
                  title="Reset Filters"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Layout Density Switcher */}
              <div className="hidden sm:flex items-center gap-1 bg-[#E8E4DE] p-1 border border-[#1A1A1A]/15">
                <button
                  onClick={() => setGridColumns(3)}
                  className={`p-1.5 ${gridColumns === 3 ? 'bg-[#1A1A1A] text-[#F5F2ED]' : 'text-[#1A1A1A]/50'}`}
                  title="3 Column Grid"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGridColumns(4)}
                  className={`p-1.5 ${gridColumns === 4 ? 'bg-[#1A1A1A] text-[#F5F2ED]' : 'text-[#1A1A1A]/50'}`}
                  title="4 Column Grid"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Department & Gender Category Filter Chips */}
          <div className="flex items-center gap-2 pt-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-sans uppercase tracking-widest opacity-50 whitespace-nowrap mr-1">
              Filter Edit:
            </span>
            <button
              onClick={() => setFilterState((prev) => ({ ...prev, searchQuery: '' }))}
              className={`px-3 py-1 text-[10px] font-sans uppercase tracking-widest border transition-all whitespace-nowrap ${
                !filterState.searchQuery
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                  : 'bg-[#E8E4DE] text-[#1A1A1A]/70 border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => setFilterState((prev) => ({ ...prev, searchQuery: 'men' }))}
              className={`px-3 py-1 text-[10px] font-sans uppercase tracking-widest border transition-all whitespace-nowrap ${
                filterState.searchQuery?.toLowerCase() === 'men'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                  : 'bg-[#E8E4DE] text-[#1A1A1A]/70 border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
              }`}
            >
              Men’s Sartorial
            </button>
            <button
              onClick={() => setFilterState((prev) => ({ ...prev, searchQuery: 'women' }))}
              className={`px-3 py-1 text-[10px] font-sans uppercase tracking-widest border transition-all whitespace-nowrap ${
                filterState.searchQuery?.toLowerCase() === 'women'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                  : 'bg-[#E8E4DE] text-[#1A1A1A]/70 border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
              }`}
            >
              Women’s Couture
            </button>
            <button
              onClick={() => setFilterState((prev) => ({ ...prev, searchQuery: 'dress' }))}
              className={`px-3 py-1 text-[10px] font-sans uppercase tracking-widest border transition-all whitespace-nowrap ${
                filterState.searchQuery?.toLowerCase() === 'dress' || filterState.searchQuery?.toLowerCase() === 'dresses'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                  : 'bg-[#E8E4DE] text-[#1A1A1A]/70 border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
              }`}
            >
              Dresses & Gowns
            </button>
            <button
              onClick={() => setFilterState((prev) => ({ ...prev, searchQuery: '3D' }))}
              className={`px-3 py-1 text-[10px] font-sans uppercase tracking-widest border transition-all whitespace-nowrap flex items-center gap-1 ${
                filterState.searchQuery?.toLowerCase() === '3d'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                  : 'bg-[#E8E4DE] text-[#1A1A1A]/70 border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              3D Interactive Models
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              gridColumns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-8`}
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center space-y-3 bg-[#E8E4DE]/50 border border-[#1A1A1A]/10">
            <Filter className="w-8 h-8 mx-auto text-[#1A1A1A]/40" />
            <h3 className="font-serif text-lg text-[#1A1A1A]">No items match your selected parameters</h3>
            <p className="text-xs text-[#1A1A1A]/60 max-w-sm mx-auto font-sans">
              Try adjusting your price range, clearing brand selection, or switching categories.
            </p>
            <button
              onClick={() => {
                setSelectedBrand('all');
                setMaxPrice(60000);
                setIsLimitedOnly(false);
                setFilterState((prev) => ({ ...prev, searchQuery: '' }));
              }}
              className="mt-2 border border-[#1A1A1A] bg-[#1A1A1A] text-[#F5F2ED] px-6 py-2 text-[10px] font-sans uppercase tracking-widest hover:bg-transparent hover:text-[#1A1A1A] transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}
        {/* Recommended for You Section */}
        <div className="pt-16 border-t border-[#1A1A1A]/10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
            <div className="space-y-1">
              <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#1A1A1A]/50 font-bold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#1A1A1A]" />
                Personalized Interest Engine
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light italic text-[#1A1A1A]">
                Recommended for You
              </h3>
            </div>
            <p className="text-xs text-[#1A1A1A]/60 max-w-md font-sans">
              Handpicked luxury releases matched to your interest in{' '}
              <span className="font-semibold text-[#1A1A1A]">{ds.name}</span> and related high-craft categories.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedProducts.map((p) => (
              <ProductCard key={`rec-${p.id}`} product={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
