const HexLogo = () => (
  <svg width="28" height="32" viewBox="0 0 32 36" fill="none" aria-hidden="true">
    <path
      d="M16 1L30 9.5V26.5L16 35L2 26.5V9.5L16 1Z"
      fill="#c8882a"
      fillOpacity="0.12"
      stroke="#c8882a"
      strokeWidth="1.5"
    />
    <path
      d="M16 9.5L22.5 13.5V21.5L16 25.5L9.5 21.5V12.5L16 9.5Z"
      fill="#c8882a"
      fillOpacity="0.35"
    />
    <circle cx="16" cy="17.5" r="2" fill="#c8882a" />
  </svg>
);

const FOOTER_LOCATIONS = [
  { name: 'CBD', addr: '44–46 Lorne St, Auckland CBD' },
  { name: 'Takapuna', addr: '12 Huron Street, Takapuna' },
  { name: 'Ponsonby', addr: '13 Saint Marys Road, Saint Marys Bay' },
  { name: 'Glendowie', addr: '3 Roberta Avenue, Glendowie' },
];

export default function Footer({ onOpenBooking }: { onOpenBooking?: () => void }) {
  return (
    <footer id="contact" className="bg-honey-surface border-t-2 border-honey-accent">
      {/* ── Main 3-column grid ── */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-12 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

        {/* Column 1 — Logo + tagline */}
        <div className="space-y-5">
          <a href="#" className="flex items-center gap-3 group w-fit" aria-label="Honey Cafe">
            <HexLogo />
            <span className="font-heading text-lg font-light tracking-wide text-honey-text group-hover:text-honey-accent transition-colors duration-300">
              Honey Cafe
            </span>
          </a>

          <p
            className="font-heading italic text-honey-accent"
            style={{ fontSize: '28px' }}
          >
            I&apos;m home.
          </p>

          <p className="font-heading font-light text-honey-muted text-base leading-relaxed max-w-xs">
            Four neighbourhood cafés across Auckland. Open daily for breakfast
            &amp; brunch, served with warmth and intention.
          </p>

          {/* Booking CTA */}
          <button
            onClick={onOpenBooking}
            className="inline-block font-label text-[11px] uppercase tracking-[0.2em] px-5 py-3 border border-honey-accent text-honey-accent hover:bg-honey-accent hover:text-white transition-all duration-300 mt-2"
          >
            Book a Table
          </button>
        </div>

        {/* Column 2 — Locations */}
        <div className="space-y-5">
          <p className="font-label text-[11px] uppercase tracking-[0.25em] text-honey-accent">
            Our Locations
          </p>

          <div className="space-y-4">
            {FOOTER_LOCATIONS.map((loc) => (
              <div key={loc.name}>
                <p className="font-heading font-light text-honey-text text-lg">
                  {loc.name}
                </p>
                <p className="font-label text-[11px] text-honey-muted tracking-wide">
                  {loc.addr}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3 — Hours + contact */}
        <div className="space-y-5">
          <p className="font-label text-[11px] uppercase tracking-[0.25em] text-honey-accent">
            Hours &amp; Contact
          </p>

          <div className="space-y-2">
            <p className="font-heading font-light text-honey-text text-xl">Open Daily</p>
            <p className="font-label text-[11px] text-honey-muted tracking-wide">
              Mon–Fri &ensp; 7:00 am – 4:00 pm
            </p>
            <p className="font-label text-[11px] text-honey-muted tracking-wide">
              Sat–Sun &ensp; 8:00 am – 3:00 pm
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <a
              href="mailto:hello@honeycafe.co.nz"
              className="block font-label text-[11px] text-honey-accent tracking-wide hover:underline underline-offset-4"
            >
              hello@honeycafe.co.nz
            </a>
            <p className="font-label text-[11px] text-honey-muted tracking-wide">
              +64 9 000 0000
            </p>
          </div>

          {/* Newsletter note */}
          <div className="pt-4 border-t border-honey-border">
            <p className="font-heading font-light italic text-honey-muted text-base">
              Follow us for seasonal menus, events &amp; daily specials.
            </p>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-honey-border">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-label text-[10px] text-honey-muted tracking-wide">
            © 2025 Honey Cafe Auckland. All rights reserved.
          </p>
          <p className="font-label text-[10px] text-honey-muted tracking-wide">
            Built with care in Auckland
          </p>
        </div>
      </div>
    </footer>
  );
}
