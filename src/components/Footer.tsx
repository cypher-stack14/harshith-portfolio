"use client";

import { useState, useSyncExternalStore } from "react";
import { footer, site } from "@/data/portfolio";
import { Reveal } from "./Reveal";

function subscribeToClock(onTick: () => void) {
  const id = window.setInterval(onTick, 30_000);
  return () => window.clearInterval(id);
}

function getISTTime() {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  })
    .format(new Date())
    .toUpperCase();
}

function LocalTime() {
  const time = useSyncExternalStore(subscribeToClock, getISTTime, () => null);
  return <span>{time ?? "--:--"} IST</span>;
}

export function Footer() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <footer id="contact" className="bg-obsidian text-obsidian-ink">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow text-obsidian-soft">{footer.eyebrow}</p>
            <p className="eyebrow flex items-center gap-2.5 rounded-full border border-obsidian-hairline px-3.5 py-2 text-obsidian-soft">
              <span aria-hidden className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              {footer.availability}
            </p>
          </div>

          <h2 className="display mt-10 text-5xl sm:text-7xl lg:text-8xl">
            {footer.headlineLines.map((line, i) => (
              <span key={line} className="block">
                {i === footer.headlineLines.length - 1 ? (
                  <em className="font-normal italic text-obsidian-soft">
                    {line}
                  </em>
                ) : (
                  line
                )}
              </span>
            ))}
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-16 border-t border-obsidian-hairline pt-10">
            <p className="eyebrow text-obsidian-soft">
              {copied ? "COPIED TO CLIPBOARD ✓" : footer.emailLabel}
            </p>
            <button
              type="button"
              onClick={copyEmail}
              className="group mt-4 block text-left"
            >
              <span className="display break-all text-[7.5vw] leading-tight underline decoration-obsidian-hairline decoration-2 underline-offset-8 transition-colors group-hover:text-accent group-hover:decoration-accent sm:text-5xl lg:text-6xl">
                {site.email}
              </span>
            </button>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-obsidian-soft">
              {footer.note}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-16">
            {footer.links.map((link) => (
              <a
                key={link.label}
                href={site[link.hrefKey]}
                target="_blank"
                rel="noreferrer"
                className="group flex items-baseline justify-between gap-4 border-t border-obsidian-hairline py-5 transition-colors last:border-b hover:bg-white/[0.04]"
              >
                <span className="flex items-baseline gap-5">
                  <span className="eyebrow text-obsidian-soft">
                    {link.index}
                  </span>
                  <span className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                    {link.label}
                  </span>
                </span>
                <span className="flex items-baseline gap-3">
                  <span className="eyebrow hidden text-obsidian-soft sm:inline">
                    {link.handle}
                  </span>
                  <span
                    aria-hidden
                    className="text-lg text-obsidian-soft transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  >
                    ↗
                  </span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="border-t border-obsidian-hairline">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-6 sm:px-6">
          <p className="eyebrow text-obsidian-soft">{footer.metaBar}</p>
          <p className="eyebrow hidden text-obsidian-soft md:block">
            {footer.metaLocation} · <LocalTime />
          </p>
          <a
            href="#top"
            className="eyebrow group flex items-center gap-1.5 text-obsidian-soft transition-colors hover:text-obsidian-ink"
          >
            {footer.backToTop}
            <span
              aria-hidden
              className="transition-transform group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
