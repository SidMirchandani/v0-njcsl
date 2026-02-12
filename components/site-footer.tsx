import Link from "next/link"
import { Mail, ExternalLink } from "lucide-react"

const footerLinks = {
  organization: [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/about#team" },
    { name: "Contact", href: "/contact" },
  ],
  competitions: [
    { name: "Schedule", href: "/schedule" },
    { name: "Resources", href: "/resources" },
    {
      name: "Register",
      href: "https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform",
      external: true,
    },
  ],
  external: [
    { name: "ACSL Official Site", href: "https://www.acsl.org", external: true },
    { name: "Hack Club", href: "https://hackclub.com", external: true },
    { name: "HackerRank", href: "https://www.hackerrank.com", external: true },
  ],
}

export function SiteFooter() {
  return (
    <footer className="bg-emerald-950 text-emerald-100">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 border border-emerald-700">
                <span className="text-lg font-bold text-emerald-50 tracking-tighter">NJ</span>
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-tight text-emerald-50 leading-tight">
                  NJCSL
                </span>
                <span className="text-[10px] font-medium tracking-widest uppercase text-emerald-400 leading-none">
                  Computer Science League
                </span>
              </div>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-emerald-300/80">
              Making ACSL participation accessible and affordable for elementary
              and middle school students across New Jersey.
            </p>
            <div className="mt-5 flex items-center gap-2.5 text-sm text-emerald-300/80">
              <Mail className="h-4 w-4 text-emerald-400" />
              <a
                href="mailto:contact@njcsl.org"
                className="hover:text-emerald-100 transition-colors"
              >
                contact@njcsl.org
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="md:col-span-2 md:col-start-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Organization
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {footerLinks.organization.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-emerald-300/80 hover:text-emerald-100 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Competitions
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {footerLinks.competitions.map((link) =>
                link.external ? (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-emerald-300/80 hover:text-emerald-100 transition-colors"
                    >
                      {link.name}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                ) : (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-emerald-300/80 hover:text-emerald-100 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Resources
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {footerLinks.external.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-emerald-300/80 hover:text-emerald-100 transition-colors"
                  >
                    {link.name}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-emerald-800 pt-8 md:flex-row">
          <p className="text-xs text-emerald-400/70">
            &copy; {new Date().getFullYear()} New Jersey Computer Science League. All rights reserved.
          </p>
          <p className="text-xs text-emerald-400/70">
            A 501(c)(3) non-profit fiscally sponsored by{" "}
            <a
              href="https://hackclub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-emerald-300 hover:text-emerald-100 transition-colors"
            >
              Hack Club
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
