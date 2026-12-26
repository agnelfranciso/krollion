import React, { useMemo, useState } from 'react';
import { ALL_TOPICS, TOPIC_CATEGORIES } from '../constants/topics';
import { PackDefinition } from '../types/game';

interface TopicsBrowserModalProps {
  isOpen: boolean;
  selectedPackId: string;
  customTopic: string;
  onSelectPack: (pack: PackDefinition) => void;
  onApplyCustomTopic: (topic: string) => void;
  onClose: () => void;
}

export const TopicsBrowserModal: React.FC<TopicsBrowserModalProps> = ({
  isOpen,
  selectedPackId,
  customTopic,
  onSelectPack,
  onApplyCustomTopic,
  onClose,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [customInput, setCustomInput] = useState(customTopic);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_TOPICS.filter((t) => {
      const catOk =
        category === 'All' ||
        (category === 'Trending' ? t.trending : t.category === category);
      const qOk =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        (t.category || '').toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [search, category]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="pixel-panel w-full max-w-3xl p-6 text-[#e8f1ff] max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="text-[11px] tracking-[0.2em] text-[#4de3ff] uppercase">
              TOPICS BROWSER · {ALL_TOPICS.length} CURATED PACKS
            </div>
            <h2 className="font-[var(--font-pixel)] text-3xl tracking-wider text-[#ff5d8f] mt-0.5">
              EXPLORE ALL TOPICS
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 text-xs border border-white/20 text-[#7d93b8] hover:text-white hover:border-white/50 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Search + Custom Topic Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${ALL_TOPICS.length} topics…`}
            className="bg-[#050a14] border border-[#4de3ff]/40 px-3 py-2 text-xs text-[#e8f1ff] placeholder-[#3d4f6e] focus:outline-none focus:border-[#4de3ff]"
          />
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!customInput.trim()) return;
              onApplyCustomTopic(customInput.trim());
              onClose();
            }}
            className="flex gap-1.5"
          >
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Or type any custom topic…"
              className="flex-1 bg-[#050a14] border border-white/20 px-3 py-2 text-xs text-[#e8f1ff] placeholder-[#3d4f6e] focus:outline-none focus:border-[#ff5d8f]"
            />
            <button
              type="submit"
              disabled={!customInput.trim()}
              className="px-3 py-2 text-[11px] font-bold border border-[#ff5d8f] text-[#ff5d8f] bg-[#ff5d8f]/15 hover:bg-[#ff5d8f]/25 disabled:opacity-40 cursor-pointer"
            >
              USE
            </button>
          </form>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {TOPIC_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-2.5 py-1 text-[10px] tracking-wider uppercase border cursor-pointer transition-colors ${
                category === cat
                  ? 'border-[#4de3ff] bg-[#4de3ff]/20 text-[#4de3ff] font-bold'
                  : 'border-white/15 text-[#7d93b8] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Topics Grid */}
        <div className="flex-1 overflow-y-auto custom-scroll pr-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {filtered.length === 0 ? (
            <div className="col-span-full text-center py-8 text-xs text-[#7d93b8]">
              No matching topics. Type it in the custom topic box above to play anything!
            </div>
          ) : (
            filtered.map((t) => {
              const active = selectedPackId === t.id && !customTopic.trim();
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    onSelectPack(t);
                    onClose();
                  }}
                  className={`p-3 border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                    active
                      ? 'border-[#ff5d8f] bg-[#ff5d8f]/15'
                      : 'border-white/15 bg-[#050a14]/75 hover:border-[#4de3ff]/70'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold tracking-wider uppercase text-[#e8f1ff]">
                        {t.name}
                      </span>
                      {t.trending && (
                        <span className="text-[9px] px-1.5 py-0.5 bg-[#ff5d8f]/20 text-[#ff5d8f] border border-[#ff5d8f]/40">
                          TRENDING
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-[#7d93b8] mt-1 leading-snug">
                      {t.subtitle}
                    </div>
                  </div>
                  <div className="text-[9px] tracking-widest text-[#4de3ff]/80 uppercase mt-2">
                    {t.category}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
