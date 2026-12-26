import React from 'react';
import { TierId } from '../types/game';

export const PixelMenuIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" style={{ imageRendering: 'pixelated' }} aria-hidden="true">
    <rect x="2" y="3" width="12" height="2" fill="currentColor" />
    <rect x="2" y="7" width="12" height="2" fill="currentColor" />
    <rect x="2" y="11" width="12" height="2" fill="currentColor" />
  </svg>
);

export const PixelSoundIcon: React.FC<{ muted?: boolean; size?: number }> = ({ muted = false, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" style={{ imageRendering: 'pixelated' }} aria-hidden="true">
    <rect x="2" y="6" width="3" height="4" fill="currentColor" />
    <rect x="5" y="4" width="2" height="8" fill="currentColor" />
    <rect x="7" y="2" width="2" height="12" fill="currentColor" />
    {muted ? (
      <>
        <rect x="11" y="5" width="2" height="2" fill="#ff5d8f" />
        <rect x="13" y="7" width="2" height="2" fill="#ff5d8f" />
        <rect x="11" y="9" width="2" height="2" fill="#ff5d8f" />
        <rect x="13" y="5" width="2" height="2" fill="#ff5d8f" />
        <rect x="11" y="7" width="2" height="2" fill="#ff5d8f" />
        <rect x="13" y="9" width="2" height="2" fill="#ff5d8f" />
      </>
    ) : (
      <>
        <rect x="11" y="6" width="1" height="4" fill="#4de3ff" />
        <rect x="13" y="4" width="1" height="8" fill="#4de3ff" />
      </>
    )}
  </svg>
);

export const PixelGearIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" style={{ imageRendering: 'pixelated' }} aria-hidden="true">
    <rect x="7" y="1" width="2" height="2" fill="currentColor" />
    <rect x="7" y="13" width="2" height="2" fill="currentColor" />
    <rect x="1" y="7" width="2" height="2" fill="currentColor" />
    <rect x="13" y="7" width="2" height="2" fill="currentColor" />
    <rect x="3" y="3" width="2" height="2" fill="currentColor" />
    <rect x="11" y="3" width="2" height="2" fill="currentColor" />
    <rect x="3" y="11" width="2" height="2" fill="currentColor" />
    <rect x="11" y="11" width="2" height="2" fill="currentColor" />
    <rect x="4" y="4" width="8" height="8" fill="currentColor" />
    <rect x="6" y="6" width="4" height="4" fill="#0b1528" />
  </svg>
);

export const PixelShirtIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" style={{ imageRendering: 'pixelated' }} aria-hidden="true">
    <rect x="2" y="3" width="3" height="4" fill="currentColor" />
    <rect x="11" y="3" width="3" height="4" fill="currentColor" />
    <rect x="5" y="2" width="6" height="2" fill="currentColor" />
    <rect x="4" y="4" width="8" height="10" fill="currentColor" />
    <rect x="7" y="2" width="2" height="2" fill="#0b1528" />
  </svg>
);

export const PixelBoat: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 48 32"
    className={className}
    style={{ imageRendering: 'pixelated' }}
    aria-hidden="true"
  >
    {/* Stepped Flag */}
    <rect x="20" y="2" width="2" height="2" fill="#ff5d8f" />
    <rect x="17" y="4" width="5" height="2" fill="#ff5d8f" />
    <rect x="14" y="6" width="8" height="2" fill="#ff5d8f" />
    <rect x="16" y="8" width="6" height="2" fill="#ff5d8f" />
    {/* Mast */}
    <rect x="22" y="2" width="2" height="14" fill="#0d1b2a" />
    {/* Cabin Roof Overhang */}
    <rect x="17" y="15" width="13" height="2" fill="#0d1b2a" />
    {/* Cabin Walls & Windows (left tinted glass, right open) */}
    <rect x="19" y="17" width="2" height="4" fill="#0d1b2a" />
    <rect x="21" y="17" width="2" height="3" fill="#6b9fb5" />
    <rect x="23" y="17" width="2" height="4" fill="#0d1b2a" />
    <rect x="25" y="17" width="2" height="3" fill="transparent" />
    <rect x="27" y="17" width="2" height="4" fill="#0d1b2a" />
    {/* Stern Box (left) & Bowsprit (right) */}
    <rect x="6" y="19" width="4" height="2" fill="#0d1b2a" />
    <rect x="35" y="19" width="6" height="2" fill="#0d1b2a" />
    {/* Hull */}
    <rect x="4" y="21" width="34" height="3" fill="#0a1422" />
    <rect x="5" y="24" width="31" height="3" fill="#0a1422" />
    <rect x="7" y="27" width="26" height="3" fill="#070e18" />
  </svg>
);

export const PixelSun: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 32 32"
    className={className}
    style={{ imageRendering: 'pixelated' }}
    aria-hidden="true"
  >
    <rect x="10" y="2" width="12" height="28" fill="#ffd166" opacity="0.25" />
    <rect x="2" y="10" width="28" height="12" fill="#ffd166" opacity="0.25" />
    <rect x="6" y="6" width="20" height="20" fill="#ffd166" opacity="0.45" />
    <rect x="8" y="8" width="16" height="16" fill="#ffe08a" />
    <rect x="10" y="10" width="12" height="12" fill="#fff3c4" />
  </svg>
);

export const PixelCloud: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 48 20"
    className={className}
    style={{ imageRendering: 'pixelated' }}
    aria-hidden="true"
  >
    <rect x="14" y="2" width="16" height="4" fill="#ffffff" opacity="0.7" />
    <rect x="8" y="6" width="28" height="4" fill="#ffffff" opacity="0.75" />
    <rect x="2" y="10" width="44" height="6" fill="#ffffff" opacity="0.82" />
    <rect x="6" y="16" width="36" height="2" fill="#dbe5f5" opacity="0.6" />
  </svg>
);

export const PixelBuddySprite: React.FC<{
  buddyId?: string;
  size?: number;
  className?: string;
}> = ({ buddyId = 'krill', size = 34, className = '' }) => {
  const palette: Record<string, { body: string; accent: string; eye: string }> = {
    krill: { body: '#ff3b6b', accent: '#ff8fab', eye: '#ffffff' },
    schooler: { body: '#4de3ff', accent: '#9bf0ff', eye: '#050a14' },
    squid: { body: '#ff7bac', accent: '#ffc2d9', eye: '#ffffff' },
    angler: { body: '#bfa7ff', accent: '#ffd166', eye: '#ffffff' },
    evil_krill: { body: '#e11d48', accent: '#fb7185', eye: '#ffd166' },
    hackmanite: { body: '#9d7bff', accent: '#e0d4ff', eye: '#4de3ff' },
    fossil: { body: '#cbd5e1', accent: '#94a3b8', eye: '#050a14' },
    mantis: { body: '#ffd166', accent: '#4de3ff', eye: '#ff3b6b' },
    leviathan: { body: '#22d3ee', accent: '#ffd166', eye: '#ffffff' },
  };
  const c = palette[buddyId] || palette.krill;

  if (buddyId === 'schooler') {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" className={className} style={{ imageRendering: 'pixelated' }}>
        <rect x="2" y="6" width="2" height="4" fill={c.accent} />
        <rect x="4" y="5" width="8" height="6" fill={c.body} />
        <rect x="6" y="4" width="4" height="8" fill={c.body} />
        <rect x="12" y="6" width="2" height="4" fill={c.body} />
        <rect x="10" y="6" width="2" height="2" fill={c.eye} />
      </svg>
    );
  }

  if (buddyId === 'squid') {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" className={className} style={{ imageRendering: 'pixelated' }}>
        <rect x="6" y="2" width="4" height="2" fill={c.body} />
        <rect x="5" y="4" width="6" height="6" fill={c.body} />
        <rect x="6" y="5" width="1" height="2" fill={c.eye} />
        <rect x="9" y="5" width="1" height="2" fill={c.eye} />
        <rect x="5" y="10" width="1" height="4" fill={c.accent} />
        <rect x="7" y="10" width="2" height="5" fill={c.accent} />
        <rect x="10" y="10" width="1" height="4" fill={c.accent} />
      </svg>
    );
  }

  // Default / Krill variants
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} style={{ imageRendering: 'pixelated' }}>
      {/* Antennae */}
      <rect x="10" y="2" width="3" height="1" fill={c.accent} />
      <rect x="11" y="3" width="2" height="1" fill={c.accent} />
      {/* Head & Body curve */}
      <rect x="6" y="4" width="5" height="3" fill={c.body} />
      <rect x="4" y="6" width="5" height="3" fill={c.body} />
      <rect x="3" y="8" width="4" height="3" fill={c.body} />
      <rect x="5" y="11" width="4" height="2" fill={c.accent} />
      {/* Tail fin */}
      <rect x="8" y="12" width="3" height="2" fill={c.body} />
      {/* Eye */}
      <rect x="9" y="5" width="1" height="1" fill={c.eye} />
      {/* Legs */}
      <rect x="7" y="9" width="2" height="1" fill={c.accent} />
      <rect x="6" y="10" width="2" height="1" fill={c.accent} />
    </svg>
  );
};

export const TierPixelIcon: React.FC<{ tier: TierId; size?: number }> = ({ tier, size = 36 }) => {
  switch (tier) {
    case 'krillion':
      return <PixelBuddySprite buddyId="leviathan" size={size} />;
    case 'deepcut':
      return <PixelBuddySprite buddyId="angler" size={size} />;
    case 'rare':
      return <PixelBuddySprite buddyId="krill" size={size} />;
    case 'schooler':
      return <PixelBuddySprite buddyId="schooler" size={size} />;
    case 'tooclever':
      return <PixelBuddySprite buddyId="squid" size={size} />;
    case 'plankton':
    case 'miss':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" style={{ imageRendering: 'pixelated' }}>
          <rect x="6" y="6" width="4" height="4" fill="#d7e1f2" opacity="0.85" />
          <rect x="7" y="5" width="2" height="6" fill="#e8f1ff" opacity="0.6" />
          <rect x="5" y="7" width="6" height="2" fill="#e8f1ff" opacity="0.6" />
        </svg>
      );
  }
};
