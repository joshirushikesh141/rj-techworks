import React, { useEffect, useRef } from 'react';

export default function DottedWave({ cardRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let t = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const styles = getComputedStyle(document.documentElement);
      const primary = styles.getPropertyValue('--accent-primary').trim() || '#fbbf24';
      const secondary = styles.getPropertyValue('--accent-secondary').trim() || '#fb7185';

      // Anchor origin to the showcase card's center & edges
      let cx = w * 0.72;
      let cy = h * 0.5;
      let edgeRx = 210;
      let edgeRy = 210;

      if (cardRef?.current) {
        const pRect = parent.getBoundingClientRect();
        const cRect = cardRef.current.getBoundingClientRect();
        cx = cRect.left - pRect.left + cRect.width / 2;
        cy = cRect.top - pRect.top + cRect.height / 2;
        edgeRx = cRect.width / 2;
        edgeRy = cRect.height / 2;
      }

      const maxDist = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy));
      const rings = 22;
      const dotsPerRing = 64;

      for (let r = 0; r < rings; r++) {
        const progress = r / (rings - 1);
        const expand = progress * maxDist;
        const wave = Math.sin(progress * Math.PI * 5 - t);
        const edgeFade = Math.pow(1 - progress, 1.35);
        const dotSize = (1.2 + (wave + 1) * 1.15) * (0.45 + 0.55 * edgeFade);
        const alpha = (0.12 + ((wave + 1) * 0.5) * 0.5) * edgeFade;

        const rx = edgeRx + expand + wave * 6;
        const ry = edgeRy + expand + wave * 6;

        for (let i = 0; i < dotsPerRing; i++) {
          const angle = (i / dotsPerRing) * Math.PI * 2 + r * 0.05;
          const x = cx + Math.cos(angle) * rx;
          const y = cy + Math.sin(angle) * ry;

          if (x < -10 || x > w + 10 || y < -10 || y > h + 10) continue;

          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.7, dotSize), 0, Math.PI * 2);
          ctx.fillStyle = (r + i) % 2 === 0 ? primary : secondary;
          ctx.globalAlpha = Math.max(0.02, alpha);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      t += 0.035;
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [cardRef]);

  return <canvas ref={canvasRef} className="dotted-wave-canvas" aria-hidden="true" />;
}
