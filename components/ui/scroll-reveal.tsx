"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  direction?: "up" | "down" | "left" | "right" | "fade" | "scale"
  distance?: number
  duration?: number
  delay?: number
  threshold?: number
  once?: boolean
}

export function ScrollReveal({
  children,
  className = "",
  direction = "up",
  distance = 30,
  duration = 0.6,
  delay = 0,
  threshold = 0.1,
  once = true
}: ScrollRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { 
    once, 
    margin: "-100px",
    amount: threshold
  })

  const getInitialPosition = () => {
    switch (direction) {
      case "up":
        return { y: distance, opacity: 0 }
      case "down":
        return { y: -distance, opacity: 0 }
      case "left":
        return { x: distance, opacity: 0 }
      case "right":
        return { x: -distance, opacity: 0 }
      case "scale":
        return { scale: 0.8, opacity: 0 }
      case "fade":
      default:
        return { opacity: 0 }
    }
  }

  const getAnimatePosition = () => {
    switch (direction) {
      case "up":
      case "down":
        return { y: 0, opacity: 1 }
      case "left":
      case "right":
        return { x: 0, opacity: 1 }
      case "scale":
        return { scale: 1, opacity: 1 }
      case "fade":
      default:
        return { opacity: 1 }
    }
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={getInitialPosition()}
      animate={isInView ? getAnimatePosition() : getInitialPosition()}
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

// Parallax scroll effect
export function ParallaxScroll({
  children,
  className = "",
  speed = 0.5,
  direction = "up"
}: {
  children: React.ReactNode
  className?: string
  speed?: number
  direction?: "up" | "down" | "left" | "right"
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const getTransform = () => {
    switch (direction) {
      case "up":
        return useTransform(scrollYProgress, [0, 1], [50, -50])
      case "down":
        return useTransform(scrollYProgress, [0, 1], [-50, 50])
      case "left":
        return useTransform(scrollYProgress, [0, 1], [50, -50])
      case "right":
        return useTransform(scrollYProgress, [0, 1], [-50, 50])
      default:
        return useTransform(scrollYProgress, [0, 1], [0, 0])
    }
  }

  const y = direction === "up" || direction === "down" ? getTransform() : 0
  const x = direction === "left" || direction === "right" ? getTransform() : 0

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        y: y ? y * speed : 0,
        x: x ? x * speed : 0
      }}
    >
      {children}
    </motion.div>
  )
}

// Reveal on scroll with custom trigger
export function RevealOnScroll({
  children,
  className = "",
  triggerOnce = true,
  threshold = 0.2,
  rootMargin = "0px 0px -100px 0px"
}: {
  children: React.ReactNode
  className?: string
  triggerOnce?: boolean
  threshold?: number
  rootMargin?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: triggerOnce,
    margin: rootMargin,
    amount: threshold
  })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1]
      }}
    >
      {children}
    </motion.div>
  )
}
