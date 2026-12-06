"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { nav, site } from "@/data/portfolio";
import { Magnetic } from "./Magnetic";
import { useMotionPreference } from "./MotionProvider";
import { useTheme } from "./ThemeProvider";

export function Header() {
  const { motionEnabled, toggleMotion } = useMotionPreference();
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between overflow-hidden rounded-2xl border border-obsidian-hairline bg-obsidian/90 pl-5 pr-2.5 text-obsidian-ink shadow-[0_12px_40px_rgba(0,0,0,0.3)] backdrop-blur-md sm:h-16 sm:pl-7 sm:pr-3">
        {/* Soft top sheen, like lacquer */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.07),transparent_45%)]"
        />
        {/* Scroll progress along the pill's bottom edge */}
        <motion.div
          aria-hidden
          className="absolute inset-x-5 bottom-0 h-px origin-left bg-accent"
          style={{ scaleX: progress }}
        />

        <a
          href="#top"
          className="relative font-serif text-xl font-normal tracking-tight sm:text-[22px]"
        >
          {site.name}
        </a>

        <nav className="relative flex items-center gap-2 sm:gap-5">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hidden text-[13px] font-medium text-obsidian-soft transition-colors hover:text-obsidian-ink lg:block"
            >
              {item.label}
            </a>
          ))}

          <div className="hidden md:block lg:ml-2">
            <Magnetic>
              <a
                href="#contact"
                className="group flex items-center gap-2.5 rounded-full border border-obsidian-hairline px-4 py-2 text-[13px] font-medium text-obsidian-ink transition-colors hover:bg-obsidian-ink hover:text-obsidian"
              >
                Let&rsquo;s talk
                <span
                  aria-hidden
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </Magnetic>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === "dark"}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-obsidian-hairline text-[13px] text-obsidian-soft transition-colors hover:text-obsidian-ink"
          >
            <span aria-hidden>{theme === "dark" ? "☀" : "☾"}</span>
          </button>

          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={motionEnabled}
            aria-label={motionEnabled ? "Turn motion off" : "Turn motion on"}
            className="eyebrow flex items-center gap-2 rounded-full border border-obsidian-hairline px-3 py-2 text-obsidian-soft transition-colors hover:text-obsidian-ink"
          >
            <span
              aria-hidden
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                motionEnabled ? "bg-accent" : "bg-obsidian-soft"
              }`}
            />
            MOTION {motionEnabled ? "ON" : "OFF"}
          </button>
        </nav>
      </div>
    </header>
  );
}
