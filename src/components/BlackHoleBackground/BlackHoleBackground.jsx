import React, { useEffect, useRef } from "react";
import css from "./BlackHoleBackground.module.scss";

const STAR_DENSITY = 12000; // px^2 per star
const STAR_COLOR = "0, 193, 161";
const LINK_DISTANCE = 140;
const DRIFT_SPEED = 6; // px per second
const MIN_RADIUS = 0.8;
const MAX_RADIUS = 1.9;

const BlackHoleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let stars = [];

    const buildStars = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round((width * height) / STAR_DENSITY);
      stars = new Array(count).fill(null).map(() => {
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * DRIFT_SPEED * (0.3 + Math.random() * 0.7),
          vy: Math.sin(angle) * DRIFT_SPEED * (0.3 + Math.random() * 0.7),
          radius: MIN_RADIUS + Math.random() * (MAX_RADIUS - MIN_RADIUS),
          twinkleSpeed: 0.4 + Math.random() * 0.8,
          twinkleOffset: Math.random() * Math.PI * 2,
        };
      });
    };

    buildStars();
    window.addEventListener("resize", buildStars);

    const start = performance.now();
    let last = start;
    let raf;

    const render = (now) => {
      const t = (now - start) / 1000;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        if (s.x < 0) s.x += width;
        if (s.x > width) s.x -= width;
        if (s.y < 0) s.y += height;
        if (s.y > height) s.y -= height;
      }

      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DISTANCE) {
            const alpha = (1 - dist / LINK_DISTANCE) * 0.25;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${STAR_COLOR}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = 0.55 + 0.45 * Math.sin(t * s.twinkleSpeed + s.twinkleOffset);
        const alpha = 0.25 + twinkle * 0.55;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${STAR_COLOR}, ${alpha})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", buildStars);
    };
  }, []);

  return <canvas ref={canvasRef} className={css.canvas} />;
};

export default BlackHoleBackground;
