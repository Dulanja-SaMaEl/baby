import React, { useEffect, useRef } from 'react';

// High-performance 60 FPS Celestial Midnight Fireworks & Starlight Canvas (zero shadowBlur lag)
export const NewYearFireworksCanvas = ({ intensity = 'ambient', burstTrigger = 0 }) => {
  const canvasRef = useRef(null);
  const intensityRef = useRef(intensity);
  const launchFnRef = useRef(null);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  // Trigger a celebratory multi-burst whenever burstTrigger increments
  useEffect(() => {
    if (burstTrigger > 0 && launchFnRef.current) {
      const count = 6;
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          if (launchFnRef.current) {
            launchFnRef.current(
              window.innerWidth * (0.15 + Math.random() * 0.7),
              window.innerHeight * (0.14 + Math.random() * 0.32),
              true
            );
          }
        }, i * 190);
      }
    }
  }, [burstTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animationFrameId;

    const palette = [
      '#FFE680', // Champagne Gold
      '#FFD24C', // Warm Gold
      '#FF85A1', // Romantic Rose
      '#FFB3C6', // Soft Blush
      '#23F0FF', // Starlight Cyan
      '#A7FFEE', // Aqua Glow
      '#FFFFFF'  // Pure Sparkle
    ];

    // Pre-generate twinkling starfield
    const createStars = () =>
      Array.from({ length: Math.min(110, Math.floor((width * height) / 14000)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        r: Math.random() * 1.6 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.002 + 0.0008,
        color: Math.random() > 0.75 ? '#FFE680' : Math.random() > 0.5 ? '#A7FFEE' : '#FFFFFF'
      }));

    let stars = createStars();
    const rockets = [];
    const particles = [];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      stars = createStars();
    };
    window.addEventListener('resize', handleResize);

    const createExplosion = (x, y, isGrand = false) => {
      const mainColor = palette[Math.floor(Math.random() * palette.length)];
      const accentColor = palette[Math.floor(Math.random() * palette.length)];
      const count = isGrand ? 64 : 42;
      const isHeartBurst = Math.random() < 0.25;

      for (let i = 0; i < count; i++) {
        let vx;
        let vy;
        if (isHeartBurst) {
          const t = (i / count) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          const scale = (isGrand ? 0.22 : 0.16) + Math.random() * 0.04;
          vx = hx * scale;
          vy = hy * scale;
        } else {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
          const speed = (isGrand ? 2.4 : 1.7) + Math.random() * (isGrand ? 3.8 : 2.8);
          vx = Math.cos(angle) * speed;
          vy = Math.sin(angle) * speed;
        }

        particles.push({
          x,
          y,
          vx,
          vy,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.012,
          size: isGrand ? Math.random() * 2.4 + 1.4 : Math.random() * 2 + 1.1,
          color: i % 3 === 0 ? accentColor : mainColor,
          twinkle: Math.random() > 0.5
        });
      }
    };

    const launchRocket = (targetX, targetY, isGrand = false) => {
      const startX = targetX + (Math.random() - 0.5) * 90;
      const startY = height + 10;
      const tx = targetX ?? width * (0.15 + Math.random() * 0.7);
      const ty = targetY ?? height * (0.12 + Math.random() * 0.34);
      const travelFrames = 36 + Math.random() * 16;

      rockets.push({
        x: startX,
        y: startY,
        tx,
        ty,
        vx: (tx - startX) / travelFrames,
        vy: (ty - startY) / travelFrames,
        life: travelFrames,
        color: palette[Math.floor(Math.random() * palette.length)],
        isGrand
      });
    };

    launchFnRef.current = launchRocket;

    // Launch two welcoming fireworks right away
    setTimeout(() => launchRocket(width * 0.26, height * 0.22, false), 350);
    setTimeout(() => launchRocket(width * 0.74, height * 0.19, false), 850);

    let lastLaunch = performance.now();

    const render = (now) => {
      // Soft trail fade over transparent backdrop
      ctx.clearRect(0, 0, width, height);

      // Draw twinkling starfield
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const alpha = 0.25 + 0.7 * (0.5 + 0.5 * Math.sin(now * s.speed + s.phase));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Autonomous fireworks cadence
      const interval = intensityRef.current === 'grand' ? 520 : 1900;
      if (now - lastLaunch > interval) {
        lastLaunch = now;
        launchRocket(
          width * (0.12 + Math.random() * 0.76),
          height * (0.12 + Math.random() * 0.35),
          intensityRef.current === 'grand'
        );
      }

      // Update & draw ascending rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.life -= 1;

        ctx.globalAlpha = 0.9;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Trailing ember
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.arc(r.x - r.vx * 1.6, r.y - r.vy * 1.6, 1.5, 0, Math.PI * 2);
        ctx.fill();

        if (r.life <= 0) {
          createExplosion(r.x, r.y, r.isGrand);
          rockets.splice(i, 1);
        }
      }

      // Update & draw burst particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 + 0.045; // Gentle gravity
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle ? 0.7 + 0.3 * Math.sin(now * 0.025 + i) : 1;
        ctx.globalAlpha = Math.max(0, p.alpha * flicker);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      launchFnRef.current = null;
    };
  }, []);

  return <canvas ref={canvasRef} className="ny-fireworks-canvas" aria-hidden="true" />;
};
