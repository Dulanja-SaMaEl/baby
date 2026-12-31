import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import { soundManager } from '../utils/soundEffects';

// Optional: If you upload an MP3 of "Adele - Lovesong (Slowed & Reverb)" to Cloudinary, paste its URL here for instant direct MP3 audio.
const CUSTOM_MP3_URL = '';

// Curated YouTube video IDs — primary user-selected track: Adele - Lovesong (Slowed & Reverb)
const YOUTUBE_TRACK_CANDIDATES = [
  { id: 'Gq9xXeid6yg', label: 'Adele — Lovesong (Slowed & Reverb)' },
  { id: '3JWTaaS7LdU', label: 'I Will Always Love You' }
];

const FALLBACK_CLOUDINARY_AUDIO =
  'https://res.cloudinary.com/keklxcys/video/upload/v1788220551/Theme_song.mp3';

const ROMANTIC_WHISPERS = [
  "Whenever I'm alone with you, you make me feel like I am home again 💛",
  'However far away, I will always love you ✨',
  'However long I stay, I will always love you 💖',
  'Whatever words I say, I will always love you 🥂',
  'Stepping into 2027, forever & always yours 🎆'
];

// Load YouTube IFrame API once globally
let ytApiPromise = null;
function loadYouTubeIframeAPI() {
  if (typeof window === 'undefined') return Promise.reject();
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      resolve(window.YT);
    };
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

export const NewYearAudioPlayer = forwardRef(({ duckAudio = false, hidden = false, onPlayingChange }, ref) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioMode, setAudioMode] = useState(CUSTOM_MP3_URL ? 'mp3' : 'youtube'); // 'youtube' | 'mp3' | 'fallback'
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [ytReady, setYtReady] = useState(false);
  const [whisperIdx, setWhisperIdx] = useState(0);

  const ytContainerRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const htmlAudioRef = useRef(null);
  const wantPlayRef = useRef(false);
  const candidateIdxRef = useRef(0);

  // Sync playing callback
  useEffect(() => {
    if (onPlayingChange) onPlayingChange(isPlaying);
  }, [isPlaying, onPlayingChange]);

  // Cycle romantic lyric whispers while playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setWhisperIdx((prev) => (prev + 1) % ROMANTIC_WHISPERS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Handle volume ducking when user unmutes a recap video clip
  useEffect(() => {
    const targetVol = isMuted ? 0 : duckAudio ? 22 : 85;
    if (audioMode === 'youtube' && ytPlayerRef.current && typeof ytPlayerRef.current.setVolume === 'function') {
      try {
        ytPlayerRef.current.setVolume(targetVol);
        if (isMuted) ytPlayerRef.current.mute();
        else ytPlayerRef.current.unMute();
      } catch {
        // Ignore player state errors
      }
    }
    if (htmlAudioRef.current) {
      htmlAudioRef.current.volume = targetVol / 100;
      htmlAudioRef.current.muted = isMuted;
    }
  }, [duckAudio, isMuted, audioMode]);

  // Initialize HTML5 fallback audio helper
  const startHtmlAudio = (url) => {
    if (!htmlAudioRef.current) {
      const audio = new Audio(url);
      audio.loop = true;
      audio.volume = isMuted ? 0 : duckAudio ? 0.22 : 0.85;
      htmlAudioRef.current = audio;
    } else if (htmlAudioRef.current.src !== url) {
      htmlAudioRef.current.src = url;
    }
    htmlAudioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  // Initialize YouTube IFrame Player
  useEffect(() => {
    if (CUSTOM_MP3_URL) {
      setAudioMode('mp3');
      return;
    }

    let destroyed = false;

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (destroyed || !ytContainerRef.current) return;

        const player = new YT.Player(ytContainerRef.current, {
          height: '120',
          width: '200',
          videoId: YOUTUBE_TRACK_CANDIDATES[0].id,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            playlist: YOUTUBE_TRACK_CANDIDATES[0].id,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin
          },
          events: {
            onReady: (event) => {
              if (destroyed) return;
              setYtReady(true);
              event.target.setVolume(85);
              if (wantPlayRef.current) {
                try {
                  event.target.unMute();
                  event.target.playVideo();
                } catch {
                  // Ignore
                }
              }
            },
            onStateChange: (event) => {
              if (destroyed) return;
              // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
              if (event.data === 1) {
                setIsPlaying(true);
              } else if (event.data === 2) {
                setIsPlaying(false);
              } else if (event.data === 0) {
                event.target.playVideo();
              }
            },
            onError: () => {
              if (destroyed) return;
              const nextIdx = candidateIdxRef.current + 1;
              if (nextIdx < YOUTUBE_TRACK_CANDIDATES.length) {
                candidateIdxRef.current = nextIdx;
                setCandidateIdx(nextIdx);
                const nextId = YOUTUBE_TRACK_CANDIDATES[nextIdx].id;
                try {
                  player.loadVideoById({ videoId: nextId });
                  if (!wantPlayRef.current) {
                    player.pauseVideo();
                  }
                } catch {
                  setAudioMode('fallback');
                  if (wantPlayRef.current) startHtmlAudio(FALLBACK_CLOUDINARY_AUDIO);
                }
              } else {
                // Graceful fallback to uploaded romantic theme song so audio never fails silently
                setAudioMode('fallback');
                if (wantPlayRef.current) {
                  startHtmlAudio(FALLBACK_CLOUDINARY_AUDIO);
                }
              }
            }
          }
        });

        ytPlayerRef.current = player;
      })
      .catch(() => {
        if (!destroyed) {
          setAudioMode('fallback');
        }
      });

    return () => {
      destroyed = true;
      if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === 'function') {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore cleanup errors
        }
        ytPlayerRef.current = null;
      }
      if (htmlAudioRef.current) {
        htmlAudioRef.current.pause();
        htmlAudioRef.current = null;
      }
    };
  }, []);

  const playSong = () => {
    soundManager.initContext();
    wantPlayRef.current = true;

    if (audioMode === 'mp3' && CUSTOM_MP3_URL) {
      startHtmlAudio(CUSTOM_MP3_URL);
      return;
    }

    if (audioMode === 'fallback') {
      startHtmlAudio(FALLBACK_CLOUDINARY_AUDIO);
      return;
    }

    if (ytPlayerRef.current && typeof ytPlayerRef.current.playVideo === 'function') {
      try {
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.setVolume(isMuted ? 0 : duckAudio ? 22 : 85);
        ytPlayerRef.current.playVideo();
        setIsPlaying(true);
      } catch {
        setAudioMode('fallback');
        startHtmlAudio(FALLBACK_CLOUDINARY_AUDIO);
      }
    } else {
      // Player still initializing -> mark wantPlayRef so onReady starts it immediately
      setIsPlaying(true);
    }
  };

  const pauseSong = () => {
    wantPlayRef.current = false;
    if (ytPlayerRef.current && typeof ytPlayerRef.current.pauseVideo === 'function') {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // Ignore
      }
    }
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
    }
    setIsPlaying(false);
  };

  const togglePlay = (e) => {
    if (e) e.stopPropagation();
    if (isPlaying) pauseSong();
    else playSong();
  };

  const toggleMute = (e) => {
    if (e) e.stopPropagation();
    setIsMuted((prev) => !prev);
  };

  useImperativeHandle(ref, () => ({
    play: playSong,
    pause: pauseSong,
    isPlaying
  }));

  const trackLabel =
    audioMode === 'fallback'
      ? 'Young and Beautiful (Romantic Theme)'
      : YOUTUBE_TRACK_CANDIDATES[candidateIdx]?.label || 'Adele — Lovesong (Slowed & Reverb)';

  return (
    <>
      {/* Hidden-but-rendered YouTube Audio Host (kept active in DOM for iOS/Chrome playback) */}
      <div className="ny-yt-audio-host" aria-hidden="true">
        <div ref={ytContainerRef} />
      </div>

      {/* Floating Golden Glass Audio Dock (fades completely out during Sky Lantern Ceremony while music keeps playing) */}
      <div
        className={`ny-audio-dock ${isPlaying ? 'is-playing' : ''} ${hidden ? 'ny-dock-hidden' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className={`ny-audio-play-btn ${!isPlaying ? 'pulse-gold' : ''}`}
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause song' : 'Play Adele — Lovesong'}
          title={isPlaying ? 'Pause music' : 'Play Adele — Lovesong (Slowed & Reverb)'}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>

        <div className="ny-audio-meta">
          <div className="ny-audio-title-row">
            <span className="ny-audio-badge">🎶 SOUNDTRACK</span>
            <span className="ny-audio-name">{trackLabel}</span>
          </div>
          <p className="ny-audio-whisper">
            {isPlaying
              ? ROMANTIC_WHISPERS[whisperIdx]
              : ytReady || audioMode !== 'youtube'
              ? 'Tap ▶ to play "Adele — Lovesong" 💛'
              : 'Loading romantic soundtrack...'}
          </p>
        </div>

        {/* 5-bar Golden Equalizer */}
        <div className={`ny-eq-bars ${isPlaying && !isMuted ? 'active' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <button
          className="ny-audio-mute-btn"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute soundtrack' : 'Mute soundtrack'}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>

        {/* Direct YouTube fallback link if user ever wants to see/open full track */}
        {audioMode === 'youtube' && (
          <a
            href={`https://www.youtube.com/watch?v=${YOUTUBE_TRACK_CANDIDATES[candidateIdx]?.id || 'Gq9xXeid6yg'}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ny-audio-ext-link"
            title="Open song on YouTube"
            aria-label="Open Adele — Lovesong on YouTube"
          >
            ↗
          </a>
        )}
      </div>
    </>
  );
});

NewYearAudioPlayer.displayName = 'NewYearAudioPlayer';
