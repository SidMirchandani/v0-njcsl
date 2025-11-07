"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface FloatingElement {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  duration: number
}

export function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([])

  useEffect(() => {
    const generateElements = () => {
      const newElements: FloatingElement[] = []
      for (let i = 0; i < 6; i++) {
        newElements.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 100 + 50,
          opacity: Math.random() * 0.1 + 0.05,
          duration: Math.random() * 20 + 15,
        })
      }
      setElements(newElements)
    }

    generateElements()
    window.addEventListener("resize", generateElements)

    return () => window.removeEventListener("resize", generateElements)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute animate-fluid-morph bg-gradient-to-br from-emerald-400/15 via-cyan-400/15 to-emerald-600/15 blur-3xl"
          style={{
            width: element.size,
            height: element.size,
            opacity: element.opacity,
          }}
          animate={{
            x: [element.x, element.x + 100, element.x - 100, element.x],
            y: [element.y, element.y - 100, element.y + 100, element.y],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: element.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}
