"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { Menu, X, Code } from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "./theme-toggle"

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Schedule", href: "/schedule" },
  { name: "Resources", href: "/resources" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
]

// Sits with the CTA rather than the nav — it's an action, not a section.
const support = { name: "Support", href: "/support" }

export function SiteHeader() {
  const pathname = usePathname()
  // On the landing page the header arrives with the hero's opening, as the
  // mark lands. Everywhere else it is simply there.
  const withHeroIntro = pathname === "/"
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 pointer-events-none",
        withHeroIntro && "hero-header-in"
      )}
    >
      <div className="relative w-full max-w-fit">
        <header
          className={cn(
            "pointer-events-auto w-full rounded-2xl border backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300",
            scrolled
              ? "border-emerald-700/20 bg-white/92 dark:border-white/15 dark:bg-[#0f1d18]/92"
              : "border-emerald-700/15 bg-white/85 dark:border-white/10 dark:bg-[#0f1d18]/85"
          )}
        >
          <div className="flex h-14 items-center gap-1 px-2">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group px-2 sm:px-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white transition-all duration-200 group-hover:scale-105">
                <Code className="h-4 w-4" />
              </div>
              <span className="text-base font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-200">
                NJCSL
              </span>
            </Link>

            {/* Divider */}
            <div className="h-5 w-px bg-border mx-2 hidden lg:block" />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5 px-1" aria-label="Main navigation">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200",
                    pathname === item.href
                      ? "text-primary bg-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  {item.name}
                  {pathname === item.href && (
                    <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 h-0.5 w-4 rounded-full bg-primary" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Divider */}
            <div className="h-5 w-px bg-border mx-2 hidden lg:block" />

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-1 sm:gap-2 px-1">
              {/* Support and Register ride along even in the collapsed bar. The
                  only width that cannot seat them is below ~360px, where the
                  pill would outgrow the screen — there, Support falls back to
                  the hamburger menu. */}
              <ThemeToggle className="hidden sm:inline-flex" />
              <Link
                href={support.href}
                className={cn(
                  "inline-flex max-[359px]:hidden items-center justify-center rounded-xl px-2.5 py-2 text-sm font-bold transition-all duration-200 sm:px-4",
                  pathname === support.href
                    ? "text-primary bg-accent"
                    : "text-primary hover:bg-accent"
                )}
              >
                {support.name}
              </Link>
              <a
                href="https://forms.gle/hv5LPPbVb1rhn7kt5"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-primary inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-bold text-white sm:px-5"
              >
                Register
              </a>
              <button
                type="button"
                className="lg:hidden inline-flex items-center justify-center rounded-xl p-1.5 sm:p-2 text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Navigation — a sibling of <header>, not a child: a parent
            backdrop-filter creates a backdrop root that would leave this menu
            with nothing behind it to blur. */}
        <div
          className={cn(
            "lg:hidden absolute top-full mt-2 left-0 right-0 overflow-hidden rounded-2xl border border-emerald-700/20 bg-white/90 dark:border-white/15 dark:bg-[#0f1d18]/92 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-200 origin-top",
            mobileMenuOpen
              ? "pointer-events-auto opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
          )}
        >
          <nav className="flex flex-col p-2 gap-0.5" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200",
                  pathname === item.href
                    ? "text-primary bg-accent"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href={support.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "px-4 py-3 text-sm font-bold rounded-xl transition-all duration-200",
                pathname === support.href
                  ? "text-primary bg-accent"
                  : "text-primary hover:bg-accent"
              )}
            >
              {support.name}
            </Link>
            <div className="h-px bg-border my-1.5 mx-2" />
            <div className="flex items-center justify-between px-4 py-2 sm:hidden">
              <span className="text-sm font-semibold text-muted-foreground">
                Theme
              </span>
              <ThemeToggle />
            </div>
            <a
              href="https://forms.gle/hv5LPPbVb1rhn7kt5"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-primary inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-bold text-white"
            >
              Register Now
            </a>
          </nav>
        </div>
      </div>
    </div>
  )
}
