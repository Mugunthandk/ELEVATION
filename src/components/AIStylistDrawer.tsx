import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { MOCK_PRODUCTS } from '../data/mockData';
import { AiRecommendation } from '../types';
import { Sparkles, X, Check, ArrowRight, Loader2, RefreshCw, ShoppingBag, Wand2 } from 'lucide-react';

export const AIStylistDrawer: React.FC = () => {
  const {
    isAiStylistOpen,
    setIsAiStylistOpen,
    aiStylistMode,
    setAiStylistMode,
    activeCategory,
    activeSeasonalTheme,
    addToCart,
    setSelectedProduct,
  } = useMarketplace();

  const [userPrompt, setUserPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<AiRecommendation | null>(null);

  if (!isAiStylistOpen) return null;

  const handleGenerateAIAdvice = async () => {
    setIsLoading(true);
    setRecommendation(null);

    const relevantProducts = MOCK_PRODUCTS.filter(
      (p) => activeCategory === 'home' || p.category === activeCategory
    ).map((p) => ({
      id: p.id,
      name: p.name,
      brand: p.brand,
      category: p.category,
      price: p.price,
      tags: p.tags,
      shadeHex: p.shadeHex,
    }));

    try {
      const response = await fetch('/api/gemini/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: activeCategory,
          mode: aiStylistMode,
          userPrompt: userPrompt || `Curate the finest ${activeCategory} setup for ${activeSeasonalTheme} season.`,
          productContext: relevantProducts,
          season: activeSeasonalTheme,
        }),
      });

      const data = await response.json();
      if (data.success && data.recommendation) {
        setRecommendation(data.recommendation);
      } else {
        throw new Error('Invalid response structure');
      }
    } catch (err) {
      console.error('AI Stylist Error:', err);
      // Fallback
      setRecommendation({
        title: `ELEVATION ${activeCategory.toUpperCase()} CURATION`,
        summary: `Bespoke AI recommendations tailored for your ${userPrompt || activeCategory} request.`,
        stylingNotes: [
          'Pair structured silhouettes with warm organic textures for architectural contrast.',
          'Focus on rich seasonal tones aligned with current ambient illumination.',
          'Highlight hero statement pieces with minimalist negative space.'
        ],
        suggestedProductIds: relevantProducts.slice(0, 2).map((p) => p.id),
        seasonalPairingTip: `In ${activeSeasonalTheme} season, focus on high-contrast tone combinations.`
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#1A1A1A]/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-xl bg-[#F5F2ED] border-l border-[#1A1A1A]/10 text-[#1A1A1A] h-full flex flex-col justify-between overflow-y-auto p-6 space-y-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#1A1A1A]/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#1A1A1A]" />
            <div>
              <h2 className="font-serif text-xl font-light italic text-[#1A1A1A]">
                AI Stylist & Concierge Suite
              </h2>
              <span className="text-[9px] font-sans text-[#1A1A1A]/60 uppercase tracking-widest">
                Category: {activeCategory} | Season: {activeSeasonalTheme}
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsAiStylistOpen(false)}
            className="p-2 border border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector Tabs */}
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-1 p-1 bg-[#E8E4DE] border border-[#1A1A1A]/10 text-[10px] font-sans uppercase tracking-widest">
          <button
            onClick={() => setAiStylistMode('outfit')}
            className={`py-1.5 px-2 transition-all ${
              aiStylistMode === 'outfit' ? 'bg-[#1A1A1A] text-[#F5F2ED] font-bold' : 'text-[#1A1A1A]/60'
            }`}
          >
            Outfit
          </button>
          <button
            onClick={() => setAiStylistMode('shade')}
            className={`py-1.5 px-2 transition-all ${
              aiStylistMode === 'shade' ? 'bg-[#1A1A1A] text-[#F5F2ED] font-bold' : 'text-[#1A1A1A]/60'
            }`}
          >
            Beauty
          </button>
          <button
            onClick={() => setAiStylistMode('room')}
            className={`py-1.5 px-2 transition-all ${
              aiStylistMode === 'room' ? 'bg-[#1A1A1A] text-[#F5F2ED] font-bold' : 'text-[#1A1A1A]/60'
            }`}
          >
            Room
          </button>
          <button
            onClick={() => setAiStylistMode('tech')}
            className={`py-1.5 px-2 transition-all ${
              aiStylistMode === 'tech' ? 'bg-[#1A1A1A] text-[#F5F2ED] font-bold' : 'text-[#1A1A1A]/60'
            }`}
          >
            Tech
          </button>
          <button
            onClick={() => setAiStylistMode('watch')}
            className={`py-1.5 px-2 transition-all ${
              aiStylistMode === 'watch' ? 'bg-[#1A1A1A] text-[#F5F2ED] font-bold' : 'text-[#1A1A1A]/60'
            }`}
          >
            Watch
          </button>
        </div>

        {/* Input Form */}
        <div className="space-y-3 text-left">
          <label className="block text-xs font-sans text-[#1A1A1A]/70">
            {aiStylistMode === 'outfit' && 'Describe your occasion, vibe, or climate (e.g. "Paris evening gala in autumn"):'}
            {aiStylistMode === 'shade' && 'Describe skin undertone & desired glow (e.g. "Warm olive, dewy glass skin finish"):'}
            {aiStylistMode === 'room' && 'Describe room space & aesthetic (e.g. "Nordic penthouse reading sanctuary"):'}
            {aiStylistMode === 'tech' && 'Describe hardware setup needs (e.g. "Minimalist audiophile coding station"):'}
            {aiStylistMode === 'watch' && 'Describe wrist complication preference (e.g. "Titanium perpetual calendar for black-tie"):'}
          </label>

          <textarea
            rows={3}
            value={userPrompt}
            onChange={(e) => setUserPrompt(e.target.value)}
            placeholder="Type your styling preferences, color choices, or budget guidelines here..."
            className="w-full bg-[#E8E4DE] border border-[#1A1A1A]/10 p-3 text-xs text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-none focus:border-[#1A1A1A] transition-all font-sans"
          />

          <button
            onClick={handleGenerateAIAdvice}
            disabled={isLoading}
            className="w-full py-3 bg-[#1A1A1A] text-[#F5F2ED] hover:bg-black font-sans text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Consulting Gemini AI Atelier...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Generate Bespoke Curation</span>
              </>
            )}
          </button>
        </div>

        {/* AI Output Result Card */}
        {recommendation && (
          <div className="p-5 bg-[#E8E4DE] border border-[#1A1A1A]/15 space-y-4 text-left animate-fadeIn">
            <div className="space-y-1">
              <span className="text-[9px] font-sans text-[#1A1A1A]/50 uppercase tracking-widest">
                GEMINI ATELIER ADVICE
              </span>
              <h3 className="font-serif font-light text-lg text-[#1A1A1A]">{recommendation.title}</h3>
              <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-sans">{recommendation.summary}</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#1A1A1A]/10">
              <span className="text-[10px] font-sans text-[#1A1A1A]/60 uppercase tracking-widest">
                STYLING & COMPOSITION NOTES:
              </span>
              <ul className="space-y-1.5 text-xs text-[#1A1A1A]/80 font-sans">
                {recommendation.stylingNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A] mt-1.5 shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {recommendation.seasonalPairingTip && (
              <div className="p-3 bg-[#F5F2ED] border border-[#1A1A1A]/10 text-xs text-[#1A1A1A] font-sans">
                <span className="font-sans font-semibold uppercase text-[9px] block text-[#1A1A1A]/60 mb-1">
                  SEASONAL HARMONY TIP ({activeSeasonalTheme}):
                </span>
                {recommendation.seasonalPairingTip}
              </div>
            )}

            {/* Suggested Products Grid */}
            {recommendation.suggestedProductIds.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-[#1A1A1A]/10">
                <span className="text-[10px] font-sans text-[#1A1A1A]/60 uppercase tracking-widest">
                  RECOMMENDED MARKETPLACE PIECES:
                </span>
                <div className="space-y-2">
                  {recommendation.suggestedProductIds.map((id) => {
                    const matchedP = MOCK_PRODUCTS.find((p) => p.id === id) || MOCK_PRODUCTS[0];
                    return (
                      <div
                        key={matchedP.id}
                        className="flex items-center justify-between p-2.5 bg-[#F5F2ED] border border-[#1A1A1A]/10 gap-3"
                      >
                        <img
                          src={matchedP.featuredImage}
                          alt={matchedP.name}
                          className="w-12 h-12 object-cover border border-[#1A1A1A]/10"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif text-xs text-[#1A1A1A] truncate">
                            {matchedP.name}
                          </h4>
                          <span className="font-serif text-xs text-[#1A1A1A]">
                            ${matchedP.price.toLocaleString()}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            addToCart(matchedP);
                          }}
                          className="px-3 py-1 bg-[#1A1A1A] text-[#F5F2ED] text-[9px] font-sans uppercase tracking-widest hover:bg-black"
                        >
                          + Bag
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="pt-4 border-t border-[#1A1A1A]/10 text-center">
          <p className="text-[9px] text-[#1A1A1A]/50 font-sans tracking-widest uppercase">
            Powered by Google Gemini 3.6 Flash Server-Side API | ELEVATION Concierge
          </p>
        </div>
      </div>
    </div>
  );
};
