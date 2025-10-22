"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Button, buttonVariants } from "./button"
import { cn } from "@/lib/utils"

interface MagneticHoverProps {
  children: React.ReactNode
  className?: string
  strength?: number
  scale?: number
  disabled?: boolean
}

export function MagneticHover({
  children,
  className = "",
  strength = 0.3,
  scale = 1.05,
  disabled = false
}: MagneticHoverProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 300, damping: 30 })
  const springY = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(springY, [-100, 100], [15, -15])
  const rotateY = useTransform(springX, [-100, 100], [-15, 15])

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const distanceX = (event.clientX - centerX) * strength
    const distanceY = (event.clientY - centerY) * strength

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

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        x: springX,
        y: springY,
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
    >
      {children}
    </motion.div>
  )
}

// Magnetic button variant
export function MagneticButton({
  children,
  className = "",
  strength = 0.2,
  scale = 1.1,
  disabled = false,
  onClick,
  size,
  variant,
  asChild,
  magnetic = true,
  ripple = false,
  ...props
}: {
  children: React.ReactNode
  className?: string
  strength?: number
  scale?: number
  disabled?: boolean
  onClick?: () => void
  size?: "default" | "sm" | "lg" | "icon"
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  asChild?: boolean
  magnetic?: boolean
  ripple?: boolean
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 400, damping: 25 })
  const springY = useSpring(y, { stiffness: 400, damping: 25 })

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !magnetic || !ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const distanceX = (event.clientX - centerX) * strength
    const distanceY = (event.clientY - centerY) * strength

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

  if (!magnetic) {
    return (
      <Button
        className={cn(buttonVariants({ variant, size }), className)}
        onClick={onClick}
        disabled={disabled}
        asChild={asChild}
        {...props}
      >
        {children}
      </Button>
    )
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        x: springX,
        y: springY,
        scale: isHovered ? scale : 1
      }}
      whileTap={{ scale: 0.95 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 25
      }}
      className="inline-block"
    >
      <Button
        className={cn(buttonVariants({ variant, size }), className)}
        onClick={onClick}
        disabled={disabled}
        asChild={asChild}
        ripple={ripple}
        {...props}
      >
        {children}
      </Button>
    </motion.div>
  )
}
