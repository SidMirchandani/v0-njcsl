"use client"

import { useEffect } from "react"

/**
 * Reveals `[data-reveal]` elements as they enter the viewport — once each,
 * never re-hiding on scroll back up.
 *
 * Siblings stagger: within a group sharing `data-reveal-group`, each element
 * gets an incrementing delay so a row of cards arrives in sequence rather
 * than all at once.
 *
 * A MutationObserver picks up nodes added after mount (route changes, the
 * scroll-pinned section swapping cards), so this stays a single global
 * listener instead of one observer per component.
 */
const STAGGER_MS = 80
const MAX_STAGGER_MS = 320

export function ScrollReveal() {
  useEffect(() => {
    // Elements never hidden in the first place shouldn't animate in late.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document
        .querySelectorAll("[data-reveal]")
        .forEach((el) => el.classList.add("is-visible"))
      return
    }

    const groupCounts = new Map<string, number>()

    const reveal = (el: HTMLElement) => {
      const group = el.dataset.revealGroup
      if (group) {
        const index = groupCounts.get(group) ?? 0
        groupCounts.set(group, index + 1)
        el.style.setProperty(
          "--reveal-delay",
          `${Math.min(index * STAGGER_MS, MAX_STAGGER_MS)}ms`
        )
      }
      el.classList.add("is-visible")
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          reveal(entry.target as HTMLElement)
          observer.unobserve(entry.target)
        }
      },
      // Fire a little before the element is fully on screen: by the time the
      // reader's eye arrives, the motion has already finished.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }
    )

    const register = (root: ParentNode) => {
      root.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => {
        // Anything already in view on load animates in straight away rather
        // than sitting invisible above the fold waiting for a scroll.
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          reveal(el as HTMLElement)
          return
        }
        observer.observe(el)
      })
    }

    register(document)

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) register(node as Element)
        }
      }
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [])

  return null
}
