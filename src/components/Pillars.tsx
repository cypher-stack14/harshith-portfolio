"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { person, pillars } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Pillars() {
  const [active, setActive] = useState(0);
  const pillar = pillars[active];

  return (
    <section id="person" className="relative overflow-hidden border-b border-hairline">
      <span
        aria-hidden
        className="numeral-ghost absolute -left-6 bottom-4 hidden text-[20rem] lg:block"
      >
        01
      </span>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <p className="eyebrow tick pl-4 text-ink-faint">{person.eyebrow}</p>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <h2 className="display text-4xl text-ink sm:text-5xl">
              {person.statementLines.map((line, i) => (
                <span key={line} className="block">
                  {i === person.statementLines.length - 1 ? (
                    <em className="font-normal italic text-accent">{line}</em>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h2>
            <p className="mt-8 max-w-lg leading-relaxed text-ink-soft">
              {person.bio}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="border border-hairline-strong">
              <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
                <span className="eyebrow text-ink-faint">
                  {pillar.index} / {String(pillars.length).padStart(2, "0")}
                </span>
                <div className="flex gap-1">
                  {pillars.map((p, i) => (
                    <button
                      key={p.tab}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-pressed={i === active}
                      className={`group flex items-center gap-1 rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                        i === active
                          ? "bg-ink text-paper"
                          : "text-ink-soft hover:text-ink"
                      }`}
                    >
                      {p.tab}
                      <span aria-hidden className="text-[10px] opacity-60">
                        ↗
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="px-5 py-8 sm:px-8"
                >
                  <p className="eyebrow text-accent">
                    {pillar.index} / {pillar.tab.toUpperCase()}
                  </p>
                  <h3 className="display mt-4 text-2xl text-ink sm:text-3xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-ink-soft">
                    {pillar.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {pillar.tags.map((tag) => (
                      <li
                        key={tag}
                        className="eyebrow border border-hairline px-2.5 py-1.5 text-ink-soft"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
