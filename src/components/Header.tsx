import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORY_DESIGN_SYSTEMS } from '../data/categoryThemes';
import { Category } from '../types';
import { OrderHistoryModal } from './OrderHistoryModal';
import {
  ShoppingBag,
  Heart,
  SlidersHorizontal,
  Sparkles,
  Search,
  Layers,
  ShieldCheck,
  X,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  ExternalLink,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    activeCategory,
    setActiveCategory,
    cart,
    setIsCartOpen,
    wishlist,
    compareList,
    setIsCompareOpen,
    setIsAiStylistOpen,
    setAiStylistMode,
    filterState,
    setFilterState,
    showToast,
  } = useMarketplace();

  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);
  const [trackingNumberInput, setTrackingNumberInput] = useState('ELV-982314-US');
  const [activeTrackingOrder, setActiveTrackingOrder] = useState({
    id: 'ELV-982314-US',
    item: 'Atelier Velvet Corset Evening Gown',
    brand: 'Maison Ethereal',
    status: 'In Transit via DHL Express Flight 402',
    estDelivery: 'July 28, 2026',
    origin: 'Paris Atelier (CDG)',
    destination: 'Park Avenue, NY (JFK)',
    currentLocation: 'In Flight over Atlantic Ocean (Altitude 34,000 ft)',
    steps: [
      { title: 'Order Placed & Verified', time: 'July 24, 10:14 AM', completed: true },
      { title: 'Atelier Quality Inspection & Provenance Tagged', time: 'July 25, 02:30 PM', completed: true },
      { title: 'Dispatched from Paris Atelier Hub', time: 'July 26, 06:15 AM', completed: true },
      { title: 'In Transit — International Air Express', time: 'July 26, 09:40 AM', completed: true, active: true },
      { title: 'White-Glove Local Delivery (New York)', time: 'Estimated July 28', completed: false },
    ],
  });

  const activeCategoryDS = CATEGORY_DESIGN_SYSTEMS[activeCategory] || CATEGORY_DESIGN_SYSTEMS.home;
  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const categories: { id: Category; label: string; sub: string }[] = [
    { id: 'home', label: 'Boutique Home', sub: 'Global Edit' },
    { id: 'dresses', label: 'Dresses', sub: 'Gala & Runway' },
    { id: 'electronics', label: 'Electronics', sub: 'Spatial Audio' },
    { id: 'kids', label: 'Kids Wear', sub: 'Little Atelier' },
    { id: 'beauty', label: 'Beauty', sub: 'Soft Glam' },
    { id: 'tech', label: 'Tech & Gear', sub: 'Cyber Blueprint' },
    { id: 'living', label: 'Living', sub: 'Architectural' },
    { id: 'fashion', label: 'Fashion', sub: 'Haute Couture' },
    { id: 'watches', label: 'Watches', sub: 'High Horology' },
    { id: 'posts', label: 'Posts Feed', sub: 'Lookbook Posts' },
  ];

  const mockOrders = [
    {
      id: 'ELV-982314-US',
      date: 'July 24, 2026',
      item: 'Atelier Velvet Corset Evening Gown',
      brand: 'Maison Ethereal',
      total: 3850,
      status: 'In Transit',
      statusColor: 'text-[#1A1A1A] bg-[#E8E4DE]',
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 'ELV-871029-EU',
      date: 'July 18, 2026',
      item: 'Neural Spatial Audio Cinema Pod',
      brand: 'Acoustic Cybernetics',
      total: 1850,
      status: 'Delivered',
      statusColor: 'text-[#1A1A1A] bg-[#E8E4DE]',
      image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 'ELV-761920-FR',
      date: 'June 30, 2026',
      item: 'Leica Minimalist Monolith Mirrorless Camera',
      brand: 'Leica Optik',
      total: 6900,
      status: 'Delivered',
      statusColor: 'text-[#1A1A1A] bg-[#E8E4DE]',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=300&q=80',
    },
  ];

  const handleAiTrigger = (category: Category) => {
    if (category === 'fashion') setAiStylistMode('outfit');
    else if (category === 'beauty') setAiStylistMode('shade');
    else if (category === 'living') setAiStylistMode('room');
    else if (category === 'tech') setAiStylistMode('tech');
    else if (category === 'watches') setAiStylistMode('watch');
    else setAiStylistMode('outfit');

    setIsAiStylistOpen(true);
  };

  const handleSearchTracking = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumberInput.trim()) {
      showToast(`Tracking query loaded for ${trackingNumberInput.trim()}`);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#F5F2ED]/95 backdrop-blur-md border-b border-[#1A1A1A]/10 text-[#1A1A1A] transition-all duration-300">
      {/* QUICK ACTIONS BAR */}
      <div className="bg-[#1A1A1A] text-[#F5F2ED] text-[9px] uppercase tracking-[0.2em] font-sans py-2 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          {/* Quick Actions Title & Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-center sm:justify-start">
            <span className="text-[#F5F2ED]/50 font-bold tracking-widest uppercase">Quick Actions:</span>
            <button
              onClick={() => setIsOrdersModalOpen(true)}
              className="hover:bg-white/20 transition-all flex items-center gap-1.5 bg-white/10 px-2.5 py-0.5 rounded-full text-[#F5F2ED]"
            >
              <Package className="w-3 h-3 text-[#F5F2ED]" />
              <span>My Orders</span>
            </button>
            <button
              onClick={() => {
                setFilterState((prev) => ({
                  ...prev,
                  searchQuery: prev.searchQuery === 'wishlist' ? '' : 'wishlist',
                }));
                const catalogEl = document.getElementById('product-catalog');
                if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:bg-white/20 transition-all flex items-center gap-1.5 bg-white/10 px-2.5 py-0.5 rounded-full text-[#F5F2ED]"
            >
              <Heart className="w-3 h-3 text-[#F5F2ED]" />
              <span>Wishlist ({wishlist.length})</span>
            </button>
            <button
              onClick={() => setIsTrackingModalOpen(true)}
              className="hover:bg-white/20 transition-all flex items-center gap-1.5 bg-white/10 px-2.5 py-0.5 rounded-full text-[#F5F2ED]"
            >
              <Truck className="w-3 h-3 text-[#F5F2ED]" />
              <span>Track Shipping</span>
            </button>
          </div>

          {/* Right Hotline & Privileges */}
          <div className="hidden lg:flex items-center gap-4 text-[#F5F2ED]/60 text-[9px]">
            <span>100% Provenance & Authenticity Guaranteed</span>
            <span>•</span>
            <span>Worldwide Express Courier</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        {/* BRAND LOGO - LEFT CORNER */}
        <div className="flex flex-col items-start text-left">
          <button
            onClick={() => setActiveCategory('home')}
            className="group focus:outline-none text-left"
          >
            <span className="text-2xl sm:text-3xl md:text-4xl tracking-[0.35em] font-light uppercase font-serif text-[#1A1A1A] group-hover:opacity-75 transition-opacity block leading-none">
              ELEVATION
            </span>
          </button>
          <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.3em] text-[#1A1A1A]/60 font-sans font-medium mt-1">
            {activeCategoryDS.editorialHeader || 'HAUTE COUTURE & BOUTIQUE CURATION'}
          </span>
        </div>

        {/* RIGHT NAVIGATION & ACTIONS */}
        <div className="flex items-center gap-3 sm:gap-5 text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#1A1A1A]">
          {/* NAV LINKS: COLLECTIONS, JOURNAL, BESPOKE */}
          <div className="hidden lg:flex items-center gap-6 border-r border-[#1A1A1A]/15 pr-5">
            <button
              onClick={() => {
                const gridEl = document.getElementById('product-catalog');
                if (gridEl) gridEl.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:opacity-50 transition-opacity font-semibold"
            >
              Collections
            </button>
            <button
              onClick={() => setIsAiStylistOpen(true)}
              className="hover:opacity-50 transition-opacity"
            >
              The Journal
            </button>
            <button
              onClick={() => {
                setAiStylistMode('room');
                setIsAiStylistOpen(true);
              }}
              className="hover:opacity-50 transition-opacity"
            >
              Bespoke
            </button>
          </div>

          {/* SEARCH INPUT */}
          <div className="relative hidden sm:block w-36 md:w-48">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/60" />
            <input
              type="text"
              placeholder="SEARCH ATELIER..."
              value={filterState.searchQuery}
              onChange={(e) => setFilterState((prev) => ({ ...prev, searchQuery: e.target.value }))}
              className="w-full bg-[#E8E4DE]/60 border-b border-[#1A1A1A]/30 pl-8 pr-6 py-1.5 text-[10px] font-sans text-[#1A1A1A] placeholder-[#1A1A1A]/50 uppercase tracking-widest focus:outline-none focus:border-[#1A1A1A] focus:bg-[#E8E4DE] transition-all"
            />
            {filterState.searchQuery && (
              <button
                onClick={() => setFilterState((prev) => ({ ...prev, searchQuery: '' }))}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#1A1A1A]/60 hover:text-[#1A1A1A]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* AI STYLIST CALL BUTTON */}
          <button
            onClick={() => handleAiTrigger(activeCategory)}
            className="px-3.5 py-1.5 bg-[#1A1A1A] text-[#F5F2ED] border border-[#1A1A1A] text-[10px] uppercase tracking-[0.2em] font-sans font-semibold hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-[#1A1A1A] transition-all flex items-center gap-1.5 shadow-sm"
            title="Launch AI Stylist Concierge"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] group-hover:text-[#1A1A1A]" />
            <span className="hidden sm:inline">AI Stylist</span>
          </button>

          {/* COMPARE MATRIX */}
          <button
            onClick={() => setIsCompareOpen(true)}
            className="hover:opacity-50 transition-opacity relative p-1"
            title="Spec Comparison Matrix"
          >
            <Layers className="w-4 h-4 text-[#1A1A1A]" />
            {compareList.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#1A1A1A] text-[#F5F2ED] text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
                {compareList.length}
              </span>
            )}
          </button>

          {/* WISHLIST */}
          <button
            onClick={() => {
              setFilterState((prev) => ({
                ...prev,
                searchQuery: prev.searchQuery === 'wishlist' ? '' : 'wishlist',
              }));
            }}
            className="hover:opacity-50 transition-opacity relative p-1"
            title="Curated Wishlist"
          >
            <Heart className={`w-4 h-4 ${wishlist.length > 0 ? 'fill-[#1A1A1A] text-[#1A1A1A]' : 'text-[#1A1A1A]'}`} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#1A1A1A] text-[#F5F2ED] text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* CART / BAG */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="hover:opacity-50 transition-opacity flex items-center gap-1"
          >
            <ShoppingBag className="w-4 h-4 text-[#1A1A1A]" />
            <span>Cart ({totalCartCount})</span>
          </button>
        </div>
      </div>

      {/* CATEGORY DESIGN SYSTEM NAVIGATION TABS */}
      <div className="border-t border-[#1A1A1A]/10 bg-[#F5F2ED]/90 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-start sm:justify-center gap-4 sm:gap-8 py-2.5">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-[10px] uppercase tracking-[0.2em] font-sans transition-all whitespace-nowrap pb-0.5 border-b-2 ${
                  isActive
                    ? 'border-[#1A1A1A] text-[#1A1A1A] font-bold'
                    : 'border-transparent text-[#1A1A1A]/50 hover:text-[#1A1A1A]'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ORDER HISTORY MODAL */}
      <OrderHistoryModal
        isOpen={isOrdersModalOpen}
        onClose={() => setIsOrdersModalOpen(false)}
      />

      {/* TRACK SHIPPING MODAL */}
      {isTrackingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/60 backdrop-blur-sm animate-fadeIn font-sans">
          <div className="bg-[#F5F2ED] border border-[#1A1A1A]/20 p-6 sm:p-8 max-w-2xl w-full text-[#1A1A1A] space-y-6 text-left shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#1A1A1A]" />
                <h3 className="font-serif text-xl font-light italic">Track Live Atelier Shipping</h3>
              </div>
              <button
                onClick={() => setIsTrackingModalOpen(false)}
                className="p-1.5 border border-[#1A1A1A]/10 hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tracking Search Input */}
            <form onSubmit={handleSearchTracking} className="flex gap-2">
              <input
                type="text"
                value={trackingNumberInput}
                onChange={(e) => setTrackingNumberInput(e.target.value)}
                placeholder="Enter Tracking ID (e.g. ELV-982314-US)"
                className="flex-1 bg-[#E8E4DE] border border-[#1A1A1A]/20 px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none uppercase tracking-widest font-mono"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#1A1A1A] text-[#F5F2ED] text-[10px] uppercase tracking-widest hover:bg-black"
              >
                Track
              </button>
            </form>

            {/* Active Shipment Status Details */}
            <div className="bg-[#E8E4DE] border border-[#1A1A1A]/10 p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1A1A1A]/10 pb-3">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 block">TRACKING ID: {activeTrackingOrder.id}</span>
                  <h4 className="font-serif text-base text-[#1A1A1A]">{activeTrackingOrder.item}</h4>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 block">Est. Delivery</span>
                  <span className="font-serif text-sm font-light text-[#1A1A1A]">{activeTrackingOrder.estDelivery}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
                <div className="p-2.5 bg-[#F5F2ED] border border-[#1A1A1A]/10 space-y-0.5">
                  <span className="text-[9px] text-[#1A1A1A]/50 uppercase tracking-widest block">Origin Hub</span>
                  <span className="font-medium">{activeTrackingOrder.origin}</span>
                </div>
                <div className="p-2.5 bg-[#F5F2ED] border border-[#1A1A1A]/10 space-y-0.5">
                  <span className="text-[9px] text-[#1A1A1A]/50 uppercase tracking-widest block">Destination</span>
                  <span className="font-medium">{activeTrackingOrder.destination}</span>
                </div>
              </div>

              {/* Step Progress Timeline */}
              <div className="space-y-3 pt-2">
                <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/60 font-semibold block">
                  SHIPMENT TIMELINE:
                </span>
                <div className="space-y-3 pl-2 border-l-2 border-[#1A1A1A]/20 ml-2">
                  {activeTrackingOrder.steps.map((step, idx) => (
                    <div key={idx} className="relative pl-4">
                      <div className={`absolute -left-[13px] top-0.5 w-3 h-3 rounded-full border-2 ${
                        step.active ? 'bg-[#1A1A1A] border-[#1A1A1A] animate-ping' : step.completed ? 'bg-[#1A1A1A] border-[#1A1A1A]' : 'bg-[#F5F2ED] border-[#1A1A1A]/30'
                      }`} />
                      <div className="flex justify-between items-baseline text-xs">
                        <span className={`font-medium ${step.completed ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/40'}`}>{step.title}</span>
                        <span className="text-[9px] text-[#1A1A1A]/50">{step.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1A1A1A]/10 flex justify-end">
              <button
                onClick={() => setIsTrackingModalOpen(false)}
                className="px-4 py-2 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] uppercase tracking-widest text-[10px]"
              >
                Close Tracking
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

