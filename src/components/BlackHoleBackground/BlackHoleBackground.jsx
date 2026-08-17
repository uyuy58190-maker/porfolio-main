import React, { useEffect, useRef } from "react";
import css from "./BlackHoleBackground.module.scss";

const SPACING = 34;
const DOT_RADIUS = 1.2;
const EVENT_HORIZON = 26;
const INFLUENCE_RATIO = 0.55;
const DOT_COLOR = "0, 193, 161";

const BlackHoleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let points = [];

    const buildGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      points = [];
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          points.push({ x: i * SPACING, y: j * SPACING });
        }
      }
    };

    buildGrid();
    window.addEventListener("resize", buildGrid);

    const start = performance.now();
    let raf;

    const render = (now) => {
      const t = (now - start) / 1000;
      const cx = width / 2;
      const cy = height / 2;
      const maxR = Math.max(width, height) * INFLUENCE_RATIO;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < points.length; i++) {
        const { x: gx, y: gy } = points[i];
        const dx = gx - cx;
        const dy = gy - cy;
        const r = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - r / maxR);
        const swirl = influence * influence * 5.5;
        const angle = Math.atan2(dy, dx) + swirl + t * 0.12;
        const pull = r - influence * 60;

        if (pull < EVENT_HORIZON) continue;

        const nx = cx + Math.cos(angle) * pull;
        const ny = cy + Math.sin(angle) * pull;
        const alpha = 0.12 + influence * 0.5;

        ctx.beginPath();
        ctx.arc(nx, ny, DOT_RADIUS + influence * 1.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${DOT_COLOR}, ${alpha})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", buildGrid);
    };
  }, []);

  return <canvas ref={canvasRef} className={css.canvas} />;
};

export default BlackHoleBackground;
