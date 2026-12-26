import React from 'react';
import { AI_PROVIDERS } from '../constants/gameData';
import { AiConfig, GameSettings } from '../types/game';

interface SettingsModalProps {
  isOpen: boolean;
  settings: GameSettings;
  aiConfig: AiConfig;
  isAiConfigured: boolean;
  onUpdate: (patch: Partial<GameSettings>) => void;
  onOpenAiSetup: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  settings,
  aiConfig,
  isAiConfigured,
  onUpdate,
  onOpenAiSetup,
  onClose,
}) => {
  if (!isOpen) return null;

  const providerName = AI_PROVIDERS.find((p) => p.id === aiConfig.provider)?.name || aiConfig.provider;

  const toggles: { key: keyof GameSettings; label: string; desc: string }[] = [
    {
      key: 'lowPowerMode',
      label: 'LOW-POWER MODE',
      desc: 'Lighter graphics and fewer background animations.',
    },
    {
      key: 'colorblindMode',
      label: 'COLORBLIND MODE',
      desc: 'Brighter text and more separated tier colors.',
    },
    {
      key: 'clearRejectedEntries',
      label: 'CLEAR REJECTED ENTRIES',
      desc: 'Empty the answer box after a failed attempt.',
    },
    {
      key: 'soundEnabled',
      label: 'SOUND EFFECTS',
      desc: 'Retro 8-bit underwater audio cues.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="pixel-panel w-full max-w-md p-6 text-[#e8f1ff]">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-[var(--font-pixel)] text-3xl tracking-widest text-[#4de3ff]">
            SETTINGS
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 text-xs border border-white/20 text-[#7d93b8] hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          {toggles.map((t) => {
            const val = Boolean(settings[t.key]);
            return (
              <div
                key={t.key}
                className="flex items-center justify-between gap-4 border-b border-white/10 pb-3"
              >
                <div>
                  <div className="text-xs font-bold tracking-wider">{t.label}</div>
                  <div className="text-[11px] text-[#7d93b8] mt-0.5">{t.desc}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onUpdate({ [t.key]: !val })}
                  className={`px-3 py-1 text-xs font-bold border min-w-[54px] cursor-pointer transition-colors ${
                    val
                      ? 'border-[#4de3ff] bg-[#4de3ff]/20 text-[#4de3ff]'
                      : 'border-white/20 text-[#7d93b8]'
                  }`}
                >
                  {val ? 'ON' : 'OFF'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-white/15">
          <div className="text-[11px] tracking-widest text-[#7d93b8] uppercase mb-2">
            AI PROVIDER CONFIGURATION
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs">
              Status:{' '}
              <span className={isAiConfigured ? 'text-[#4de3ff]' : 'text-[#ff5d8f]'}>
                {isAiConfigured ? 'CONFIGURED' : 'NOT SET'}
              </span>
              <div className="text-[11px] text-[#7d93b8]">
                {providerName} · {aiConfig.model}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAiSetup();
              }}
              className="px-3 py-2 text-xs font-bold tracking-wider border border-[#4de3ff]/60 text-[#4de3ff] hover:bg-[#4de3ff]/15 cursor-pointer"
            >
              CHANGE AI →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
