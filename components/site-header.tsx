"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { Menu, X, Code, ChevronRight } from "lucide-react"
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
          "pointer-events-auto w-full max-w-fit rounded-2xl border transition-all duration-500",
          scrolled 
            ? "border-slate-200/80 bg-white/90 backdrop-blur-2xl shadow-xl shadow-slate-900/5" 
            : "border-slate-200/50 bg-white/70 backdrop-blur-xl shadow-lg shadow-slate-900/5"
        )}
      >
        <div className="flex h-14 items-center gap-1 px-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group px-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-emerald-600 shadow-lg shadow-primary/25 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-xl group-hover:shadow-primary/30">
              <Code className="h-5 w-5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" />
            </div>
            <span className="text-lg font-black tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
              NJCSL
            </span>
          </Link>

          {/* Divider */}
          <div className="h-6 w-px bg-gradient-to-b from-transparent via-slate-200 to-transparent mx-1 hidden lg:block" />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 px-1" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-300",
                  pathname === item.href
                    ? "text-primary"
                    : "text-slate-600 hover:text-primary"
                )}
              >
                {pathname === item.href && (
                  <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/10 to-emerald-500/10 ring-1 ring-primary/10" />
                )}
                <span className="relative">{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* Divider */}
          <div className="h-6 w-px bg-gradient-to-b from-transparent via-slate-200 to-transparent mx-1 hidden lg:block" />

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 px-1">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-emerald-600 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/25 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Register
              <ChevronRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center rounded-xl p-2.5 text-slate-500 hover:text-foreground hover:bg-slate-100 transition-all duration-300"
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
            "lg:hidden absolute top-full mt-3 left-4 right-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 backdrop-blur-2xl shadow-2xl shadow-slate-900/10 transition-all duration-300 origin-top",
            mobileMenuOpen 
              ? "opacity-100 scale-100 translate-y-0" 
              : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
          )}
        >
          <nav className="flex flex-col p-3 gap-1" aria-label="Mobile navigation">
            {navigation.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "relative px-4 py-3.5 text-sm font-semibold rounded-xl transition-all duration-300",
                  pathname === item.href
                    ? "text-primary bg-gradient-to-r from-primary/10 to-emerald-500/10"
                    : "text-slate-600 hover:text-primary hover:bg-slate-50"
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.name}
              </Link>
            ))}
            <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent my-2" />
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-emerald-600 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/25 transition-all duration-300"
            >
              Register Now
              <ChevronRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </header>
    </div>
  )
}
