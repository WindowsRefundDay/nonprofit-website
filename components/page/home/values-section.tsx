"use client"

import { motion } from "framer-motion"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { MagneticHover } from "@/components/ui/magnetic-hover"

const ValuesSection = () => {
  const values = [
    {
      title: "Compassion",
      description: "We approach every situation with empathy and understanding, recognizing the dignity and worth of every individual we serve.",
      icon: (
        <svg className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      )
    },
    {
      title: "Community",
      description: "We believe in the strength that comes from working together, building connections that create lasting positive impact.",
      icon: (
        <svg className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      )
    },
    {
      title: "Action",
      description: "We turn compassion into concrete action, implementing solutions that address real needs and create measurable change.",
      icon: (
        <svg className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ]

  return (
    <AnimatedSection className="section-y bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <ScrollReveal direction="up" distance={30}>
            <h2 className="text-heading-1 text-balance mb-6">Our Core Values</h2>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} delay={0.2}>
            <p className="text-body-large text-muted-foreground max-w-2xl mx-auto text-pretty">
              These principles guide everything we do and shape our approach to creating meaningful change.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <MagneticHover className="text-center space-y-6 group cursor-pointer">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors duration-300">
                  {value.icon}
                </div>
                <h3 className="text-heading-3 group-hover:text-primary transition-colors duration-300">{value.title}</h3>
                <p className="text-body text-muted-foreground text-pretty group-hover:text-foreground transition-colors duration-300">
                  {value.description}
                </p>
              </MagneticHover>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default ValuesSection;
