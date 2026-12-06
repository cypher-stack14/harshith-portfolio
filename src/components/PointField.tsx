"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "./MotionProvider";

/**
 * The site's signature: a LiDAR survey of terrain that isn't there.
 * A world-space lattice of sample points is perspective-projected
 * toward a horizon, waves give it 3D elevation, and the pointer acts
 * as the scanner — lifting and igniting the terrain beneath it.
 * Pure canvas 2D with a pinhole projection — no three.js, DPR-aware,
 * paused offscreen, static when motion is off.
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

    /* Camera: sits CAM_H above the ground plane, looking forward.
     * A point (wx, wy, wz) projects to
     *   sx = cx + (wx / wz) * F
     *   sy = horizon + ((CAM_H - wy) / wz) * F               */
    const CAM_H = 95;
    const F = 300;
    const Z_NEAR = 110;
    const Z_FAR = 1500;
    let step = 26;
    let halfSpan = 900;
    let cx = 0;
    let horizon = 0;

    const pointer = { wx: 0, wz: -1, active: false };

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
      cx = width / 2;
      /* Horizon sits in the upper third; terrain fills the rest. */
      horizon = height * 0.3;
      step = width < 640 ? 34 : 26;
      halfSpan = Math.max(width * 1.1, 760);
    }

    function elevation(wx: number, wz: number, time: number) {
      return (
        Math.sin(wx * 0.011 + time * 1.3) *
          Math.cos(wz * 0.013 + time * 0.9) *
          11 +
        Math.sin((wx + wz) * 0.006 + time * 0.7) * 8
      );
    }

    function draw(t: number) {
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const time = motionEnabled ? t * 0.00055 : 0;
      const liftRadius = 190;

      /* Far-to-near so close points paint over distant ones. */
      for (let wz = Z_FAR; wz >= Z_NEAR; wz -= step) {
        const depth = (wz - Z_NEAR) / (Z_FAR - Z_NEAR); // 0 near → 1 far
        for (let wx = -halfSpan; wx <= halfSpan; wx += step) {
          let wy = elevation(wx, wz, time);

          /* Scanner: lift the terrain around the pointer's ground point. */
          let heat = 0;
          if (pointer.active) {
            const dist = Math.hypot(wx - pointer.wx, wz - pointer.wz);
            if (dist < liftRadius) {
              const k = (1 - dist / liftRadius) ** 2;
              wy += k * 55;
              heat = k;
            }
          }

          const p = F / wz;
          const sx = cx + wx * p;
          if (sx < -4 || sx > width + 4) continue;
          const sy = horizon + (CAM_H - wy) * p;
          if (sy < -4 || sy > height + 4) continue;

          const size = Math.max(0.4, (1 - depth) * 2.3 + heat * 1.4);
          const fade = (1 - depth) ** 1.6;
          /* Rows compress near the horizon (spacing ∝ 1/wz²); damp alpha
           * by the projected row gap so overdraw never forms a band. */
          const rowGap = (CAM_H * F * step) / (wz * wz);
          const density = Math.min(rowGap / 4, 1);
          ctx.globalAlpha = Math.min(
            (0.06 + fade * 0.3) * density + heat * 0.65,
            1,
          );
          ctx.fillStyle = heat > 0.12 ? accent : ink;
          ctx.beginPath();
          ctx.arc(sx, sy, size, 0, Math.PI * 2);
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
      const sx = event.clientX - rect.left;
      const sy = event.clientY - rect.top;
      if (sx < 0 || sy < 0 || sx > rect.width || sy > rect.height) {
        pointer.active = false;
        return;
      }
      /* Unproject the screen point onto the ground plane (wy = 0). */
      const dy = sy - horizon;
      if (dy <= 2) {
        pointer.active = false; // above the horizon — nothing to lift
        return;
      }
      const wz = (CAM_H * F) / dy;
      if (wz < Z_NEAR * 0.5 || wz > Z_FAR) {
        pointer.active = false;
        return;
      }
      pointer.wx = (sx - cx) * (wz / F);
      pointer.wz = wz;
      pointer.active = true;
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
