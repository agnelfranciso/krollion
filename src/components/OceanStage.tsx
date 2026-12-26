import React from 'react';
import { DESCENT_TIER_LINES, OCEAN_LANDMARKS, TIERS } from '../constants/gameData';
import { GamePhase, TierId } from '../types/game';
import { PixelBoat, PixelBuddySprite, PixelCloud, PixelSun, TierPixelIcon } from './PixelSprites';

interface OceanStageProps {
  phase: GamePhase;
  currentDepth: number;
  buddyId: string;
  lowPowerMode: boolean;
  shakeTrigger: number;
  descendingAnswer?: string;
  descendingTier?: TierId;
  descentProgress?: number; // 0 to 1
  children?: React.ReactNode;
}

const BUBBLE_SEEDS = [
  { left: '46%', delay: '0s', dur: '2.1s', size: 6 },
  { left: '51%', delay: '0.25s', dur: '1.8s', size: 8 },
  { left: '48%', delay: '0.55s', dur: '2.4s', size: 5 },
  { left: '53%', delay: '0.8s', dur: '1.9s', size: 7 },
  { left: '44%', delay: '1.1s', dur: '2.2s', size: 6 },
  { left: '50%', delay: '1.35s', dur: '1.7s', size: 9 },
  { left: '47%', delay: '1.6s', dur: '2.3s', size: 5 },
];

const BIOLUM_SEEDS = [
  { left: '12%', top: '24%', delay: '0s', color: '#4de3ff' },
  { left: '28%', top: '62%', delay: '1.1s', color: '#ff5d8f' },
  { left: '41%', top: '38%', delay: '0.5s', color: '#bfa7ff' },
  { left: '66%', top: '72%', delay: '1.8s', color: '#4de3ff' },
  { left: '79%', top: '29%', delay: '0.8s', color: '#ffd166' },
  { left: '84%', top: '55%', delay: '2.2s', color: '#ff5d8f' },
  { left: '19%', top: '81%', delay: '1.4s', color: '#4de3ff' },
];

export const OceanStage: React.FC<OceanStageProps> = ({
  phase,
  currentDepth,
  buddyId,
  lowPowerMode,
  shakeTrigger,
  descendingAnswer,
  descendingTier,
  descentProgress = 0,
  children,
}) => {
  const depthRatio = Math.min(1, currentDepth / 5500);
  const showSurface =
    phase === 'landing' ||
    phase === 'loading_dive' ||
    phase === 'summary' ||
    phase === 'about' ||
    phase === 'legal' ||
    currentDepth < 350;

  const waterTop =
    depthRatio < 0.25 ? '#0d3154' : depthRatio < 0.6 ? '#081e38' : '#030814';
  const waterBottom =
    depthRatio < 0.25 ? '#061529' : depthRatio < 0.6 ? '#040c1a' : '#01040a';

  const baseMeter = Math.floor(currentDepth / 100) * 100;
  const rulerMarks = [-200, -100, 0, 100, 200, 300].map((offset) =>
    Math.max(0, baseMeter + offset)
  );
  const uniqueMarks = Array.from(new Set(rulerMarks)).sort((a, b) => a - b);

  const visibleLandmarks = OCEAN_LANDMARKS.filter(
    (l) => Math.abs(l.depth - currentDepth) <= 340
  );

  const skyHeight =
    phase === 'landing' || phase === 'loading_dive'
      ? '61%'
      : phase === 'summary'
        ? '42%'
        : '24%';

  return (
    <div
      key={shakeTrigger > 0 ? `stage-${shakeTrigger}` : 'stage'}
      className={`relative w-full h-full overflow-hidden select-none ${
        shakeTrigger > 0 ? 'animate-shake' : ''
      }`}
      style={{
        background: `linear-gradient(180deg, ${waterTop} 0%, ${waterBottom} 100%)`,
        transition: 'background 0.9s ease',
      }}
    >
      {/* Vignette & Danger Edge */}
      <div className="ds-vignette" />
      {phase === 'playing' && (
        <div className={`ds-edge ${currentDepth >= 0 ? '' : ''}`} />
      )}

      {/* Surface Sky + Waterline */}
      {showSurface && (
        <div
          className="absolute inset-x-0 top-0 pointer-events-none transition-all duration-700"
          style={{
            height: skyHeight,
            background: 'linear-gradient(180deg, #b8d8e8 0%, #96b8cb 58%, #7598ad 100%)',
            zIndex: 1,
          }}
        >
          {/* Glowing Pixel Sun */}
          <div className="absolute top-3 right-12">
            <PixelSun className="w-24 h-24 opacity-95 drop-shadow-[0_0_24px_rgba(255,224,138,0.65)]" />
          </div>

          {/* Drifting Pixel Clouds */}
          {!lowPowerMode && (
            <>
              <div
                className="absolute top-7 left-0 opacity-85"
                style={{ animation: 'cloudDrift 68s linear infinite', animationDelay: '-12s' }}
              >
                <PixelCloud className="w-36" />
              </div>
              <div
                className="absolute top-16 left-0 opacity-75"
                style={{ animation: 'cloudDrift 84s linear infinite', animationDelay: '-45s' }}
              >
                <PixelCloud className="w-44" />
              </div>
              <div
                className="absolute top-24 left-0 opacity-60"
                style={{ animation: 'cloudDrift 54s linear infinite', animationDelay: '-28s' }}
              >
                <PixelCloud className="w-28" />
              </div>
            </>
          )}

          {/* Boat at waterline (hull resting in the wave) */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 flex items-end gap-3 transition-all duration-700 ${
              phase === 'landing' ? '-ml-[96px] sm:-ml-[155px]' : '-ml-[110px] sm:-ml-[180px]'
            }`}
            style={{
              bottom: '-10px',
              zIndex: 3,
            }}
          >
            <div className="animate-boat">
              <PixelBoat className="w-28 h-20 sm:w-36 sm:h-24" />
            </div>
          </div>

          {/* Wavy Animated Waterline */}
          <div className="absolute inset-x-0 -bottom-3 h-6 overflow-hidden" style={{ zIndex: 4 }}>
            <svg
              viewBox="0 0 1200 24"
              preserveAspectRatio="none"
              className="w-[200%] h-full"
              style={{
                animation: lowPowerMode ? 'none' : 'waveSlide 8s linear infinite',
              }}
            >
              <path
                d="M0,12 Q75,2 150,12 T300,12 T450,12 T600,12 T750,12 T900,12 T1050,12 T1200,12 L1200,24 L0,24 Z"
                fill={waterTop}
              />
            </svg>
          </div>
        </div>
      )}

      {/* Underwater Light Rays */}
      {depthRatio < 0.72 && !lowPowerMode && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 2,
            opacity: Math.max(0.04, 0.28 * (1 - depthRatio)),
            background:
              'repeating-linear-gradient(108deg, rgba(77,227,255,0.08) 0px, rgba(77,227,255,0.08) 38px, transparent 38px, transparent 120px)',
          }}
        />
      )}

      {/* Bioluminescent Spores in Deep / Midnight / Abyssal Water */}
      {currentDepth >= 700 && !lowPowerMode && (
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 2 }}>
          {BIOLUM_SEEDS.map((b, i) => (
            <div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-none"
              style={{
                left: b.left,
                top: b.top,
                background: b.color,
                boxShadow: `0 0 8px ${b.color}`,
                animation: `biolumTwinkle 3.2s ease-in-out infinite`,
                animationDelay: b.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Ambient Pixel Fish Silhouettes */}
      {!lowPowerMode && phase !== 'landing' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
          <div
            className="absolute top-[42%] opacity-30"
            style={{ animation: 'swimFish 26s linear infinite' }}
          >
            <svg width="26" height="14" viewBox="0 0 13 7" style={{ imageRendering: 'pixelated' }}>
              <rect x="0" y="2" width="2" height="3" fill="#02060e" />
              <rect x="2" y="1" width="8" height="5" fill="#02060e" />
              <rect x="10" y="2" width="3" height="3" fill="#02060e" />
            </svg>
          </div>
          <div
            className="absolute top-[68%] opacity-25"
            style={{ animation: 'swimFish 34s linear infinite reverse', animationDelay: '-9s' }}
          >
            <svg width="22" height="12" viewBox="0 0 13 7" style={{ imageRendering: 'pixelated' }}>
              <rect x="0" y="2" width="2" height="3" fill="#02060e" />
              <rect x="2" y="1" width="8" height="5" fill="#02060e" />
              <rect x="10" y="2" width="3" height="3" fill="#02060e" />
            </svg>
          </div>
        </div>
      )}

      {/* Swaying Kelp Silhouettes */}
      {currentDepth >= 120 && currentDepth <= 950 && (
        <div
          className="absolute inset-x-0 bottom-0 h-56 pointer-events-none opacity-35"
          style={{
            zIndex: 2,
            animation: lowPowerMode ? 'none' : 'kelpSway 5s ease-in-out infinite',
          }}
        >
          <svg
            viewBox="0 0 40 120"
            className="absolute left-6 bottom-0 h-52"
            style={{ imageRendering: 'pixelated' }}
          >
            <rect x="16" y="10" width="6" height="110" fill="#030812" />
            <rect x="8" y="25" width="10" height="8" fill="#030812" />
            <rect x="22" y="42" width="10" height="8" fill="#030812" />
            <rect x="6" y="65" width="12" height="10" fill="#030812" />
            <rect x="20" y="82" width="12" height="10" fill="#030812" />
          </svg>
          <svg
            viewBox="0 0 40 120"
            className="absolute right-12 bottom-0 h-44"
            style={{ imageRendering: 'pixelated' }}
          >
            <rect x="16" y="20" width="6" height="100" fill="#030812" />
            <rect x="6" y="38" width="10" height="8" fill="#030812" />
            <rect x="22" y="56" width="10" height="8" fill="#030812" />
            <rect x="8" y="78" width="10" height="8" fill="#030812" />
          </svg>
        </div>
      )}

      {/* Ocean Landmarks (only during active descent so they never overlap prompt or result text) */}
      {phase === 'descending' && (
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
          {visibleLandmarks.map((lm, idx) => (
            <div
              key={lm.depth}
              className="absolute right-14 sm:right-20 max-w-[56vw] sm:max-w-[65vw] text-[10px] sm:text-[11px] tracking-wider text-right opacity-60 transition-opacity duration-500"
              style={{
                top: `${26 + idx * 18}%`,
                color: 'var(--color-drift)',
              }}
            >
              {lm.label} ──
            </div>
          ))}
        </div>
      )}

      {/* Right-Edge Vertical Depth Ruler (hidden on narrow mobile during playing/result to prevent overlap) */}
      {phase !== 'summary' && phase !== 'about' && phase !== 'legal' && (
        <div
          className={`absolute right-1.5 sm:right-4 top-20 bottom-24 w-12 sm:w-14 pointer-events-none flex-col justify-between items-end border-r border-white/25 pr-1.5 sm:pr-2 ${
            phase === 'descending' ? 'flex' : 'hidden sm:flex'
          } ${phase === 'landing' ? 'opacity-35' : ''}`}
          style={{ zIndex: 4 }}
        >
          {uniqueMarks.map((m) => (
            <div key={m} className="relative flex items-center gap-1.5 text-[10px] text-white/55">
              <span>{m === 0 ? '0m' : `-${m}m`}</span>
              <span className="w-2 h-[1px] bg-white/40" />
            </div>
          ))}
          {phase !== 'landing' && (
            <div
              className="absolute right-[-5px] flex items-center gap-1 transition-all duration-300"
              style={{ top: '48%' }}
            >
              <span className="text-[10px] font-bold tracking-widest text-[#ff5d8f]">YOU</span>
              <span className="text-[#ff5d8f] text-xs">◀</span>
            </div>
          )}
        </div>
      )}

      {/* Descent Animation Overlay: Scrolling World Tier Lines + Centered Sinking Chip & Bubble Trail */}
      {phase === 'descending' && descendingAnswer && descendingTier && (() => {
        const tierIndex = DESCENT_TIER_LINES.indexOf(descendingTier);
        const totalSteps = Math.max(1, tierIndex + 1);
        const spacing = 135;
        // World scrolls upward from above first line down to the earned tier line
        const scrollOffset = descentProgress * (totalSteps * spacing);

        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 12 }}>
            {/* Rising Pixel Bubble Trail streaming upward from centered chip */}
            {!lowPowerMode && (
              <div className="absolute inset-0 overflow-hidden">
                {BUBBLE_SEEDS.map((b, i) => (
                  <div
                    key={i}
                    className="absolute top-[50%] rounded-full border border-[#4de3ff]/80 bg-[#4de3ff]/20"
                    style={{
                      left: b.left,
                      width: b.size,
                      height: b.size,
                      animation: `bubbleRise ${b.dur} linear infinite`,
                      animationDelay: b.delay,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Scrolling World Layer with Tier Lines */}
            <div
              className="absolute inset-x-0 top-[50%]"
              style={{
                transform: `translateY(${-scrollOffset}px)`,
                willChange: 'transform',
              }}
            >
              {DESCENT_TIER_LINES.map((tid, idx) => {
                const t = TIERS[tid];
                const lineY = (idx + 1) * spacing;
                const passed = idx <= tierIndex && scrollOffset >= lineY - 12;
                return (
                  <div
                    key={tid}
                    className={`ds-tierline ${passed ? 'passed' : ''}`}
                    style={{
                      top: `${lineY}px`,
                      ['--tc' as string]: t.color,
                    }}
                  >
                    <div className="tag">
                      <TierPixelIcon tier={tid} size={16} />
                      <span>
                        {t.label} · {t.points}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Centered Sinking Answer Chip + Mascot */}
            <div
              className="absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-3"
              style={{ zIndex: 14 }}
            >
              <div
                className={`ds-chip uppercase ${descendingTier === 'krillion' ? 'gold' : ''}`}
                style={{ ['--cc' as string]: TIERS[descendingTier].color }}
              >
                “{descendingAnswer}” ▼
              </div>
              <div className="animate-krill">
                <PixelBuddySprite buddyId={buddyId} size={38} />
              </div>
            </div>
          </div>
        );
      })()}

      {/* Foreground Content */}
      <div className="relative w-full h-full" style={{ zIndex: 15 }}>
        {children}
      </div>
    </div>
  );
};
