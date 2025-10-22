"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
  animation?: "fadeUp" | "fadeIn" | "slideUp" | "scaleIn" | "stagger"
  staggerDelay?: number
  threshold?: number
  margin?: string
}

const animationVariants = {
  fadeUp: {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  },
  slideUp: {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 }
  },
  stagger: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }
}

export function AnimatedSection({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  animation = "fadeUp",
  staggerDelay = 0.1,
  threshold = 0.1,
  margin = "-100px"
}: AnimatedSectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { 
    once: true, 
    margin,
    amount: threshold
  })

  const baseVariants = animationVariants[animation]

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={baseVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1]
      }}
    >
      {children}
    </motion.div>
  )
}

// Stagger container for child elements
export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.1,
  delay = 0
}: {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: delay
          }
        }
      }}
    >
      {children}
    </motion.div>
  )
}

// Individual stagger item
export function StaggerItem({
  children,
  className = "",
  animation = "fadeUp"
}: {
  children: React.ReactNode
  className?: string
  animation?: "fadeUp" | "fadeIn" | "slideLeft" | "slideRight" | "scaleIn"
}) {
  const itemVariants = {
    fadeUp: { opacity: 0, y: 20 },
    fadeIn: { opacity: 0 },
    slideLeft: { opacity: 0, x: 30 },
    slideRight: { opacity: 0, x: -30 },
    scaleIn: { opacity: 0, scale: 0.9 }
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: itemVariants[animation],
        visible: {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          transition: {
            duration: 0.5,
            ease: [0.25, 0.1, 0.25, 1]
          }
        }
      }}
    >
      {children}
    </motion.div>
  )
}
