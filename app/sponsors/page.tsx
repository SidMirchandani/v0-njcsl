import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Mail } from "lucide-react"
import { XyzLogo } from "@/components/sponsor-logos"

export const metadata: Metadata = {
  title: "Sponsors & Partners",
  description:
    "The organizations that make NJCSL free for New Jersey students, and how to sponsor the league.",
}

const SPONSOR_EMAIL =
  "mailto:contact@njcsl.org?subject=Sponsoring%20NJCSL"

/* Each tier is priced in what it actually pays for:
   one ACSL team is $175, one finalist's ACSL Finals fee is $35. */
const tiers = [
  {
    name: "Finalist",
    amount: "$35",
    covers: "Sends one student to the ACSL Finals.",
    perks: ["Your name on this page"],
  },
  {
    name: "Team",
    amount: "$175",
    covers: "Covers one ACSL team of up to 10 students for the season.",
    perks: ["Your logo on this page"],
  },
  {
    name: "Season",
    amount: "$500",
    covers: "Covers about three teams, roughly 30 students.",
    perks: ["Your logo on this page and the home page", "A thank-you in our season emails to families"],
  },
  {
    name: "League",
    amount: "$1,000+",
    covers: "Covers five teams plus Finals fees for qualifiers.",
    perks: ["Everything in Season", "Recognized as a lead sponsor of the season"],
  },
]

function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-8 max-w-2xl">
      <h2 className="heading text-2xl text-foreground sm:text-3xl">{title}</h2>
      {sub && <p className="mt-2 text-base leading-relaxed text-muted-foreground">{sub}</p>}
    </div>
  )
}

export default function SponsorsPage() {
  return (
    <>
      <section className="border-b border-border pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow mb-5">Sponsors & partners</p>
          <h1 className="display max-w-3xl text-4xl text-foreground sm:text-5xl">
            The organizations that keep NJCSL free
          </h1>
          <p className="measure mt-6 text-lg leading-relaxed text-muted-foreground">
            Every NJCSL student competes at no cost. That is possible because
            of the organizations below.
          </p>
        </div>
      </section>

      {/* Sponsors */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead title="Sponsors" />
          <div className="grid gap-5 md:grid-cols-2">
            <a
              href="https://gen.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-hover flex items-start gap-6 rounded-lg p-6"
            >
              <span className="flex h-16 w-24 shrink-0 items-center justify-center rounded-md bg-surface text-foreground">
                <XyzLogo className="h-9 w-auto" />
              </span>
              <span>
                <span className="flex items-center gap-1 font-semibold text-foreground">
                  .xyz
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </span>
                <span className="mt-1 block text-xs font-semibold text-primary">
                  In-kind sponsor · Season 2
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                  Gave NJCSL students 50 .xyz domain names, free for the first
                  year, so they can build and publish their own websites.
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Fiscal sponsor */}
      <section className="border-y border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead
            title="Fiscal sponsor"
            sub="Hack Club, a 501(c)(3) non-profit, holds NJCSL's funds, so gifts to NJCSL are tax-deductible. Every donation and expense is on a public ledger."
          />
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href="https://hackclub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              About Hack Club
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://hcb.hackclub.com/njcsl"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              View our public ledger
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead
            title="Partners"
            sub="Schools and organizations that work with NJCSL to reach more students, by sharing the league with their families, hosting a practice session, or running ACSL with us."
          />
          <Link
            href="/contact"
            className="btn-secondary inline-flex items-center rounded-md px-5 py-2.5 text-sm font-semibold"
          >
            Partner with NJCSL
          </Link>
        </div>
      </section>

      {/* Become a sponsor */}
      <section className="border-t border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead
            title="Become a sponsor"
            sub="Every tier pays for something specific. Sponsorships are tax-deductible through Hack Club. We also welcome in-kind support, like software, credits, or prizes for students."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tiers.map((t) => (
              <div key={t.name} className="glass flex flex-col rounded-lg p-6">
                <p className="text-sm font-semibold text-primary">{t.name}</p>
                <p className="mt-2 font-serif text-4xl font-semibold text-foreground">{t.amount}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground">{t.covers}</p>
                <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm text-muted-foreground">
                  {t.perks.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a
            href={SPONSOR_EMAIL}
            className="btn-primary mt-8 inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold"
          >
            <Mail className="h-4 w-4" />
            Email us about sponsoring
          </a>
        </div>
      </section>
    </>
  )
}
