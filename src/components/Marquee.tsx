export function Marquee({ text, dark = false }: { text: string; dark?: boolean }) {
  const segment = Array.from({ length: 6 }, () => text).join("");

  return (
    <div
      aria-hidden
      className={`overflow-hidden border-y py-3 ${
        dark
          ? "border-obsidian-hairline bg-obsidian text-obsidian-soft"
          : "border-hairline bg-paper text-ink-faint"
      }`}
    >
      <div className="marquee-track">
        <span className="eyebrow whitespace-nowrap">{segment}</span>
        <span className="eyebrow whitespace-nowrap">{segment}</span>
      </div>
    </div>
  );
}
