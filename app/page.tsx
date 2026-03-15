import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Story from '@/components/Story';
import Locations from '@/components/Locations';
import MenuPreview from '@/components/MenuPreview';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Locations />
        <MenuPreview />
      </main>
      <Footer />
    </>
  );
}
