"use client"

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { StarIcon } from 'lucide-react';

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const testimonials = [
    {
      name: "Michael Johnson",
      text: "I've been coming to Modern Cuts for over a year now, and they never disappoint. The attention to detail is remarkable, and the atmosphere is always welcoming.",
      rating: 5,
      image: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "David Chen",
      text: "Finding a barber who truly understands what I want has been a challenge until I discovered Modern Cuts. Now I won't go anywhere else for my haircuts.",
      rating: 5,
      image: "https://images.pexels.com/photos/2406949/pexels-photo-2406949.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Robert Miller",
      text: "The straight razor shave experience here is exceptional. It's relaxing, thorough, and leaves my skin feeling amazing. Highly recommend trying it!",
      rating: 4,
      image: "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150"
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
    <section className="section-padding bg-white" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <h2 className="heading-lg text-center mb-4">What Our Clients Say</h2>
            <Separator className="w-24 h-1 mx-auto bg-accent mb-6" />
            <p className="body-text text-center max-w-2xl mx-auto mb-12">
              We're proud of the service we provide and the relationships we build with our clients.
              Here's what some of them have to say about their experience at Modern Cuts.
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="pt-6 px-6">
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon 
                          key={i} 
                          className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <p className="italic text-muted-foreground mb-6">"{testimonial.text}"</p>
                  </CardContent>
                  <CardFooter className="pt-2 pb-6 px-6 flex items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-medium">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">Loyal Client</p>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="text-center mt-12">
            <a 
              href="https://www.yelp.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-accent hover:text-accent/80 font-medium transition-colors"
            >
              Read more reviews on Yelp →
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;