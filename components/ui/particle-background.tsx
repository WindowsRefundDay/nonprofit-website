"use client"

import { motion, useAnimation } from "framer-motion"
import { useEffect, useRef, useState } from "react"

interface Particle {
  id: number
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
}

interface ParticleBackgroundProps {
  className?: string
  particleCount?: number
  particleSize?: { min: number; max: number }
  speed?: { min: number; max: number }
  opacity?: { min: number; max: number }
  color?: string
  connectDistance?: number
  showConnections?: boolean
}

export function ParticleBackground({
  className = "",
  particleCount = 50,
  particleSize = { min: 1, max: 3 },
  speed = { min: 0.5, max: 2 },
  opacity = { min: 0.1, max: 0.6 },
  color = "currentColor",
  connectDistance = 100,
  showConnections = true
}: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const [particles, setParticles] = useState<Particle[]>([])
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const controls = useAnimation()

  // Initialize particles
  useEffect(() => {
    const initParticles = () => {
      const newParticles: Particle[] = []
      
      for (let i = 0; i < particleCount; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * (dimensions.width || window.innerWidth),
          y: Math.random() * (dimensions.height || window.innerHeight),
          size: Math.random() * (particleSize.max - particleSize.min) + particleSize.min,
          speedX: (Math.random() - 0.5) * (speed.max - speed.min) + speed.min,
          speedY: (Math.random() - 0.5) * (speed.max - speed.min) + speed.min,
          opacity: Math.random() * (opacity.max - opacity.min) + opacity.min
        })
      }
      
      setParticles(newParticles)
    }

    if (dimensions.width && dimensions.height) {
      initParticles()
    }
  }, [particleCount, particleSize, speed, opacity, dimensions])

  // Update dimensions on resize
  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  // Animation loop
  useEffect(() => {
    const animate = () => {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext('2d')
      if (!ctx) return

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      setParticles(prevParticles => {
        const updatedParticles = prevParticles.map(particle => {
          let newX = particle.x + particle.speedX
          let newY = particle.y + particle.speedY

          // Bounce off edges
          if (newX < 0 || newX > canvas.width) {
            particle.speedX *= -1
            newX = particle.x
          }
          if (newY < 0 || newY > canvas.height) {
            particle.speedY *= -1
            newY = particle.y
          }

          return {
            ...particle,
            x: newX,
            y: newY
          }
        })

        // Draw particles
        updatedParticles.forEach(particle => {
          ctx.beginPath()
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
          ctx.fillStyle = color
          ctx.globalAlpha = particle.opacity
          ctx.fill()
        })

        // Draw connections
        if (showConnections) {
          updatedParticles.forEach((particle, i) => {
            updatedParticles.slice(i + 1).forEach(otherParticle => {
              const distance = Math.sqrt(
                Math.pow(particle.x - otherParticle.x, 2) + 
                Math.pow(particle.y - otherParticle.y, 2)
              )

              if (distance < connectDistance) {
                const opacity = (1 - distance / connectDistance) * 0.2
                ctx.beginPath()
                ctx.moveTo(particle.x, particle.y)
                ctx.lineTo(otherParticle.x, otherParticle.y)
                ctx.strokeStyle = color
                ctx.globalAlpha = opacity
                ctx.lineWidth = 1
                ctx.stroke()
              }
            })
          })
        }

        return updatedParticles
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    if (particles.length > 0) {
      animate()
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [particles.length, color, connectDistance, showConnections])

  return (
    <motion.div
      className={`absolute inset-0 overflow-hidden ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        className="absolute inset-0 w-full h-full"
        style={{ background: 'transparent' }}
      />
    </motion.div>
  )
}

// Floating elements variant
export function FloatingElements({
  children,
  className = "",
  count = 6,
  speed = 1,
  amplitude = 20
}: {
  children: React.ReactNode
  className?: string
  count?: number
  speed?: number
  amplitude?: number
}) {
  return (
    <div className={`relative ${className}`}>
      {children}
      
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-primary/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -amplitude, 0],
            x: [0, amplitude * 0.5, 0],
            opacity: [0.2, 0.8, 0.2]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  )
}
