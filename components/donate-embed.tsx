"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Loader2, Lock, Maximize2, Minimize2 } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * HCB (Hack Club Bank) donation form, embedded in a framed panel.
 *
 * HCB serves the donation page with `content-security-policy: frame-ancestors *`,
 * so it may be iframed from any origin; `?embed=true` drops HCB's own chrome so
 * only the form itself renders. The external link is always offered alongside —
 * some browsers block third-party cookies in frames, and donors may simply
 * prefer HCB's own page.
 */
export const DONATE_URL = "https://hcb.hackclub.com/donations/start/njcsl"
const EMBED_URL = `${DONATE_URL}?embed=true`

type Tone = "light" | "dark"

/**
 * How tall HCB's form actually renders, measured at both ends of our range:
 * ~1260px at 724px wide, ~1435px at 375px wide (it stacks as it narrows).
 * The iframe is given the roomier of the two so its content is fully laid out
 * and OUR wrapper does the scrolling — see the panel below.
 */
const FRAME_HEIGHT_NARROW = 1480
const FRAME_HEIGHT_WIDE = 1340
const NARROW_BREAKPOINT = 520

export function DonateEmbed({
  tone = "light",
  height = 700,
  className,
}: {
  tone?: Tone
  /** Preferred panel height in px. Always capped to fit the viewport. */
  height?: number
  className?: string
}) {
  const [loaded, setLoaded] = useState(false)
  const [frameHeight, setFrameHeight] = useState(FRAME_HEIGHT_NARROW)
  const [fullscreen, setFullscreen] = useState(false)
  const [canFullscreen, setCanFullscreen] = useState(false)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const dark = tone === "dark"

  // The frame can finish loading before React attaches its onLoad handler, which
  // would strand the placeholder on top of a perfectly good form. Re-check on
  // mount, and clear the placeholder unconditionally after a few seconds.
  useEffect(() => {
    const el = frameRef.current
    const done = () => setLoaded(true)
    el?.addEventListener("load", done)
    const t = window.setTimeout(done, 6000)
    return () => {
      el?.removeEventListener("load", done)
      window.clearTimeout(t)
    }
  }, [])

  // HCB sends no resize message, so we size the frame from our own width.
  useEffect(() => {
    const el = panelRef.current
    if (!el) return
    const measure = () => {
      const base =
        el.clientWidth < NARROW_BREAKPOINT
          ? FRAME_HEIGHT_NARROW
          : FRAME_HEIGHT_WIDE
      // Never shorter than the panel itself, or fullscreen on a tall display
      // would leave dead space under the form.
      setFrameHeight(Math.max(base, el.clientHeight))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Fullscreen is offered only where the browser actually supports it — iPhone
  // Safari has no element fullscreen, so the button would be a dead end there.
  // Tracked by event, not by the click, so Esc and the browser's own exit keep
  // the icon honest.
  useEffect(() => {
    setCanFullscreen(document.fullscreenEnabled)
    const sync = () => setFullscreen(document.fullscreenElement === rootRef.current)
    document.addEventListener("fullscreenchange", sync)
    return () => document.removeEventListener("fullscreenchange", sync)
  }, [])

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else rootRef.current?.requestFullscreen?.()
  }

  return (
    <div
      ref={rootRef}
      className={cn(
        "flex flex-col overflow-hidden p-2 sm:p-3",
        dark ? "glass-dark" : "glass",
        // In fullscreen there is nothing behind the panel for the glass to
        // sample, so it falls back to a solid ground of the same family.
        fullscreen
          ? cn("h-screen w-screen rounded-none", dark ? "bg-[#0b1712]" : "bg-card")
          : "rounded-2xl",
        className
      )}
    >
      {/* Frame header */}
      <div className="flex shrink-0 items-center justify-between gap-2 px-3 py-2.5">
        <span
          className={cn(
            "inline-flex items-center gap-2 text-xs font-semibold",
            dark ? "text-white/75" : "text-muted-foreground"
          )}
        >
          <Lock className="h-3.5 w-3.5 shrink-0" />
          <span className="sm:hidden">Secured by HCB</span>
          <span className="hidden sm:inline">
            Secure donation processed by HCB
          </span>
        </span>
        <div className="flex shrink-0 items-center gap-0.5">
          {canFullscreen && (
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={
                fullscreen ? "Exit fullscreen" : "View donation form fullscreen"
              }
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors duration-150",
                dark
                  ? "text-emerald-200 hover:bg-white/10 hover:text-white"
                  : "text-primary hover:bg-white/70"
              )}
            >
              {fullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {fullscreen ? "Exit fullscreen" : "Fullscreen"}
              </span>
            </button>
          )}
          <a
            href={DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "group inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors duration-150",
              dark
                ? "text-emerald-200 hover:bg-white/10 hover:text-white"
                : "text-primary hover:bg-white/70"
            )}
          >
            <span className="hidden sm:inline">Open in new tab</span>
            <span className="sm:hidden">New tab</span>
            <ExternalLink className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* The form sits on solid white — the HCB page is light-themed, and a
          translucent backing behind it would fight the frame's glass.

          Height is the smaller of the preferred size and what the viewport can
          spare, so the panel never outgrows the screen and leaves the reader
          scrolling a page inside a page. Scrolling happens in OUR wrapper rather
          than inside the cross-origin document: iOS Safari has never handled
          touch-scrolling a fixed-size iframe reliably, and a wrapper we own
          behaves the same on every device. The iframe is given more height than
          the form needs so nothing is clipped; if a later step of the form runs
          past even that, the iframe's own scrollbar still catches it. */}
      <div
        ref={panelRef}
        className={cn(
          "relative overflow-hidden rounded-xl border border-emerald-700/10 bg-white",
          fullscreen && "min-h-0 flex-1"
        )}
        style={
          fullscreen
            ? undefined
            : {
                height: `min(${height}px, calc(100svh - 11rem))`,
                minHeight: "22rem",
              }
        }
      >
        {/* overscroll-auto, not -contain: once the form is scrolled through, the
            wheel or swipe should carry on down the page instead of dead-ending. */}
        <div
          className="h-full w-full overflow-y-auto overscroll-auto"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <iframe
            ref={frameRef}
            src={EMBED_URL}
            title="Donate to NJCSL"
            loading="lazy"
            scrolling="auto"
            onLoad={() => setLoaded(true)}
            className="block w-full border-0"
            style={{ height: frameHeight }}
          />
        </div>
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white">
            {/* Fixed light-theme ink: this sits on the white well that holds
                HCB's light-themed page, in both themes. */}
            <Loader2 className="h-5 w-5 animate-spin text-[#05976a]" />
            <p className="text-sm font-medium text-[#596b64]">
              Loading the donation form&hellip;
            </p>
          </div>
        )}
      </div>

      {/* Fallback for anyone whose browser blocks the frame */}
      <p
        className={cn(
          "shrink-0 px-3 pt-2.5 pb-1 text-xs leading-relaxed",
          dark ? "text-white/55" : "text-muted-foreground"
        )}
      >
        Form not loading?{" "}
        <a
          href={DONATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "font-semibold underline underline-offset-2",
            dark ? "text-emerald-200 hover:text-white" : "text-primary"
          )}
        >
          Donate on hcb.hackclub.com
        </a>{" "}
        instead.
      </p>
    </div>
  )
}
