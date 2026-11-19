"use client"

import { useLayoutEffect, useRef, type ReactNode } from "react"
import { HeroScene } from "./hero-scene"

/**
 * The opening panel. On arrival the mark stands alone in the middle of the
 * screen with the name under it. The name fades, then the mark flies to its
 * place in the scene as everything else arrives (`.hero-intro`, in CSS, so
 * nothing can flash). After that the panel stays pinned while the rest of the
 * page slides up over it, easing back a little as it goes. It stops painting
 * once it is fully covered.
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const words = useRef<HTMLDivElement>(null)
  const intro = useRef<HTMLDivElement>(null)

  // Arriving part way down the page, the mark has nowhere sensible to be.
  useLayoutEffect(() => {
    if ((window.scrollY > 0 || window.location.hash) && intro.current) {
      intro.current.style.display = "none"
    }
  }, [])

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

  // A uniform 0.75rem frame: the navbar floats over the panel rather than
  // having space reserved above it, and the section's flow height (panel + pb)
  // lands exactly on the panel's visual bottom, so the sheet below starts
  // there instead of covering the last 60px of it.
  return (
    <section ref={section} className="sticky top-3 z-0 px-3 pb-3">
      <div ref={intro} aria-hidden className="hero-intro">
        <span className="hero-intro-ring" />
        {/* Native img: it must keep its transparency and be there at once. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/favicon.png" alt="" className="hero-intro-mark" />
        <p className="hero-intro-name">NJCSL</p>
      </div>
      <div ref={panel} className="origin-top will-change-transform">
        <div className="hero-panel relative overflow-hidden rounded-3xl bg-white border border-border h-[calc(100svh-1.5rem)] min-h-[32rem]">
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
