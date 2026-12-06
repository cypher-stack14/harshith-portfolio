import { think } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Think() {
  return (
    <section id="think" className="relative overflow-hidden border-b border-hairline">
      <span
        aria-hidden
        className="numeral-ghost absolute -right-10 bottom-8 hidden text-[20rem] lg:block"
      >
        03
      </span>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <p className="eyebrow tick pl-4 text-ink-faint">{think.eyebrow}</p>
          <h2 className="display mt-6 text-5xl text-ink sm:text-6xl">
            {think.headlineLines.map((line, i) => (
              <span key={line} className="block">
                {i === think.headlineLines.length - 1 ? (
                  <em className="font-normal italic text-ink-soft">{line}</em>
                ) : (
                  line
                )}
              </span>
            ))}
          </h2>
        </Reveal>

        <div className="mt-16 grid border-t border-hairline md:grid-cols-3">
          {think.process.map((step, i) => (
            <Reveal
              key={step.index}
              delay={i * 0.1}
              className={`border-b border-hairline py-10 md:border-b-0 ${
                i > 0 ? "md:border-l md:pl-10" : ""
              }`}
            >
              <p className="eyebrow text-accent">{step.index}</p>
              <h3 className="display mt-4 text-xl text-ink">{step.title}</h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="eyebrow mt-20 text-ink-faint">TECHNICAL CAPABILITIES</p>
        </Reveal>

        <div className="mt-8">
          {think.capabilities.map((row) => (
            <Reveal key={row.index}>
              <div className="grid gap-3 border-t border-hairline py-6 last:border-b sm:grid-cols-[220px_1fr] sm:gap-10">
                <p className="eyebrow pt-1 text-ink">
                  {row.index} / {row.label}
                </p>
                <p className="leading-relaxed text-ink-soft">
                  {row.items.join(" · ")}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
