"use client";

import { useState } from "react";
import { footer, site } from "@/data/portfolio";
import { Reveal } from "./Reveal";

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
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <p className="eyebrow text-obsidian-soft">{footer.eyebrow}</p>
          <h2 className="display mt-8 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">
            {footer.headline}
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={copyEmail}
              className="group flex items-center gap-3 rounded-full border border-obsidian-hairline px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-obsidian-ink hover:text-obsidian"
            >
              {site.email}
              <span className="eyebrow text-obsidian-soft group-hover:text-obsidian">
                {copied ? "COPIED ✓" : "COPY"}
              </span>
            </button>

            {[
              { label: "GitHub", href: site.github },
              { label: "LinkedIn", href: site.linkedin },
              { label: "Resume PDF", href: site.resume },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-1.5 px-2 py-3 text-sm font-semibold text-obsidian-soft transition-colors hover:text-obsidian-ink"
              >
                {link.label}
                <span
                  aria-hidden
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="border-t border-obsidian-hairline">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <p className="eyebrow text-obsidian-soft">{footer.metaBar}</p>
        </div>
      </div>
    </footer>
  );
}
