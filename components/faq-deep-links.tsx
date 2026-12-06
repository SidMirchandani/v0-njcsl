"use client"

import { useEffect, useState } from "react"
import { Check, Link2 } from "lucide-react"

/**
 * Makes each FAQ answer shareable: njcsl.org/faq#hackerrank-link opens that
 * question and scrolls to it, on first load and on later hash changes.
 */
export function FaqDeepLinks() {
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (!id) return
      const el = document.getElementById(id)
      if (el instanceof HTMLDetailsElement) {
        el.open = true
        el.scrollIntoView({ block: "start" })
      }
    }
    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    return () => window.removeEventListener("hashchange", openFromHash)
  }, [])
  return null
}

/** Copies the direct link to one question, e.g. https://njcsl.org/faq#fees */
export function CopyQuestionLink({ id }: { id: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    const url = `${window.location.origin}/faq#${id}`
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      window.prompt("Copy this link:", url)
    }
    history.replaceState(null, "", `#${id}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
      {copied ? "Link copied" : "Copy link to this answer"}
    </button>
  )
}
