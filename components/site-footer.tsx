import Link from "next/link"
import { Code, Mail, ExternalLink } from "lucide-react"

const footerLinks = {
  organization: [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/about#team" },
    { name: "Support Us", href: "/support" },
    { name: "Contact", href: "/contact" },
  ],
  competitions: [
    { name: "Schedule", href: "/schedule" },
    { name: "Resources", href: "/resources" },
    { name: "FAQ", href: "/faq" },
    { name: "Sponsors", href: "/sponsors" },
    { name: "Register", href: "https://forms.gle/hv5LPPbVb1rhn7kt5", external: true },
  ],
  external: [
    { name: "ACSL Official Site", href: "https://www.acsl.org", external: true },
    { name: "Donate on HCB", href: "https://hcb.hackclub.com/donations/start/njcsl", external: true },
    { name: "Hack Club", href: "https://hackclub.com", external: true },
    { name: "HackerRank", href: "https://www.hackerrank.com", external: true },
  ],
}

export function SiteFooter() {
  // relative + z-10: the pinned hero is a positioned element, so without its
  // own layer this in-flow footer would be painted over by it.
  return (
    <footer className="relative z-10 border-t border-emerald-950/40 bg-[#081711] text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Code className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                NJCSL
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Making ACSL participation accessible and affordable for students
              across New Jersey.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <Mail className="h-4 w-4" />
              <a
                href="mailto:contact@njcsl.org"
                className="hover:text-emerald-400 transition-colors"
              >
                contact@njcsl.org
              </a>
            </div>
          </div>

          {/* Organization Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Organization
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.organization.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Competition Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Competitions
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.competitions.map((link) =>
                link.external ? (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link.name}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                ) : (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* External Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Resources
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.external.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors"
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
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} New Jersey Computer Science League.
            All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            A 501(c)(3) non-profit fiscally sponsored by{" "}
            <a
              href="https://hackclub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-300 hover:text-emerald-400 transition-colors"
            >
              Hack Club
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
