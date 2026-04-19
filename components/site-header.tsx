"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { Menu, X, Code } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Schedule", href: "/schedule" },
  { name: "Resources", href: "/resources" },
  { name: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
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
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 pointer-events-none">
      <header
        className={cn(
          "pointer-events-auto w-full max-w-fit rounded-2xl border transition-all duration-300",
          scrolled
            ? "border-slate-200 bg-white/95 backdrop-blur-xl shadow-lg shadow-slate-900/5"
            : "border-slate-200/60 bg-white/80 backdrop-blur-xl shadow-md shadow-slate-900/5"
        )}
      >
        <div className="flex h-14 items-center gap-1 px-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group px-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white shadow-sm transition-all duration-200 group-hover:scale-105">
              <Code className="h-4 w-4" />
            </div>
            <span className="text-base font-black tracking-tight text-foreground group-hover:text-primary transition-colors duration-200">
              NJCSL
            </span>
          </Link>

          {/* Divider */}
          <div className="h-5 w-px bg-slate-200 mx-2 hidden lg:block" />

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
                    : "text-slate-600 hover:text-foreground hover:bg-slate-50"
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
          <div className="h-5 w-px bg-slate-200 mx-2 hidden lg:block" />

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 px-1">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-5 py-2 text-sm font-bold text-white shadow-sm hover:bg-primary/90 hover:shadow-md active:scale-95 transition-all duration-200"
            >
              Register
            </a>
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center rounded-xl p-2 text-slate-500 hover:text-foreground hover:bg-slate-100 transition-all duration-200"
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

        {/* Mobile Navigation */}
        <div
          className={cn(
            "lg:hidden absolute top-full mt-2 left-0 right-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/8 transition-all duration-200 origin-top",
            mobileMenuOpen
              ? "opacity-100 scale-100 translate-y-0"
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
                    : "text-slate-600 hover:text-foreground hover:bg-slate-50"
                )}
              >
                {item.name}
              </Link>
            ))}
            <div className="h-px bg-slate-100 my-1.5 mx-2" />
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-primary/90 transition-all duration-200"
            >
              Register Now
            </a>
          </nav>
        </div>
      </header>
    </div>
  )
}
