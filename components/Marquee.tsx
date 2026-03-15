export default function Marquee() {
  // Dots rendered in accent colour via span
  const items = [
    'Takapuna',
    'Ponsonby',
    'CBD',
    'Glendowie Park',
    'Open Daily',
    'Brunch & Coffee',
    'Auckland',
  ];

  // Build one unit of text with styled dots
  const Unit = () => (
    <span className="inline-flex items-center gap-0 shrink-0">
      {items.map((item, i) => (
        <span key={i} className="inline-flex items-center">
          <span className="font-label text-[11px] uppercase tracking-[0.25em] text-honey-muted">
            {item}
          </span>
          <span className="font-label text-[11px] text-honey-accent mx-4 select-none">·</span>
        </span>
      ))}
    </span>
  );

  return (
    <div
      className="relative overflow-hidden bg-honey-surface border-t border-b border-honey-accent py-[14px]"
      aria-label="Honey Cafe locations and info ticker"
    >
      {/* The animated strip — two identical copies for seamless looping */}
      <div className="flex whitespace-nowrap animate-marquee">
        <Unit />
        <Unit />
        <Unit />
        <Unit />
      </div>
    </div>
  );
}
