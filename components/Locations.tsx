'use client';

import { motion } from 'framer-motion';

interface Location {
  number: string;
  name: string;
  suburb: string;
  address: string;
  weekdays: string;
  weekends: string;
}

const LOCATIONS: Location[] = [
  {
    number: '01',
    name: 'CBD',
    suburb: 'Auckland Central',
    address: '44–46 Lorne St, Auckland CBD',
    weekdays: 'Mon–Fri · 8:00 am – 4:00 pm',
    weekends: 'Sat–Sun · 9:00 am – 3:00 pm',
  },
  {
    number: '02',
    name: 'Takapuna',
    suburb: 'North Shore',
    address: '12 Huron Street, Takapuna',
    weekdays: 'Mon–Fri · 7:00 am – 3:00 pm',
    weekends: 'Sat–Sun · 8:00 am – 3:00 pm',
  },
  {
    number: '03',
    name: 'Ponsonby',
    suburb: 'Saint Marys Bay',
    address: '13 Saint Marys Road, Saint Marys Bay',
    weekdays: 'Mon–Fri · 7:00 am – 3:00 pm',
    weekends: 'Sat–Sun · 8:00 am – 3:00 pm',
  },
  {
    number: '04',
    name: 'Glendowie',
    suburb: 'Glendowie Park',
    address: '3 Roberta Avenue, Glendowie',
    weekdays: 'Mon–Fri · 7:00 am – 3:00 pm',
    weekends: 'Sat–Sun · 8:00 am – 3:00 pm',
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* Stagger container — fires when grid enters view */
const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

/* Individual tile */
const tileVariants = {
  hidden:   { opacity: 0, y: 28, scale: 0.97 },
  visible:  { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.65, ease: EASE } },
};

function LocationCard({ loc, onOpenBooking }: { loc: Location; onOpenBooking?: () => void }) {
  return (
    <motion.article
      variants={tileVariants}
      className="group relative bg-honey-surface p-10 lg:p-12 overflow-hidden transition-colors duration-300 hover:bg-honey-bg cursor-default"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {/* Animated left border */}
      <span
        className="absolute left-0 top-0 bottom-0 w-[3px] bg-honey-accent origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-out"
        aria-hidden="true"
      />

      <div className="space-y-5 pl-1 group-hover:pl-4 transition-all duration-300">
        {/* Number + suburb */}
        <div className="flex items-start justify-between">
          <span className="font-label text-[11px] tracking-[0.2em] text-honey-accent">
            {loc.number}
          </span>
          <span className="font-label text-[10px] uppercase tracking-[0.2em] text-honey-accent">
            {loc.suburb}
          </span>
        </div>

        {/* Location name */}
        <h3
          className="font-heading font-light text-honey-text leading-none"
          style={{ fontSize: 'clamp(36px, 3.5vw, 52px)' }}
        >
          {loc.name}
        </h3>

        {/* Address */}
        <p className="font-heading font-light text-honey-muted text-lg leading-snug">
          {loc.address}
        </p>

        {/* Hours */}
        <div className="pt-1 border-t border-honey-border space-y-1.5">
          <p className="font-label text-[11px] text-honey-muted tracking-wide">
            {loc.weekdays}
          </p>
          <p className="font-label text-[11px] text-honey-muted tracking-wide">
            {loc.weekends}
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-6 pt-1">
          <button
            onClick={onOpenBooking}
            className="font-label text-[11px] uppercase tracking-[0.18em] text-honey-accent hover:underline underline-offset-4 transition-all duration-200"
          >
            Book a Table →
          </button>
          <a
            href="#menu"
            className="font-label text-[11px] uppercase tracking-[0.18em] text-honey-accent hover:underline underline-offset-4 transition-all duration-200"
          >
            View Menu →
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Locations({ onOpenBooking }: { onOpenBooking?: () => void }) {
  return (
    <section id="locations" className="py-28 md:py-40 px-6 bg-honey-surface">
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
            — Four Locations
          </p>
          <h2
            className="font-heading font-light text-honey-text"
            style={{ fontSize: 'clamp(48px, 6vw, 76px)' }}
          >
            Find us.
          </h2>
        </motion.div>

        {/* Tile grid — stagger fires when grid enters viewport */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-honey-border"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {LOCATIONS.map((loc) => (
            <LocationCard key={loc.number} loc={loc} onOpenBooking={onOpenBooking} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
