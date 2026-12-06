"use client";

import { nav, site } from "@/data/portfolio";
import { useMotionPreference } from "./MotionProvider";
import { useTheme } from "./ThemeProvider";

export function Header() {
  const { motionEnabled, toggleMotion } = useMotionPreference();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="font-display text-sm font-bold tracking-tight text-ink"
        >
          {site.name}
        </a>

        <nav className="flex items-center gap-3 sm:gap-6">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group hidden items-baseline gap-1 text-[13px] font-medium text-ink-soft transition-colors hover:text-ink sm:flex"
            >
              {item.label}
              <span
                aria-hidden
                className="text-[11px] text-ink-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              >
                ↗
              </span>
            </a>
          ))}

          <a
            href="#contact"
            className="hidden rounded-full border border-hairline-strong px-3.5 py-1.5 text-[13px] font-medium text-ink transition-colors hover:bg-ink hover:text-paper md:block"
          >
            Let&rsquo;s talk
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === "dark"}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline-strong text-[13px] text-ink-soft transition-colors hover:text-ink"
          >
            <span aria-hidden>{theme === "dark" ? "☀" : "☾"}</span>
          </button>

          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={motionEnabled}
            aria-label={motionEnabled ? "Turn motion off" : "Turn motion on"}
            className="eyebrow flex items-center gap-2 rounded-full border border-hairline-strong px-3 py-1.5 text-ink-soft transition-colors hover:text-ink"
          >
            <span
              aria-hidden
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                motionEnabled ? "bg-accent" : "bg-ink-faint"
              }`}
            />
            MOTION {motionEnabled ? "ON" : "OFF"}
          </button>
        </nav>
      </div>
    </header>
  );
}
