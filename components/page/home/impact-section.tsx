"use client"

import { motion } from "framer-motion"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section"
import { ScrollReveal } from "@/components/ui/scroll-reveal"

const ImpactSection = () => {
  return (
    <AnimatedSection className="section-y bg-secondary/20">
      <motion.div
        className="container text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto space-y-8">
          <ScrollReveal direction="up" distance={40}>
            <blockquote className="text-heading-1 text-balance text-foreground">
              &ldquo;In the past year, we&rsquo;ve directly impacted over{" "}
              <AnimatedCounter
                end={5000}
                suffix="+"
                className="text-primary"
                duration={2.5}
                delay={0.5}
              />{" "}
              lives through our community programs, proving that
              together we can create meaningful change.&rdquo;
            </blockquote>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8" staggerDelay={0.2}>
            <StaggerItem animation="scaleIn">
              <div className="space-y-2 group">
                <div className="text-4xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  <AnimatedCounter
                    end={5000}
                    suffix="+"
                    duration={2}
                    delay={1}
                  />
                </div>
                <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">Lives Impacted</div>
              </div>
            </StaggerItem>

            <StaggerItem animation="scaleIn">
              <div className="space-y-2 group">
                <div className="text-4xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  <AnimatedCounter
                    end={50}
                    suffix="+"
                    duration={2}
                    delay={1.2}
                  />
                </div>
                <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">Community Partners</div>
              </div>
            </StaggerItem>

            <StaggerItem animation="scaleIn">
              <div className="space-y-2 group">
                <div className="text-4xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  <AnimatedCounter
                    end={2}
                    prefix="$"
                    suffix="M+"
                    duration={2}
                    delay={1.4}
                  />
                </div>
                <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">Funds Raised</div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </motion.div>
    </AnimatedSection>
  );
};

export default ImpactSection;
