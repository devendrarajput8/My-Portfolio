"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

type Node = {
  x: number; y: number; vx: number; vy: number;
  radius: number; tone: number; phase: number;
};
type Particle = { x: number; y: number; vx: number; vy: number; radius: number; tone: number };

/**
 * Persistent, viewport-sized AI network behind all portfolio pages.
 * One animation loop, no React state updates per frame, and bounded work.
 */
export function PortfolioBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  useEffect(() => { themeRef.current = theme; }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -10000, y: -10000 };
    let width = 0, height = 0, dpr = 1, frame = 0;
    let nodes: Node[] = [], particles: Particle[] = [];
    let last = 0, elapsed = 0;

    const populate = () => {
      // Stratified placement avoids large blank areas. Cap work on wide and mobile displays.
      const count = Math.max(20, Math.min(86, Math.round(width * height / 16000)));
      const columns = Math.max(2, Math.round(Math.sqrt(count * width / Math.max(height, 1))));
      const rows = Math.ceil(count / columns);
      nodes = Array.from({ length: count }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 9 + Math.random() * 13;
        return {
          x: ((i % columns) + .16 + Math.random() * .68) * width / columns,
          y: (Math.floor(i / columns) + .16 + Math.random() * .68) * height / rows,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          radius: 1.55 + Math.random() * 1.35,
          tone: i % 3 === 0 ? 1 : 0, phase: Math.random() * Math.PI * 2,
        };
      });
      particles = Array.from({ length: Math.max(12, Math.min(38, Math.round(count / 2))) }, (_, i) => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - .5) * 10, vy: (Math.random() - .5) * 10,
        radius: .65 + Math.random() * .8, tone: i % 2,
      }));
    };

    const render = (dt: number) => {
      const light = themeRef.current === "light";
      const colors = light ? ["#7C3AED", "#0891B2"] : ["#A78BFA", "#22D3EE"];
      const radius = Math.max(118, Math.min(205, Math.sqrt(width * height / Math.max(nodes.length, 1)) * 1.44));
      const r2 = radius * radius;
      elapsed += dt;
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > width) { n.vx *= -1; n.x = Math.max(0, Math.min(width, n.x)); }
        if (n.y < 0 || n.y > height) { n.vy *= -1; n.y = Math.max(0, Math.min(height, n.y)); }
      }

      ctx.lineWidth = light ? .85 : 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const distance2 = dx * dx + dy * dy;
          if (distance2 >= r2) continue;
          const strength = 1 - Math.sqrt(distance2) / radius;
          ctx.globalAlpha = (light ? .16 : .24) + strength * (light ? .14 : .23);
          ctx.strokeStyle = colors[(a.tone + b.tone) % 2];
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }

      // A restrained local connection to the pointer; never captures mouse input.
      if (!reducedMotion.matches) {
        for (const n of nodes) {
          const dx = n.x - pointer.x, dy = n.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > 130 * 130) continue;
          ctx.globalAlpha = (1 - Math.sqrt(d2) / 130) * (light ? .23 : .4);
          ctx.strokeStyle = colors[n.tone];
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
        }
      }

      for (const n of nodes) {
        const pulse = .8 + .2 * Math.sin(elapsed * 1.6 + n.phase);
        ctx.fillStyle = colors[n.tone];
        ctx.globalAlpha = (light ? .10 : .14) * pulse;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.radius * 2.3, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = (light ? .6 : .82) * pulse;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2); ctx.fill();
      }
      for (const p of particles) {
        p.x = (p.x + p.vx * dt + width) % Math.max(width, 1);
        p.y = (p.y + p.vy * dt + height) % Math.max(height, 1);
        ctx.fillStyle = colors[p.tone];
        ctx.globalAlpha = light ? .28 : .48;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      populate();
      render(0);
    };

    const tick = (now: number) => {
      frame = 0;
      if (document.hidden || reducedMotion.matches) return;
      if (!last || now - last >= 1000 / 30 - 2) {
        const dt = last ? Math.min((now - last) / 1000, .075) : 0;
        last = now;
        render(dt);
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0; last = 0;
      render(0);
      if (!document.hidden && !reducedMotion.matches) frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX; pointer.y = event.clientY;
    };
    const resetPointer = () => { pointer.x = pointer.y = -10000; };
    // Theme changes redraw even when the user's OS requests reduced motion.
    const themeObserver = new MutationObserver(() => {
      themeRef.current = document.documentElement.classList.contains("light") ? "light" : "dark";
      if (reducedMotion.matches) render(0);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
    resize();
    sync();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", resetPointer);
    document.addEventListener("visibilitychange", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", resetPointer);
      document.removeEventListener("visibilitychange", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  return <canvas ref={canvasRef} data-portfolio-background aria-hidden="true" className="portfolio-background" />;
}
