"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { work } from "@/data/portfolio";
import { Reveal } from "./Reveal";

function DrawnRule() {
  return (
    <motion.div
      aria-hidden
      className="h-px origin-left bg-hairline-strong"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

export function Work() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <section id="work" className="relative overflow-hidden border-b border-hairline">
      {/* Ghost numeral watermark anchoring the section's identity */}
      <span
        aria-hidden
        className="numeral-ghost absolute -right-8 top-10 hidden text-[22rem] lg:block"
      >
        02
      </span>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <p className="eyebrow tick pl-4 text-ink-faint">{work.eyebrow}</p>
          <h2 className="display mt-6 text-5xl text-ink sm:text-6xl lg:text-7xl">
            {work.headlineLines.map((line, i) => (
              <span key={line} className="block">
                {i === work.headlineLines.length - 1 ? (
                  <em className="text-ink-soft">{line}</em>
                ) : (
                  line
                )}
              </span>
            ))}
          </h2>
        </Reveal>

        <div className="mt-16">
          {work.projects.map((project, i) => (
            <div key={project.index}>
              <DrawnRule />
              <Reveal delay={0.05}>
                <article className="group grid gap-8 py-12 transition-transform duration-500 ease-out lg:grid-cols-[auto_1fr_1fr] lg:gap-14 lg:hover:translate-x-2">
                  <p className="display numeral-outline text-6xl lg:text-7xl">
                    {project.index}
                  </p>

                  <div>
                    <p className="eyebrow text-accent">{project.kicker}</p>
                    <h3 className="display mt-4 text-2xl text-ink sm:text-3xl">
                      {project.title}
                    </h3>
                    {project.cta ? (
                      <a
                        href={project.cta.href}
                        target="_blank"
                        rel="noreferrer"
                        className="draw-link mt-6 inline-flex items-center gap-1.5 pb-0.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                      >
                        {project.cta.label}
                        <span aria-hidden>↗</span>
                      </a>
                    ) : null}
                  </div>

                  <div>
                    <p className="leading-relaxed text-ink-soft">
                      {project.narrative}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="eyebrow border border-hairline px-2.5 py-1.5 text-ink-soft transition-colors group-hover:border-hairline-strong"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
              {i === work.projects.length - 1 ? <DrawnRule /> : null}
            </div>
          ))}
        </div>

        <Reveal>
          <p className="eyebrow tick mt-20 pl-4 text-ink-faint">{work.moreHeading}</p>
        </Reveal>

        <div className="mt-8">
          {work.more.map((item) => (
            <Reveal key={item.index}>
              <div className="group grid gap-4 border-t border-hairline py-8 transition-transform duration-500 ease-out sm:grid-cols-[auto_240px_1fr] sm:gap-10 lg:hover:translate-x-2">
                <p className="display numeral-outline text-4xl">{item.index}</p>
                <p className="eyebrow pt-2 text-ink-soft">{item.label}</p>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                    {"href" in item && item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                      >
                        {item.title}
                        <span
                          aria-hidden
                          className="text-sm transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        >
                          ↗
                        </span>
                      </a>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal>
            <div className="border-y border-hairline">
              <button
                type="button"
                onClick={() => setDrawerOpen((open) => !open)}
                aria-expanded={drawerOpen}
                className="flex w-full items-center justify-between gap-4 py-6 text-left"
              >
                <span className="font-display text-lg font-bold tracking-tight text-ink">
                  {work.drawer.trigger}
                </span>
                <motion.span
                  aria-hidden
                  animate={{ rotate: drawerOpen ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="display text-2xl text-accent"
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {drawerOpen ? (
                  <motion.div
                    key="drawer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-10 pb-10 pt-2 lg:grid-cols-2">
                      {work.drawer.notes.map((note) => (
                        <div
                          key={note.heading}
                          className="border-l-2 border-accent pl-5"
                        >
                          <h4 className="eyebrow text-ink">{note.heading}</h4>
                          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                            {note.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
