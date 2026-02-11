import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { About } from '@/components/about';
import { Menu } from '@/components/menu';
import { Gallery } from '@/components/gallery';
import { Testimonials } from '@/components/testimonials';
import { Nearby } from '@/components/nearby';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Testimonials />
        <Nearby />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
