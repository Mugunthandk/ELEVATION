import React, { createContext, useContext, useState, useEffect } from 'react';
import { Category, SeasonalThemeId, Product, ProductVariant, CartItem, FilterState } from '../types';
import { CATEGORY_DESIGN_SYSTEMS } from '../data/categoryThemes';
import { SEASONAL_THEMES } from '../data/seasonalThemes';

interface MarketplaceContextType {
  activeCategory: Category;
  setActiveCategory: (category: Category) => void;
  activeSeasonalTheme: SeasonalThemeId;
  setActiveSeasonalTheme: (theme: SeasonalThemeId) => void;
  isAutoSeasonal: boolean;
  setIsAutoSeasonal: (auto: boolean) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedVariant?: ProductVariant, selectedSize?: string, selectedShade?: string) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  compareList: string[];
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;
  isCompareOpen: boolean;
  setIsCompareOpen: (open: boolean) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  isAiStylistOpen: boolean;
  setIsAiStylistOpen: (open: boolean) => void;
  aiStylistMode: 'outfit' | 'shade' | 'room' | 'tech' | 'watch';
  setAiStylistMode: (mode: 'outfit' | 'shade' | 'room' | 'tech' | 'watch') => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeCategory, setActiveCategory] = useState<Category>('home');
  const [activeSeasonalTheme, setActiveSeasonalTheme] = useState<SeasonalThemeId>('autumn');
  const [isAutoSeasonal, setIsAutoSeasonal] = useState<boolean>(false);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [isAiStylistOpen, setIsAiStylistOpen] = useState<boolean>(false);
  const [aiStylistMode, setAiStylistMode] = useState<'outfit' | 'shade' | 'room' | 'tech' | 'watch'>('outfit');

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [filterState, setFilterState] = useState<FilterState>({
    category: 'all',
    seasonalTheme: 'all',
    searchQuery: '',
    priceRange: [0, 60000],
    brand: 'all',
    isLimitedOnly: false,
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  // Sync auto seasonal detection if enabled
  useEffect(() => {
    if (isAutoSeasonal) {
      const month = new Date().getMonth();
      if (month >= 2 && month <= 4) setActiveSeasonalTheme('spring');
      else if (month >= 5 && month <= 7) setActiveSeasonalTheme('summer');
      else if (month >= 8 && month <= 10) setActiveSeasonalTheme('autumn');
      else setActiveSeasonalTheme('winter');
    }
  }, [isAutoSeasonal]);

  const addToCart = (
    product: Product,
    quantity = 1,
    selectedVariant?: ProductVariant,
    selectedSize?: string,
    selectedShade?: string
  ) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedVariant?.id === selectedVariant?.id &&
          item.selectedSize === selectedSize &&
          item.selectedShade === selectedShade
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity, selectedVariant, selectedSize, selectedShade }];
    });

    showToast(`Added "${product.name}" to your shopping bag.`);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, variantId?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && (!variantId || item.selectedVariant?.id === variantId))
      )
    );
    showToast('Item removed from shopping bag.');
  };

  const updateCartQuantity = (productId: string, quantity: number, variantId?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === productId && (!variantId || item.selectedVariant?.id === variantId)) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from curated wishlist.');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Added to curated wishlist.');
        return [...prev, productId];
      }
    });
  };

  const toggleCompare = (productId: string) => {
    setCompareList((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 4) {
        showToast('You can compare up to 4 items simultaneously.');
        return prev;
      }
      showToast('Added item to comparison matrix.');
      return [...prev, productId];
    });
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  return (
    <MarketplaceContext.Provider
      value={{
        activeCategory,
        setActiveCategory,
        activeSeasonalTheme,
        setActiveSeasonalTheme,
        isAutoSeasonal,
        setIsAutoSeasonal,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        wishlist,
        toggleWishlist,
        compareList,
        toggleCompare,
        clearCompare,
        isCompareOpen,
        setIsCompareOpen,
        selectedProduct,
        setSelectedProduct,
        filterState,
        setFilterState,
        isAiStylistOpen,
        setIsAiStylistOpen,
        aiStylistMode,
        setAiStylistMode,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};
