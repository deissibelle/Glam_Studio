import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Hero from '@/sections/Hero';
import Services from '@/sections/Services';
import Gallery from '@/sections/Gallery';
import WhyUs from '@/sections/WhyUs';
import HowToBook from '@/sections/HowToBook';
import BookingForm from '@/sections/BookingForm';
import Testimonials from '@/sections/Testimonials';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';
import { salon, openingHoursSpec } from '@/data/salon';

function injectJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    name: salon.name,
    description: salon.description,
    telephone: salon.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Yaoundé',
      addressCountry: 'CM',
    },
    areaServed: 'Yaoundé',
    openingHoursSpecification: openingHoursSpec.map((s) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: s.dayOfWeek,
      opens: s.opens,
      closes: s.closes,
    })),
  };
  const el = document.createElement('script');
  el.type = 'application/ld+json';
  el.id = 'salon-jsonld';
  el.text = JSON.stringify(data);
  document.head.appendChild(el);
}

export default function App() {
  useEffect(() => {
    if (!document.getElementById('salon-jsonld')) injectJsonLd();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <WhyUs />
        <HowToBook />
        <BookingForm />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
