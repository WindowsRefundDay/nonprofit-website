"use client"

import { motion } from "framer-motion"
import { AnimatedText } from "@/components/ui/animated-text"
import { MagneticButton } from "@/components/ui/magnetic-hover"

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-background">
      <motion.div
        className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-12 pt-24"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >
        {/* Left Side - Animated Text */}
        <div className="space-y-8">
          {/* Main Headline */}
          <AnimatedText
            animation="fadeUp"
            delay={0.2}
            className="text-display text-balance"
          >
            Building stronger communities through compassion and action
          </AnimatedText>

          {/* Subtitle */}
          <AnimatedText
            animation="fadeUp"
            delay={0.4}
            className="text-body-large text-muted-foreground max-w-lg leading-relaxed"
          >
            We believe in the power of collective action to create lasting positive change.
            Join us in making a difference in the lives of those who need it most.
          </AnimatedText>

          {/* CTA Buttons */}
          <AnimatedText
            animation="fadeUp"
            delay={0.6}
            className="flex flex-col sm:flex-row gap-4"
          >
            <MagneticButton
              size="lg"
              magnetic={true}
              ripple={true}
            >
              Get Involved
            </MagneticButton>
            <MagneticButton
              size="lg"
              variant="outline"
              magnetic={true}
              ripple={true}
              className="opacity-0 hover:opacity-100 transition-opacity duration-300"
            >
              Learn Our Story
            </MagneticButton>
          </AnimatedText>
        </div>

        {/* Right Side - Hero Image */}
        <div className="relative">
          <AnimatedText
            animation="scaleIn"
            delay={0.3}
            className="relative"
          >
            <div className="relative w-full h-[400px] sm:h-[600px] rounded-3xl overflow-hidden shadow-lg">
              <img
                src="/diverse-community-volunteers-working-together.jpg"
                alt="Community volunteers working together"
                className="w-full h-full object-cover"
              />
            </div>
          </AnimatedText>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
