'use client';

import { useState, useEffect } from 'react';

const HexLogo = ({ size = 36 }: { size?: number }) => (
  <svg
    width={size * 0.89}
    height={size}
    viewBox="0 0 32 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Outer hex */}
    <path
      d="M16 1L30 9.5V26.5L16 35L2 26.5V9.5L16 1Z"
      fill="#c8882a"
      fillOpacity="0.12"
      stroke="#c8882a"
      strokeWidth="1.5"
    />
    {/* Inner hex */}
    <path
      d="M16 9.5L22.5 13.5V21.5L16 25.5L9.5 21.5V13.5L16 9.5Z"
      fill="#c8882a"
      fillOpacity="0.35"
    />
    {/* Centre dot */}
    <circle cx="16" cy="17.5" r="2" fill="#c8882a" />
  </svg>
);

const NAV_LINKS = ['Our Story', 'Locations', 'Menu', 'Contact'] as const;

export default function Nav({ onOpenBooking }: { onOpenBooking?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [menuOpen]);

  const hrefFor = (label: string) =>
    `#${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? 'bg-honey-bg shadow-sm border-b border-honey-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* ── Logo ── */}
        <a href="#" className="flex items-center gap-3 group" aria-label="Honey Cafe home">
          <HexLogo size={34} />
          <span className="font-heading text-xl font-light tracking-wide text-honey-text group-hover:text-honey-accent transition-colors duration-300">
            Honey Cafe
          </span>
        </a>

        {/* ── Desktop links ── */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={hrefFor(link)}
              className="font-label text-[11px] uppercase tracking-[0.2em] text-honey-text/70 hover:text-honey-accent transition-colors duration-300"
            >
              {link}
            </a>
          ))}
          <button
            onClick={onOpenBooking}
            className="font-label text-[11px] uppercase tracking-[0.2em] px-5 py-2.5 border border-honey-accent text-honey-accent hover:bg-honey-accent hover:text-white transition-all duration-300"
          >
            Book a Table
          </button>
        </div>

        {/* ── Hamburger ── */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 p-1"
          onClick={(e) => { e.stopPropagation(); setMenuOpen((o) => !o); }}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-full h-px bg-honey-text transition-all duration-300 origin-center ${
              menuOpen ? 'rotate-45 translate-y-[6px]' : ''
            }`}
          />
          <span
            className={`block w-full h-px bg-honey-text transition-all duration-300 ${
              menuOpen ? 'opacity-0 scale-x-0' : ''
            }`}
          />
          <span
            className={`block w-full h-px bg-honey-text transition-all duration-300 origin-center ${
              menuOpen ? '-rotate-45 -translate-y-[6px]' : ''
            }`}
          />
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-honey-bg border-t border-honey-border px-6 py-8 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={hrefFor(link)}
              className="font-label text-sm uppercase tracking-[0.2em] text-honey-text/70 hover:text-honey-accent transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <button
            className="font-label text-[11px] uppercase tracking-[0.2em] px-5 py-3 border border-honey-accent text-honey-accent text-center hover:bg-honey-accent hover:text-white transition-all duration-300 mt-2"
            onClick={() => { setMenuOpen(false); onOpenBooking?.(); }}
          >
            Book a Table
          </button>
        </div>
      </div>
    </nav>
  );
}
