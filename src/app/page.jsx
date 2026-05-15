import Navbar from '@/components/Navbar';
import Hero from '@/sections/Hero';
import TrustBar from '@/sections/TrustBar';
import About from '@/sections/About';
import Programs from '@/sections/Programs';
import Features from '@/sections/Features';
import Testimonials from '@/sections/Testimonials';
import Gallery from '@/sections/Gallery';
import CTA from '@/sections/CTA';
import FAQ from '@/sections/FAQ';
import Contact from '@/sections/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Programs />
        <Features />
        <Testimonials />
        <Gallery />
        <CTA />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
