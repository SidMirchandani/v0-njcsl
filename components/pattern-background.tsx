"use client"

import React, { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface PatternBackgroundProps {
  className?: string
  pattern?: "dots" | "grid" | "plus" | "circles"
  color?: string
  opacity?: number
  size?: number
  mouseInfluence?: boolean
}

export const PatternBackground: React.FC<PatternBackgroundProps> = ({
  className,
  pattern = "dots",
  color = "currentColor",
  opacity = 0.1,
  size = 24,
  mouseInfluence = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (!mouseInfluence) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseInfluence])

  const getPattern = () => {
    switch (pattern) {
      case "grid":
        return `path('M ${size} 0 L 0 0 0 ${size}')`
      case "plus":
        return `path('M 0 ${size / 2} L ${size} ${size / 2} M ${size / 2} 0 L ${size / 2} ${size}')`
      case "circles":
        return `circle(${size / 2}px at center)`
      case "dots":
      default:
        return `circle(1px at center)`
    }
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "absolute inset-0 -z-10 overflow-hidden pointer-events-none",
        className
      )}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: pattern === "dots" 
            ? `radial-gradient(${color} 1px, transparent 1px)` 
            : undefined,
          backgroundSize: `${size}px ${size}px`,
          opacity: opacity,
          maskImage: mouseInfluence
            ? `radial-gradient(circle 400px at ${mousePos.x}px ${mousePos.y}px, black, transparent)`
            : undefined,
          WebkitMaskImage: mouseInfluence
            ? `radial-gradient(circle 400px at ${mousePos.x}px ${mousePos.y}px, black, transparent)`
            : undefined,
        }}
      />
      {pattern !== "dots" && (
        <svg className="absolute inset-0 h-full w-full" style={{ opacity }}>
          <defs>
            <pattern
              id={`pattern-${pattern}`}
              x="0"
              y="0"
              width={size}
              height={size}
              patternUnits="userSpaceOnUse"
            >
              {pattern === "circles" && (
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={size / 2 - 2}
                  fill="none"
                  stroke={color}
                  strokeWidth="1"
                />
              )}
              {pattern === "grid" && (
                <path
                  d={`M ${size} 0 L 0 0 0 ${size}`}
                  fill="none"
                  stroke={color}
                  strokeWidth="0.5"
                />
              )}
              {pattern === "plus" && (
                <path
                  d={`M ${size / 2} 0 v ${size} M 0 ${size / 2} h ${size}`}
                  fill="none"
                  stroke={color}
                  strokeWidth="0.5"
                />
              )}
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill={`url(#pattern-${pattern})`}
            style={{
              maskImage: mouseInfluence
                ? `radial-gradient(circle 400px at ${mousePos.x}px ${mousePos.y}px, black, transparent)`
                : undefined,
              WebkitMaskImage: mouseInfluence
                ? `radial-gradient(circle 400px at ${mousePos.x}px ${mousePos.y}px, black, transparent)`
                : undefined,
            }}
          />
        </svg>
      )}
    </div>
  )
}
