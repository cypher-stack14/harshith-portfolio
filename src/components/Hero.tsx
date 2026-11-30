"use client";

import { motion } from "framer-motion";
import { hero } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="border-b border-hairline">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
        <Reveal>
          <p className="eyebrow text-ink-faint">{hero.eyebrow}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="eyebrow mt-6 inline-block border border-hairline-strong px-3 py-1.5 text-ink-soft">
            {hero.microTag}
          </p>
        </Reveal>

        <h1 className="display mt-10 text-[13vw] text-ink sm:text-[9vw] lg:text-[7.5rem]">
          {hero.headlineLines.map((line, i) => (
            <motion.span
              key={line}
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.1 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {i === hero.headlineLines.length - 1 ? (
                <em className="font-normal italic text-ink-soft">{line}</em>
              ) : (
                line
              )}
            </motion.span>
          ))}
        </h1>

        <Reveal delay={0.35}>
          <div className="mt-12 grid gap-10 border-t border-hairline pt-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="font-display text-2xl font-bold tracking-tight text-ink">
                {hero.name}
              </p>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink-soft">
                {hero.intro}
              </p>
            </div>

            <div className="flex flex-wrap items-start gap-3 lg:justify-end">
              <a
                href={hero.ctas.primary.href}
                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-80"
              >
                {hero.ctas.primary.label}
              </a>
              <a
                href={hero.ctas.secondary.href}
                className="rounded-full border border-hairline-strong px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                {hero.ctas.secondary.label}
              </a>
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

        <div className="mt-16 grid border-t border-hairline sm:grid-cols-3">
          {hero.stats.map((stat, i) => (
            <Reveal
              key={stat.value}
              delay={0.1 + i * 0.1}
              className={`border-b border-hairline py-8 sm:border-b-0 ${
                i > 0 ? "sm:border-l sm:pl-8" : ""
              }`}
            >
              <p className="display text-4xl text-ink sm:text-5xl">{stat.value}</p>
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
