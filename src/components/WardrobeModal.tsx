import React from 'react';
import { DIVE_BUDDIES } from '../constants/gameData';
import { PixelBuddySprite } from './PixelSprites';

interface WardrobeModalProps {
  isOpen: boolean;
  selectedBuddy: string;
  diveCount: number;
  onSelect: (buddyId: string) => void;
  onClose: () => void;
}

export const WardrobeModal: React.FC<WardrobeModalProps> = ({
  isOpen,
  selectedBuddy,
  diveCount,
  onSelect,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="pixel-panel w-full max-w-lg p-6 text-[#e8f1ff]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[11px] tracking-widest text-[#7d93b8] uppercase">
              WARDROBE · {diveCount} DIVES COMPLETED
            </div>
            <h2 className="font-[var(--font-pixel)] text-3xl tracking-widest text-[#ff5d8f]">
              DIVE BUDDY
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 text-xs border border-white/20 text-[#7d93b8] hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 max-h-[60vh] overflow-y-auto custom-scroll pr-1">
          {DIVE_BUDDIES.map((buddy) => {
            const unlocked = diveCount >= buddy.minDives;
            const active = selectedBuddy === buddy.id;
            return (
              <button
                key={buddy.id}
                type="button"
                disabled={!unlocked}
                onClick={() => onSelect(buddy.id)}
                className={`p-3 border text-center flex flex-col items-center gap-2 transition-all ${
                  active
                    ? 'border-[#4de3ff] bg-[#4de3ff]/15'
                    : unlocked
                      ? 'border-white/15 bg-[#050a14]/70 hover:border-white/40 cursor-pointer'
                      : 'border-white/10 bg-[#050a14]/40 opacity-45 cursor-not-allowed'
                }`}
              >
                <PixelBuddySprite buddyId={buddy.id} size={36} />
                <div className="text-xs font-bold leading-tight">{buddy.name}</div>
                <div className="text-[10px] text-[#7d93b8]">
                  {unlocked ? (active ? 'EQUIPPED' : 'UNLOCKED') : buddy.unlockRequirement}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
