import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORY_DESIGN_SYSTEMS } from '../data/categoryThemes';
import { Category } from '../types';
import { Sparkles, ShieldCheck, ArrowRight, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveCategory, showToast } = useMarketplace();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      showToast('Subscribed to ELEVATION Private Editorial Drops.');
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#1A1A1A] border-t border-white/10 text-[#F5F2ED] py-16 text-left font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          {/* Brand Philosophy */}
          <div className="md:col-span-4 space-y-4">
            <span className="font-serif tracking-[0.3em] text-2xl font-light text-[#F5F2ED]">
              ELEVATION
            </span>
            <p className="text-xs text-[#F5F2ED]/70 leading-relaxed max-w-sm">
              The premier luxury marketplace platform presenting bespoke category design systems. From haute couture to cybernetic hardware and haute horlogerie.
            </p>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#F5F2ED]/60 font-sans">
              <ShieldCheck className="w-4 h-4 text-[#F5F2ED]" />
              <span>100% Verified Authenticity & Provenance</span>
            </div>
          </div>

          {/* Design System Categories */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-[#F5F2ED]/50 font-sans">
              Category Design Systems
            </h4>
            <ul className="space-y-2 text-xs font-serif text-[#F5F2ED]/80">
              {Object.keys(CATEGORY_DESIGN_SYSTEMS).map((catId) => {
                const ds = CATEGORY_DESIGN_SYSTEMS[catId];
                return (
                  <li key={catId}>
                    <button
                      onClick={() => setActiveCategory(catId as Category)}
                      className="hover:text-white transition-colors flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F5F2ED]/40" />
                      <span>{ds.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Private Drop Newsletter */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-[#F5F2ED]/50 font-sans">
              Seasonal Private Drops
            </h4>
            <p className="text-xs text-[#F5F2ED]/70 leading-relaxed">
              Receive priority invitations for limited seasonal theme drops and AI concierge releases.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                placeholder="Enter concierge email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#2A2A2A] border border-white/10 px-3.5 py-2 text-xs text-[#F5F2ED] placeholder-[#F5F2ED]/40 focus:outline-none focus:border-white/30 font-sans"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-[#F5F2ED] text-[#1A1A1A] hover:bg-white text-[10px] font-sans uppercase tracking-[0.2em] flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Request Private Access</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-sans uppercase tracking-widest text-[#F5F2ED]/40">
          <p>© {new Date().getFullYear()} ELEVATION Marketplace. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#product-catalog" className="hover:text-[#F5F2ED]">Catalog</a>
            <a href="#" className="hover:text-[#F5F2ED]">Design System Spec</a>
            <a href="#" className="hover:text-[#F5F2ED]">Privacy & Provenance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
