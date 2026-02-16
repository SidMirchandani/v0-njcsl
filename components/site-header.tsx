"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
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

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6 pointer-events-none">
      <header className="pointer-events-auto w-full max-w-fit rounded-full border border-slate-200 bg-white/80 backdrop-blur-2xl shadow-xl shadow-black/5 px-4">
        <div className="flex h-16 items-center gap-6 px-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group ml-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary shadow-md transition-transform group-hover:scale-110 group-active:scale-95">
              <Code className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-black tracking-tighter text-foreground group-hover:text-primary transition-colors pr-2">
              NJCSL
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "px-5 py-2 text-sm font-bold rounded-full transition-all hover:scale-105",
                  pathname === item.href
                    ? "text-primary bg-primary/10"
                    : "text-slate-600 hover:text-primary hover:bg-slate-50"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="h-5 w-px bg-slate-200 hidden lg:block" />

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all"
            >
              Register
            </a>
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center rounded-full p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full mt-2 left-0 right-0 overflow-hidden rounded-3xl border border-slate-200 bg-white/95 backdrop-blur-xl shadow-xl animate-in fade-in zoom-in duration-200 origin-top">
            <nav className="flex flex-col p-4 gap-1" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "px-4 py-3 text-sm font-bold rounded-2xl transition-all",
                    pathname === item.href
                      ? "text-primary bg-primary/10"
                      : "text-slate-600 hover:text-primary hover:bg-slate-50"
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center rounded-2xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-sm hover:bg-primary/90 transition-all"
              >
                Register Now
              </a>
            </nav>
          </div>
        )}
      </header>
    </div>
  )
}
