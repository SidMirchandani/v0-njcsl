"use client"

import { useEffect, useRef } from "react"

/**
 * Drives the mouse-position-reactive layer:
 * - a soft emerald glow that trails the cursor (smoothed with rAF)
 * - `.spotlight` surfaces: an inner sheen positioned at the cursor,
 *   fading in by proximity (up to 220px away), not just on hover
 * - `[data-tilt]` surfaces: gentle 3D tilt toward the cursor
 */
export function InteractiveEffects() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 3
    let x = targetX
    let y = targetY

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY

      document.querySelectorAll<HTMLElement>(".spotlight").forEach((el) => {
        const r = el.getBoundingClientRect()
        el.style.setProperty("--sx", `${e.clientX - r.left}px`)
        el.style.setProperty("--sy", `${e.clientY - r.top}px`)
        const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right)
        const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom)
        const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / 220)
        el.style.setProperty("--so", proximity.toFixed(2))
      })

      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const r = el.getBoundingClientRect()
        const px = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
        const py = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
        if (Math.abs(px) < 1.6 && Math.abs(py) < 1.6) {
          const rx = Math.max(-1, Math.min(1, py)) * -4
          const ry = Math.max(-1, Math.min(1, px)) * 5
          el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
        } else {
          el.style.transform = ""
        }
      })
    }

    const tick = () => {
      x += (targetX - x) * 0.09
      y += (targetY - y) * 0.09
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${x - 280}px, ${y - 280}px)`
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener("mousemove", onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener("mousemove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div ref={glowRef} aria-hidden="true" className="cursor-glow" />
}
