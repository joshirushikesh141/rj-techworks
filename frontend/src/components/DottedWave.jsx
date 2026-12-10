import React, { useEffect, useRef } from 'react';

export default function DottedWave({ cardRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;
    if (!parent) return;

    let animId;
    let lastTime = performance.now();
    let t = 0;
    let colors = { primary: '#d97706', secondary: '#e11d48' };

    const updateColors = () => {
      const styles = getComputedStyle(document.documentElement);
      colors = {
        primary: styles.getPropertyValue('--accent-primary').trim() || '#d97706',
        secondary: styles.getPropertyValue('--accent-secondary').trim() || '#e11d48'
      };
    };

    updateColors();

    const themeObserver = new MutationObserver(updateColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(parent);
    }

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (w === 0 || h === 0) {
        if (!reducedMotion) animId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, w, h);

      let cx = w * 0.72;
      let cy = h * 0.5;
      let baseRadius = 220;

      if (cardRef?.current) {
        const pRect = parent.getBoundingClientRect();
        const cRect = cardRef.current.getBoundingClientRect();
        cx = cRect.left - pRect.left + cRect.width / 2;
        cy = cRect.top - pRect.top + cRect.height / 2;
        baseRadius = Math.min(cRect.width, cRect.height) * 0.5 + 8;
      }

      const maxDist = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy));
      const rings = 22;
      const dotsPerRing = 68;

      for (let r = 0; r < rings; r++) {
        const progress = r / (rings - 1);
        const expand = progress * maxDist;
        const wave = Math.sin(progress * Math.PI * 5 - t);
        const edgeFade = Math.pow(1 - progress, 1.35);
        const dotSize = (1.2 + (wave + 1) * 1.15) * (0.45 + 0.55 * edgeFade);
        const alpha = (0.14 + ((wave + 1) * 0.5) * 0.5) * edgeFade;
        const radius = baseRadius + expand + wave * 6;

        for (let i = 0; i < dotsPerRing; i++) {
          const angle = (i / dotsPerRing) * Math.PI * 2 + r * 0.04;
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius;

          if (x < -12 || x > w + 12 || y < -12 || y > h + 12) continue;

          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.7, dotSize), 0, Math.PI * 2);
          ctx.fillStyle = (r + i) % 2 === 0 ? colors.primary : colors.secondary;
          ctx.globalAlpha = Math.max(0.02, alpha);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        t += dt * 2.2;
        animId = requestAnimationFrame(draw);
      }
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      if (resizeObserver) resizeObserver.disconnect();
      themeObserver.disconnect();
    };
  }, [cardRef]);

  return <canvas ref={canvasRef} className="dotted-wave-canvas" aria-hidden="true" />;
}
