"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  hoverScale?: number
  hoverRotate?: number
  hoverElevation?: number
  glowOnHover?: boolean
  tiltOnHover?: boolean
  magnetic?: boolean
  delay?: number
  duration?: number
  animation?: "fadeUp" | "fadeIn" | "scaleIn" | "slideUp" | "slideLeft" | "slideRight"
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
  scaleIn: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 }
  },
  slideUp: {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  },
  slideLeft: {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0 }
  },
  slideRight: {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 }
  }
}

export function AnimatedCard({
  children,
  className = "",
  hoverScale = 1.02,
  hoverRotate = 0,
  hoverElevation = 8,
  glowOnHover = false,
  tiltOnHover = false,
  magnetic = false,
  delay = 0,
  duration = 0.5,
  animation = "fadeUp"
}: AnimatedCardProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [isHovered, setIsHovered] = useState(false)

  const baseVariants = animationVariants[animation]

  return (
    <motion.div
      ref={ref}
      className={cn(
        "relative transition-all duration-300",
        glowOnHover && isHovered && "shadow-2xl shadow-primary/20",
        className
      )}
      variants={baseVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{
        scale: hoverScale,
        rotate: hoverRotate,
        y: -hoverElevation / 2,
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 20
        }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      style={{
        transformStyle: tiltOnHover ? "preserve-3d" : "flat"
      }}
    >
      {children}
      
      {glowOnHover && isHovered && (
        <motion.div
          className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.div>
  )
}

// Card with ripple effect
export function RippleCard({
  children,
  className = "",
  rippleColor = "primary",
  ...props
}: AnimatedCardProps & { rippleColor?: string }) {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([])

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    const newRipple = {
      id: Date.now(),
      x,
      y
    }

    setRipples(prev => [...prev, newRipple])

    // Remove ripple after animation
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id))
    }, 600)
  }

  return (
    <AnimatedCard
      {...props}
      className={cn("relative overflow-hidden cursor-pointer", className)}
      onClick={handleClick}
    >
      {children}
      
      {ripples.map(ripple => (
        <motion.div
          key={ripple.id}
          className={`absolute rounded-full bg-${rippleColor}/30 pointer-events-none`}
          style={{
            left: ripple.x,
            top: ripple.y,
            transform: "translate(-50%, -50%)"
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
    </AnimatedCard>
  )
}

// Card with gradient border animation
export function GradientBorderCard({
  children,
  className = "",
  gradientColors = ["#3b82f6", "#8b5cf6", "#ec4899"],
  ...props
}: AnimatedCardProps & { gradientColors?: string[] }) {
  return (
    <div className="relative p-[2px] rounded-lg bg-gradient-to-r from-primary via-secondary to-primary animate-gradient-x">
      <AnimatedCard
        {...props}
        className={cn("bg-background rounded-lg", className)}
      >
        {children}
      </AnimatedCard>
    </div>
  )
}

// Card with floating animation
export function FloatingCard({
  children,
  className = "",
  floatIntensity = 10,
  floatDuration = 3,
  ...props
}: AnimatedCardProps & { 
  floatIntensity?: number
  floatDuration?: number 
}) {
  return (
    <motion.div
      animate={{
        y: [0, -floatIntensity, 0],
        rotate: [0, 1, 0, -1, 0]
      }}
      transition={{
        duration: floatDuration,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <AnimatedCard {...props} className={className}>
        {children}
      </AnimatedCard>
    </motion.div>
  )
}
