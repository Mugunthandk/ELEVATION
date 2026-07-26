import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { SEASONAL_THEMES } from '../data/seasonalThemes';
import { SeasonalThemeId } from '../types';
import { Sparkles, Sun, Snowflake, Leaf, Zap, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';

export const SeasonalThemeBar: React.FC = () => {
  const { activeSeasonalTheme, setActiveSeasonalTheme, isAutoSeasonal, setIsAutoSeasonal } = useMarketplace();
  const [isExpanded, setIsExpanded] = useState(false);

  const activeThemeObj = SEASONAL_THEMES[activeSeasonalTheme];

  const themeIcons: Record<SeasonalThemeId, React.ReactNode> = {
    spring: <Leaf className="w-4 h-4 text-pink-400" />,
    summer: <Sun className="w-4 h-4 text-amber-400" />,
    autumn: <Sparkles className="w-4 h-4 text-amber-600" />,
    winter: <Snowflake className="w-4 h-4 text-sky-300" />,
    cyber: <Zap className="w-4 h-4 text-cyan-400" />,
  };

  return (
    <div className="relative z-40 bg-[#F5F2ED] border-b border-[#1A1A1A]/10 text-[#1A1A1A] text-xs transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4">
        {/* Left active theme indicator */}
        <div className="flex items-center gap-3">
          <span className="text-[#1A1A1A]/50 font-medium tracking-widest uppercase text-[9px] hidden sm:inline font-sans">
            SEASONAL THEME MATRIX
          </span>
          <div className="flex items-center gap-2 bg-[#E8E4DE] px-3 py-0.5 border border-[#1A1A1A]/15 text-[10px] uppercase font-sans tracking-widest">
            {themeIcons[activeSeasonalTheme]}
            <span className="font-semibold text-[#1A1A1A]">{activeThemeObj.name}</span>
          </div>
          <span className="text-[#1A1A1A]/60 hidden md:inline italic text-[11px] font-serif truncate max-w-xs">
            "{activeThemeObj.subtitle}"
          </span>
        </div>

        {/* Right theme toggles */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Quick Pills */}
          <div className="flex items-center gap-1 bg-[#E8E4DE] p-1 border border-[#1A1A1A]/10">
            {(Object.keys(SEASONAL_THEMES) as SeasonalThemeId[]).map((themeId) => {
              const isActive = activeSeasonalTheme === themeId;
              return (
                <button
                  key={themeId}
                  onClick={() => {
                    setIsAutoSeasonal(false);
                    setActiveSeasonalTheme(themeId);
                  }}
                  className={`px-2 py-0.5 text-[9px] uppercase tracking-widest font-sans transition-all flex items-center gap-1 ${
                    isActive
                      ? 'bg-[#1A1A1A] text-[#F5F2ED]'
                      : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
                  }`}
                  title={SEASONAL_THEMES[themeId].name}
                >
                  {themeIcons[themeId]}
                  <span className="hidden lg:inline">{themeId}</span>
                </button>
              );
            })}
          </div>

          {/* Auto Season Switch */}
          <button
            onClick={() => setIsAutoSeasonal(!isAutoSeasonal)}
            className={`px-2.5 py-1 text-[9px] font-sans uppercase tracking-widest flex items-center gap-1.5 transition-all border ${
              isAutoSeasonal
                ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                : 'bg-transparent text-[#1A1A1A]/60 border-[#1A1A1A]/20 hover:text-[#1A1A1A]'
            }`}
            title="Auto-detect active calendar season"
          >
            <RefreshCw className={`w-3 h-3 ${isAutoSeasonal ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Auto-Sync</span>
          </button>

          {/* Expand Details Toggle */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 text-[#1A1A1A]/60 hover:text-[#1A1A1A]"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expanded Seasonal Editorial Dropdown */}
      {isExpanded && (
        <div className="border-t border-[#1A1A1A]/10 bg-[#E8E4DE] py-4 px-4 sm:px-6 lg:px-8 animate-fadeIn">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-3">
            {(Object.keys(SEASONAL_THEMES) as SeasonalThemeId[]).map((tId) => {
              const t = SEASONAL_THEMES[tId];
              const isSelected = activeSeasonalTheme === tId;
              return (
                <div
                  key={tId}
                  onClick={() => {
                    setIsAutoSeasonal(false);
                    setActiveSeasonalTheme(tId);
                  }}
                  className={`cursor-pointer p-3 border transition-all text-left relative overflow-hidden ${
                    isSelected
                      ? 'border-[#1A1A1A] bg-[#F5F2ED] shadow-sm'
                      : 'border-[#1A1A1A]/10 bg-[#E8E4DE]/60 hover:border-[#1A1A1A]/30 hover:bg-[#F5F2ED]/60'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {themeIcons[tId]}
                    <span className="font-serif font-light text-sm text-[#1A1A1A]">{t.name}</span>
                  </div>
                  <p className="text-[10px] text-[#1A1A1A]/70 line-clamp-2 leading-relaxed font-sans">
                    {t.editorialDescription}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
