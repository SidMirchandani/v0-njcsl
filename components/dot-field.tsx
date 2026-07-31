"use client"

import { useEffect, useRef } from "react"

/**
 * A dotted-grid background where each dot grows and brightens based on
 * its distance to the mouse cursor. Canvas-based; fills its nearest
 * positioned ancestor. Purely decorative (pointer-events: none).
 */
export function DotField({
  rgb = "5, 150, 105",
  spacing = 28,
  baseAlpha = 0.15,
  className = "",
}: {
  rgb?: string
  spacing?: number
  baseAlpha?: number
  className?: string
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    let mx = -99999
    let my = -99999
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.round(r.width * dpr))
      canvas.height = Math.max(1, Math.round(r.height * dpr))
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
    }
    window.addEventListener("mousemove", onMove, { passive: true })

    const draw = () => {
      const r = canvas.getBoundingClientRect()
      const lx = mx - r.left
      const ly = my - r.top
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let x = spacing / 2; x < r.width; x += spacing) {
        for (let y = spacing / 2; y < r.height; y += spacing) {
          const dist = Math.hypot(x - lx, y - ly)
          const p = Math.max(0, 1 - dist / 260)
          const radius = 1 + p * 1.6
          const alpha = baseAlpha + p * 0.22
          ctx.beginPath()
          ctx.arc(x * dpr, y * dpr, radius * dpr, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener("mousemove", onMove)
    }
  }, [rgb, spacing, baseAlpha])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}
