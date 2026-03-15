'use client';

import { motion } from 'framer-motion';

interface Dish {
  category: string;
  name: string;
  description: string;
  price: string;
}

const DISHES: Dish[] = [
  {
    category: 'Eggs · Brunch',
    name: 'Eggs Benedict',
    description: 'Poached eggs, hollandaise, shaved ham, toasted brioche',
    price: '$22',
  },
  {
    category: 'Vegan · Brunch',
    name: 'Smashed Avocado',
    description: 'Sourdough, dukkah, feta, cherry tomato, lemon',
    price: '$20',
  },
  {
    category: 'Sweet · Brunch',
    name: 'French Toast',
    description: 'Thick-cut brioche, mascarpone, seasonal berry compote, maple',
    price: '$21',
  },
  {
    category: 'Bowl · Breakfast',
    name: 'Honey Granola Bowl',
    description: 'House-made granola, manuka honey, seasonal fruit, yoghurt',
    price: '$17',
  },
  {
    category: 'Seafood · Brunch',
    name: 'Corn Fritters',
    description: 'Sweet corn fritters, smoked salmon, crème fraîche, dill',
    price: '$24',
  },
  {
    category: 'Full · Breakfast',
    name: 'The Big Honey',
    description: 'Two eggs any style, bacon, halloumi, mushroom, sourdough',
    price: '$27',
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.04 },
  },
};

const tileVariants = {
  hidden:  { opacity: 0, y: 24, scale: 0.97 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.6, ease: EASE } },
};

export default function MenuPreview() {
  return (
    <section id="menu" className="py-28 md:py-40 px-6 bg-honey-bg">
      <div className="max-w-6xl mx-auto">

        {/* Section heading */}
        <motion.div
          className="mb-16 md:mb-20"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="font-label text-[11px] uppercase tracking-[0.25em] text-honey-accent mb-4">
            — The Menu
          </p>
          <h2
            className="font-heading font-light text-honey-text"
            style={{ fontSize: 'clamp(48px, 6vw, 76px)' }}
          >
            What&apos;s on.
          </h2>
        </motion.div>

        {/* 3-column tile grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-honey-border"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {DISHES.map((dish) => (
            <motion.div
              key={dish.name}
              variants={tileVariants}
              className="group bg-honey-bg p-8 lg:p-10 transition-colors duration-300 hover:bg-honey-surface"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {/* Category */}
              <p className="font-label text-[10px] uppercase tracking-[0.22em] text-honey-accent mb-3">
                {dish.category}
              </p>

              {/* Name */}
              <h3
                className="font-heading font-light text-honey-text leading-tight mb-3"
                style={{ fontSize: 'clamp(22px, 2.2vw, 30px)' }}
              >
                {dish.name}
              </h3>

              {/* Description */}
              <p className="font-heading font-light text-honey-muted text-lg leading-relaxed mb-5 line-clamp-2">
                {dish.description}
              </p>

              {/* Divider + price */}
              <div className="flex items-center gap-4">
                <span className="flex-1 h-px bg-honey-border" />
                <span className="font-label text-[13px] text-honey-accent tracking-wider">
                  {dish.price}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
        >
          <p className="font-heading font-light italic text-honey-muted text-xl mb-6">
            Seasonal menus. Something good, always.
          </p>
          <a
            href="#contact"
            className="inline-block font-label text-[11px] uppercase tracking-[0.2em] px-9 py-4 border border-honey-accent text-honey-accent hover:bg-honey-accent hover:text-white transition-all duration-300"
          >
            View Full Menu →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
