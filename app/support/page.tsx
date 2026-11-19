import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { DotField } from "@/components/dot-field"
import { DonateEmbed, DONATE_URL } from "@/components/donate-embed"
import {
  ArrowRight,
  BookOpen,
  ExternalLink,

  Mail,
  Megaphone,
  Receipt,
  School,
  Trophy,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Support",
  description:
    "Donate to the New Jersey Computer Science League. Every contribution covers ACSL entry fees, study materials, and contest-day costs for New Jersey students.",
}

const impact = [
  {
    icon: Trophy,
    title: "Contest entry fees",
    desc: "Every donation goes first to the ACSL registration each student would otherwise pay themselves.",
  },
  {
    icon: BookOpen,
    title: "Study materials",
    desc: "Practice contests, prep sessions, and the resources students use across all four divisions.",
  },
  {
    icon: School,
    title: "Reaching more schools",
    desc: "Bringing ACSL to classrooms across North, Central, and South Jersey — at no cost to the school.",
  },
]

const otherWays = [
  {
    icon: School,
    title: "Bring NJCSL to your school",
    desc: "Partner with us to run ACSL in your classroom. We handle setup, materials, and coordination.",
    href: "/contact",
    cta: "Start a partnership",
  },
  {
    icon: Megaphone,
    title: "Spread the word",
    desc: "Tell a student, a teacher, or a parent. Most of our competitors found us because someone shared.",
    href: "/about",
    cta: "Learn our story",
  },
  {
    icon: Mail,
    title: "Volunteer or advise",
    desc: "Regional directors and advisors keep the league running. We're always looking for more.",
    href: "/contact",
    cta: "Get in touch",
  },
]

export default function SupportPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden border-b border-border pt-36 pb-20 sm:pt-44 sm:pb-24">
        <div className="texture-grid texture-fade pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p data-reveal className="eyebrow mb-5">Support Us</p>
            <h1
              data-reveal
              data-delay="1"
              className="display text-4xl text-foreground sm:text-5xl lg:text-[3.5rem]"
            >
              Fund a Student&apos;s Season
            </h1>
            <p
              data-reveal
              data-delay="2"
              className="measure mt-6 text-lg leading-relaxed text-muted-foreground"
            >
              NJCSL covers what it costs a New Jersey student to compete in ACSL.
              Donations are what make that possible — and they are tax-deductible.
            </p>
          </div>
        </div>
      </section>

      {/* Donate — impact on the left, live HCB form on the right */}
      <section className="relative overflow-hidden bg-surface border-y border-border py-20 sm:py-24">
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-4">Where It Goes</p>
              <h2 className="heading text-3xl text-foreground sm:text-4xl leading-tight">
                Every Dollar Reaches a Competitor
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                NJCSL is run entirely by students and volunteer advisors, so
                there is no payroll between your gift and the season it funds.
              </p>

              <div className="mt-8 flex flex-col gap-4">
                {impact.map((item) => (
                  <div
                    key={item.title}
                    data-tilt
                    className="glass glass-hover spotlight flex items-start gap-4 rounded-2xl p-5"
                  >
                    <div className="flex-shrink-0 rounded-xl border border-emerald-600/15 bg-white/60 p-2.5 text-primary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-emerald-600/15 bg-white/60 p-5">
                <Receipt className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  NJCSL is a 501(c)(3) non-profit fiscally sponsored by Hack
                  Club. Donations are tax-deductible and you will receive a
                  receipt by email.
                </p>
              </div>
            </div>

            <DonateEmbed height={780} />
          </div>
        </div>
      </section>

      {/* Transparency */}
      <section className="relative overflow-hidden bg-band-ink texture-grid-dark py-20 sm:py-24">
        <DotField rgb="255, 255, 255" baseAlpha={0.05} />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow eyebrow-light justify-center mb-4">
              Transparency
            </p>
            <h2 className="heading text-2xl text-white sm:text-3xl">
              Our Books Are Public
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              Every donation and every expense runs through HCB, Hack Club&apos;s
              non-profit finance platform. Our ledger is open — see exactly what
              came in and where it went.
            </p>
            <div className="mt-8">
              <a
                href="https://hcb.hackclub.com/njcsl"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-colors duration-150 hover:bg-white/20"
              >
                View Our Public Ledger
                <ExternalLink className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Other ways to help */}
      <section className="bg-surface border-y border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="heading text-2xl text-foreground sm:text-3xl">
              Other Ways to Help
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Money is not the only thing that grows the league.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {otherWays.map((way) => (
              <Card
                key={way.title}
                data-reveal
                data-reveal-group="other-ways"
                className="glass-hover"
              >
                <CardContent className="flex h-full flex-col p-7">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-600/15 bg-white/60 text-primary">
                    <way.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-foreground">
                    {way.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {way.desc}
                  </p>
                  <Link
                    href={way.href}
                    className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                  >
                    {way.cta}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Closing — deep emerald, matching the closing band on every page */}
      <section className="relative overflow-hidden bg-band-deep texture-grid-dark py-20 sm:py-24">
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <h2 data-reveal className="heading text-2xl text-white sm:text-3xl">
            Thank you for backing New Jersey students
          </h2>
          <p data-reveal data-delay="1" className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70">
            Last season, two NJCSL teams sent six students to the ACSL Finals and
            brought home a gold medal. Your support is what puts the next group
            in the room.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white bg-white/90 px-7 py-3.5 text-sm font-bold text-red-700 backdrop-blur-md transition-all duration-150 hover:bg-white hover:-translate-y-px active:translate-y-0 active:scale-[0.98]"
            >
              Donate on HCB
              <ExternalLink className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-150 hover:bg-white/20 active:scale-[0.98]"
            >
              About NJCSL
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
