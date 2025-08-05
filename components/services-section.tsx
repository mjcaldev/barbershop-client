"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const services = [
    {
      title: "Classic Haircut",
      description:
        "Precision cut with professional finish, includes hot towel and styling.",
      price: "$30",
      duration: "30 min",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 text-accent"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M20 7h-3m3 0v3m0-3l-3-3h-6.5L7 7H4a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1Z" />
        </svg>
      ),
    },
    {
      title: "Beard Trim & Shape",
      description:
        "Detail-focused beard trim and styling with straight razor line-up.",
      price: "$25",
      duration: "25 min",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 text-accent"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M8.5 3v3.5" />
          <path d="M15.5 3v3.5" />
          <path d="M15.5 19l-3-1.5-3 1.5" />
          <path d="M12.5 16v-8a2 2 0 0 0-2-2H8.5" />
          <path d="M16.5 14.5V12a2 2 0 0 0-2-2h" />
          <path d="M13.5 9h-3" />
        </svg>
      ),
    },
    {
      title: "Luxury Shave",
      description:
        "Traditional straight razor shave with hot towels and premium aftershave.",
      price: "$40",
      duration: "40 min",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 text-accent"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M2 6h4l3 3h12" />
          <path d="M11 15H8.5A1.5 1.5 0 0 1 7 13.5v-3A1.5 1.5 0 0 1 8.5 9H13" />
          <path d="M13 17.5a1.5 1.5 0 0 1 1.5-1.5h5.5l-4-6H13a1.5 1.5 0 0 0-1.5 1.5v3a1.5 1.5 0 0 0 1.5 1.5H17" />
          <path d="M22 10v10" />
        </svg>
      ),
    },
    {
      title: "Hair & Beard Combo",
      description:
        "Complete grooming experience with haircut and beard styling.",
      price: "$50",
      duration: "50 min",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 text-accent"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M17 20h4v-2a3 3 0 0 0-3-3h-2a3 3 0 0 0-2 .5" />
          <path d="M11 18v2" />
          <path d="M7 16.5a3 3 0 0 0-2-.5H3a3 3 0 0 0-3 3v2h8v-4z" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
    {
      title: "Kid's Cut",
      description:
        "Kid-friendly haircut in a fun environment for children under 12.",
      price: "$20",
      duration: "20 min",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 text-accent"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M9 18v3h3v-3" />
          <path d="M16 3l-4 4-4-4" />
          <path d="M12 7v11" />
          <path d="M19 16a7.5 7.5 0 0 0-17 0" />
        </svg>
      ),
    },
    {
      title: "Hot Towel Face Treatment",
      description:
        "Relaxing facial treatment with hot towels, essential oils and massage.",
      price: "$35",
      duration: "30 min",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 text-accent"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M8 10a1 1 0 0 1 1-1h.01a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z" />
          <path d="M14 10a1 1 0 0 1 1-1h.01a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H15a1 1 0 0 1-1-1z" />
        </svg>
      ),
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
  };

  return (
    <section id="services" className="py-16 bg-white" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className="flex justify-center mb-10"
          >
            <img
              src="/images/services.jpg"
              alt="services menu"
              className="max-w-full h-auto rounded-md shadow-md"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <h2 className="heading-lg text-center mb-4">Our Services</h2>
            <Separator className="w-24 h-1 mx-auto bg-accent mb-6" />
            <p className="body-text text-center max-w-2xl mx-auto mb-12">
              We offer a range of premium grooming services for men who
              appreciate quality and attention to detail. All services include a
              consultation to understand your preferences.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full transition-all duration-300 hover:shadow-lg">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <div>
                      <CardTitle className="font-serif text-xl">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-sm mt-1">
                        {service.duration}
                      </CardDescription>
                    </div>
                    <div className="bg-secondary rounded-full p-2">
                      {service.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center">
                    <p className="text-2xl font-bold text-primary">
                      {service.price}
                    </p>
                    <Button size="sm" variant="outline">
                      Book Now
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="text-center mt-12">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              View Full Service Menu
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
