"use client";

import { useEffect, useRef } from "react";

interface HeroAstrolabeProps {
  emblemLabel: string;
  dragLabel: string;
  coreLabel: string;
}

export function HeroAstrolabe({ emblemLabel, dragLabel, coreLabel }: HeroAstrolabeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rotX = 0.48;
    let rotY = 0.35;
    let velX = 0;
    let velY = 0.008;
    let dragging = false;
    let lastPtr = { x: 0, y: 0 };
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(100, rect.width * dpr);
      canvas.height = Math.max(100, rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (x: number, y: number, z: number, cx: number, cy: number, scale: number) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const persp = 3.6 / (3.6 - z2 * 0.55);
      return { x: cx + x1 * scale * persp, y: cy + y2 * scale * persp, z: z2 };
    };

    const drawRing = (
      radius: number,
      tiltA: number,
      tiltB: number,
      color: string,
      lineWidth: number,
      cx: number,
      cy: number,
      scale: number,
      tickCount = 0,
    ) => {
      const segs = 48;
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const t = (i / segs) * Math.PI * 2;
        const x = Math.cos(t) * radius;
        const y = Math.sin(t) * radius;
        const y1 = y * Math.cos(tiltA);
        const z1 = y * Math.sin(tiltA);
        const x2 = x * Math.cos(tiltB) - z1 * Math.sin(tiltB);
        const z2 = x * Math.sin(tiltB) + z1 * Math.cos(tiltB);
        const p = project(x2, y1, z2, cx, cy, scale);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.stroke();

      if (tickCount > 0) {
        ctx.fillStyle = color;
        for (let k = 0; k < tickCount; k++) {
          const t = (k / tickCount) * Math.PI * 2;
          const x = Math.cos(t) * radius;
          const y = Math.sin(t) * radius;
          const y1 = y * Math.cos(tiltA);
          const z1 = y * Math.sin(tiltA);
          const x2 = x * Math.cos(tiltB) - z1 * Math.sin(tiltB);
          const z2 = x * Math.sin(tiltB) + z1 * Math.cos(tiltB);
          const p = project(x2, y1, z2, cx, cy, scale);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const onStart = (x: number, y: number) => {
      dragging = true;
      lastPtr = { x, y };
    };
    const onMove = (x: number, y: number) => {
      if (!dragging) return;
      const dx = x - lastPtr.x;
      const dy = y - lastPtr.y;
      rotY += dx * 0.012;
      rotX += dy * 0.012;
      velY = dx * 0.0018;
      velX = dy * 0.0018;
      lastPtr = { x, y };
    };
    const onEnd = () => {
      dragging = false;
    };

    const onMouseDown = (e: MouseEvent) => onStart(e.clientX, e.clientY);
    const onMouseMove = (e: MouseEvent) => onMove(e.clientX, e.clientY);
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) onStart(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) onMove(e.touches[0].clientX, e.touches[0].clientY);
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onEnd);
    canvas.addEventListener("touchstart", onTouchStart, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onEnd);

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w < 10 || h < 10) return;

      if (!dragging) {
        rotY += velY;
        rotX += velX;
        velY = velY * 0.96 + 0.0065 * 0.04;
        velX *= 0.94;
      }

      const isDark = document.documentElement.classList.contains("dark");
      const cyanCol = isDark ? "rgba(34, 211, 238, 0.85)" : "rgba(8, 145, 178, 0.85)";
      const goldCol = isDark ? "rgba(245, 158, 11, 0.9)" : "rgba(217, 119, 6, 0.9)";
      const subtleCol = isDark ? "rgba(148, 163, 184, 0.35)" : "rgba(71, 85, 105, 0.32)";

      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.34;
      const t = performance.now() * 0.001;

      drawRing(1.05, 1.2 + t * 0.25, 0.35, cyanCol, 1.2, cx, cy, scale, 8);
      drawRing(0.82, 0.55 - t * 0.32, 1.1, goldCol, 1.35, cx, cy, scale, 6);
      drawRing(1.24, Math.PI / 2, 0.12, subtleCol, 0.9, cx, cy, scale, 12);

      const verts = [
        [0, 0.52, 0],
        [0, -0.52, 0],
        [0.42, 0, 0],
        [-0.42, 0, 0],
        [0, 0, 0.42],
        [0, 0, -0.42],
      ].map((v) => project(v[0], v[1], v[2], cx, cy, scale));

      const edges = [
        [0, 2], [0, 3], [0, 4], [0, 5],
        [1, 2], [1, 3], [1, 4], [1, 5],
        [2, 4], [4, 3], [3, 5], [5, 2],
      ];
      ctx.beginPath();
      edges.forEach(([a, b]) => {
        ctx.moveTo(verts[a].x, verts[a].y);
        ctx.lineTo(verts[b].x, verts[b].y);
      });
      ctx.strokeStyle = goldCol;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = cyanCol;
      ctx.fill();

      if (angleRef.current) {
        const degY = (((rotY * 180) / Math.PI) % 360 + 360) % 360;
        const degX = (((rotX * 180) / Math.PI) % 360 + 360) % 360;
        angleRef.current.textContent = `θ:${degY.toFixed(0)}° φ:${degX.toFixed(0)}°`;
      }
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onEnd);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onEnd);
    };
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[11px] pb-3 mb-3 border-b border-[var(--line)]">
        <span className="text-[var(--ink-secondary)]">{emblemLabel}</span>
        <span className="text-amber-600 dark:text-amber-400 font-semibold">{dragLabel}</span>
      </div>

      <div className="relative w-full h-44 sm:h-48 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)] dark:bg-[var(--bg-deep)] overflow-hidden cursor-grab active:cursor-grabbing">
        <canvas ref={canvasRef} className="block w-full h-full" />
        <div className="pointer-events-none absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between font-mono text-[9px] text-[var(--ink-secondary)] dark:text-cyan-300/65">
          <span>{coreLabel}</span>
          <span ref={angleRef}>θ:0° φ:0°</span>
        </div>
      </div>
    </div>
  );
}
