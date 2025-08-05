"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Separator } from "@/components/ui/separator";

// Add framer-motion to package.json
const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [loaded, setLoaded] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
    },
  };

  if (!loaded) {
    // Return a basic version without animations before framer-motion loads
    return (
      <section id="about" className="section-padding bg-secondary/40">
        <div className="container-custom">
          <h2 className="heading-lg text-center mb-12">About Modern Cuts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="heading-md mb-6">Our Story</h3>
              <p className="body-text mb-6">
                Founded in 2010, Modern Cuts began with a simple mission: to
                provide exceptional haircuts in an atmosphere that blends
                traditional barbershop camaraderie with contemporary style.
              </p>
              <p className="body-text">
                Our team of skilled barbers brings decades of combined
                experience, ensuring each client receives personalized service
                and leaves looking and feeling their best.
              </p>
            </div>
            <div className="aspect-square relative rounded-lg overflow-hidden shadow-lg">
              <img
                src="images/comb-line.jpg"
                alt="Barbershop interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="section-padding bg-secondary/40">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <h2 className="heading-lg text-center mb-4">About Modern Cuts</h2>
            <Separator className="w-24 h-1 mx-auto bg-accent mb-12" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <h3 className="heading-md mb-6">Our Story</h3>
              <p className="body-text mb-6">
                Founded in 2010, Modern Cuts began with a simple mission: to
                provide exceptional haircuts in an atmosphere that blends
                traditional barbershop camaraderie with contemporary style.
              </p>
              <p className="body-text mb-6">
                Our team of skilled barbers brings decades of combined
                experience, ensuring each client receives personalized service
                and leaves looking and feeling their best.
              </p>
              <div className="flex space-x-2 mb-2">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md">
                  <img
                    src="https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=150"
                    alt="Barber James"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md">
                  <img
                    src="https://images.pexels.com/photos/1037992/pexels-photo-1037992.jpeg?auto=compress&cs=tinysrgb&w=150"
                    alt="Barber Mark"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md">
                  <img
                    src="https://images.pexels.com/photos/1599646/pexels-photo-1599646.jpeg?auto=compress&cs=tinysrgb&w=150"
                    alt="Barber Sarah"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Our expert team of barbers
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="aspect-square relative rounded-xl overflow-hidden shadow-xl"
            >
              <img
                src="https://images.pexels.com/photos/1654834/pexels-photo-1654834.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Barbershop interior"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="mt-16 p-8 bg-white rounded-lg shadow-lg"
          >
            <h3 className="heading-md mb-6 text-center">Our Values</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-accent"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 2v20M2 12h20" />
                  </svg>
                </div>
                <h4 className="font-serif font-bold text-lg mb-2">Precision</h4>
                <p>
                  Every cut, every detail matters. We take pride in our
                  attention to precision.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-accent"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />
                    <path d="M12 6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1" />
                    <path d="M17 9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2" />
                    <path d="M12 18a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h1" />
                    <path d="M7 15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2" />
                  </svg>
                </div>
                <h4 className="font-serif font-bold text-lg mb-2">
                  Connection
                </h4>
                <p>
                  We build relationships with our clients that go beyond the
                  barber chair.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-accent"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5l6.74-6.76z" />
                    <line x1="16" y1="8" x2="2" y2="22" />
                    <line x1="17.5" y1="15" x2="9" y2="15" />
                  </svg>
                </div>
                <h4 className="font-serif font-bold text-lg mb-2">
                  Craftsmanship
                </h4>
                <p>
                  Barbering is our craft, and we're committed to perfecting it
                  with every client.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
