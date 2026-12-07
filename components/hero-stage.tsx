"use client"

import { useLayoutEffect, useRef, type ReactNode } from "react"
import { HeroScene } from "./hero-scene"

/**
 * The opening panel. It stays pinned while the rest of the page slides up over
 * it, easing back a little as it goes, and stops painting once it is fully
 * covered. The words arrive on load through `.hero-rise`, in CSS, so nothing
 * can flash before hydration.
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const words = useRef<HTMLDivElement>(null)

  // useLayoutEffect, not useEffect: a reload that restores a scroll position
  // further down the page would otherwise paint the pinned panel once before
  // it is hidden.
  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let frame = 0
    const paint = () => {
      frame = 0
      const height = section.current?.offsetHeight ?? 1
      const progress = Math.min(1, Math.max(0, window.scrollY / height))
      if (panel.current) {
        // Taking the panel out of paint once it is covered is correctness, not
        // motion, so it happens even with reduced motion asked for.
        panel.current.style.visibility = progress >= 1 ? "hidden" : "visible"
        if (!reduced) {
          panel.current.style.transform = `scale(${1 - progress * 0.05})`
        }
      }
      if (words.current && !reduced) {
        words.current.style.transform = `translateY(${progress * -56}px)`
        words.current.style.opacity = String(1 - progress * 1.3)
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    paint()

    return () => {
      window.removeEventListener("scroll", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  // The header is a fixed 64px bar, so the panel pins 0.75rem below it
  // (4.75rem from the top) and is 0.75rem short of the viewport bottom.
  // padding-bottom must equal that same 4.75rem: a sticky element keeps its
  // flow height, so the section ends at panel + pb, and only when pb matches
  // the pin offset does the sheet below start exactly at the panel's visual
  // bottom rather than covering the end of it.
  return (
    <section ref={section} className="sticky top-[4.75rem] z-0 px-3 pb-[4.75rem]">
      <div ref={panel} className="origin-top will-change-transform">
        <div className="hero-panel relative overflow-hidden rounded-3xl bg-card border border-border h-[calc(100svh-5.5rem)] min-h-[32rem]">
          {/* There from the first moment, behind the mark as well. */}
          <div aria-hidden className="absolute inset-0 pointer-events-none">
            <span className="hs-glow hs-glow-emerald" />
            <span className="hs-glow hs-glow-teal" />
            <span className="hs-glow hs-glow-mint" />
            <span className="hs-glow hs-glow-lime" />
          </div>
          <HeroScene />
          <div className="absolute inset-0 flex flex-col items-center px-5 pb-10 sm:pb-12 text-center">
            <div aria-hidden className="hero-words-gap" />
            <div ref={words} className="relative shrink-0 max-w-2xl will-change-transform">
              {children}
            </div>
            <div aria-hidden className="grow-[9]" />
          </div>
        </div>
      </div>
    </section>
  )
}
