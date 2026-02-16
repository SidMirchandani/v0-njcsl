"use client"

import { useEffect, useRef, useState } from "react"

interface MouseGradientBackgroundProps {
  children: React.ReactNode
  className?: string
  patternColor?: string
  gradientColor?: string
}

export function MouseGradientBackground({
  children,
  className = "",
  patternColor = "rgba(5, 150, 105, 0.03)",
  gradientColor = "rgba(5, 150, 105, 0.15)",
}: MouseGradientBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      setMousePosition({ x, y })
    }

    container.addEventListener("mousemove", handleMouseMove)
    return () => container.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div
        className="absolute inset-0 opacity-100 transition-opacity duration-300"
        style={{
          backgroundImage: `
            radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, ${gradientColor} 0%, transparent 50%),
            repeating-linear-gradient(45deg, ${patternColor} 0px, ${patternColor} 2px, transparent 2px, transparent 20px),
            repeating-linear-gradient(-45deg, ${patternColor} 0px, ${patternColor} 2px, transparent 2px, transparent 20px)
          `,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
