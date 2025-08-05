"use client"

import Link from 'next/link';
import { ScissorsIcon, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const Footer = () => {
  const quickLinks = [
    { label: 'Home', href: '#' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  const serviceLinks = [
    { label: 'Haircuts', href: '#services' },
    { label: 'Beard Trims', href: '#services' },
    { label: 'Luxury Shaves', href: '#services' },
    { label: 'Kids Cuts', href: '#services' },
    { label: 'Hair Styling', href: '#services' },
  ];

  const socialLinks = [
    { icon: "fa-brands fa-facebook", href: "https://facebook.com" },
    { icon: "fa-brands fa-instagram", href: "https://instagram.com" },
    { icon: "fa-brands fa-yelp", href: "https://yelp.com" },
    { icon: "fa-brands fa-google", href: "https://google.com" },
  ];

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div>
            <Link href="#" className="flex items-center space-x-2 mb-6">
              <ScissorsIcon className="h-8 w-8 text-accent" />
              <span className="font-serif text-xl font-bold">Florida Barbershop</span>
            </Link>
            <p className="mb-6 text-gray-300">
              Providing premium haircuts and grooming services for the modern gentleman since 2010.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground flex items-center justify-center hover:bg-accent transition-colors duration-200"
                  aria-label={`Follow us on ${link.icon.split('-').pop()}`}
                >
                  <i className={link.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-300 hover:text-white flex items-center">
                    <ChevronRight className="h-4 w-4 mr-2 text-accent" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {serviceLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-300 hover:text-white flex items-center">
                    <ChevronRight className="h-4 w-4 mr-2 text-accent" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-6">Stay Updated</h3>
            <p className="text-gray-300 mb-4">
              Subscribe to our newsletter for special offers and updates.
            </p>
            <div className="flex space-x-2 mb-6">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-primary-foreground border-none text-white"
              />
              <Button className="bg-accent hover:bg-accent/90 text-white">
                Subscribe
              </Button>
            </div>
            <p className="text-gray-300 text-sm">
              By subscribing, you agree to our Privacy Policy.
            </p>
          </div>
        </div>

        <Separator className="bg-gray-700 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Florida Barbershop. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm text-gray-400">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
            <Link href="#" className="hover:text-white">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;