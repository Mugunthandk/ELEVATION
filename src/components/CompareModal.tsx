import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { MOCK_PRODUCTS } from '../data/mockData';
import { X, Layers, ShoppingBag, Trash2 } from 'lucide-react';

export const CompareModal: React.FC = () => {
  const { compareList, isCompareOpen, setIsCompareOpen, toggleCompare, clearCompare, addToCart } = useMarketplace();

  if (!isCompareOpen) return null;

  const comparedProducts = MOCK_PRODUCTS.filter((p) => compareList.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-stone-950 border border-stone-800 rounded-2xl text-stone-100 shadow-2xl overflow-y-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-800">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-amber-400" />
            <h2 className="font-serif text-lg font-bold">Specification Comparison Matrix</h2>
            <span className="text-xs font-mono text-stone-400">({comparedProducts.length} items selected)</span>
          </div>
          <div className="flex items-center gap-3">
            {comparedProducts.length > 0 && (
              <button
                onClick={clearCompare}
                className="text-xs text-stone-400 hover:text-rose-400 font-mono"
              >
                Clear Matrix
              </button>
            )}
            <button
              onClick={() => setIsCompareOpen(false)}
              className="p-1.5 rounded-full hover:bg-stone-900 text-stone-400 hover:text-stone-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Grid */}
        {comparedProducts.length > 0 ? (
          <div className="overflow-x-auto scrollbar-none">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-stone-800">
                  <th className="p-3 text-stone-500 w-32">Attributes</th>
                  {comparedProducts.map((p) => (
                    <th key={p.id} className="p-3 min-w-[200px]">
                      <div className="space-y-2">
                        <div className="relative aspect-square rounded-lg overflow-hidden border border-stone-800">
                          <img src={p.featuredImage} alt={p.name} className="w-full h-full object-cover" />
                          <button
                            onClick={() => toggleCompare(p.id)}
                            className="absolute top-1 right-1 p-1 bg-stone-950/80 rounded-full text-stone-400 hover:text-rose-400"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-stone-400">{p.brand}</span>
                          <h4 className="font-serif font-bold text-xs text-stone-100 truncate">{p.name}</h4>
                          <span className="text-amber-300 font-bold font-serif">${p.price.toLocaleString()}</span>
                        </div>
                        <button
                          onClick={() => addToCart(p)}
                          className="w-full py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg text-[11px] flex items-center justify-center gap-1"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          <span>Add</span>
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/60">
                <tr>
                  <td className="p-3 font-semibold text-stone-400">Category</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 uppercase text-stone-200">
                      {p.category}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-stone-400">Rating</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 text-amber-400 font-bold">
                      ★ {p.rating} / 5.0
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-stone-400">Edition Status</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3">
                      {p.isLimitedEdition ? (
                        <span className="text-amber-300 font-bold">Limited Edition</span>
                      ) : (
                        <span className="text-stone-500">Core Collection</span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-stone-400">Key Tags</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3">
                      <div className="flex flex-wrap gap-1">
                        {p.tags.map((t) => (
                          <span key={t} className="bg-stone-900 text-stone-300 px-1.5 py-0.5 rounded text-[10px]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center space-y-2">
            <p className="font-serif text-stone-400">No products added to the spec matrix.</p>
            <p className="text-xs text-stone-500 font-sans">
              Click the comparison icon on any product card to compare technical specs side-by-side.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
