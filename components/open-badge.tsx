"use client"

import { useEffect, useState } from "react"

/**
 * A live "Open" marker for a contest window, worked out from the reader's
 * own clock. The page is statically built, so a date computed on the server
 * would be frozen at build time and go stale; this decides on mount instead,
 * and renders nothing until then so server and client markup agree.
 *
 * Dates are calendar days in New Jersey; a window is open from the start of
 * `start` through the end of `end`.
 */
export function OpenBadge({ start, end }: { start: string; end: string }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "America/New_York",
    }) // YYYY-MM-DD, which compares correctly as a string
    setOpen(today >= start && today <= end)
  }, [start, end])

  if (!open) return null

  return (
    <span className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-primary/12 px-2 py-0.5 align-middle text-[0.6875rem] font-semibold text-foreground">
      <span className="live-dot relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
      Open now
    </span>
  )
}
