'use client';

import { useState } from 'react';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Story from '@/components/Story';
import Locations from '@/components/Locations';
import MenuPreview from '@/components/MenuPreview';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <Nav onOpenBooking={() => setBookingOpen(true)} />
      <main>
        <Hero onOpenBooking={() => setBookingOpen(true)} />
        <Marquee />
        <Story />
        <Locations onOpenBooking={() => setBookingOpen(true)} />
        <MenuPreview />
      </main>
      <Footer onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
