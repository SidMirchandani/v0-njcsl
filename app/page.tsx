import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  DollarSign,
  Target,
  Trophy,
  CheckCircle,
  Heart,
  ExternalLink,
  Code2,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { DotField } from "@/components/dot-field"
import { FloatingBits } from "@/components/floating-bits"
import { WhyChooseScroller } from "@/components/why-choose-scroller"
import { DonateEmbed } from "@/components/donate-embed"

const stats = [
  { label: "ACSL Divisions", value: "4" },
  { label: "Finalists Last Season", value: "6" },
  { label: "NJ-Based", value: "100%" },
  { label: "Non-Profit", value: "501(c)(3)" },
]

const REGISTER_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"

export default function HomePage() {
  return (
    <div className="min-h-screen w-full flex flex-col">

      {/* Hero Section */}
      <section className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-border/60">
        {/* Interactive dot grid — dots grow toward the cursor */}
        <DotField rgb="5, 150, 105" baseAlpha={0.07} />
        <FloatingBits glyphs={["{ }", "</>", ";", "=>", "01", "( )"]} tone="light" />

        <div className="relative mx-auto w-full max-w-6xl px-6 pt-28 pb-16">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
            <div>
              {/* Badge */}
              <div className="glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold text-secondary-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                501(c)(3) Non-Profit Organization
              </div>

              {/* Heading */}
              <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl text-balance leading-[1.06]">
                New Jersey{" "}
                <span className="text-primary">Computer Science</span> League
              </h1>

              {/* Subtitle */}
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-xl">
                Competitive computer science for elementary, middle, and high
                school students across New Jersey — open to everyone, wherever
                they go to school.
              </p>

              {/* CTA buttons */}
              <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row">
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-primary group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white"
                >
                  Join NJCSL Today
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-150" />
                </a>
                <Link
                  href="/about"
                  className="glass-btn group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-foreground"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-150" />
                </Link>
              </div>
            </div>

            {/* Terminal card */}
            <div className="relative hidden lg:block" aria-hidden="true">
              <div data-tilt className="glass spotlight rounded-2xl overflow-hidden">
                <div className="flex items-center gap-1.5 border-b border-emerald-600/10 bg-white/50 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                  <span className="ml-3 text-xs font-medium text-muted-foreground">
                    njcsl — acsl
                  </span>
                </div>
                <div className="p-6 font-mono text-[13px] leading-7">
                  <p className="text-slate-500">
                    <span className="text-primary font-semibold">$</span> njcsl
                    register --student
                  </p>
                  <p className="text-foreground">
                    <span className="text-primary">✓</span> Registration complete
                    <span className="text-slate-400"> · </span>
                    <span className="font-semibold text-primary">$0.00</span>
                  </p>
                  <p className="text-slate-500 mt-3">
                    <span className="text-primary font-semibold">$</span> njcsl
                    contests --upcoming
                  </p>
                  <p className="text-foreground">ACSL Contest #1 <span className="text-slate-400">— HackerRank</span></p>
                  <p className="text-foreground">ACSL Contest #2 <span className="text-slate-400">— HackerRank</span></p>
                  <p className="text-slate-400">…</p>
                  <p className="text-foreground mt-3">
                    <span className="text-primary">→</span> Welcome to the league.
                    <span className="inline-block w-2 h-4 ml-1 align-middle bg-primary/70 animate-pulse" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative overflow-hidden bg-primary pattern-dots-dark pattern-move-slow">
        <FloatingBits glyphs={["+", "01", "{ }"]} tone="dark" />
        <div className="relative mx-auto max-w-6xl px-6 py-12">
          <div className="rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/20">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-1.5 px-6 py-6 text-center"
              >
                <span className="text-3xl font-bold tracking-tight text-white tabular-nums">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold text-emerald-100 uppercase tracking-widest">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is ACSL */}
      <section className="pattern-grid-light py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow mb-4">About the Competition</p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance leading-tight">
                What is ACSL?
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                The American Computer Science League (ACSL) is a premier computer
                science competition that challenges students with problems in
                algorithms, data structures, and programming.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                NJCSL brings these competitions to New Jersey students through
                four divisions — Elementary, Classroom, Junior, and
                Intermediate — each matched to a different level of experience.
              </p>
            </div>
            <div data-tilt className="glass glass-hover spotlight rounded-2xl p-8 flex flex-col gap-5">
              {[
                {
                  icon: Trophy,
                  label: "Elementary Division",
                  desc: "For elementary students beginning their CS journey",
                },
                {
                  icon: BookOpen,
                  label: "Classroom Division",
                  desc: "Theory-focused problems, open to all grade levels",
                },
                {
                  icon: Target,
                  label: "Junior Division",
                  desc: "For middle school students ready to compete",
                },
                {
                  icon: Code2,
                  label: "Intermediate Division",
                  desc: "For high school students building their skills",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="rounded-xl bg-white/60 border border-emerald-600/15 p-2.5 text-primary flex-shrink-0">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {item.label}
                    </p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose NJCSL — scroll-pinned, card + shade change with scroll */}
      <WhyChooseScroller />

      {/* Pricing */}
      <section className="relative overflow-hidden pattern-diag-light py-24 sm:py-28">
        <FloatingBits glyphs={["$", "{ }", "01"]} tone="light" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow mb-4">What It Costs</p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance leading-tight">
                What You Get When You Join
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Every student gets the full season — four contests, the study
                materials to prepare, and a shot at the Finals. No school
                affiliation required.
              </p>
              <ul className="mt-8 space-y-3.5">
                {[
                  "All four ACSL contests plus the Finals",
                  "Official study materials and practice contests",
                  "A division matched to your grade and experience",
                  "Contest-day support from the NJCSL team",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-foreground"
                  >
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="glass-hover">
              <CardContent className="p-10 text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/60 border border-emerald-600/15 text-primary mb-6">
                  <DollarSign className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Student Registration
                </h3>
                <div className="mt-5 flex items-baseline justify-center gap-1">
                  <span className="text-6xl font-bold tracking-tight text-primary">
                    Free
                  </span>
                  <span className="text-sm font-medium text-muted-foreground">
                    / forever
                  </span>
                </div>
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-primary mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white"
                >
                  Register Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Non-Profit Banner */}
      <section className="relative overflow-hidden bg-red-700 pattern-dots-dark pattern-move-slow py-24 sm:py-28">
        <FloatingBits glyphs={["♥", "01", "{ }", ";"]} tone="dark" />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <div className="glass mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl text-rose-500">
            <Heart className="h-7 w-7 fill-current" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Committed to Educational Excellence
          </h2>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <span className="glass rounded-full px-4 py-1.5 text-sm font-semibold text-red-700">
              501(c)(3) Non-Profit
            </span>
            <span className="glass rounded-full px-4 py-1.5 text-sm font-semibold text-red-700">
              NJ Based
            </span>
          </div>
          <p className="mt-7 text-base leading-relaxed text-white/70 max-w-2xl mx-auto">
            NJCSL is fiscally sponsored by Hack Club, a global nonprofit network
            of high school hackers and makers. This partnership ensures
            transparency, accountability, and sustainable growth as we expand our
            reach across New Jersey.
          </p>
          <div className="mt-8">
            <a
              href="https://hackclub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-btn group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-foreground"
            >
              Learn More About Hack Club
              <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
            </a>
          </div>
        </div>
      </section>

      {/* Support / Donate */}
      <section className="relative overflow-hidden bg-[#0b0f0e] pattern-diag-dark pattern-move py-24 sm:py-28">
        <DotField rgb="255, 255, 255" baseAlpha={0.05} />
        <FloatingBits glyphs={["♥", "$", "01", "{ }"]} tone="dark" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow eyebrow-light mb-4">Support NJCSL</p>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance leading-tight">
                Students Compete Because People Give
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/75">
                Entry fees, study materials, and contest-day costs are covered by
                donations — not by the students who show up to compete. NJCSL is
                a 501(c)(3), so every gift is tax-deductible.
              </p>
              <ul className="mt-8 space-y-3.5">
                {[
                  "Covers ACSL entry fees for New Jersey students",
                  "Funds study materials across all four divisions",
                  "Run by students and volunteers — no payroll",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/85"
                  >
                    <CheckCircle className="h-4 w-4 flex-shrink-0 text-emerald-300" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/support"
                  className="group inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-colors duration-150 hover:bg-white/20"
                >
                  More ways to support us
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <DonateEmbed tone="dark" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-primary pattern-diag-dark pattern-move py-24 sm:py-28">
        <FloatingBits glyphs={["→", "</>", "{ }", ";"]} tone="dark" />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Ready to Start Your Journey?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/85 max-w-xl mx-auto">
            Join hundreds of New Jersey students competing in ACSL. Registration
            for the 2025&ndash;2026 season is open now.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white/90 backdrop-blur-md border border-white px-8 py-3.5 text-sm font-bold text-primary hover:bg-white hover:-translate-y-px active:translate-y-0 active:scale-[0.98] transition-all duration-150"
            >
              Register for the Season
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-150" />
            </a>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 backdrop-blur-md px-8 py-3.5 text-sm font-bold text-white hover:bg-white/20 active:scale-[0.98] transition-all duration-150"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
