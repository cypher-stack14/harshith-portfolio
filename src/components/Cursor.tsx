"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useMotionPreference } from "./MotionProvider";

/**
 * Surveyor's crosshair: full-viewport hairlines that track the pointer,
 * a reticle ring that opens over interactive elements, and a live
 * coordinate readout. Fine pointers only; disabled with motion off.
 */
export function Cursor() {
  const { motionEnabled } = useMotionPreference();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [idle, setIdle] = useState(true);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const ringX = useSpring(x, { stiffness: 450, damping: 40, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 450, damping: 40, mass: 0.6 });
  const readoutX = useTransform(x, (v) => `E ${String(Math.round(v)).padStart(4, "0")}`);
  const readoutY = useTransform(y, (v) => `N ${String(Math.round(v)).padStart(4, "0")}`);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(fine.matches);
    update();
    fine.addEventListener("change", update);
    return () => fine.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled || !motionEnabled) return;

    let idleTimer = 0;
    function onMove(event: PointerEvent) {
      x.set(event.clientX);
      y.set(event.clientY);
      setIdle(false);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setIdle(true), 2200);
    }

    function onOver(event: Event) {
      const target = event.target as Element | null;
      setHovering(Boolean(target?.closest?.("a, button, [data-magnetic]")));
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.clearTimeout(idleTimer);
    };
  }, [enabled, motionEnabled, x, y]);

  if (!enabled || !motionEnabled) return null;

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-[85] transition-opacity duration-500 ${
        idle ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Full-viewport crosshair hairlines */}
      <motion.div
        className="absolute top-0 h-full w-px bg-ink opacity-[0.07]"
        style={{ x }}
      />
      <motion.div
        className="absolute left-0 h-px w-full bg-ink opacity-[0.07]"
        style={{ y }}
      />

      {/* Reticle ring — springs behind the pointer, opens over links */}
      <motion.div
        className="absolute -ml-3 -mt-3 h-6 w-6 rounded-full border border-accent"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 1.9 : 1,
          opacity: hovering ? 0.9 : 0.45,
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Coordinate readout */}
      <motion.div
        className="eyebrow absolute text-[9px] text-ink-faint"
        style={{ x: ringX, y: ringY }}
      >
        <div className="ml-4 mt-4 flex gap-2 whitespace-nowrap">
          <motion.span>{readoutX}</motion.span>
          <motion.span>{readoutY}</motion.span>
        </div>
      </motion.div>
    </div>
  );
}
