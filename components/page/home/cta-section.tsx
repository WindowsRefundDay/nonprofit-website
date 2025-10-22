"use client"

import { motion } from "framer-motion"
import { AnimatedSection } from "@/components/ui/animated-section"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { MagneticButton } from "@/components/ui/magnetic-hover"

const CtaSection = () => {
  return (
    <AnimatedSection className="section-y bg-secondary/10">
      <motion.div
        className="container text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-2xl mx-auto space-y-8">
          <ScrollReveal direction="up" distance={30}>
            <h2 className="text-heading-1 text-balance text-foreground">Ready to make a difference?</h2>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={30} delay={0.2}>
            <p className="text-body-large text-muted-foreground text-pretty">
              Your support helps us continue our mission of building stronger, more compassionate communities. Every
              contribution makes a real impact.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={30} delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <MagneticButton
                size="lg"
                magnetic={true}
                ripple={true}
              >
                Support Our Mission
              </MagneticButton>
              <MagneticButton
                size="lg"
                variant="outline"
                magnetic={true}
                ripple={true}
              >
                Learn More
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </motion.div>
    </AnimatedSection>
  );
};

export default CtaSection;
