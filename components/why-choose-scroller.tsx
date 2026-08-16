"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, BookOpen, DollarSign, Target } from "lucide-react"
import { DotField } from "./dot-field"
import { FloatingBits } from "./floating-bits"

/**
 * Scroll-pinned "Why Choose NJCSL?" section. The section occupies one
 * viewport-height per card of scroll distance; while the user scrolls
 * through it, the panel sticks, the active card swaps, and the band's
 * shade of green deepens with each card.
 */
const FEATURES = [
  {
    icon: DollarSign,
    title: "Free Access",
    description:
      "Participate in ACSL competitions at no cost. We believe financial barriers should never prevent students from competing.",
    href: "/schedule",
    bg: "#059669",
  },
  {
    icon: BookOpen,
    title: "Study Materials",
    description:
      "Comprehensive study materials and resources for every ACSL division, from Elementary through Intermediate.",
    href: "/resources",
    bg: "#047857",
  },
  {
    icon: Target,
    title: "Independent Registration",
    description:
      "Register as an individual student without needing school affiliation. Join NJCSL independently and compete.",
    href: "/contact",
    bg: "#065f46",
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
      style={{ height: `${50 + FEATURES.length * 50}vh` }}
    >
      <div
        className="sticky top-0 flex h-screen items-center overflow-hidden transition-[background-color] duration-700"
        style={{ backgroundColor: active.bg }}
      >
        <DotField rgb="255, 255, 255" baseAlpha={0.05} />
        <FloatingBits glyphs={["</>", "{ }", "=>", ";"]} tone="dark" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          {/* Left — pinned title */}
          <div>
            <p className="eyebrow eyebrow-light mb-4">Why We&apos;re Different</p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Why Choose NJCSL?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/85 max-w-md">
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
                  data-tilt
                  className="glass-dark glass-hover spotlight spotlight-dark overflow-hidden rounded-2xl p-10"
                >
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-white border border-white/20">
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-white transition-colors duration-150">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-white/75">
                    {feature.description}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-200 group-hover:text-white transition-colors duration-150">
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
