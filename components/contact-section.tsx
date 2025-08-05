"use client"

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

// Add Font Awesome to package.json
const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // This would typically send the form data to a server
    console.log(values);
    alert('Thank you for your message! We will get back to you soon.');
    form.reset();
  }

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

  const contactItems = [
    { 
      icon: "fa-phone", 
      label: "Phone", 
      value: "(212) 555-1234", 
      link: "tel:+12125551234",
      color: "text-blue-500" 
    },
    { 
      icon: "fa-envelope", 
      label: "Email", 
      value: "info@moderncuts.com", 
      link: "mailto:info@moderncuts.com",
      color: "text-red-500" 
    },
    { 
      icon: "fa-brands fa-google", 
      label: "Google", 
      value: "Google Business", 
      link: "https://business.google.com",
      color: "text-green-500" 
    },
    { 
      icon: "fa-brands fa-yelp", 
      label: "Yelp", 
      value: "Leave a Review", 
      link: "https://yelp.com",
      color: "text-red-600" 
    },
    { 
      icon: "fa-brands fa-instagram", 
      label: "Instagram", 
      value: "@moderncuts", 
      link: "https://instagram.com",
      color: "text-pink-600" 
    },
    { 
      icon: "fa-brands fa-facebook", 
      label: "Facebook", 
      value: "Modern Cuts Barber", 
      link: "https://facebook.com",
      color: "text-blue-600" 
    }
  ];

  return (
    <section id="contact" className="section-padding bg-white" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <h2 className="heading-lg text-center mb-4">Contact Us</h2>
            <Separator className="w-24 h-1 mx-auto bg-accent mb-6" />
            <p className="body-text text-center max-w-2xl mx-auto mb-12">
              Have questions or want to book an appointment? Reach out to us through any of these channels or send us a message directly.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div variants={itemVariants}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactItems.map((item, index) => (
                  <a 
                    key={index} 
                    href={item.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors duration-300"
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.color} bg-white mr-4 shadow-sm`}>
                      <i className={`${item.icon}`}></i>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">{item.label}</h3>
                      <p className="font-medium">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-8 p-6 bg-primary text-white rounded-lg">
                <h3 className="font-serif text-xl font-bold mb-4">Modern Cuts Barbershop</h3>
                <p className="mb-2">
                  <strong>Address:</strong> 123 Barber Street, New York, NY 10001
                </p>
                <p className="mb-2">
                  <strong>Email:</strong> info@moderncuts.com
                </p>
                <p>
                  <strong>Phone:</strong> (212) 555-1234
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="bg-white rounded-lg shadow-xl p-6 border border-gray-100">
                <h3 className="font-serif text-xl font-bold mb-6">Send Us a Message</h3>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="you@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="I'd like to schedule an appointment..."
                              className="min-h-[120px]"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-accent hover:bg-accent/90 text-white"
                    >
                      Send Message
                    </Button>
                  </form>
                </Form>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;