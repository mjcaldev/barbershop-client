"use client"

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import useEmblaCarousel from 'embla-carousel-react';

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [viewportRef, embla] = useEmblaCarousel({ loop: true, skipSnaps: false });
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = () => embla && embla.scrollPrev();
  const scrollNext = () => embla && embla.scrollNext();
  const scrollTo = (index: number) => embla && embla.scrollTo(index);

  const onSelect = () => {
    if (!embla) return;
    setSelectedIndex(embla.selectedScrollSnap());
    setPrevBtnEnabled(embla.canScrollPrev());
    setNextBtnEnabled(embla.canScrollNext());
  };

  useEffect(() => {
    if (!embla) return;
    onSelect();
    setScrollSnaps(embla.scrollSnapList());
    embla.on("select", onSelect);
    embla.on("reInit", onSelect);
  }, [embla]);

  const galleryImages = [
    {
      src: "https://images.pexels.com/photos/1319459/pexels-photo-1319459.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750",
      alt: "Classic haircut with fade"
    },
    {
      src: "https://images.pexels.com/photos/1805600/pexels-photo-1805600.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750",
      alt: "Beard trim and styling"
    },
    {
      src: "https://images.pexels.com/photos/2076932/pexels-photo-2076932.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750",
      alt: "Straight razor shave"
    },
    {
      src: "https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750",
      alt: "Modern haircut style"
    },
    {
      src: "https://images.pexels.com/photos/1453005/pexels-photo-1453005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750",
      alt: "Hair styling with product"
    },
    {
      src: "https://images.pexels.com/photos/1805582/pexels-photo-1805582.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750",
      alt: "Barbershop atmosphere"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] }
    }
  };

  return (
    <section id="gallery" className="section-padding bg-secondary/40" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <h2 className="heading-lg text-center mb-4">Our Gallery</h2>
            <Separator className="w-24 h-1 mx-auto bg-accent mb-6" />
            <p className="body-text text-center max-w-2xl mx-auto mb-12">
              Browse through our portfolio of haircuts and styles. We take pride in our work
              and the satisfaction of our clients.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="relative">
            <div className="overflow-hidden" ref={viewportRef}>
              <div className="flex">
                {galleryImages.map((image, index) => (
                  <div key={index} className="min-w-0 flex-grow-0 flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 pl-4 first:pl-0 pr-4">
                    <div className="aspect-square overflow-hidden rounded-lg">
                      <img 
                        src={image.src} 
                        alt={image.alt}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button 
              className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 transition-colors z-10"
              onClick={scrollPrev}
              disabled={!prevBtnEnabled}
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button 
              className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 transition-colors z-10"
              onClick={scrollNext}
              disabled={!nextBtnEnabled}
              aria-label="Next slide"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex justify-center mt-6"
          >
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                className={cn(
                  "mx-1 w-3 h-3 rounded-full transition-colors",
                  selectedIndex === index ? "bg-accent" : "bg-gray-300"
                )}
                onClick={() => scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default GallerySection;