"use client"

import { useEffect, useRef } from "react"

export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const dots: Array<{ x: number; y: number; baseOpacity: number }> = []
    const gridSize = 40
    const dotRadius = 1.5

    // Create grid of dots
    for (let x = 0; x < canvas.width; x += gridSize) {
      for (let y = 0; y < canvas.height; y += gridSize) {
        dots.push({
          x: x + gridSize / 2,
          y: y + gridSize / 2,
          baseOpacity: 0.1,
        })
      }
    }

    let mouseX = 0
    let mouseY = 0

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener("mousemove", handleMouseMove)

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      dots.forEach((dot) => {
        const distance = Math.sqrt(Math.pow(mouseX - dot.x, 2) + Math.pow(mouseY - dot.y, 2))

        const maxDistance = 150
        let opacity = dot.baseOpacity
        let color = "148, 163, 184" // slate-400

        if (distance < maxDistance) {
          const influence = 1 - distance / maxDistance
          opacity = dot.baseOpacity + influence * 0.8

          // Interpolate to emerald color based on proximity
          const emeraldInfluence = influence * 0.7
          const r = Math.round(148 + (16 - 148) * emeraldInfluence)
          const g = Math.round(163 + (185 - 163) * emeraldInfluence)
          const b = Math.round(184 + (129 - 184) * emeraldInfluence)
          color = `${r}, ${g}, ${b}`
        }

        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dotRadius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color}, ${opacity})`
        ctx.fill()
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" style={{ background: "transparent" }} />
  )
}
