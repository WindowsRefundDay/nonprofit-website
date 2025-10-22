"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

interface AnimatedTextProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
  animation?: "fadeUp" | "fadeIn" | "slideLeft" | "slideRight" | "typewriter" | "scaleIn"
  stagger?: boolean
  staggerDelay?: number
}

const animationVariants = {
  fadeUp: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  },
  slideLeft: {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 }
  },
  slideRight: {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 }
  },
  typewriter: {
    hidden: { width: 0 },
    visible: { width: "auto" }
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  }
}

export function AnimatedText({ 
  children, 
  className = "", 
  delay = 0, 
  duration = 0.6, 
  animation = "fadeUp",
  stagger = false,
  staggerDelay = 0.1
}: AnimatedTextProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const baseVariants = animationVariants[animation]

  if (stagger && Array.isArray(children)) {
    return (
      <div ref={ref} className={className}>
        {children.map((child, index) => (
          <motion.div
            key={index}
            variants={baseVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{
              duration,
              delay: delay + (index * staggerDelay),
              ease: [0.25, 0.1, 0.25, 1]
            }}
          >
            {child}
          </motion.div>
        ))}
      </div>
    )
  }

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

// Specialized typewriter component
export function TypewriterText({ 
  text, 
  className = "", 
  speed = 50,
  delay = 0 
}: { 
  text: string
  className?: string
  speed?: number
  delay?: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ delay }}
    >
      <motion.span
        initial={{ width: 0 }}
        animate={isInView ? { width: "auto" } : { width: 0 }}
        transition={{
          duration: text.length * (speed / 1000),
          delay: delay + 0.2,
          ease: "linear"
        }}
        style={{ overflow: "hidden", whiteSpace: "nowrap", display: "inline-block" }}
      >
        {text}
      </motion.span>
    </motion.div>
  )
}
