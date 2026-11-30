"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"

export type Theme = "light" | "dark"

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

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark"
    apply(next)
    setTheme(next)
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
