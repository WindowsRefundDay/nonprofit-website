"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, useMotionValue } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MobileNav } from "@/components/ui/mobile-nav"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const { scrollY } = useScroll()
  const [isCompact, setIsCompact] = useState(false)

  // Mouse tracking system for lighting effects
  const headerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number>()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMouseInHeader, setIsMouseInHeader] = useState(false)
  const [mouseVelocity, setMouseVelocity] = useState({ x: 0, y: 0 })
  const lastMousePosition = useRef({ x: 0, y: 0 })
  const lastMouseTime = useRef(Date.now())
  const lastRenderTime = useRef(Date.now())
  const renderCount = useRef(0)

  useEffect(() => {
    // noop placeholder to keep consistent client hydration if needed later
  }, [])

  // Toggle compact pill vs expanded full-width via scroll threshold (bidirectional)
  useMotionValueEvent(scrollY, "change", (v) => {
    if (typeof window === "undefined") return
    // Keep header expanded on mobile/tablet for stability
    const threshold = 80
    const shouldCompact = v > threshold && !isMobile
    setIsCompact(shouldCompact)
  })

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  // Check if device is mobile/tablet for responsive behavior
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)
  
  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth
      setIsMobile(width < 768)
      setIsTablet(width >= 768 && width < 1400)
    }
    checkDevice()
    window.addEventListener('resize', checkDevice)
    return () => window.removeEventListener('resize', checkDevice)
  }, [])

  // Enhanced mouse tracking with velocity calculation
  const handleMouseMove = useCallback((event: MouseEvent) => {
    if (!headerRef.current) return

    const rect = headerRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    // Calculate velocity for more realistic lighting effects
    const now = Date.now()
    const deltaTime = now - lastMouseTime.current
    if (deltaTime > 0) {
      const deltaX = x - lastMousePosition.current.x
      const deltaY = y - lastMousePosition.current.y
      setMouseVelocity({
        x: deltaX / deltaTime,
        y: deltaY / deltaTime
      })
    }

    setMousePosition({ x, y })
    setIsMouseInHeader(x >= 0 && x <= rect.width && y >= 0 && y <= rect.height)

    lastMousePosition.current = { x, y }
    lastMouseTime.current = now
  }, [])

  const handleMouseEnter = useCallback(() => {
    setIsMouseInHeader(true)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setIsMouseInHeader(false)
    // Gradually reduce velocity when mouse leaves
    setMouseVelocity({ x: 0, y: 0 })
  }, [])

  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => document.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  // Progress (0 at top -> 1 when past threshold)
  const THRESHOLD = 80
  const progressRaw = useTransform(scrollY, [0, THRESHOLD], [0, 1], { clamp: true })
  const progress = useSpring(progressRaw, { stiffness: 160, damping: 26, mass: 0.35 })

  // Subtle fade of whole header with scroll
  const headerOpacity = useTransform(progress, [0, 1], [1, 0.98])

  // Spring animation for smoothness (simplified)
  const springOpacity = useSpring(headerOpacity, { stiffness: 100, damping: 30 })

  // Ambient lighting based on scroll progress and interaction
  const ambientIntensity = useTransform(progress, [0, 1], [0.4, 0.2])
  const ambientTemperature = useTransform(progress, [0, 1], [6500, 4000]) // Warmer when scrolled
  const ambientHue = useTransform(progress, [0, 1], [0, 30]) // Slight golden tint when scrolled

  // Mouse interaction affects ambient lighting
  const hoverMotionValue = useMotionValue(isHovered ? 1 : 0)
  const mouseMotionValue = useMotionValue(isMouseInHeader ? 1 : 0)

  // Update motion values when state changes
  useEffect(() => {
    hoverMotionValue.set(isHovered ? 1 : 0)
  }, [isHovered, hoverMotionValue])

  useEffect(() => {
    mouseMotionValue.set(isMouseInHeader ? 1 : 0)
  }, [isMouseInHeader, mouseMotionValue])

  const interactiveAmbientBoost = useTransform(
    [progress, hoverMotionValue, mouseMotionValue],
    ([scroll, hover, mouse]: number[]) => {
      const baseBoost = scroll * 0.1
      const hoverBoost = hover * 0.15
      const mouseBoost = mouse * 0.2
      return Math.min(0.3, baseBoost + hoverBoost + mouseBoost)
    }
  )

  // Advanced ambient lighting system
  const [ambientLight, setAmbientLight] = useState({
    intensity: 0.3,
    temperature: 6500, // Kelvin - warm to cool
    hue: 0, // Additional color tint
    saturation: 0.1
  })

  // Realistic point lighting system
  const [pointLights, setPointLights] = useState([
    {
      id: 'mouse-light',
      x: 0,
      y: 0,
      intensity: 0.6,
      radius: 150,
      color: [1, 0.95, 0.8], // Warm white
      falloff: 2.0, // Quadratic falloff
      shadow: true,
      bloom: true,
      temperature: 3000
    },
    {
      id: 'ambient-left',
      x: -100,
      y: 50,
      intensity: 0.2,
      radius: 200,
      color: [0.9, 0.95, 1.0], // Cool blue-white
      falloff: 1.5,
      shadow: false,
      bloom: false,
      temperature: 8000
    },
    {
      id: 'ambient-right',
      x: 100,
      y: 50,
      intensity: 0.2,
      radius: 200,
      color: [1.0, 0.9, 0.85], // Warm yellow-white
      falloff: 1.5,
      shadow: false,
      bloom: false,
      temperature: 4000
    }
  ])

  // Advanced lighting calculation utilities
  const calculateLightInfluence = useCallback((lightX: number, lightY: number, pixelX: number, pixelY: number, intensity: number, radius: number, falloff: number) => {
    const distance = Math.sqrt((pixelX - lightX) ** 2 + (pixelY - lightY) ** 2)
    const maxDistance = radius

    if (distance > maxDistance) return 0

    // Realistic inverse square law with smooth falloff
    const normalizedDistance = distance / maxDistance
    const falloffValue = Math.max(0, (1 - normalizedDistance) ** falloff)
    return intensity * falloffValue
  }, [])

  const temperatureToRGB = useCallback((temperature: number) => {
    // Blackbody radiation approximation for color temperature
    const temp = temperature / 100

    let r, g, b

    if (temp <= 66) {
      r = 255
      g = temp
      g = 99.4708025861 * Math.log(g) - 161.1195681661

      if (temp > 19) {
        b = temp - 10
        b = 138.5177312231 * Math.log(b) - 305.0447927307
      } else {
        b = 0
      }
    } else {
      r = temp - 60
      r = 329.698727446 * Math.pow(r, -0.1332047592)

      g = temp - 60
      g = 288.1221695283 * Math.pow(g, -0.0755148492)

      b = 255
    }

    return [
      Math.max(0, Math.min(255, r)) / 255,
      Math.max(0, Math.min(255, g)) / 255,
      Math.max(0, Math.min(255, b)) / 255
    ]
  }, [])

  const initializeLightingCanvas = useCallback(() => {
    try {
      if (!canvasRef.current || !headerRef.current) return

      const canvas = canvasRef.current
      const headerRect = headerRef.current.getBoundingClientRect()

      // Set canvas size to match header
      canvas.width = headerRect.width
      canvas.height = headerRect.height
      canvas.style.position = 'absolute'
      canvas.style.top = '0'
      canvas.style.left = '0'
      canvas.style.pointerEvents = 'none'
      canvas.style.zIndex = '5'

      const ctx = canvas.getContext('2d')
      if (!ctx) {
        console.warn('Canvas 2D context not available, lighting effects disabled')
        return
      }

      // Enable high-DPI rendering
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
      canvas.style.width = rect.width + 'px'
      canvas.style.height = rect.height + 'px'
    } catch (error) {
      console.error('Error initializing lighting canvas:', error)
    }
  }, [])

  const renderLighting = useCallback(() => {
    try {
      if (!canvasRef.current || !headerRef.current) return

      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      if (!ctx) return

    const headerRect = headerRef.current.getBoundingClientRect()

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width / (window.devicePixelRatio || 1), canvas.height / (window.devicePixelRatio || 1))

    // Calculate ambient light contribution
    const ambientRGB = temperatureToRGB(ambientLight.temperature)
    const ambientR = ambientLight.intensity * ambientRGB[0]
    const ambientG = ambientLight.intensity * ambientRGB[1]
    const ambientB = ambientLight.intensity * ambientRGB[2]

    // Adaptive quality based on header state and performance
    const isCompactMode = progress.get() > 0.5
    const lowQualityMode = renderCount.current > 100 || isCompactMode

    // Fill with ambient light base (lower opacity in compact mode)
    const ambientOpacity = isCompactMode ? 0.3 : 0.4
    ctx.fillStyle = `rgba(${Math.floor(ambientR * 255)}, ${Math.floor(ambientG * 255)}, ${Math.floor(ambientB * 255)}, ${ambientOpacity})`
    ctx.fillRect(0, 0, headerRect.width, headerRect.height)

    // Render point lights with advanced effects
    pointLights.forEach((light) => {
      if (light.intensity <= 0) return

      const lightRGB = temperatureToRGB(light.temperature)
      const adjustedColor = [
        light.color[0] * lightRGB[0],
        light.color[1] * lightRGB[1],
        light.color[2] * lightRGB[2]
      ]

      const imageData = ctx.createImageData(headerRect.width, headerRect.height)
      const data = imageData.data

      for (let y = 0; y < headerRect.height; y++) {
        for (let x = 0; x < headerRect.width; x++) {
          const pixelIndex = (y * headerRect.width + x) * 4

          const lightInfluence = calculateLightInfluence(
            light.x, light.y, x, y, light.intensity, light.radius, light.falloff
          )

          if (lightInfluence > 0) {
            // Base lighting with color mixing
            const baseR = adjustedColor[0] * lightInfluence * 255
            const baseG = adjustedColor[1] * lightInfluence * 255
            const baseB = adjustedColor[2] * lightInfluence * 255

            // Add light color contribution to existing ambient
            data[pixelIndex] = Math.min(255, data[pixelIndex] + baseR)
            data[pixelIndex + 1] = Math.min(255, data[pixelIndex + 1] + baseG)
            data[pixelIndex + 2] = Math.min(255, data[pixelIndex + 2] + baseB)
            data[pixelIndex + 3] = 255 // Full opacity
          }
        }
      }

      ctx.putImageData(imageData, 0, 0)

      // Bloom effect for bright lights
      if (light.bloom && light.intensity > 0.5) {
        const bloomLayers = [
          { size: light.radius * 0.8, opacity: light.intensity * 0.3 },
          { size: light.radius * 1.2, opacity: light.intensity * 0.15 },
          { size: light.radius * 1.6, opacity: light.intensity * 0.08 }
        ]

        bloomLayers.forEach(({ size, opacity }) => {
          const gradient = ctx.createRadialGradient(light.x, light.y, 0, light.x, light.y, size)
          const bloomColor = `rgba(${Math.floor(adjustedColor[0] * 255)}, ${Math.floor(adjustedColor[1] * 255)}, ${Math.floor(adjustedColor[2] * 255)}, ${opacity})`
          gradient.addColorStop(0, bloomColor)
          gradient.addColorStop(0.7, bloomColor.replace(/[\d.]+\)$/g, '0.3)'))
          gradient.addColorStop(1, 'rgba(255, 200, 100, 0)')

          ctx.fillStyle = gradient
          ctx.fillRect(light.x - size, light.y - size, size * 2, size * 2)
        })
      }
    })

    // Ambient occlusion effect
    const aoImageData = ctx.createImageData(headerRect.width, headerRect.height)
    const aoData = aoImageData.data

    for (let y = 0; y < headerRect.height; y++) {
      for (let x = 0; x < headerRect.width; x++) {
        const pixelIndex = (y * headerRect.width + x) * 4

        // Simple ambient occlusion based on distance from edges and content
        const edgeDistance = Math.min(x, y, headerRect.width - x, headerRect.height - y)
        const aoStrength = Math.max(0, 1 - edgeDistance / 30) * 0.15

        // Apply ambient occlusion
        aoData[pixelIndex] = Math.max(0, aoData[pixelIndex] - aoStrength * 40)
        aoData[pixelIndex + 1] = Math.max(0, aoData[pixelIndex + 1] - aoStrength * 40)
        aoData[pixelIndex + 2] = Math.max(0, aoData[pixelIndex + 2] - aoStrength * 40)
        aoData[pixelIndex + 3] = 255
      }
    }

    ctx.globalCompositeOperation = 'multiply'
    ctx.putImageData(aoImageData, 0, 0)
    ctx.globalCompositeOperation = 'source-over'

    // Subtle vignette effect for depth
    const vignetteGradient = ctx.createRadialGradient(
      headerRect.width / 2, headerRect.height / 2, 0,
      headerRect.width / 2, headerRect.height / 2, Math.max(headerRect.width, headerRect.height) / 2
    )
    vignetteGradient.addColorStop(0, 'rgba(0, 0, 0, 0)')
    vignetteGradient.addColorStop(0.8, 'rgba(0, 0, 0, 0.05)')
    vignetteGradient.addColorStop(1, 'rgba(0, 0, 0, 0.15)')

    ctx.fillStyle = vignetteGradient
    ctx.fillRect(0, 0, headerRect.width, headerRect.height)

    } catch (error) {
      console.error('Error rendering lighting:', error)
    }
  }, [pointLights, ambientLight, calculateLightInfluence, temperatureToRGB, progress])

  // Performance-optimized animation loop with error handling
  useEffect(() => {
    let isActive = true

    const animate = () => {
      try {
        if (!isActive) return

        const now = Date.now()
        renderCount.current++

        // Adaptive frame rate based on mouse activity and performance
        const timeSinceLastRender = now - lastRenderTime.current
        const mouseSpeed = Math.sqrt(mouseVelocity.x ** 2 + mouseVelocity.y ** 2)

        // Dynamic frame rate: higher when mouse is moving, lower when static
        const targetFPS = isMouseInHeader && mouseSpeed > 0.1 ? 60 : 30
        const targetFrameTime = 1000 / targetFPS

        if (timeSinceLastRender >= targetFrameTime) {
          renderLighting()
          lastRenderTime.current = now
        }

        if (isActive) {
          animationFrameRef.current = requestAnimationFrame(animate)
        }
      } catch (error) {
        console.error('Error in lighting animation loop:', error)
        if (isActive) {
          animationFrameRef.current = requestAnimationFrame(animate)
        }
      }
    }

    try {
      initializeLightingCanvas()
      animate()
    } catch (error) {
      console.error('Error starting lighting system:', error)
    }

    return () => {
      isActive = false
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [initializeLightingCanvas, renderLighting, mouseVelocity, isMouseInHeader])

  // Handle window resize for canvas
  useEffect(() => {
    const handleResize = () => {
      initializeLightingCanvas()
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [initializeLightingCanvas])

  // Update ambient lighting based on scroll and interaction
  useEffect(() => {
    const unsubscribeIntensity = ambientIntensity.on("change", (v) => {
      setAmbientLight(prev => ({ ...prev, intensity: v + (interactiveAmbientBoost.get() || 0) }))
    })
    const unsubscribeTemperature = ambientTemperature.on("change", (v) => {
      setAmbientLight(prev => ({ ...prev, temperature: v }))
    })
    const unsubscribeHue = ambientHue.on("change", (v) => {
      setAmbientLight(prev => ({ ...prev, hue: v }))
    })

    return () => {
      unsubscribeIntensity()
      unsubscribeTemperature()
      unsubscribeHue()
    }
  }, [ambientIntensity, ambientTemperature, ambientHue, interactiveAmbientBoost])

  // Update point lights based on mouse position and interactions
  useEffect(() => {
    setPointLights(prevLights =>
      prevLights.map(light => {
        if (light.id === 'mouse-light') {
          return {
            ...light,
            x: mousePosition.x,
            y: mousePosition.y,
            intensity: isMouseInHeader ? 0.8 : (isHovered ? 0.6 : 0.4),
            temperature: 3000 + (Math.abs(mouseVelocity.x) + Math.abs(mouseVelocity.y)) * 100
          }
        }

        if (light.id === 'ambient-left') {
          return {
            ...light,
            intensity: 0.2 + (progress.get() * 0.1) + (isHovered ? 0.05 : 0)
          }
        }

        if (light.id === 'ambient-right') {
          return {
            ...light,
            intensity: 0.2 + (progress.get() * 0.1) + (isHovered ? 0.05 : 0)
          }
        }

        return light
      })
    )
  }, [mousePosition, isMouseInHeader, isHovered, progress, mouseVelocity])

  // Lighting-responsive motion values for smooth integration
  const lightingOpacity = useTransform(
    [ambientIntensity, interactiveAmbientBoost],
    ([ambient, boost]: number[]) => Math.min(1, (ambient + boost) * 2)
  )

  const lightingBlur = useTransform(
    [hoverMotionValue, mouseMotionValue],
    ([hover, mouse]: number[]) => Math.max(0, (hover + mouse) * 2)
  )


  // Variants for the outer header container (pill <-> full)
  const headerVariants = {
    expanded: {
      top: 0,
      left: "50%",
      x: "-50%",
      width: "100vw",
      height: "5rem",
      borderRadius: 0,
      clipPath: "inset(0% 0% 0% 0% round 0px)",
      boxShadow: "0 8px 28px rgba(0,0,0,.08), 0 2px 12px rgba(0,0,0,.06)",
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
    compact: {
      top: 16,
      left: "50%",
      x: "-50%",
      width: "min(1200px, 90vw)",
      height: "3.5rem",
      borderRadius: 28,
      clipPath: "inset(0% 0% 0% 0% round 28px)",
      boxShadow:
        "0 24px 60px rgba(0,0,0,.22), 0 10px 28px rgba(0,0,0,.14), inset 0 1px 0 rgba(255,255,255,.5)",
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  } as const

  // Variants for the glass background layer
  const glassVariants = {
    expanded: {
      backgroundColor: "rgba(255,255,255,0.70)",
      backdropFilter: "blur(6px) saturate(140%)",
      WebkitBackdropFilter: "blur(6px) saturate(140%)",
      border: "1px solid rgba(255,255,255,0.35)",
      boxShadow: "0 1px 0 rgba(255,255,255,.5) inset, 0 8px 24px rgba(0,0,0,.06)",
      transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
    },
    compact: {
      backgroundColor: "rgba(255,255,255,0.80)",
      backdropFilter: `blur(${20 + (isHovered ? 5 : 0)}px) saturate(180%)`,
      WebkitBackdropFilter: `blur(${20 + (isHovered ? 5 : 0)}px) saturate(180%)`,
      border: "1px solid rgba(255,255,255,0.28)",
      boxShadow:
        "0 10px 36px rgba(0,0,0,.16), 0 3px 18px rgba(0,0,0,.10), inset 0 1px 0 rgba(255,255,255,.45)",
      transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  } as const

  // Decorative gradient/shine overlay
  const overlayVariants = {
    expanded: {
      opacity: 0.6,
      background:
        "radial-gradient(1200px 300px at 50% 0%, rgba(255,255,255,.35), transparent 60%), linear-gradient(180deg, rgba(255,255,255,.12), rgba(255,255,255,0))",
      transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
    },
    compact: {
      opacity: 1,
      background:
        "radial-gradient(800px 240px at 50% -10%, rgba(255,255,255,.45), transparent 60%), linear-gradient(135deg, rgba(255,255,255,.10), rgba(255,255,255,.06))",
      transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  } as const

  return (
    <>
      <motion.header
        ref={headerRef}
        className="fixed z-50 header-animated drop-shadow-xl"
        variants={headerVariants}
        animate={isCompact && !isMobile ? "compact" : "expanded"}
        style={{ opacity: springOpacity }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Advanced Lighting Canvas Overlay */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 pointer-events-none"
          style={{
            mixBlendMode: 'multiply',
            opacity: lightingOpacity.get(),
            filter: `blur(${lightingBlur.get()}px)`,
            transition: 'opacity 0.3s ease-out, filter 0.3s ease-out'
          }}
        />

        {/* Glass morphism background with Apple HIG styling */}
        <motion.div 
          className="relative w-full h-full overflow-hidden"
          variants={glassVariants}
        >
          {/* Subtle gradient overlay for depth */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            variants={overlayVariants}
          />
          
          {/* Content container */}
          <motion.div 
            className="relative z-10 flex items-center justify-between"
            style={{
              height: useTransform(progress, [0, 1], ["5rem", "3.5rem"]),
              paddingLeft: useTransform(progress, [0, 1], ["2rem", "2rem"]),
              paddingRight: useTransform(progress, [0, 1], ["2rem", "2rem"]),
              paddingTop: useTransform(progress, [0, 1], ["1.25rem", "0.75rem"]),
              paddingBottom: useTransform(progress, [0, 1], ["1.25rem", "0.75rem"]),
            }}
          >
            {/* Logo with enhanced animations */}
            <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <motion.div 
                className="w-10 h-10 rounded-xl flex items-center justify-center relative overflow-hidden"
                style={{
                  backgroundColor: useTransform(progress, [0, 1], ["rgba(0,0,0,0.1)", "rgba(0,0,0,0.9)"]),
                  scale: useTransform(progress, [0, 1], [1, 0.95]),
                }}
                transition={{
                  duration: 0.5,
                  ease: [0.23, 1, 0.32, 1]
                }}
                whileHover={{ 
                  scale: 1.05,
                  rotate: 5,
                }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Subtle shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{
                    x: isHovered ? "100%" : "-100%",
                  }}
                  transition={{
                    duration: 0.8,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                />
                <motion.span 
                  className="font-bold text-sm relative z-10"
                  style={{
                    color: useTransform(progress, [0, 1], ["black", "white"]),
                    scale: useTransform(progress, [0, 1], [1, 0.95]),
                  }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                >
                  NP
                </motion.span>
              </motion.div>
              
              <motion.span 
                className="font-semibold text-base sm:text-lg hidden sm:block"
                style={{
                  color: useTransform(progress, [0, 1], ["black", "rgba(0,0,0,0.8)"]),
                  opacity: useTransform(progress, [0, 1], [1, 0.9]),
                  scale: useTransform(progress, [0, 1], [1, 0.98]),
                }}
                transition={{ 
                  duration: 0.5,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >
                What Even Is This Called
              </motion.span>
            </Link>

            {/* Desktop Navigation with enhanced hover effects - Centered */}
            <motion.nav 
              className="hidden md:flex items-center absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
              style={{
                // use numeric px values to avoid layout shift on some browsers
                columnGap: useTransform(progress, [0, 1], [40, 24]),
                scale: useTransform(progress, [0, 1], [1, 0.95]),
              }}
            >
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/events", label: "Events" },
                { href: "/support", label: "Support" },
                { href: "/contact", label: "Contact" },
              ].map((item, index) => (
                <motion.div
                  key={item.href}
                  style={{ 
                    scale: useTransform(progress, [0, 1], [1, 0.92]),
                  }}
                >
                  <Link 
                    href={item.href} 
                    className="relative text-sm lg:text-base font-medium px-4 py-2 rounded-lg transition-all duration-300 group"
                  >
                    <motion.span
                      className="relative z-10"
                      style={{
                        color: useTransform(progress, [0, 1], ["rgba(0,0,0,0.8)", "rgba(0,0,0,0.7)"]),
                      }}
                      whileHover={{
                        color: "black",
                      }}
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                      {item.label}
                    </motion.span>
                    
                    {/* Hover background */}
                    <motion.div
                      className="absolute inset-0 bg-black/5 rounded-lg"
                      initial={{ opacity: 0 }}
                      whileHover={{ 
                        opacity: 1,
                        backgroundColor: "rgba(0, 0, 0, 0.08)"
                      }}
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    />
                  </Link>
                </motion.div>
              ))}
            </motion.nav>

            {/* CTA and Mobile Menu with enhanced animations */}
            <motion.div 
              className="flex items-center gap-3"
              style={{
                scale: useTransform(progress, [0, 1], [1, 0.98]),
              }}
            >
              <motion.div
                style={{
                  scale: useTransform(progress, [0, 1], [1, 0.98]),
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  asChild 
                  className="hidden sm:inline-flex rounded-full px-4 sm:px-6 py-2 sm:py-3 text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Link href="/support">Donate Now</Link>
                </Button>
              </motion.div>

              {/* Mobile menu button with enhanced styling */}
              <motion.button
                onClick={toggleMobileMenu}
                className="md:hidden p-2 rounded-lg hover:bg-black/5 transition-all duration-300"
                aria-label="Toggle menu"
                style={{
                  scale: useTransform(progress, [0, 1], [1, 0.98]),
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.svg 
                  className="w-6 h-6" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  style={{
                    color: useTransform(progress, [0, 1], ["black", "rgba(0,0,0,0.7)"]),
                  }}
                  transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </motion.svg>
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.header>

      {/* Mobile Navigation */}
      <MobileNav isOpen={isMobileMenuOpen} onToggle={toggleMobileMenu} />
    </>
  )
}