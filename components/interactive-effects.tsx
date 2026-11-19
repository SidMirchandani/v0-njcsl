"use client"

import { useEffect } from "react"

/**
 * The site's one pointer-driven effect: surfaces marked `.spotlight` light
 * their edge toward the cursor, fading in by proximity rather than on hover.
 *
 * `[data-tilt]` is handled here too, but it is deliberately reserved for a
 * single hero surface — a whole grid of cards tilting at once is the thing
 * that makes a page feel like a demo.
 *
 * Positions are read in one pass per frame rather than per element per event,
 * so this stays a single passive listener.
 */
const PROXIMITY_PX = 220
const TILT_DEG = 2.5

export function InteractiveEffects() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    let pending: { x: number; y: number } | null = null

    const apply = ({ x, y }: { x: number; y: number }) => {
      document.querySelectorAll<HTMLElement>(".spotlight").forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.bottom < -PROXIMITY_PX || r.top > window.innerHeight + PROXIMITY_PX) {
          return
        }
        el.style.setProperty("--sx", `${x - r.left}px`)
        el.style.setProperty("--sy", `${y - r.top}px`)
        const dx = Math.max(r.left - x, 0, x - r.right)
        const dy = Math.max(r.top - y, 0, y - r.bottom)
        const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / PROXIMITY_PX)
        el.style.setProperty("--so", proximity.toFixed(2))
      })

      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const r = el.getBoundingClientRect()
        const px = (x - (r.left + r.width / 2)) / (r.width / 2)
        const py = (y - (r.top + r.height / 2)) / (r.height / 2)
        if (Math.abs(px) < 1.5 && Math.abs(py) < 1.5) {
          const rx = Math.max(-1, Math.min(1, py)) * -TILT_DEG
          const ry = Math.max(-1, Math.min(1, px)) * TILT_DEG
          el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
        } else {
          el.style.transform = ""
        }
      })
    }

    const onMove = (e: MouseEvent) => {
      pending = { x: e.clientX, y: e.clientY }
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        if (pending) apply(pending)
      })
    }

    window.addEventListener("mousemove", onMove, { passive: true })
    return () => {
      window.removeEventListener("mousemove", onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return null
}
