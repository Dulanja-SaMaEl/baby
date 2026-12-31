import React, { useEffect, useState, useMemo } from 'react';
import { createPortal } from 'react-dom';

export const SkyLanternCeremony = ({ onComplete, onReleaseAnother, targetYear = 2027 }) => {
  const [phase, setPhase] = useState('rising'); // 'rising' | 'arrived'
  const [ceremonyKey, setCeremonyKey] = useState(0);

  // Subtle distant stars & far-away tiny lantern flecks in the twilight-midnight sky
  const skyDots = useMemo(
    () =>
      Array.from({ length: 58 }, (_, i) => ({
        id: i,
        left: `${(i * 17.3 + 7) % 96 + 2}%`,
        top: `${(i * 23.7 + 5) % 78 + 2}%`,
        size: i % 7 === 0 ? 3.2 : i % 3 === 0 ? 2 : 1.3,
        isDistantLantern: i % 7 === 0,
        delay: `${(i % 9) * 0.45}s`,
        duration: `${3 + (i % 5) * 0.8}s`
      })),
    []
  );

  // Tiny warm embers drifting softly beneath the rising lantern
  const embers = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        offsetX: `${(i - 4.5) * 7}px`,
        delay: `${i * 0.55}s`,
        duration: `${2.6 + (i % 3) * 0.6}s`
      })),
    []
  );

  useEffect(() => {
    setPhase('rising');
    // After the 15s slow cinematic ascent to the stars, gently reveal subtle Return / Release Another controls
    const timer = setTimeout(() => {
      setPhase('arrived');
    }, 14800);

    return () => clearTimeout(timer);
  }, [ceremonyKey]);

  const handleTapSky = () => {
    // Allow tapping screen gently if she wants to reveal the return controls early
    if (phase === 'rising') {
      setPhase('arrived');
    }
  };

  const handleAgain = (e) => {
    e.stopPropagation();
    setCeremonyKey((k) => k + 1);
    if (onReleaseAnother) onReleaseAnother();
  };

  const content = (
    <div
      className="ny-ceremony-overlay"
      onClick={handleTapSky}
      role="dialog"
      aria-modal="true"
      aria-label={`Releasing ${targetYear} sky wish lantern`}
    >
      {/* Distant twilight stars & tiny warm lantern flecks */}
      <div className="ny-ceremony-stars" aria-hidden="true">
        {skyDots.map((dot) => (
          <span
            key={dot.id}
            className={`ny-ceremony-dot ${dot.isDistantLantern ? 'is-lantern-fleck' : ''}`}
            style={{
              left: dot.left,
              top: dot.top,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              animationDelay: dot.delay,
              animationDuration: dot.duration
            }}
          />
        ))}
      </div>

      {/* Warm horizon glow at bottom matching real dusk/midnight sky lantern festival */}
      <div className="ny-ceremony-horizon" aria-hidden="true" />

      {/* THE SINGLE GLOWING SKY LANTERN RISING INTO THE NIGHT SKY */}
      <div key={ceremonyKey} className="ny-hero-lantern-track">
        <div className="ny-hero-lantern-sway">
          {/* Multi-layered soft radial aura around the lantern */}
          <div className="ny-hero-lantern-aura" aria-hidden="true" />

          {/* Tall translucent glowing paper sky lantern (Khom Loy / Yi Peng style) */}
          <svg
            className="ny-hero-lantern-svg"
            viewBox="0 0 180 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              {/* Warm amber-to-golden-white paper illumination gradient */}
              <radialGradient id="lanternPaperGlow" cx="50%" cy="84%" r="72%" fx="50%" fy="88%">
                <stop offset="0%" stopColor="#FFFDF0" />
                <stop offset="22%" stopColor="#FFE57A" />
                <stop offset="52%" stopColor="#FF9A1F" />
                <stop offset="82%" stopColor="#E65A00" />
                <stop offset="100%" stopColor="#B83800" stopOpacity="0.92" />
              </radialGradient>

              {/* Soft inner core glow right above the burner */}
              <radialGradient id="lanternBurnerCore" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="45%" stopColor="#FFF2A6" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF9800" stopOpacity="0" />
              </radialGradient>

              {/* Top fold subtle shading */}
              <linearGradient id="lanternTopShade" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#5C1800" stopOpacity="0.38" />
                <stop offset="35%" stopColor="#C94A00" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#FFAA00" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Tapered tall cylindrical rice-paper lantern silhouette */}
            <path
              d="M 42 26 Q 90 12 138 26 L 154 118 Q 156 178 134 218 Q 90 232 46 218 Q 24 178 26 118 Z"
              fill="url(#lanternPaperGlow)"
            />

            {/* Top shading for organic depth */}
            <path
              d="M 42 26 Q 90 12 138 26 L 154 118 Q 156 178 134 218 Q 90 232 46 218 Q 24 178 26 118 Z"
              fill="url(#lanternTopShade)"
            />

            {/* Delicate vertical paper ribs / folds */}
            <path
              d="M 65 21 Q 56 120 68 221"
              stroke="rgba(120, 35, 0, 0.22)"
              strokeWidth="1.2"
              fill="none"
            />
            <path
              d="M 115 21 Q 124 120 112 221"
              stroke="rgba(120, 35, 0, 0.22)"
              strokeWidth="1.2"
              fill="none"
            />
            <path
              d="M 90 19 L 90 223"
              stroke="rgba(255, 240, 180, 0.18)"
              strokeWidth="1"
              fill="none"
            />

            {/* Glowing bottom opening rim */}
            <ellipse
              cx="90"
              cy="218"
              rx="44"
              ry="11"
              fill="#FFCC4D"
              stroke="#B84B00"
              strokeWidth="1.6"
            />
            <ellipse cx="90" cy="218" rx="38" ry="8.5" fill="url(#lanternBurnerCore)" />

            {/* Wire cross support inside base */}
            <line x1="52" y1="218" x2="128" y2="218" stroke="rgba(120, 45, 0, 0.45)" strokeWidth="1" />
            <line x1="90" y1="210" x2="90" y2="226" stroke="rgba(120, 45, 0, 0.45)" strokeWidth="1" />

            {/* Bright flickering flame inside bottom opening */}
            <g className="ny-lantern-flame">
              <ellipse cx="90" cy="212" rx="18" ry="18" fill="url(#lanternBurnerCore)" opacity="0.85" />
              <path
                d="M 90 196 C 97 205, 98 214, 90 220 C 82 214, 83 205, 90 196 Z"
                fill="#FFFCE0"
              />
              <path
                d="M 90 202 C 94 208, 94 214, 90 218 C 86 214, 86 208, 90 202 Z"
                fill="#FFFFFF"
              />
            </g>
          </svg>

          {/* Soft golden embers trailing gently from the flame */}
          <div className="ny-lantern-embers" aria-hidden="true">
            {embers.map((ember) => (
              <span
                key={ember.id}
                className="ny-lantern-ember"
                style={{
                  '--ember-x': ember.offsetX,
                  animationDelay: ember.delay,
                  animationDuration: ember.duration
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Whisper-subtle controls fade in ONLY after the lantern reaches the sky (or on gentle tap) */}
      <div
        className={`ny-ceremony-controls ${phase === 'arrived' ? 'visible' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="ny-ceremony-pill" onClick={handleAgain}>
          🏮 Release Another
        </button>
        <button className="ny-ceremony-pill ny-ceremony-return" onClick={onComplete}>
          ← Back to Celebration
        </button>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
