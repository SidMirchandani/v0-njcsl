import React, { useRef, useEffect, forwardRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from "@/components/ui/button"

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  size?: 'default' | 'sm' | 'lg' | 'icon'
  onClick?: () => void
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
}

export const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  ({ children, className, size = 'default', onClick, variant }, ref) => {
    const magneticRef = useRef<HTMLDivElement>(null)
    const [position, setPosition] = useState({ x: 0, y: 0 })

    const handleMouseMove = (e: React.MouseEvent) => {
      if (!magneticRef.current) return

      const { clientX, clientY } = e
      const { left, top, width, height } = magneticRef.current.getBoundingClientRect()
      const x = (clientX - left - width / 2) * 0.15
      const y = (clientY - top - height / 2) * 0.15

      setPosition({ x, y })
    }

    const handleMouseLeave = () => {
      setPosition({ x: 0, y: 0 })
    }

    const controls = {
      x: position.x,
      y: position.y,
    }

    return (
      <motion.div
        ref={magneticRef}
        className="inline-block"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={controls}
        initial={{ x: 0, y: 0 }}
      >
        <Button ref={ref} className={className} size={size} onClick={onClick} variant={variant}>
          {children}
        </Button>
      </motion.div>
    )
  }
)

MagneticButton.displayName = 'MagneticButton'