'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import HoneycombBg from './HoneycombBg';

/* Shared ease curve */
const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero({ onOpenBooking }: { onOpenBooking?: () => void }) {
  const heroRef = useRef<HTMLElement>(null);

  /* Scroll progress: 0 = hero top at viewport top, 1 = hero bottom at viewport top */
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  /* "Honey" — moves up faster, scales down slightly, fades */
  const honeyY       = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const honeyScale   = useTransform(scrollYProgress, [0, 0.9], [1, 0.86]);
  const honeyOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  /* "I'm home." — parallax at different rate */
  const taglineY       = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const taglineOpacity = useTransform(scrollYProgress, [0.05, 0.7], [1, 0]);

  /* Supporting text — subtler parallax */
  const subY       = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const subOpacity = useTransform(scrollYProgress, [0.1, 0.65], [1, 0]);

  /* Glow — slow drift */
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-honey-bg"
    >
      {/* ── Ambient top-right glow ── */}
      <motion.div
        className="absolute top-0 right-0 w-[700px] h-[700px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 70% 30%, rgba(200,136,42,0.09) 0%, transparent 65%)',
          y: glowY,
        }}
        aria-hidden="true"
      />

      {/* ── Interactive honeycomb grid ── */}
      <HoneycombBg />

      {/* ── Content ── */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        {/* Eyebrow label */}
        <motion.p
          className="font-label text-[11px] uppercase tracking-[0.35em] text-honey-muted mb-10"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
        >
          — Auckland&apos;s Neighbourhood Café
        </motion.p>

        {/* "Honey" — page-load fade-up + scroll parallax */}
        <motion.div style={{ y: honeyY, scale: honeyScale, opacity: honeyOpacity }}>
          <motion.h1
            className="font-heading font-light text-honey-text leading-[0.88] mb-5 select-none"
            style={{ fontSize: 'clamp(88px, 13vw, 148px)' }}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: EASE }}
          >
            Honey
          </motion.h1>
        </motion.div>

        {/* "I'm home." — offset parallax rate */}
        <motion.div style={{ y: taglineY, opacity: taglineOpacity }}>
          <motion.p
            className="font-heading italic text-honey-accent leading-[0.93] mb-10"
            style={{ fontSize: 'clamp(52px, 8vw, 100px)' }}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: EASE }}
          >
            I&apos;m home.
          </motion.p>
        </motion.div>

        {/* Subtitle + CTA */}
        <motion.div
          className="flex flex-col items-center gap-10"
          style={{ y: subY, opacity: subOpacity }}
        >
          <motion.p
            className="font-heading font-light text-honey-muted text-xl md:text-2xl tracking-wide"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: EASE }}
          >
            Four locations across Auckland.&ensp;Open daily for breakfast &amp; brunch.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: EASE }}
          >
            <button
              onClick={onOpenBooking}
              className="font-label text-[11px] uppercase tracking-[0.2em] px-8 py-4 border border-honey-accent text-honey-accent hover:bg-honey-accent hover:text-white transition-all duration-300"
            >
              Book a Table
            </button>
            <a
              href="#menu"
              className="font-label text-[11px] uppercase tracking-[0.2em] px-8 py-4 border border-honey-border text-honey-muted hover:border-honey-accent hover:text-honey-accent transition-all duration-300"
            >
              View Menu
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <div
        className="absolute bottom-10 left-1/2 flex flex-col items-center gap-2 animate-bounce-scroll"
        aria-hidden="true"
      >
        <span className="font-label text-[9px] uppercase tracking-[0.3em] text-honey-muted">
          Scroll
        </span>
        <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
          <path d="M1 1.5L8 8.5L15 1.5" stroke="#c8882a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
