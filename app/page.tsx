import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  Code2,
  Target,
  Trophy,
} from "lucide-react"
import { WhyChooseScroller } from "@/components/why-choose-scroller"
import { DonateEmbed } from "@/components/donate-embed"
import { HeroStage } from "@/components/hero-stage"

const REGISTER_URL = "https://forms.gle/hv5LPPbVb1rhn7kt5"

const stats = [
  { value: "4", label: "ACSL divisions" },
  { value: "6", label: "Finalists last season" },
  { value: "K–12", label: "Grades welcome" },
  { value: "501(c)(3)", label: "Non-profit" },
]

const divisions = [
  {
    icon: Trophy,
    name: "Elementary",
    desc: "For elementary students beginning their CS journey",
  },
  {
    icon: BookOpen,
    name: "Classroom",
    desc: "Theory-focused problems, open to all grade levels",
  },
  {
    icon: Target,
    name: "Junior",
    desc: "For middle school students ready to compete",
  },
  {
    icon: Code2,
    name: "Intermediate",
    desc: "For high school students building their skills",
  },
]

/* The real ACSL calendar — the same dates the schedule page lists. */
const season = [
  { event: "Contest #1", window: "Oct 19 – Jan 10" },
  { event: "Contest #2", window: "Jan 4 – Feb 28" },
  { event: "Contest #3", window: "Feb 1 – Apr 11" },
  { event: "Contest #4", window: "Mar 1 – May 23" },
  { event: "Finals", window: "May 29", highlight: true },
]

/* `note` is the aside ACSL charges for separately, set apart from what NJCSL
   itself covers. */
const included: { text: string; note?: string }[] = [
  {
    text: "All four ACSL contests",
    note: "+$35 direct payment to ACSL for participation in finals",
  },
  { text: "Official study materials and practice contests" },
  { text: "A division matched to your grade and experience" },
  { text: "Contest-day support from the NJCSL team" },
]

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* ------------------------------------------------------------------
          Hero
      ------------------------------------------------------------------ */}
      <HeroStage>
        <h1 className="hero-rise hero-rise-1 display text-[2.5rem] sm:text-5xl lg:text-6xl text-foreground">
          Every New Jersey student gets to compete.
        </h1>
        <p className="hero-rise hero-rise-2 mt-5 text-[15px] sm:text-xl text-foreground">
          We run ACSL across the state. The entry fees are on us.
        </p>
        <div className="hero-rise hero-rise-3 mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group inline-flex h-12 items-center gap-2 rounded-full px-7 text-[15px] font-medium"
          >
            Register for the season
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
          <Link
            href="/schedule"
            className="btn-secondary inline-flex h-12 items-center gap-2 rounded-full px-7 text-[15px] font-medium"
          >
            <CalendarDays className="h-4 w-4" />
            See the schedule
          </Link>
        </div>
      </HeroStage>

      {/* Everything below slides up over the pinned hero. */}
      <div className="relative z-10 bg-background">
      {/* ------------------------------------------------------------------
          The season, and the facts
      ------------------------------------------------------------------ */}
      <section className="px-3 pt-3 sm:px-6">
        <div className="rounded-3xl bg-surface px-5 py-14 sm:px-10 sm:py-20 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start">
            <div>
              <p data-reveal className="eyebrow mb-5">
                2026&ndash;27 season
              </p>
              <p
                data-reveal
                data-delay="1"
                className="display max-w-2xl text-[1.75rem] text-foreground sm:text-[2.5rem]"
              >
                Four contests, one Finals, and a division for every level from
                elementary school up.
              </p>
              <dl
                data-reveal
                data-delay="2"
                className="mt-10 grid grid-cols-2 gap-y-7 border-t border-border pt-8 sm:grid-cols-4"
              >
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="heading text-3xl text-foreground tabular-nums">
                      {stat.value}
                    </dd>
                    <p className="mt-1 text-xs leading-snug text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </dl>
            </div>

            <div data-reveal data-delay="2" className="glass spotlight rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <p className="eyebrow">Contest windows</p>
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
              </div>
              <dl className="mt-6 flex flex-col">
                {season.map((row) => (
                  <div
                    key={row.event}
                    className="flex items-baseline justify-between border-b border-border py-3.5 last:border-0"
                  >
                    <dt
                      className={
                        row.highlight
                          ? "text-sm font-semibold text-primary"
                          : "text-sm font-medium text-foreground"
                      }
                    >
                      {row.event}
                    </dt>
                    <dd className="text-sm tabular-nums text-muted-foreground">
                      {row.window}
                    </dd>
                  </div>
                ))}
              </dl>
              <Link
                href="/schedule"
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
              >
                Full schedule
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          What is ACSL
      ------------------------------------------------------------------ */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p data-reveal className="eyebrow mb-5">
                The competition
              </p>
              <h2
                data-reveal
                data-delay="1"
                className="heading text-3xl text-foreground sm:text-4xl"
              >
                What is ACSL?
              </h2>
              <p
                data-reveal
                data-delay="2"
                className="measure mt-6 text-base leading-relaxed text-muted-foreground"
              >
                The American Computer Science League is a long-running national
                competition. Students work through problems in algorithms, data
                structures and programming across four contests a season, with
                the top scorers advancing to the Finals.
              </p>
              <p
                data-reveal
                data-delay="3"
                className="measure mt-4 text-base leading-relaxed text-muted-foreground"
              >
                NJCSL brings it to New Jersey through four divisions, each
                matched to a different level of experience.
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {divisions.map((division) => (
                <div
                  key={division.name}
                  data-reveal
                  data-reveal-group="divisions"
                  className="glass-hover spotlight bg-white p-7"
                >
                  <division.icon
                    className="h-5 w-5 text-primary"
                    strokeWidth={1.75}
                  />
                  <h3 className="mt-5 text-base font-semibold text-foreground">
                    {division.name} Division
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {division.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          Why Choose — scroll-pinned
      ------------------------------------------------------------------ */}
      <WhyChooseScroller />

      {/* ------------------------------------------------------------------
          What's included
      ------------------------------------------------------------------ */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <p data-reveal className="eyebrow mb-5">
                What it costs
              </p>
              <h2
                data-reveal
                data-delay="1"
                className="heading text-3xl text-foreground sm:text-4xl"
              >
                Nothing, for any student
              </h2>
              <p
                data-reveal
                data-delay="2"
                className="measure mt-6 text-base leading-relaxed text-muted-foreground"
              >
                NJCSL covers ACSL entry fees from donations, so a student&rsquo;s
                budget never decides whether they compete. No school
                affiliation is required to register.
              </p>

              <div
                data-reveal
                data-delay="3"
                className="mt-10"
              >
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold"
                >
                  Register for the season
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            <ul className="flex flex-col gap-px overflow-hidden rounded-2xl border border-border bg-border">
              {included.map((item) => (
                <li
                  key={item.text}
                  data-reveal
                  data-reveal-group="included"
                  className="flex items-start gap-4 bg-white px-7 py-6"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    strokeWidth={2.5}
                  />
                  <span className="text-sm leading-relaxed text-foreground">
                    {item.text}
                    {item.note && (
                      <>
                        {" "}
                        <span className="italic text-primary">
                          ({item.note})
                        </span>
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          Fiscal sponsorship — ink band, red as an accent only
      ------------------------------------------------------------------ */}
      <section className="relative overflow-hidden bg-band-ink py-24 sm:py-32">
        <div className="texture-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <p data-reveal className="eyebrow eyebrow-light justify-center mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
            Fiscal sponsorship
          </p>
          <h2
            data-reveal
            data-delay="1"
            className="heading text-3xl text-white sm:text-4xl"
          >
            Backed by Hack Club
          </h2>
          <p
            data-reveal
            data-delay="2"
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/60"
          >
            NJCSL is fiscally sponsored by Hack Club, a nationwide non-profit
            network of student programmers. Every dollar moves through their
            finance platform, where our ledger is public.
          </p>
          <div
            data-reveal
            data-delay="3"
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="https://hcb.hackclub.com/njcsl"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-dark group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
            >
              View our public ledger
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="https://hackclub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white/70 transition-colors duration-200 hover:text-white"
            >
              About Hack Club
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          Support
      ------------------------------------------------------------------ */}
      <section className="border-y border-border bg-surface py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-[0.85fr_1fr] lg:items-center">
            <div>
              <p data-reveal className="eyebrow mb-5">
                Support NJCSL
              </p>
              <h2
                data-reveal
                data-delay="1"
                className="heading text-3xl text-foreground sm:text-4xl"
              >
                Students compete because people give
              </h2>
              <p
                data-reveal
                data-delay="2"
                className="measure mt-6 text-base leading-relaxed text-muted-foreground"
              >
                Entry fees, study materials and contest-day costs are covered
                by donations rather than by the students who show up. NJCSL is
                a 501(c)(3), so every gift is tax-deductible.
              </p>
              <div
                data-reveal
                data-delay="3"
                className="mt-10"
              >
                <Link
                  href="/support"
                  className="btn-secondary group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
                >
                  More ways to support us
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div data-reveal data-delay="2">
              <DonateEmbed height={620} />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          Closing CTA — the one saturated band
      ------------------------------------------------------------------ */}
      <section className="relative overflow-hidden bg-band-deep py-24 sm:py-32">
        <div className="texture-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <h2
            data-reveal
            className="display text-4xl text-white sm:text-5xl"
          >
            Ready to compete?
          </h2>
          <p
            data-reveal
            data-delay="1"
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70"
          >
            Registration for the 2026&ndash;27 season is open to every New
            Jersey student, in any of the four divisions.
          </p>
          <div
            data-reveal
            data-delay="2"
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-light group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold"
            >
              Register now
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <Link
              href="/resources"
              className="btn-on-dark inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold"
            >
              Study materials
            </Link>
          </div>
        </div>
      </section>
      </div>
    </div>
  )
}
