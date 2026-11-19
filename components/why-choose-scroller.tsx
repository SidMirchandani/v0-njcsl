"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, BookOpen, DollarSign, Target } from "lucide-react"
import { DotField } from "./dot-field"

/**
 * Scroll-pinned "Why Choose NJCSL?" section. While the reader scrolls through
 * it the panel sticks, the active card swaps, and the band's shade of green
 * deepens with each card.
 */

/**
 * How far the page scrolls per card. The section is this tall per card plus
 * one viewport for the pin itself, so raising it makes the section less
 * sensitive — each card holds longer before the next one takes over.
 */
const SCROLL_PER_CARD_VH = 70
const FEATURES = [
  {
    icon: DollarSign,
    title: "Free Access",
    description:
      "We cover the entry fees so a student's budget never decides whether they get to compete.",
    href: "/schedule",
    bg: "#064a37",
  },
  {
    icon: BookOpen,
    title: "Study Materials",
    description:
      "Comprehensive study materials and resources for every ACSL division, from Elementary through Intermediate.",
    href: "/resources",
    bg: "#053b2c",
  },
  {
    icon: Target,
    title: "Independent Registration",
    description:
      "Register as an individual student without needing school affiliation. Join NJCSL independently and compete.",
    href: "/contact",
    bg: "#07271f",
  },
]

export function WhyChooseScroller() {
  const trackRef = useRef<HTMLElement>(null)
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = trackRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = Math.max(1, el.offsetHeight - window.innerHeight)
      const p = Math.min(1, Math.max(0, -rect.top / total))
      setIdx(Math.min(FEATURES.length - 1, Math.floor(p * FEATURES.length)))
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  const active = FEATURES[idx]

  return (
    <section
      ref={trackRef}
      className="relative"
      style={{ height: `${100 + FEATURES.length * SCROLL_PER_CARD_VH}vh` }}
    >
      <div
        className="sticky top-0 flex h-screen items-center overflow-hidden transition-[background-color] duration-700"
        style={{ backgroundColor: active.bg }}
      >
        <DotField rgb="255, 255, 255" baseAlpha={0.04} />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          {/* Left — pinned title */}
          <div>
            <p className="eyebrow eyebrow-light mb-5">Why we’re different</p>
            <h2 className="heading text-3xl text-white sm:text-4xl">
              Why choose NJCSL?
            </h2>
            <p className="measure mt-6 text-base leading-relaxed text-white/60">
              We believe every student should have access to quality computer
              science education, regardless of financial situation.
            </p>
            {/* Progress */}
            <div className="mt-8 flex items-center gap-2">
              {FEATURES.map((f, i) => (
                <span
                  key={f.title}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === idx ? "w-8 bg-white" : "w-3 bg-white/40"
                  }`}
                />
              ))}
              <span className="ml-3 text-xs font-semibold text-white/70 tabular-nums">
                {idx + 1} / {FEATURES.length}
              </span>
            </div>
          </div>

          {/* Right — one card at a time, swapped by scroll */}
          <div className="relative">
            {FEATURES.map((feature, i) => (
              <Link
                key={feature.title}
                href={feature.href}
                aria-hidden={i !== idx}
                tabIndex={i === idx ? 0 : -1}
                className={`group block transition-all duration-500 ${
                  i === idx
                    ? "relative opacity-100 translate-y-0"
                    : "pointer-events-none absolute inset-0 opacity-0 translate-y-10"
                }`}
              >
                <div
                  className="glass-dark glass-hover spotlight spotlight-dark overflow-hidden rounded-2xl p-10"
                >
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-white border border-white/20">
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h3 className="heading text-2xl text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-white/60">
                    {feature.description}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 group-hover:text-white transition-colors duration-200">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform duration-150" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
