"use client"

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDownIcon } from 'lucide-react';

const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen min-h-[600px] w-full flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750')",
          filter: "brightness(0.7)",
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />
      
      {/* Content */}
      <div className="container-custom relative z-10 text-white">
        <div className={`max-w-3xl transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          <h1 className="heading-xl mb-4 text-white drop-shadow-lg">
            Classic Cuts. <br className="hidden sm:block" />
            <span className="text-accent">Modern Style.</span>
          </h1>
          
          <p className="body-text mb-8 text-white/90 max-w-xl drop-shadow-md">
            Experience premium grooming services from master barbers who combine
            traditional techniques with contemporary trends.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-white"
            >
              Book Appointment
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white text-accent hover:bg-white/10 hover:text-white"
            >
              View Services
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <button 
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white flex flex-col items-center animate-bounce"
        aria-label="Scroll down"
      >
        <span className="text-sm mb-2">Explore</span>
        <ArrowDownIcon className="h-6 w-6" />
      </button>
    </section>
  );
};

export default HeroSection;