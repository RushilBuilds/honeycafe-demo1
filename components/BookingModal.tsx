'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─────────────────────────────────────────
   Types & constants
───────────────────────────────────────── */

interface Booking {
  location:   string;
  partySize:  number;
  date:       Date | null;
  time:       string;
  firstName:  string;
  lastName:   string;
  email:      string;
  phone:      string;
  notes:      string;
}

type Step = 1 | 2 | 3 | 4;

const LOCATIONS = [
  { id: 'CBD',       name: 'CBD',       sub: 'Auckland Central', addr: '44–46 Lorne St',          weekday: [8, 16] as [number, number], weekend: [9,  15] as [number, number] },
  { id: 'Takapuna',  name: 'Takapuna',  sub: 'North Shore',      addr: '12 Huron Street',         weekday: [7, 15] as [number, number], weekend: [8,  15] as [number, number] },
  { id: 'Ponsonby',  name: 'Ponsonby',  sub: 'Saint Marys Bay',  addr: '13 Saint Marys Road',     weekday: [7, 15] as [number, number], weekend: [8,  15] as [number, number] },
  { id: 'Glendowie', name: 'Glendowie', sub: 'Glendowie Park',   addr: '3 Roberta Avenue',        weekday: [7, 15] as [number, number], weekend: [8,  15] as [number, number] },
];

const MONTHS   = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY_HDR  = ['Mo','Tu','We','Th','Fr','Sa','Su'];
const FULL_DAY = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

const EMPTY: Booking = {
  location: '', partySize: 2, date: null, time: '',
  firstName: '', lastName: '', email: '', phone: '', notes: '',
};

const EASE = [0.22, 1, 0.36, 1] as const;

/* ─────────────────────────────────────────
   Helpers
───────────────────────────────────────── */

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth()    === b.getMonth()
    && a.getDate()     === b.getDate();
}

function fmtDate(d: Date) {
  return `${FULL_DAY[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function timeSlots(date: Date, locId: string): string[] {
  const loc = LOCATIONS.find(l => l.id === locId);
  if (!loc) return [];
  const dow = date.getDay();
  const [start, end] = (dow === 0 || dow === 6) ? loc.weekend : loc.weekday;
  const out: string[] = [];
  // slots every 30 min; last slot 1 hour before close
  for (let h = start; h <= end - 1.5; h += 0.5) {
    const hrs  = Math.floor(h);
    const mins = h % 1 === 0.5 ? '30' : '00';
    const ampm = hrs < 12 ? 'am' : 'pm';
    const disp = hrs > 12 ? hrs - 12 : hrs === 0 ? 12 : hrs;
    out.push(`${disp}:${mins} ${ampm}`);
  }
  return out;
}

function genRef() {
  return 'HC-' + Math.random().toString(36).toUpperCase().slice(2, 7);
}

function canAdvance(step: Step, d: Booking): boolean {
  if (step === 1) return !!d.location;
  if (step === 2) return !!d.date && !!d.time;
  if (step === 3) return !!d.firstName && !!d.lastName && !!d.email && d.email.includes('@') && !!d.phone;
  return true;
}

/* ─────────────────────────────────────────
   Calendar
───────────────────────────────────────── */

function Calendar({ selected, onSelect }: { selected: Date | null; onSelect: (d: Date) => void }) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [view, setView] = useState<Date>(() => { const d = new Date(); d.setDate(1); return d; });

  const yr = view.getFullYear(), mo = view.getMonth();
  const firstDow   = (new Date(yr, mo, 1).getDay() + 6) % 7;   // 0 = Mon
  const numDays    = new Date(yr, mo + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array<null>(firstDow).fill(null),
    ...Array.from({ length: numDays }, (_, i) => new Date(yr, mo, i + 1)),
  ];
  while (cells.length % 7) cells.push(null);

  const canPrev = new Date(yr, mo - 1, 1) >= new Date(today.getFullYear(), today.getMonth(), 1);

  const ChevronBtn = ({ dir, onClick, disabled }: { dir: 'l' | 'r'; onClick: () => void; disabled?: boolean }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-9 h-9 flex items-center justify-center rounded-full text-honey-muted hover:bg-honey-surface hover:text-honey-accent disabled:opacity-20 transition-all duration-150"
      aria-label={dir === 'l' ? 'Previous month' : 'Next month'}
    >
      <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
        <path d={dir === 'l' ? 'M6 1L1 6L6 11' : 'M1 1L6 6L1 11'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </button>
  );

  return (
    <div className="w-full select-none">
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-5">
        <ChevronBtn dir="l" onClick={() => setView(new Date(yr, mo - 1, 1))} disabled={!canPrev} />
        <p className="font-heading font-light text-honey-text text-xl">{MONTHS[mo]} {yr}</p>
        <ChevronBtn dir="r" onClick={() => setView(new Date(yr, mo + 1, 1))} />
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_HDR.map(d => (
          <div key={d} className="text-center font-label text-[10px] uppercase tracking-[0.15em] text-honey-muted py-2">
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, i) => {
          if (!day) return <div key={`_${i}`} />;
          const past = day < today;
          const sel  = selected ? sameDay(day, selected) : false;
          const now  = sameDay(day, today);
          const isWe = day.getDay() === 0 || day.getDay() === 6;

          return (
            <button
              key={i}
              disabled={past}
              onClick={() => onSelect(day)}
              className={[
                'mx-auto flex items-center justify-center w-9 h-9 rounded-full font-label text-[13px] transition-all duration-150',
                past        ? 'text-honey-border cursor-not-allowed'                : 'cursor-pointer',
                sel         ? 'bg-honey-accent text-white shadow-sm'                : '',
                now && !sel ? 'ring-1 ring-honey-accent'                            : '',
                !past && !sel ? 'hover:bg-honey-surface'                            : '',
                !past && !sel && isWe ? 'text-honey-accent'                         : '',
                !past && !sel && !isWe ? 'text-honey-text'                          : '',
              ].join(' ')}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>

      {/* Weekend hint */}
      <p className="mt-4 font-label text-[10px] text-honey-muted tracking-wide">
        <span className="text-honey-accent">·</span> Weekend dates may have different opening hours
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────
   Step 1 — Location & party size
───────────────────────────────────────── */

function StepLocation({ data, update }: { data: Booking; update: (k: keyof Booking, v: unknown) => void }) {
  return (
    <div className="space-y-10">
      <div>
        <p className="font-label text-[10px] uppercase tracking-[0.25em] text-honey-accent mb-2">Step 1 of 3</p>
        <h3 className="font-heading font-light text-honey-text" style={{ fontSize: 'clamp(28px,4vw,40px)' }}>
          Which location?
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {LOCATIONS.map(loc => (
          <button
            key={loc.id}
            onClick={() => update('location', loc.id)}
            className={[
              'text-left p-6 border transition-all duration-200 group relative',
              data.location === loc.id
                ? 'border-honey-accent bg-honey-accent/[0.04]'
                : 'border-honey-border hover:border-honey-accent/60 hover:bg-honey-surface/50',
            ].join(' ')}
          >
            {data.location === loc.id && (
              <span className="absolute top-4 right-4 w-5 h-5 rounded-full bg-honey-accent flex items-center justify-center">
                <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                  <path d="M1 3.5L3.5 6L8 1" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            )}
            <p className="font-heading text-2xl font-light text-honey-text mb-1">{loc.name}</p>
            <p className="font-label text-[10px] uppercase tracking-widest text-honey-accent mb-2">{loc.sub}</p>
            <p className="font-label text-[11px] text-honey-muted">{loc.addr}</p>
          </button>
        ))}
      </div>

      <div>
        <p className="font-heading font-light text-honey-text text-xl mb-4">
          How many guests?
        </p>
        <div className="flex flex-wrap gap-2">
          {[1,2,3,4,5,6,7,8,9,10].map(n => (
            <button
              key={n}
              onClick={() => update('partySize', n)}
              className={[
                'w-11 h-11 font-label text-sm transition-all duration-150 rounded-sm',
                data.partySize === n
                  ? 'bg-honey-accent text-white'
                  : 'border border-honey-border text-honey-text hover:border-honey-accent hover:text-honey-accent',
              ].join(' ')}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => update('partySize', 11)}
            className={[
              'px-4 h-11 font-label text-[10px] uppercase tracking-widest transition-all duration-150 rounded-sm',
              data.partySize === 11
                ? 'bg-honey-accent text-white'
                : 'border border-honey-border text-honey-text hover:border-honey-accent hover:text-honey-accent',
            ].join(' ')}
          >
            10+
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Step 2 — Date & time
───────────────────────────────────────── */

function StepDateTime({ data, update }: { data: Booking; update: (k: keyof Booking, v: unknown) => void }) {
  const slots = data.date ? timeSlots(data.date, data.location) : [];
  const loc   = LOCATIONS.find(l => l.id === data.location)!;

  const handleDate = (d: Date) => { update('date', d); update('time', ''); };

  return (
    <div className="space-y-10">
      <div>
        <p className="font-label text-[10px] uppercase tracking-[0.25em] text-honey-accent mb-2">Step 2 of 3</p>
        <h3 className="font-heading font-light text-honey-text" style={{ fontSize: 'clamp(28px,4vw,40px)' }}>
          Pick a date &amp; time
        </h3>
        <p className="font-label text-[11px] text-honey-muted mt-1">
          {loc.name} · {data.partySize === 11 ? '10+' : data.partySize} {data.partySize === 1 ? 'guest' : 'guests'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1px_1fr] gap-10">
        {/* Calendar */}
        <div>
          <p className="font-label text-[10px] uppercase tracking-[0.22em] text-honey-accent mb-5">Select Date</p>
          <Calendar selected={data.date} onSelect={handleDate} />
        </div>

        {/* Divider */}
        <div className="hidden lg:block bg-honey-border" />

        {/* Time slots */}
        <div>
          <p className="font-label text-[10px] uppercase tracking-[0.22em] text-honey-accent mb-5">Select Time</p>
          {!data.date ? (
            <div className="flex flex-col items-center justify-center h-40 border border-dashed border-honey-border">
              <p className="font-heading italic text-honey-muted text-lg">Choose a date first</p>
            </div>
          ) : (
            <>
              <p className="font-label text-[11px] text-honey-muted mb-4">
                {fmtDate(data.date)}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {slots.map(t => (
                  <button
                    key={t}
                    onClick={() => update('time', t)}
                    className={[
                      'py-2.5 font-label text-[11px] tracking-wide transition-all duration-150 rounded-sm',
                      data.time === t
                        ? 'bg-honey-accent text-white shadow-sm'
                        : 'border border-honey-border text-honey-text hover:border-honey-accent hover:text-honey-accent',
                    ].join(' ')}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Step 3 — Guest details
───────────────────────────────────────── */

function StepDetails({ data, update }: { data: Booking; update: (k: keyof Booking, v: unknown) => void }) {
  const loc = LOCATIONS.find(l => l.id === data.location)!;

  const Input = ({
    label, id, type = 'text', value, placeholder, required, half,
  }: {
    label: string; id: keyof Booking; type?: string; value: string;
    placeholder: string; required?: boolean; half?: boolean;
  }) => (
    <div className={half ? '' : 'sm:col-span-2'}>
      <label htmlFor={id} className="block font-label text-[10px] uppercase tracking-[0.22em] text-honey-accent mb-2">
        {label}{required && <span className="ml-1 text-honey-accent">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={type === 'email' ? 'email' : type === 'tel' ? 'tel' : 'given-name'}
        onChange={e => update(id, e.target.value)}
        className="w-full border border-honey-border bg-transparent px-4 py-3 font-heading font-light text-honey-text text-lg placeholder:text-honey-muted/40 focus:outline-none focus:border-honey-accent transition-colors duration-200"
      />
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <p className="font-label text-[10px] uppercase tracking-[0.25em] text-honey-accent mb-2">Step 3 of 3</p>
        <h3 className="font-heading font-light text-honey-text" style={{ fontSize: 'clamp(28px,4vw,40px)' }}>
          Your details
        </h3>
        <p className="font-label text-[11px] text-honey-muted mt-1">We&apos;ll send your confirmation here</p>
      </div>

      {/* Summary pill */}
      <div className="flex flex-wrap items-center gap-x-0 gap-y-1 px-5 py-4 bg-honey-surface border border-honey-border">
        {[
          loc.name,
          fmtDate(data.date!),
          data.time,
          `${data.partySize === 11 ? '10+' : data.partySize} ${data.partySize === 1 ? 'guest' : 'guests'}`,
        ].map((item, i) => (
          <span key={i} className="inline-flex items-center font-label text-[10px] uppercase tracking-widest text-honey-muted">
            {item}
            {i < 3 && <span className="text-honey-accent mx-3">·</span>}
          </span>
        ))}
      </div>

      {/* Form grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input label="First Name" id="firstName" value={data.firstName} placeholder="Jane"              required half />
        <Input label="Last Name"  id="lastName"  value={data.lastName}  placeholder="Smith"             required half />
        <Input label="Email Address" id="email" type="email" value={data.email} placeholder="jane@example.com" required half />
        <Input label="Phone Number"  id="phone" type="tel"   value={data.phone} placeholder="+64 21 000 0000"   required half />
        <div className="sm:col-span-2">
          <label htmlFor="notes" className="block font-label text-[10px] uppercase tracking-[0.22em] text-honey-accent mb-2">
            Special Requests
          </label>
          <textarea
            id="notes"
            value={data.notes}
            placeholder="Dietary requirements, celebrations, high chairs, accessibility needs…"
            onChange={e => update('notes', e.target.value)}
            rows={3}
            className="w-full border border-honey-border bg-transparent px-4 py-3 font-heading font-light text-honey-text text-lg placeholder:text-honey-muted/40 focus:outline-none focus:border-honey-accent transition-colors duration-200 resize-none"
          />
        </div>
      </div>

      <p className="font-label text-[10px] text-honey-muted tracking-wide">
        * Required fields. We&apos;ll only use your details to manage your booking.
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────
   Step 4 — Confirmation
───────────────────────────────────────── */

function StepConfirmation({ data, bookingRef }: { data: Booking; bookingRef: string }) {
  const loc = LOCATIONS.find(l => l.id === data.location)!;

  const rows = [
    ['Location', `Honey Cafe ${loc.name} — ${loc.addr}`],
    ['Date',     fmtDate(data.date!)],
    ['Time',     data.time],
    ['Guests',   `${data.partySize === 11 ? '10+' : data.partySize} ${data.partySize === 1 ? 'guest' : 'guests'}`],
    ['Name',     `${data.firstName} ${data.lastName}`],
    ['Email',    data.email],
    ['Phone',    data.phone],
    ...(data.notes ? [['Requests', data.notes]] : []),
  ];

  return (
    <motion.div
      className="flex flex-col items-center text-center py-6 space-y-8 max-w-lg mx-auto"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      {/* Animated hex checkmark */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
      >
        <svg width="80" height="90" viewBox="0 0 32 36" fill="none">
          <path d="M16 1L30 9.5V26.5L16 35L2 26.5V9.5L16 1Z" fill="#c8882a" fillOpacity="0.1" stroke="#c8882a" strokeWidth="1.5" />
          <motion.path
            d="M10 18.5l4 3.5 8-8"
            stroke="#c8882a"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
          />
        </svg>
      </motion.div>

      <div>
        <p className="font-label text-[11px] uppercase tracking-[0.3em] text-honey-accent mb-3">
          Booking Confirmed
        </p>
        <h3
          className="font-heading font-light text-honey-text leading-none mb-3"
          style={{ fontSize: 'clamp(32px, 5vw, 52px)' }}
        >
          We&apos;ll see you soon.
        </h3>
        <p className="font-heading italic text-honey-accent text-2xl">I&apos;m home.</p>
      </div>

      {/* Reference number */}
      <div className="border border-honey-border px-10 py-5">
        <p className="font-label text-[10px] uppercase tracking-[0.25em] text-honey-muted mb-2">Booking Reference</p>
        <p className="font-label text-2xl tracking-[0.4em] text-honey-text">{bookingRef}</p>
      </div>

      {/* Booking details */}
      <div className="w-full text-left space-y-3 border-t border-honey-border pt-6">
        {rows.map(([label, value]) => (
          <div key={label} className="flex gap-4">
            <span className="font-label text-[9px] uppercase tracking-widest text-honey-muted w-20 shrink-0 pt-1">
              {label}
            </span>
            <span className="font-heading font-light text-honey-text text-base leading-snug">
              {value}
            </span>
          </div>
        ))}
      </div>

      <p className="font-heading font-light italic text-honey-muted text-base">
        A confirmation has been sent to{' '}
        <span className="text-honey-text not-italic">{data.email}</span>
      </p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────
   Progress step indicator
───────────────────────────────────────── */

const STEP_LABELS = ['Location', 'Date & Time', 'Your Details', 'Confirmation'];

function StepPips({ current }: { current: Step }) {
  return (
    <div className="hidden sm:flex items-center">
      {STEP_LABELS.map((label, i) => {
        const n      = (i + 1) as Step;
        const active = n === current;
        const done   = n < current;
        return (
          <div key={n} className="flex items-center">
            <div className={[
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label text-[10px] uppercase tracking-widest transition-all duration-400',
              active ? 'bg-honey-accent/10 text-honey-accent'  : '',
              done   ? 'text-honey-accent/70'                  : '',
              !active && !done ? 'text-honey-border'           : '',
            ].join(' ')}>
              <span className={[
                'w-4 h-4 rounded-full flex items-center justify-center text-[9px] shrink-0 transition-all duration-300',
                done   ? 'bg-honey-accent text-white'     : '',
                active ? 'bg-honey-accent text-white'     : '',
                !done && !active ? 'bg-honey-border text-honey-muted' : '',
              ].join(' ')}>
                {done ? '✓' : n}
              </span>
              <span className={active ? 'font-normal' : 'hidden md:inline'}>{label}</span>
            </div>
            {i < 3 && (
              <div className={`w-5 h-px mx-1 transition-colors duration-300 ${done ? 'bg-honey-accent/50' : 'bg-honey-border'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────
   Main export
───────────────────────────────────────── */

export default function BookingModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState<Booking>(EMPTY);
  const [bookingRef]    = useState<string>(genRef);

  const update = useCallback((k: keyof Booking, v: unknown) => {
    setData(prev => ({ ...prev, [k]: v }));
  }, []);

  const next = () => {
    if (step === 3) {
      setStep(4);
    } else if (step < 4) {
      setStep(s => (s + 1) as Step);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => { setStep(1); setData(EMPTY); }, 450);
  };

  const ok = canAdvance(step, data);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark scrim */}
          <motion.div
            className="fixed inset-0 z-[90] bg-honey-text/50 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
          />

          {/* Full-screen panel — slides up like a new window */}
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col bg-honey-bg"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
          >

            {/* ── Header ── */}
            <div className="shrink-0 flex items-center justify-between gap-4 px-6 md:px-10 py-4 border-b border-honey-border bg-honey-bg">
              <div className="flex items-center gap-2.5">
                <svg width="26" height="30" viewBox="0 0 32 36" fill="none">
                  <path d="M16 1L30 9.5V26.5L16 35L2 26.5V9.5L16 1Z" fill="#c8882a" fillOpacity="0.12" stroke="#c8882a" strokeWidth="1.5" />
                  <path d="M16 9.5L22.5 13.5V21.5L16 25.5L9.5 21.5V12.5L16 9.5Z" fill="#c8882a" fillOpacity="0.35" />
                  <circle cx="16" cy="17.5" r="2" fill="#c8882a" />
                </svg>
                <span className="font-heading text-lg font-light text-honey-text">Book a Table</span>
              </div>

              <StepPips current={step} />

              <button
                onClick={handleClose}
                className="w-9 h-9 shrink-0 flex items-center justify-center text-honey-muted hover:text-honey-text transition-colors"
                aria-label="Close"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* ── Amber progress bar ── */}
            <div className="shrink-0 h-[2px] bg-honey-border">
              <motion.div
                className="h-full bg-honey-accent"
                animate={{ width: `${(step / 4) * 100}%` }}
                transition={{ duration: 0.45, ease: EASE }}
              />
            </div>

            {/* ── Scrollable content ── */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <div className="max-w-3xl mx-auto px-6 md:px-10 py-10 md:py-14">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.28, ease: EASE }}
                  >
                    {step === 1 && <StepLocation data={data} update={update} />}
                    {step === 2 && <StepDateTime data={data} update={update} />}
                    {step === 3 && <StepDetails  data={data} update={update} />}
                    {step === 4 && <StepConfirmation data={data} bookingRef={bookingRef} />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* ── Footer navigation ── */}
            <div className="shrink-0 border-t border-honey-border bg-honey-bg px-6 md:px-10 py-5 flex items-center justify-between">
              {/* Back */}
              {step > 1 && step < 4 ? (
                <button
                  onClick={() => setStep(s => (s - 1) as Step)}
                  className="flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.2em] text-honey-muted hover:text-honey-text transition-colors"
                >
                  <svg width="6" height="10" viewBox="0 0 7 12" fill="none">
                    <path d="M6 1L1 6L6 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  Back
                </button>
              ) : (
                <div />
              )}

              {/* Continue / Confirm / Done */}
              {step < 4 ? (
                <button
                  onClick={next}
                  disabled={!ok}
                  className="flex items-center gap-3 font-label text-[11px] uppercase tracking-[0.2em] px-8 py-3.5 bg-honey-accent text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-honey-accent-light transition-all duration-300"
                >
                  {step === 3 ? 'Confirm Booking' : 'Continue'}
                  <svg width="6" height="10" viewBox="0 0 7 12" fill="none">
                    <path d="M1 1L6 6L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              ) : (
                <button
                  onClick={handleClose}
                  className="font-label text-[11px] uppercase tracking-[0.2em] px-8 py-3.5 border border-honey-accent text-honey-accent hover:bg-honey-accent hover:text-white transition-all duration-300"
                >
                  Done
                </button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
