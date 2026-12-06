import { milestones } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Timeline() {
  return (
    <section id="milestones" className="relative overflow-hidden border-b border-hairline">
      <span
        aria-hidden
        className="numeral-ghost absolute -left-8 top-10 hidden text-[20rem] lg:block"
      >
        04
      </span>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <p className="eyebrow tick pl-4 text-ink-faint">{milestones.eyebrow}</p>
          <h2 className="display mt-6 text-5xl text-ink sm:text-6xl">
            {milestones.headlineLines.map((line, i) => (
              <span key={line} className="block">
                {i === milestones.headlineLines.length - 1 ? (
                  <em className="text-ink-soft">{line}</em>
                ) : (
                  line
                )}
              </span>
            ))}
          </h2>
        </Reveal>

        <div className="mt-16">
          {milestones.entries.map((entry, i) => (
            <Reveal key={entry.marker} delay={i * 0.05}>
              <div className="grid gap-3 border-t border-hairline py-10 last:border-b sm:grid-cols-[180px_1fr] sm:gap-12">
                <p className="eyebrow pt-2 text-accent">{entry.marker}</p>
                <div>
                  <h3 className="display text-2xl text-ink sm:text-3xl">
                    {entry.title}
                  </h3>
                  <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
                    {entry.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
