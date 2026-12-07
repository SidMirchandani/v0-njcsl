"use client"

import { useEffect, useState, type MouseEvent } from "react"
import { flushSync } from "react-dom"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"

export type Theme = "light" | "dark"

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> }
}

/**
 * The script that runs before first paint, inlined in <head>. It has to set
 * the class on <html> before anything renders, or the page flashes light
 * before React hydrates. Kept as a string so it can go in a <script> tag.
 */
export const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem('njcsl-theme');
    var dark = stored
      ? stored === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.classList.toggle('light', !dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  } catch (e) {}
})();
`

function apply(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle("dark", theme === "dark")
  root.classList.toggle("light", theme === "light")
  root.style.colorScheme = theme
  try {
    localStorage.setItem("njcsl-theme", theme)
  } catch {
    // Private browsing: the choice just won't survive the session.
  }
}

export function ThemeToggle({ className }: { className?: string }) {
  // Undefined until mounted: the server has no idea which theme the script
  // picked, so rendering either icon would risk a hydration mismatch.
  const [theme, setTheme] = useState<Theme | undefined>(undefined)

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light")

    // Follow the system while the reader hasn't chosen for themselves.
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const onSystemChange = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem("njcsl-theme")) return
      } catch {
        // Fall through and follow the system.
      }
      const next: Theme = e.matches ? "dark" : "light"
      document.documentElement.classList.toggle("dark", e.matches)
      document.documentElement.classList.toggle("light", !e.matches)
      setTheme(next)
    }
    media.addEventListener("change", onSystemChange)
    return () => media.removeEventListener("change", onSystemChange)
  }, [])

  /**
   * The new theme grows out of the button as a circle, via the View
   * Transitions API: the browser snapshots the page, the theme flips
   * underneath, and the new snapshot is revealed through an expanding clip.
   * Where the API is missing, or less motion is asked for, it just switches.
   * Same approach as Modern Classroom's toggle.
   */
  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === "dark" ? "light" : "dark"
    const doc = document as ViewTransitionDocument
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!doc.startViewTransition || still) {
      apply(next)
      setTheme(next)
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    // Every other transition is off for the length of the switch. Buttons and
    // links ease their colours, and the new snapshot is live, so inside the
    // circle the theme would still be fading in as the circle grew. With them
    // off, what the circle reveals is already final.
    const root = document.documentElement
    root.classList.add("theme-switching")

    // The circle is a CSS animation on the transition itself (`theme-reveal`
    // in globals.css), not one started from here: a transition ends when the
    // browser's own animations do, and a script-started animation does not
    // reliably hold it open (on phones the circle could stop halfway and the
    // page snap). This only says where it grows from and how far.
    root.style.setProperty("--vt-x", `${x}px`)
    root.style.setProperty("--vt-y", `${y}px`)
    root.style.setProperty("--vt-r", `${radius}px`)

    // flushSync so the "after" snapshot really has the new theme in it,
    // including this button's own label.
    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        apply(next)
        setTheme(next)
      })
    })

    transition.finished
      .catch(() => {})
      .finally(() => root.classList.remove("theme-switching"))
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      }
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition-colors duration-200 hover:bg-accent hover:text-foreground",
        className
      )}
    >
      {/* Both icons render; which one shows is decided in CSS, so the markup
          is identical on server and client. */}
      <Sun className="h-4 w-4 dark:hidden" />
      <Moon className="hidden h-4 w-4 dark:block" />
    </button>
  )
}
