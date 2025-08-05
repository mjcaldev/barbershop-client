"use client"

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Calendar } from 'lucide-react';

const LocationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const openGoogleMaps = () => {
    window.open('https://maps.google.com/?q=123+Barber+Street+New+York+NY+10001', '_blank');
  };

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

  const businessHours = [
    { day: 'Monday', hours: '9:00 AM - 7:00 PM' },
    { day: 'Tuesday', hours: '9:00 AM - 7:00 PM' },
    { day: 'Wednesday', hours: '9:00 AM - 7:00 PM' },
    { day: 'Thursday', hours: '9:00 AM - 8:00 PM' },
    { day: 'Friday', hours: '9:00 AM - 8:00 PM' },
    { day: 'Saturday', hours: '8:00 AM - 6:00 PM' },
    { day: 'Sunday', hours: '10:00 AM - 4:00 PM' }
  ];

  return (
    <section id="location" className="section-padding bg-secondary/40" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <h2 className="heading-lg text-center mb-4">Find Us</h2>
            <Separator className="w-24 h-1 mx-auto bg-accent mb-6" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <motion.div 
              variants={itemVariants}
              className="lg:col-span-3 h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-lg"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.305935303!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sca!4v1619826381244!5m2!1sen!2sca" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                title="Google Maps Location"
                onClick={openGoogleMaps}
                className="cursor-pointer"
              />
            </motion.div>

            <motion.div 
              variants={containerVariants}
              className="lg:col-span-2 flex flex-col justify-center"
            >
              <motion.div variants={itemVariants} className="bg-white p-8 rounded-lg shadow-lg">
                <div className="flex items-start mb-6">
                  <MapPin className="h-6 w-6 text-accent mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-serif text-xl font-bold mb-2">Address</h3>
                    <p className="text-muted-foreground mb-1">123 Barber Street</p>
                    <p className="text-muted-foreground mb-1">New York, NY 10001</p>
                    <Button 
                      variant="link" 
                      className="p-0 h-auto text-accent hover:text-accent/80"
                      onClick={openGoogleMaps}
                    >
                      Open in Google Maps
                    </Button>
                  </div>
                </div>

                <div className="flex items-start mb-6">
                  <Clock className="h-6 w-6 text-accent mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-serif text-xl font-bold mb-2">Business Hours</h3>
                    <div className="grid grid-cols-2 gap-1">
                      {businessHours.map((item) => (
                        <div key={item.day} className="col-span-2 flex justify-between border-b border-gray-100 py-1 last:border-0">
                          <span className="font-medium">{item.day}</span>
                          <span className="text-muted-foreground">{item.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <Calendar className="h-6 w-6 text-accent mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-serif text-xl font-bold mb-2">Appointment</h3>
                    <p className="text-muted-foreground mb-4">Walk-ins welcome, but appointments are recommended for guaranteed service.</p>
                    <Button className="bg-accent hover:bg-accent/90 text-white w-full">
                      Book Appointment
                    </Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LocationSection;