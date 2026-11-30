"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";

const STORAGE_KEY = "hk-motion";

/* Tiny external store so the preference survives reloads (localStorage)
 * and hydrates without a server/client mismatch. */
let override: boolean | null = null;
const listeners = new Set<() => void>();

function readPreference(): boolean {
  if (override !== null) return override;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "off") return false;
    if (stored === "on") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return true;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function toggleMotion() {
  const next = !readPreference();
  override = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
  } catch {
    /* storage unavailable — in-memory override still applies */
  }
  listeners.forEach((listener) => listener());
}

type MotionContextValue = {
  motionEnabled: boolean;
  toggleMotion: () => void;
};

const MotionContext = createContext<MotionContextValue>({
  motionEnabled: true,
  toggleMotion,
});

export function useMotionPreference() {
  return useContext(MotionContext);
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const motionEnabled = useSyncExternalStore(
    subscribe,
    readPreference,
    () => true,
  );

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? "on" : "off";
  }, [motionEnabled]);

  return (
    <MotionContext.Provider value={{ motionEnabled, toggleMotion }}>
      <MotionConfig reducedMotion={motionEnabled ? "user" : "always"}>
        {children}
      </MotionConfig>
    </MotionContext.Provider>
  );
}
