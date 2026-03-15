'use client';

import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.8, ease: EASE } },
};

const paragraphs = [
  {
    text: `There are cafés, and then there is Honey. Somewhere along the way, our four Auckland locations became less about the coffee and more about the feeling — the exhale when you walk through the door, the warmth that wraps around you before your coat is even off.`,
    color: '#1e1308',
  },
  {
    text: `Since our earliest days in Takapuna, Honey has been a neighbourhood institution. The kind of place where regulars have their own table, where the barista knows your order before you open your mouth, where the weekend is bookended by unhurried brunches and the gentle clatter of shared plates.`,
    color: '#5c4232',
  },
  {
    text: `Brunch here is not a meal — it's an occasion. A reason to slow down, to be present, to let the morning stretch into afternoon without apology. From CBD to Glendowie Park, from Ponsonby to Takapuna, every Honey is its own world. But the feeling is always the same.`,
    color: '#5c4232',
  },
];

export default function Story() {
  return (
    <section id="our-story" className="py-28 md:py-40 px-6 bg-honey-bg">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24">

        {/* ── Left sticky heading ── */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.p
              variants={fadeUp}
              className="font-label text-[11px] uppercase tracking-[0.25em] text-honey-accent mb-6"
            >
              — Our Story
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-heading font-light italic text-honey-text leading-[1.05]"
              style={{ fontSize: 'clamp(44px, 5vw, 68px)' }}
            >
              A place<br />to belong.
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="mt-10 w-12 h-px bg-honey-accent"
            />
          </motion.div>
        </div>

        {/* ── Right scrolling content ── */}
        <div className="flex flex-col gap-8">
          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {paragraphs.map(({ text, color }, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                className="font-heading font-light leading-relaxed text-xl md:text-2xl mb-8"
                style={{ color }}
              >
                {text}
              </motion.p>
            ))}

            {/* Pull-quote */}
            <motion.div
              variants={fadeUp}
              className="mt-2 border-l-2 border-honey-accent pl-6"
            >
              <p
                className="font-heading italic text-honey-accent"
                style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
              >
                &ldquo;I&apos;m home.&rdquo;
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
