import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  FULL_RECAP_REEL,
  RECAP_CHAPTERS,
  PHOTOS_COLLECTION,
  VIDEOS_COLLECTION
} from '../data/memoriesData';
import { NewYearFireworksCanvas } from './NewYearFireworksCanvas';
import { NewYearAudioPlayer } from './NewYearAudioPlayer';
import { SkyLanternCeremony } from './SkyLanternCeremony';
import { soundManager } from '../utils/soundEffects';

const SLT_OFFSET_MS = 5.5 * 60 * 60 * 1000; // Sri Lanka Standard Time (UTC+05:30)

function getSriLankaTimeState() {
  const nowUtcMs = Date.now();
  const sltDate = new Date(nowUtcMs + SLT_OFFSET_MS);

  const sltYear = sltDate.getUTCFullYear();
  const sltMonth = sltDate.getUTCMonth(); // 0 = Jan, 11 = Dec
  const sltDay = sltDate.getUTCDate();
  const sltHours = sltDate.getUTCHours();
  const sltMinutes = sltDate.getUTCMinutes();
  const sltSeconds = sltDate.getUTCSeconds();

  const pad = (n) => String(n).padStart(2, '0');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const formattedClock = `${pad(sltHours)}:${pad(sltMinutes)}:${pad(sltSeconds)}`;
  const formattedDate = `${monthNames[sltMonth]} ${pad(sltDay)}, ${sltYear}`;

  // If currently Jan 1 - Jan 15 in Sri Lanka, it's ALREADY New Year!
  if (sltMonth === 0 && sltDay <= 15) {
    return {
      targetYear: sltYear,
      recapYear: sltYear - 1,
      isNewYearArrived: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      formattedClock,
      formattedDate
    };
  }

  // Otherwise count down to Jan 1, (sltYear + 1) 00:00:00 SLT
  const targetYear = sltYear + 1;
  const targetUtcMs = Date.UTC(targetYear, 0, 1, 0, 0, 0) - SLT_OFFSET_MS;
  const diffMs = Math.max(0, targetUtcMs - nowUtcMs);

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    targetYear,
    recapYear: sltYear,
    isNewYearArrived: diffMs <= 0,
    days,
    hours,
    minutes,
    seconds,
    formattedClock,
    formattedDate
  };
}

function getCloudinaryVideoPoster(videoUrl) {
  if (!videoUrl) return '';
  return videoUrl
    .replace('/video/upload/', '/video/upload/so_1,w_640,q_auto/')
    .replace(/\.mp4(\?.*)?$/i, '.jpg');
}

export const NewYearCelebrationPage = ({ onGoBack }) => {
  const [hasEntered, setHasEntered] = useState(false);
  const [sltTime, setSltTime] = useState(() => getSriLankaTimeState());
  const [celebrationPreview, setCelebrationPreview] = useState(false);
  const [fireworkBurst, setFireworkBurst] = useState(0);

  // Recap Cinema Reel State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isReelPlaying, setIsReelPlaying] = useState(true);
  const [fastMode, setFastMode] = useState(false);
  const [clipSoundOn, setClipSoundOn] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState('all'); // 'all' | 'photo' | 'video'
  const [isCinemaFullscreen, setIsCinemaFullscreen] = useState(false);
  const [lanternCeremonyActive, setLanternCeremonyActive] = useState(false);
  const [lanternCounter, setLanternCounter] = useState(0);

  const audioPlayerRef = useRef(null);
  const recapVideoRef = useRef(null);
  const cinemaStageRef = useRef(null);
  const midnightTriggeredRef = useRef(false);
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);

  const currentItem = FULL_RECAP_REEL[currentIndex] || FULL_RECAP_REEL[0];
  const isGrandCelebration = sltTime.isNewYearArrived || celebrationPreview;

  // Confetti burst helper
  const fireChampagneConfetti = useCallback((isMega = false) => {
    const colors = ['#FFE680', '#FFD24C', '#FF85A1', '#23F0FF', '#FFFFFF'];
    confetti({
      particleCount: isMega ? 140 : 75,
      spread: isMega ? 115 : 85,
      origin: { y: 0.55 },
      colors
    });
    if (isMega) {
      setTimeout(() => {
        confetti({ particleCount: 90, angle: 60, spread: 70, origin: { x: 0, y: 0.65 }, colors });
        confetti({ particleCount: 90, angle: 120, spread: 70, origin: { x: 1, y: 0.65 }, colors });
      }, 320);
    }
  }, []);

  // Live 1-second Sri Lankan Time ticker
  useEffect(() => {
    const timer = setInterval(() => {
      const next = getSriLankaTimeState();
      setSltTime(next);

      if (next.isNewYearArrived && !midnightTriggeredRef.current) {
        midnightTriggeredRef.current = true;
        soundManager.playLoveChime();
        setFireworkBurst((b) => b + 1);
        fireChampagneConfetti(true);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [fireChampagneConfetti]);

  // Enter celebration with music & fireworks (guaranteed inside user click gesture)
  const handleEnterCelebration = (withMusic = true) => {
    soundManager.initContext();
    soundManager.playLoveChime();
    setHasEntered(true);
    setIsReelPlaying(true);
    setFireworkBurst((b) => b + 1);
    fireChampagneConfetti(isGrandCelebration);

    if (withMusic && audioPlayerRef.current) {
      audioPlayerRef.current.play();
    }
  };

  // Trigger grand midnight celebration preview / fireworks burst
  const handleCelebrateNow = () => {
    soundManager.initContext();
    soundManager.playLoveChime();
    setCelebrationPreview((prev) => !prev);
    setFireworkBurst((b) => b + 1);
    fireChampagneConfetti(true);
  };

  // Advance reel helper
  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % FULL_RECAP_REEL.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + FULL_RECAP_REEL.length) % FULL_RECAP_REEL.length);
  }, []);

  // Toggle Full Screen Cinema Recap (works on Desktop, Android, AND iOS Safari via CSS theater + native Fullscreen API)
  const toggleCinemaFullscreen = useCallback(() => {
    soundManager.playPop(130);
    setIsCinemaFullscreen((prev) => {
      const next = !prev;
      try {
        if (next && document.documentElement.requestFullscreen && !document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else if (!next && document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      } catch {
        // Fallback CSS theater fullscreen remains active on iOS / restricted browsers
      }
      return next;
    });
  }, []);

  // Sync Escape key, keyboard shortcuts, and native browser fullscreen exit
  useEffect(() => {
    if (!isCinemaFullscreen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsCinemaFullscreen(false);
      } else if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsReelPlaying((p) => !p);
      }
    };

    const handleFsChange = () => {
      if (!document.fullscreenElement) {
        setIsCinemaFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFsChange);
    };
  }, [isCinemaFullscreen, goToNext, goToPrev]);

  // Touch swipe left/right on Cinema Stage for natural mobile browsing
  const handleStageTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleStageTouchEnd = (e) => {
    const dx = touchStartXRef.current - e.changedTouches[0].clientX;
    const dy = touchStartYRef.current - e.changedTouches[0].clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      soundManager.playPop(115);
      if (dx > 0) goToNext();
      else goToPrev();
    }
  };

  // Auto-advance timer for photos & fast-mode video cap
  useEffect(() => {
    if (!hasEntered || !isReelPlaying) return;

    if (currentItem.type === 'photo') {
      const delay = fastMode ? 2800 : 4800;
      const timer = setTimeout(goToNext, delay);
      return () => clearTimeout(timer);
    }

    // For videos, cap duration cleanly in fast montage mode (or fallback safety cap 18s)
    const videoCap = fastMode ? 6500 : 18000;
    const timer = setTimeout(goToNext, videoCap);
    return () => clearTimeout(timer);
  }, [hasEntered, isReelPlaying, currentIndex, currentItem.type, fastMode, goToNext]);

  // Sync video play/pause & mute state when active item changes
  useEffect(() => {
    const vid = recapVideoRef.current;
    if (!vid || currentItem.type !== 'video') return;
    vid.muted = !clipSoundOn;
    if (hasEntered && isReelPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [currentIndex, currentItem.type, hasEntered, isReelPlaying, clipSoundOn]);

  // Jump to chapter
  const handleSelectChapter = (chapterId) => {
    const idx = FULL_RECAP_REEL.findIndex((item) => item.chapter === chapterId);
    if (idx >= 0) {
      soundManager.playPop(110);
      setCurrentIndex(idx);
      setIsReelPlaying(true);
    }
  };

  // Jump from gallery tile straight into cinema stage
  const handleSelectFromGallery = (itemKey) => {
    const idx = FULL_RECAP_REEL.findIndex((item) => item.key === itemKey);
    if (idx >= 0) {
      soundManager.playPop(125);
      setCurrentIndex(idx);
      setIsReelPlaying(true);
      if (cinemaStageRef.current) {
        cinemaStageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  // Launch serene full-screen Sky Lantern Ceremony — everything disappears except one glowing lantern & the music
  const handleReleaseLantern = () => {
    soundManager.initContext();
    setIsReelPlaying(false);
    setClipSoundOn(false);
    setLanternCounter((c) => c + 1);
    setLanternCeremonyActive(true);

    // Ensure "Adele — Lovesong" music is playing smoothly during the lantern ascent
    if (audioPlayerRef.current && !audioPlayerRef.current.isPlaying) {
      audioPlayerRef.current.play();
    }
  };

  const filteredGallery = FULL_RECAP_REEL.filter((item) =>
    galleryFilter === 'all' ? true : item.type === galleryFilter
  );

  const progressPct = ((currentIndex + 1) / FULL_RECAP_REEL.length) * 100;
  const pad2 = (n) => String(n).padStart(2, '0');

  return (
    <div className={`ny-page-shell ${lanternCeremonyActive || isCinemaFullscreen ? 'ny-ceremony-mode' : ''}`}>
      {/* Live 60FPS Starlight & Midnight Fireworks Canvas (hidden during serene lantern ceremony) */}
      {!lanternCeremonyActive && (
        <NewYearFireworksCanvas
          intensity={isGrandCelebration ? 'grand' : 'ambient'}
          burstTrigger={fireworkBurst}
        />
      )}

      {/* Ambient Celestial Glow Orbs */}
      {!lanternCeremonyActive && <div className="ny-ambient-aurora" aria-hidden="true" />}

      {/* Full-Screen Serene Sky Lantern Ceremony (everything else disappears; only the rising lantern & music remain) */}
      {lanternCeremonyActive && (
        <SkyLanternCeremony
          targetYear={sltTime.targetYear}
          onReleaseAnother={() => setLanternCounter((c) => c + 1)}
          onComplete={() => setLanternCeremonyActive(false)}
        />
      )}

      {/* Cinematic One-Tap Entrance Curtain (ensures instant music + fireworks on mobile & desktop) */}
      {!hasEntered && (
        <div className="ny-entrance-curtain">
          <div className="ny-curtain-card">
            <span className="ny-curtain-pill">
              🇱🇰 SRI LANKA NEW YEAR SPECIAL • {sltTime.recapYear} → {sltTime.targetYear}
            </span>

            <div className="ny-curtain-year-glow" aria-hidden="true">
              {sltTime.targetYear}
            </div>

            <h1 className="ny-curtain-title">
              Our {sltTime.recapYear} Year in Love
            </h1>

            <p className="ny-curtain-desc">
              Every single photo, every single laugh, and every video moment we lived together — woven into our midnight celebration into <strong>{sltTime.targetYear}</strong>.
            </p>

            <div className="ny-curtain-stats-row">
              <span>📸 {PHOTOS_COLLECTION.length} Photos</span>
              <span>•</span>
              <span>🎬 {VIDEOS_COLLECTION.length} Videos</span>
              <span>•</span>
              <span>🎶 Adele — Lovesong</span>
            </div>

            <button
              className="ny-curtain-launch-btn"
              onClick={() => handleEnterCelebration(true)}
            >
              <span>✨</span>
              <span>Begin New Year Celebration & Play Song</span>
              <span>🎆</span>
            </button>

            <div className="ny-curtain-secondary-row">
              <button
                className="ny-curtain-muted-link"
                onClick={() => handleEnterCelebration(false)}
              >
                Enter quietly without music
              </button>
              {onGoBack && (
                <button className="ny-curtain-muted-link" onClick={onGoBack}>
                  ← Back to Love Meter
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Scrollable New Year Celebration Content */}
      <div
        className={`ny-scroll-content ${
          lanternCeremonyActive
            ? 'ny-content-vanished'
            : hasEntered
            ? 'ny-content-visible'
            : 'ny-content-blurred'
        }`}
      >
        {/* Sticky Top Header Bar */}
        <header className="ny-top-bar">
          {onGoBack ? (
            <button
              className="ny-back-pill"
              onClick={() => {
                if (audioPlayerRef.current) audioPlayerRef.current.pause();
                onGoBack();
              }}
            >
              ← Love Meter
            </button>
          ) : (
            <div />
          )}

          <div className="ny-slt-clock-pill" title="Live Sri Lanka Standard Time (UTC+05:30)">
            <span className="ny-live-dot" />
            <span>🇱🇰 SLT</span>
            <strong>{sltTime.formattedClock}</strong>
            <span className="ny-clock-date">• {sltTime.formattedDate}</span>
          </div>

          <button
            className="ny-firework-trigger-pill"
            onClick={() => {
              soundManager.playLoveChime();
              setFireworkBurst((b) => b + 1);
              fireChampagneConfetti(false);
            }}
          >
            🎆 Burst Sky
          </button>
        </header>

        {/* HERO: Sri Lankan Midnight Countdown & Happy New Year 2027 Banner */}
        <section className="ny-hero-section">
          <div className="ny-hero-eyebrow">
            {isGrandCelebration
              ? `🥂 WELCOME TO ${sltTime.targetYear} • SRI LANKAN TIME 🇱🇰`
              : `✨ COUNTING DOWN TO ${sltTime.targetYear} IN SRI LANKA 🇱🇰`}
          </div>

          {isGrandCelebration ? (
            <>
              <h1 className="ny-hero-title ny-hero-grand">
                Happy New Year {sltTime.targetYear}, My Love!
              </h1>
              <p className="ny-hero-subtitle">
                May every sunrise of {sltTime.targetYear} bring us closer, happier, and more in love than ever before. Here’s to our forever, my princess 💛🥂
              </p>
            </>
          ) : (
            <>
              <h1 className="ny-hero-title">
                Stepping Into <span className="ny-gold-gradient">{sltTime.targetYear}</span> With You
              </h1>
              <p className="ny-hero-subtitle">
                Before the Sri Lankan midnight sky lights up, let’s relive every unforgettable heartbeat we shared across {sltTime.recapYear} ✨
              </p>

              {/* Live Sri Lankan Time Countdown Tiles */}
              <div className="ny-countdown-grid" role="timer" aria-label="Countdown to Sri Lankan New Year">
                {sltTime.days > 0 && (
                  <div className="ny-count-card">
                    <span className="ny-count-num">{pad2(sltTime.days)}</span>
                    <span className="ny-count-label">DAYS</span>
                  </div>
                )}
                <div className="ny-count-card">
                  <span className="ny-count-num">{pad2(sltTime.hours)}</span>
                  <span className="ny-count-label">HOURS</span>
                </div>
                <span className="ny-count-colon" aria-hidden="true">:</span>
                <div className="ny-count-card">
                  <span className="ny-count-num">{pad2(sltTime.minutes)}</span>
                  <span className="ny-count-label">MINUTES</span>
                </div>
                <span className="ny-count-colon" aria-hidden="true">:</span>
                <div className="ny-count-card ny-count-seconds">
                  <span className="ny-count-num">{pad2(sltTime.seconds)}</span>
                  <span className="ny-count-label">SECONDS</span>
                </div>
              </div>
            </>
          )}

          {/* Hero Action Buttons */}
          <div className="ny-hero-actions">
            <button
              className="ny-primary-gold-btn"
              onClick={() => {
                if (cinemaStageRef.current) {
                  cinemaStageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                setIsReelPlaying(true);
              }}
            >
              🎬 Watch Full {sltTime.recapYear} Recap ({FULL_RECAP_REEL.length} Moments)
            </button>

            <button className="ny-secondary-glass-btn" onClick={handleCelebrateNow}>
              {celebrationPreview && !sltTime.isNewYearArrived
                ? '⏳ Back to Live Countdown'
                : `🥂 Celebrate ${sltTime.targetYear} Midnight Now 🎆`}
            </button>
          </div>
        </section>

        {/* SECTION 2: FULL CINEMATIC 2026 MEMORY RECAP REEL (ALL 30 PHOTOS + ALL 16 VIDEOS) */}
        <section className="ny-cinema-section" ref={cinemaStageRef}>
          <div className="ny-section-header">
            <span className="ny-section-kicker">🎞️ FULL YEAR-IN-REVIEW MOVIE</span>
            <h2 className="ny-section-title">Our {sltTime.recapYear} Story — Every Photo & Video</h2>
            <p className="ny-section-sub">
              Sit back while our 30 photos & 16 videos play in sequence to <em>“Lovesong” — Adele (Slowed & Reverb)</em> 💛
            </p>
          </div>

          {/* Chapter Navigation Pills */}
          <div className="ny-chapter-tabs" role="tablist" aria-label="Recap Chapters">
            {RECAP_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                role="tab"
                aria-selected={currentItem.chapter === ch.id}
                className={`ny-chapter-tab ${currentItem.chapter === ch.id ? 'active' : ''}`}
                onClick={() => handleSelectChapter(ch.id)}
              >
                <span className="ny-ch-num">{ch.label}</span>
                <span className="ny-ch-name">{ch.title}</span>
              </button>
            ))}
          </div>

          {/* Main Cinema Stage Card */}
          <div className={`ny-cinema-card ${isCinemaFullscreen ? 'is-fullscreen' : ''}`}>
            {/* Top Status Strip inside Cinema Frame */}
            <div className="ny-cinema-topbar">
              <div className="ny-cinema-badges">
                <span className={`ny-type-badge ${currentItem.type}`}>
                  {currentItem.type === 'video' ? `🎬 VIDEO • ${currentItem.duration}` : '📸 PHOTO MEMORY'}
                </span>
                <span className="ny-chapter-pill">
                  {currentItem.chapterLabel}: {currentItem.chapterTitle}
                </span>
              </div>
              <div className="ny-topbar-right-group">
                <span className="ny-moment-counter">
                  {currentIndex + 1} / {FULL_RECAP_REEL.length}
                </span>
                <button
                  className={`ny-fs-top-btn ${isCinemaFullscreen ? 'is-exit' : ''}`}
                  onClick={toggleCinemaFullscreen}
                  title={isCinemaFullscreen ? 'Exit Full Screen (Esc)' : 'Watch Recap in Full Screen'}
                  aria-label={isCinemaFullscreen ? 'Exit Full Screen' : 'Enter Full Screen'}
                >
                  {isCinemaFullscreen ? '✕ Exit' : '⛶ Full Screen'}
                </button>
              </div>
            </div>

            {/* Visual Stage: Photo with Ken Burns OR Auto-Playing Video */}
            <div
              className="ny-cinema-viewport"
              onTouchStart={handleStageTouchStart}
              onTouchEnd={handleStageTouchEnd}
            >
              {currentItem.type === 'photo' ? (
                <div key={currentItem.key} className="ny-photo-slide">
                  <img
                    src={currentItem.src}
                    alt=""
                    className="ny-media-backdrop-blur"
                    aria-hidden="true"
                  />
                  <img
                    src={currentItem.src}
                    alt={currentItem.title}
                    className={`ny-photo-main ${isReelPlaying ? 'ken-burns-active' : ''}`}
                  />
                </div>
              ) : (
                <div key={currentItem.key} className="ny-video-slide">
                  <video
                    ref={recapVideoRef}
                    src={currentItem.src}
                    poster={getCloudinaryVideoPoster(currentItem.src)}
                    className="ny-video-main"
                    autoPlay={hasEntered && isReelPlaying}
                    muted={!clipSoundOn}
                    playsInline
                    onEnded={goToNext}
                  />
                  <button
                    className={`ny-clip-sound-pill ${clipSoundOn ? 'active' : ''}`}
                    onClick={() => setClipSoundOn((prev) => !prev)}
                    title={clipSoundOn ? 'Mute clip audio' : 'Hear original video sound'}
                  >
                    {clipSoundOn ? '🔊 Clip Audio On' : '🔇 Clip Muted (Song Active)'}
                  </button>
                </div>
              )}

              {/* Left/Right Quick Tap Arrows */}
              <button
                className="ny-stage-nav-arrow left"
                onClick={goToPrev}
                aria-label="Previous memory"
              >
                ‹
              </button>
              <button
                className="ny-stage-nav-arrow right"
                onClick={goToNext}
                aria-label="Next memory"
              >
                ›
              </button>

              {/* Bottom Gradient Story Caption Overlay */}
              <div className="ny-caption-overlay">
                <div className="ny-caption-meta">
                  <span>📅 {currentItem.date}</span>
                  <span>•</span>
                  <span>📍 {currentItem.location}</span>
                </div>
                <h3 className="ny-caption-title">{currentItem.title}</h3>
              </div>
            </div>

            {/* Interactive Cinema Progress Scrubber */}
            <div className="ny-reel-progress-track">
              <div className="ny-reel-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>

            {/* Cinema Controls Footer */}
            <div className="ny-cinema-controls">
              <div className="ny-controls-left">
                <button className="ny-ctrl-btn" onClick={goToPrev} title="Previous moment">
                  ⏮ Prev
                </button>
                <button
                  className="ny-ctrl-btn ny-ctrl-primary"
                  onClick={() => setIsReelPlaying((p) => !p)}
                >
                  {isReelPlaying ? '⏸ Pause Recap' : '▶ Resume Recap'}
                </button>
                <button className="ny-ctrl-btn" onClick={goToNext} title="Next moment">
                  Next ⏭
                </button>
              </div>

              <div className="ny-controls-right">
                <button
                  className={`ny-ctrl-btn ${fastMode ? 'active' : ''}`}
                  onClick={() => setFastMode((f) => !f)}
                  title="Toggle recap speed"
                >
                  ⚡ {fastMode ? 'Fast Montage' : 'Cinema Pace'}
                </button>
                <button
                  className={`ny-ctrl-btn ny-ctrl-fs ${isCinemaFullscreen ? 'active' : ''}`}
                  onClick={toggleCinemaFullscreen}
                  title={isCinemaFullscreen ? 'Exit Full Screen' : 'Open Full Screen Theater'}
                >
                  {isCinemaFullscreen ? '✕ Exit Full Screen' : '⛶ Full Screen'}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: 2026 BY THE NUMBERS LOVE STATS */}
        <section className="ny-stats-strip" aria-label="2026 Love Highlights">
          <div className="ny-stat-card">
            <span className="ny-stat-val">{PHOTOS_COLLECTION.length}</span>
            <span className="ny-stat-lbl">Precious Photos 📸</span>
          </div>
          <div className="ny-stat-card">
            <span className="ny-stat-val">{VIDEOS_COLLECTION.length}</span>
            <span className="ny-stat-lbl">Video Moments 🎬</span>
          </div>
          <div className="ny-stat-card">
            <span className="ny-stat-val">June 7</span>
            <span className="ny-stat-lbl">The Day You Said Yes 💍</span>
          </div>
          <div className="ny-stat-card">
            <span className="ny-stat-val">∞</span>
            <span className="ny-stat-lbl">Years Ahead Together 💛</span>
          </div>
        </section>

        {/* SECTION 4: BROWSE ALL 46 MEMORIES (JUMP TO ANY PHOTO OR VIDEO) */}
        <section className="ny-vault-section">
          <div className="ny-section-header">
            <span className="ny-section-kicker">✨ COMPLETE ARCHIVE</span>
            <h2 className="ny-section-title">Every Memory We Made in {sltTime.recapYear}</h2>
            <p className="ny-section-sub">Tap any photo or video below to play it on the big screen</p>
          </div>

          <div className="ny-filter-pills">
            <button
              className={`ny-filter-pill ${galleryFilter === 'all' ? 'active' : ''}`}
              onClick={() => setGalleryFilter('all')}
            >
              All Moments ({FULL_RECAP_REEL.length})
            </button>
            <button
              className={`ny-filter-pill ${galleryFilter === 'photo' ? 'active' : ''}`}
              onClick={() => setGalleryFilter('photo')}
            >
              📸 Photos ({PHOTOS_COLLECTION.length})
            </button>
            <button
              className={`ny-filter-pill ${galleryFilter === 'video' ? 'active' : ''}`}
              onClick={() => setGalleryFilter('video')}
            >
              🎬 Videos ({VIDEOS_COLLECTION.length})
            </button>
          </div>

          <div className="ny-gallery-grid">
            {filteredGallery.map((item) => {
              const isActive = item.key === currentItem.key;
              return (
                <button
                  key={item.key}
                  className={`ny-gallery-tile ${isActive ? 'is-active' : ''} ${item.type}`}
                  onClick={() => handleSelectFromGallery(item.key)}
                >
                  {item.type === 'photo' ? (
                    <img src={item.src} alt={item.title} loading="lazy" className="ny-tile-img" />
                  ) : (
                    <div className="ny-tile-video-poster">
                      <img
                        src={getCloudinaryVideoPoster(item.src)}
                        alt={item.title}
                        loading="lazy"
                        className="ny-tile-img"
                      />
                      <span className="ny-tile-play-badge">▶ {item.duration}</span>
                    </div>
                  )}
                  <div className="ny-tile-overlay">
                    <span className="ny-tile-date">{item.date}</span>
                    <span className="ny-tile-title">{item.title}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* SECTION 5: MIDNIGHT TOAST LETTER & INTERACTIVE SKY WISH LANTERNS */}
        <section className="ny-toast-section">
          <div className="ny-toast-card">
            <span className="ny-toast-crown">🥂✨ A PROMISE FOR {sltTime.targetYear} ✨🥂</span>
            <h2 className="ny-toast-heading">My New Year Note To You</h2>
            <p className="ny-toast-body">
              My dearest love, looking back at {sltTime.recapYear}, my heart overflows with gratitude. From our best-friend days to the unforgettable moment at Lake Round on June 7 when you said yes, through Badagamuwa, Pangala, Giriulla, Kandy, Mankada, the Planetarium, and every cozy smile in between — you turned this year into the most magical chapter of my life.
            </p>
            <p className="ny-toast-body">
              As Sri Lanka crosses into <strong>{sltTime.targetYear}</strong>, I make you one timeless promise: through every sunrise, every adventure, and every quiet night ahead, <em>I will always love you</em>. Happy New Year, my princess. 💖
            </p>
            <p className="ny-toast-signature">Forever yours, Dulanja 💛</p>

            <div className="ny-toast-actions">
              <button className="ny-lantern-btn" onClick={handleReleaseLantern}>
                🏮 Release a {sltTime.targetYear} Wish Lantern ✨
              </button>
              {lanternCounter > 0 && (
                <span className="ny-lantern-count">
                  {lanternCounter} {lanternCounter === 1 ? 'wish' : 'wishes'} sent into the midnight sky ✨
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Bottom Spacer so floating audio dock never hides content */}
        <div className="ny-bottom-spacer" aria-hidden="true" />
      </div>

      {/* Persistent Floating Soundtrack Player: "Adele — Lovesong (Slowed & Reverb)" */}
      <NewYearAudioPlayer
        ref={audioPlayerRef}
        duckAudio={!lanternCeremonyActive && currentItem.type === 'video' && clipSoundOn}
        hidden={lanternCeremonyActive || isCinemaFullscreen}
      />
    </div>
  );
};
