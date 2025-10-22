"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useRef, useState } from "react"

interface TiltCardProps {
  children: React.ReactNode
  className?: string
  tiltStrength?: number
  scale?: number
  perspective?: number
  disabled?: boolean
  glare?: boolean
  glarePosition?: "top" | "bottom" | "left" | "right"
}

export function TiltCard({
  children,
  className = "",
  tiltStrength = 0.1,
  scale = 1.05,
  perspective = 1000,
  disabled = false,
  glare = false,
  glarePosition = "top"
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 300, damping: 30 })
  const springY = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(springY, [-100, 100], [tiltStrength * 15, -tiltStrength * 15])
  const rotateY = useTransform(springX, [-100, 100], [-tiltStrength * 15, tiltStrength * 15])

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const distanceX = (event.clientX - centerX) * tiltStrength
    const distanceY = (event.clientY - centerY) * tiltStrength

    x.set(distanceX)
    y.set(distanceY)
  }

  const handleMouseLeave = () => {
    if (disabled) return
    
    setIsHovered(false)
    x.set(0)
    y.set(0)
  }

  const handleMouseEnter = () => {
    if (disabled) return
    setIsHovered(true)
  }

  const getGlarePosition = () => {
    switch (glarePosition) {
      case "top":
        return { top: 0, left: 0, right: 0, height: "50%" }
      case "bottom":
        return { bottom: 0, left: 0, right: 0, height: "50%" }
      case "left":
        return { top: 0, left: 0, bottom: 0, width: "50%" }
      case "right":
        return { top: 0, right: 0, bottom: 0, width: "50%" }
      default:
        return { top: 0, left: 0, right: 0, height: "50%" }
    }
  }

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      style={{ perspective }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
    >
      <motion.div
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          scale: isHovered ? scale : 1,
          transformStyle: "preserve-3d"
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30
        }}
        className="relative w-full h-full"
      >
        {children}
        
        {glare && isHovered && (
          <motion.div
            className="absolute bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
            style={getGlarePosition()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </motion.div>
    </div>
  )
}

// 3D flip card variant
export function FlipCard({
  children,
  backContent,
  className = "",
  flipDuration = 0.6,
  disabled = false
}: {
  children: React.ReactNode
  backContent: React.ReactNode
  className?: string
  flipDuration?: number
  disabled?: boolean
}) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <motion.div
      className={`relative w-full h-full ${className}`}
      style={{ transformStyle: "preserve-3d" }}
      onMouseEnter={() => !disabled && setIsFlipped(true)}
      onMouseLeave={() => !disabled && setIsFlipped(false)}
    >
      {/* Front */}
      <motion.div
        className="absolute inset-0 w-full h-full backface-hidden"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: flipDuration, ease: "easeInOut" }}
      >
        {children}
      </motion.div>

      {/* Back */}
      <motion.div
        className="absolute inset-0 w-full h-full backface-hidden"
        style={{ rotateY: 180 }}
        animate={{ rotateY: isFlipped ? 360 : 180 }}
        transition={{ duration: flipDuration, ease: "easeInOut" }}
      >
        {backContent}
      </motion.div>
    </motion.div>
  )
}
