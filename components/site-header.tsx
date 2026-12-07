"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X, Code } from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "./theme-toggle"

const REGISTER_URL = "https://forms.gle/hv5LPPbVb1rhn7kt5"

const navigation = [
  { name: "About", href: "/about" },
  { name: "Schedule", href: "/schedule" },
  { name: "Resources", href: "/resources" },
  { name: "FAQ", href: "/faq" },
  { name: "Sponsors", href: "/sponsors" },
  { name: "Contact", href: "/contact" },
]

const support = { name: "Support", href: "/support" }

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const linkCls = (href: string) =>
    cn(
      "text-sm font-medium transition-colors",
      pathname === href
        ? "text-foreground underline decoration-primary decoration-2 underline-offset-[6px]"
        : "text-muted-foreground hover:text-foreground"
    )

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Code className="h-4 w-4" />
          </span>
          <span className="text-base font-bold tracking-tight text-foreground">
            NJCSL
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.name} href={item.href} className={linkCls(item.href)}>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle className="hidden sm:inline-flex" />
          <Link
            href={support.href}
            className="hidden px-2 text-sm font-semibold text-primary hover:underline sm:inline"
          >
            {support.name}
          </Link>
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center rounded-md px-4 py-2 text-sm font-semibold"
          >
            Register
          </a>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:text-foreground lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-border bg-background px-6 py-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          {[...navigation, support].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "block py-2.5 text-sm font-medium",
                pathname === item.href ? "text-primary" : "text-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
          <div className="flex items-center justify-between border-t border-border pt-3 mt-2 sm:hidden">
            <span className="text-sm text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
        </nav>
      )}
    </header>
  )
}
