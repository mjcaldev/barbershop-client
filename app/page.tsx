import HeroSection from '@/components/hero-section';
import AboutSection from '@/components/about-section';
import GallerySection from '@/components/gallery-section';
import ServicesSection from '@/components/services-section';
import LocationSection from '@/components/location-section';
import ContactSection from '@/components/contact-section';
import TestimonialsSection from '@/components/testimonials-section';

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <HeroSection />
      <div className="-mt-16">
        <AboutSection />
      </div>
      <ServicesSection />
      <GallerySection />
      <TestimonialsSection />
      <LocationSection />
      <ContactSection />
    </div>
  );
}