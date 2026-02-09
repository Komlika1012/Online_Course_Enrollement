"use client"

import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  color: string
  opacity: number
  pulse: number
  pulseDirection: number
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number } | null>(null)
  const { theme } = useTheme()
  const isDark = theme !== "light"
  const particleCount = 100
  const maxDistance = 150
  const mouseRadius = 100
  const animationRef = useRef<number | null>(null)

  // Create a particle
  const createParticle = (canvas: HTMLCanvasElement): Particle => {
    const baseColor = isDark ? "180, 140, 255" : "124, 58, 237" // Purple in RGB
    const opacity = Math.random() * 0.5 + 0.1
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 3 + 0.5,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      color: `rgba(${baseColor}, ${opacity})`,
      opacity,
      pulse: 0,
      pulseDirection: Math.random() > 0.5 ? 1 : -1,
    }
  }

  // Initialize particles
  const initParticles = (canvas: HTMLCanvasElement) => {
    particlesRef.current = []
    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push(createParticle(canvas))
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight

      // Reinitialize particles when canvas size changes
      initParticles(canvas)
    }

    // Handle mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    // Handle mouse leave
    const handleMouseLeave = () => {
      setMousePosition(null)
    }

    // Animation function
    const animate = () => {
      if (!canvas || !ctx) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i]

        // Update position
        p.x += p.speedX
        p.y += p.speedY

        // Bounce off edges
        if (p.x < 0 || p.x > canvas.width) {
          p.speedX *= -1
        }
        if (p.y < 0 || p.y > canvas.height) {
          p.speedY *= -1
        }

        // Pulse effect
        p.pulse += 0.01 * p.pulseDirection
        if (p.pulse > 0.5 || p.pulse < 0) {
          p.pulseDirection *= -1
        }

        // Mouse interaction
        if (mousePosition) {
          const dx = mousePosition.x - p.x
          const dy = mousePosition.y - p.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < mouseRadius) {
            const force = (mouseRadius - distance) / mouseRadius
            p.x -= dx * force * 0.03
            p.y -= dy * force * 0.03
          }
        }

        // Draw particle
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size + p.pulse, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()

        // Draw connections
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const p2 = particlesRef.current[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(${isDark ? "180, 140, 255" : "124, 58, 237"}, ${
              (1 - distance / maxDistance) * 0.2
            })`
            ctx.lineWidth = 0.5
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    // Set up event listeners and start animation
    window.addEventListener("resize", handleResize)
    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseleave", handleMouseLeave)

    handleResize()
    animationRef.current = requestAnimationFrame(animate)

    // Clean up
    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isDark]) // Only re-run if theme changes

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full z-0 opacity-50"
      style={{ pointerEvents: "none" }}
    />
  )
}
