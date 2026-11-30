"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { work } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Work() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <section id="work" className="border-b border-hairline">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <p className="eyebrow text-ink-faint">{work.eyebrow}</p>
          <h2 className="display mt-6 text-5xl text-ink sm:text-6xl lg:text-7xl">
            {work.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </Reveal>

        <div className="mt-16 space-y-0">
          {work.projects.map((project, i) => (
            <Reveal key={project.index} delay={0.05}>
              <article
                className={`grid gap-8 border-t border-hairline py-12 lg:grid-cols-[auto_1fr_1fr] lg:gap-14 ${
                  i === work.projects.length - 1 ? "border-b" : ""
                }`}
              >
                <p className="display text-5xl text-ink-faint lg:text-6xl">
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
                      className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {project.cta.label}
                      <span
                        aria-hidden
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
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
                        className="eyebrow border border-hairline px-2.5 py-1.5 text-ink-soft"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="eyebrow mt-20 text-ink-faint">{work.moreHeading}</p>
        </Reveal>

        <div className="mt-8">
          {work.more.map((item) => (
            <Reveal key={item.index}>
              <div className="grid gap-4 border-t border-hairline py-8 sm:grid-cols-[auto_240px_1fr] sm:gap-10">
                <p className="display text-3xl text-ink-faint">{item.index}</p>
                <p className="eyebrow pt-2 text-ink-soft">{item.label}</p>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                    {"href" in item && item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                      >
                        {item.title}
                        <span
                          aria-hidden
                          className="text-sm transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
