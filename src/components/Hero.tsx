"use client";

import { motion } from "framer-motion";
import { hero } from "@/data/portfolio";
import { Magnetic } from "./Magnetic";
import { PointField } from "./PointField";
import { Reveal } from "./Reveal";

const lineEase = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-hairline">
      {/* Live terrain scan + survey grid, fading out toward the fold */}
      <PointField className="absolute inset-0 h-full w-full" />
      <div aria-hidden className="graticule pointer-events-none absolute inset-0" />

      {/* Cartographic annotations pinned to the frame */}
      <p
        aria-hidden
        className="eyebrow pointer-events-none absolute bottom-5 left-4 hidden text-ink-faint sm:left-6 md:block"
      >
        {hero.annotations.bottomLeft}
      </p>
      <p
        aria-hidden
        className="eyebrow pointer-events-none absolute bottom-5 right-4 hidden text-ink-faint sm:right-6 md:block"
      >
        {hero.annotations.bottomRight}
      </p>

      <div className="relative mx-auto flex min-h-[88svh] max-w-7xl flex-col justify-between px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-4">
              <p className="eyebrow flex items-center gap-2.5 text-ink-soft">
                <span aria-hidden className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                {hero.microLeft}
              </p>
              <p className="eyebrow hidden text-ink-faint sm:block">
                {hero.microRight}
              </p>
            </div>
          </Reveal>

          {/* Asymmetric masthead: each line indents further, the last
              line swings into the serif italic — the site's signature. */}
          <h1 className="display mt-12 text-[12.5vw] text-ink sm:text-[9vw] lg:text-[7.25rem]">
            {hero.headlineLines.map((line, i) => (
              <span
                key={line}
                className="block overflow-hidden"
                style={{ paddingLeft: `${i * 4.5}%` }}
              >
                <motion.span
                  className="block"
                  initial={{ y: "112%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.13, ease: lineEase }}
                >
                  {i === hero.headlineLines.length - 1 ? (
                    <em className="text-accent">{line}</em>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <Reveal delay={0.4}>
          <div className="mt-16 grid gap-10 border-t border-hairline pt-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="font-display text-2xl font-bold tracking-tight text-ink">
                {hero.name}
              </p>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink-soft">
                {hero.intro}
              </p>
            </div>

            <div className="flex flex-wrap items-start gap-3 lg:justify-end">
              <Magnetic>
                <a
                  href={hero.ctas.primary.href}
                  className="block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-85"
                >
                  {hero.ctas.primary.label}
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={hero.ctas.secondary.href}
                  className="block rounded-full border border-hairline-strong bg-paper/60 px-6 py-3 text-sm font-semibold text-ink backdrop-blur-sm transition-colors hover:bg-ink hover:text-paper"
                >
                  {hero.ctas.secondary.label}
                </a>
              </Magnetic>
              <a
                href={hero.ctas.tertiary.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-1 px-2 py-3 text-sm font-semibold text-ink-soft transition-colors hover:text-accent"
              >
                {hero.ctas.tertiary.label}
                <span
                  aria-hidden
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Stats as instrument readouts */}
        <div className="mt-14 grid border-t border-hairline sm:grid-cols-3">
          {hero.stats.map((stat, i) => (
            <Reveal
              key={stat.value}
              delay={0.15 + i * 0.1}
              className={`tick border-b border-hairline py-8 pl-4 sm:border-b-0 ${
                i > 0 ? "sm:border-l sm:pl-8" : ""
              }`}
            >
              <p className="eyebrow text-ink-faint">
                READOUT {String(i + 1).padStart(2, "0")}
              </p>
              <p className="display mt-3 text-4xl text-ink sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
                {stat.caption}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
