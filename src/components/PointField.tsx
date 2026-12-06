"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "./MotionProvider";

/**
 * The site's signature: a live LiDAR-style survey of the page itself.
 * A lattice of sample points undulates like terrain; the pointer acts
 * as the scanner, elevating and igniting the points it sweeps over.
 * Pure canvas 2D — no dependencies, DPR-aware, paused when offscreen.
 */
export function PointField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let visible = true;
    let spacing = 30;
    const pointer = { x: -9999, y: -9999, active: false };

    let ink = "#16140f";
    let accent = "#b2500a";

    function readColors() {
      const styles = getComputedStyle(document.documentElement);
      ink = styles.getPropertyValue("--ink").trim() || ink;
      accent = styles.getPropertyValue("--accent").trim() || accent;
    }

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      spacing = width < 640 ? 38 : 30;
    }

    function draw(t: number) {
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const time = motionEnabled ? t * 0.00055 : 0;
      const radius = 190;

      for (let gx = spacing / 2; gx < width + spacing; gx += spacing) {
        for (let gy = spacing / 2; gy < height + spacing; gy += spacing) {
          /* Terrain: two offset waves, like contour elevation. */
          const wave =
            Math.sin(gx * 0.012 + time * 1.4) *
              Math.cos(gy * 0.014 + time * 1.1) *
              4 +
            Math.sin((gx + gy) * 0.008 + time * 0.8) * 3;

          /* Scanner: pointer proximity lifts and ignites points. */
          const dx = gx - pointer.x;
          const dy = gy - pointer.y;
          const dist = Math.hypot(dx, dy);
          const lift =
            pointer.active && dist < radius
              ? (1 - dist / radius) ** 2 * 26
              : 0;

          const y = gy - wave - lift;
          const heat = lift / 26;
          const size = 1 + heat * 1.6 + Math.max(wave, 0) * 0.08;

          ctx.globalAlpha = Math.min(0.1 + Math.abs(wave) * 0.02 + heat * 0.75, 1);
          ctx.fillStyle = heat > 0.12 ? accent : ink;
          ctx.beginPath();
          ctx.arc(gx, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    function loop(t: number) {
      draw(t);
      if (running) raf = requestAnimationFrame(loop);
    }

    function start() {
      if (running || !visible) return;
      running = motionEnabled;
      if (running) {
        raf = requestAnimationFrame(loop);
      } else {
        draw(0);
      }
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    readColors();
    resize();
    draw(0);
    start();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!running) draw(0);
    });
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    intersection.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (!running) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    function onPointerMove(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.y >= 0 &&
        pointer.x <= rect.width &&
        pointer.y <= rect.height;
      if (!motionEnabled) draw(0);
    }

    function onPointerLeave() {
      pointer.active = false;
      if (!motionEnabled) draw(0);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
    };
  }, [motionEnabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none ${className ?? ""}`}
    />
  );
}
