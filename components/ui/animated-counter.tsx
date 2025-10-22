"use client"

import { motion, useInView } from "framer-motion"
import { useEffect, useState, useRef } from "react"

interface AnimatedCounterProps {
  end: number
  start?: number
  duration?: number
  delay?: number
  className?: string
  prefix?: string
  suffix?: string
  decimals?: number
  ease?: "linear" | "easeOut" | "easeInOut" | "circOut"
}

const easeFunctions = {
  linear: (t: number) => t,
  easeOut: (t: number) => 1 - Math.pow(1 - t, 3),
  easeInOut: (t: number) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  circOut: (t: number) => Math.sqrt(1 - Math.pow(t - 1, 2))
}

export function AnimatedCounter({
  end,
  start = 0,
  duration = 2,
  delay = 0,
  className = "",
  prefix = "",
  suffix = "",
  decimals = 0,
  ease = "easeOut"
}: AnimatedCounterProps) {
  const [count, setCount] = useState(start)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  useEffect(() => {
    if (!isInView) return

    const startTime = Date.now()
    const difference = end - start
    const easeFunc = easeFunctions[ease]

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / (duration * 1000), 1)
      const easedProgress = easeFunc(progress)
      const currentCount = start + (difference * easedProgress)
      
      setCount(currentCount)

      if (progress >= 1) {
        clearInterval(timer)
        setCount(end)
      }
    }, 16) // ~60fps

    return () => clearInterval(timer)
  }, [isInView, start, end, duration, ease])

  const formatNumber = (num: number) => {
    return num.toFixed(decimals)
  }

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.25, 0.1, 0.25, 1]
      }}
    >
      {prefix}{formatNumber(count)}{suffix}
    </motion.span>
  )
}

// Progress bar component
export function AnimatedProgressBar({
  percentage,
  duration = 1.5,
  delay = 0,
  className = "",
  barClassName = "",
  showPercentage = true
}: {
  percentage: number
  duration?: number
  delay?: number
  className?: string
  barClassName?: string
  showPercentage?: boolean
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <div ref={ref} className={`w-full ${className}`}>
      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
        <motion.div
          className={`h-full bg-primary rounded-full ${barClassName}`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{
            duration,
            delay,
            ease: [0.25, 0.1, 0.25, 1]
          }}
        />
      </div>
      {showPercentage && (
        <motion.div
          className="text-sm text-muted-foreground mt-2 text-right"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: delay + duration * 0.5 }}
        >
          {percentage}%
        </motion.div>
      )}
    </div>
  )
}
