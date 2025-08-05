"use client"

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ScissorsIcon, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isOverWhiteSection, setIsOverWhiteSection] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check if we're over a white section (about section starts at 100vh - 64px)
      const whiteSection = window.scrollY > (window.innerHeight - 64);
      setIsOverWhiteSection(whiteSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { label: 'Home', href: '#' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ];

  const textColorClass = isOverWhiteSection ? 'text-primary' : 'text-white';

  return (
    <header 
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        scrolled 
          ? 'bg-background/95 backdrop-blur-sm shadow-md' 
          : 'bg-transparent'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link 
            href="#" 
            className={cn("flex items-center space-x-2", textColorClass)}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ScissorsIcon className="h-8 w-8 text-accent" />
            <span className="font-serif text-xl md:text-2xl font-bold">Florida Barbershop</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link 
                key={item.label} 
                href={item.href}
                className={cn(
                  "text-sm font-medium hover:text-accent transition-colors",
                  textColorClass
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Book Now Button */}
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-sm font-medium text-accent">Se habla español</span>
            <Button 
              className="bg-accent hover:bg-accent/90 text-white" 
              size="sm"
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className={cn("md:hidden focus:outline-none", textColorClass)}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-sm shadow-md">
          <div className="container-custom py-4">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link 
                  key={item.label} 
                  href={item.href}
                  className="text-base font-medium py-2 hover:text-accent transition-colors"
                  onClick={toggleMenu}
                >
                  {item.label}
                </Link>
              ))}
              <span className="text-sm font-medium text-accent py-2">Se habla español</span>
              <Button 
                className="bg-accent hover:bg-accent/90 text-white w-full mt-2" 
                size="default"
              >
                Book Now
              </Button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;