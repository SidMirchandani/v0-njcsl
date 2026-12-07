import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { DonateEmbed } from "@/components/donate-embed"
import { HackClubLogo, XyzLogo } from "@/components/sponsor-logos"
import { OpenBadge } from "@/components/open-badge"
import { HeroStage } from "@/components/hero-stage"
import { founders, advisors } from "@/lib/team"

const REGISTER_URL = "https://forms.gle/hv5LPPbVb1rhn7kt5"
const LEDGER_URL = "https://hcb.hackclub.com/njcsl"

const facts = [
  "Free to join",
  "4 contests + Finals",
  "Grades K–12",
  "501(c)(3) non-profit",
]

/* The real ACSL calendar, the same dates the Schedule page lists. */
const season: { event: string; window: string; start: string; end: string; note?: string }[] = [
  { event: "Contest 1", window: "Oct 19 – Jan 10", start: "2026-10-19", end: "2027-01-10", note: "NJCSL early deadline Dec 15" },
  { event: "Contest 2", window: "Jan 4 – Feb 28", start: "2027-01-04", end: "2027-02-28" },
  { event: "Contest 3", window: "Feb 1 – Apr 11", start: "2027-02-01", end: "2027-04-11" },
  { event: "Contest 4", window: "Mar 1 – May 23", start: "2027-03-01", end: "2027-05-23" },
  { event: "Finals", window: "May 29", start: "2027-05-29", end: "2027-05-29" },
]

const pillars = [
  {
    title: "We pay the entry fees",
    body: "Each ACSL team costs $175. NJCSL covers it from donations, so no student pays to compete.",
  },
  {
    title: "No school team needed",
    body: "Students register on their own. We place everyone on a team in the right division.",
  },
  {
    title: "Study materials included",
    body: "Official ACSL practice contests for every division, plus support on contest day.",
  },
]

const steps = [
  {
    when: "Open now",
    title: "Register",
    body: "Fill out one form. We place you on an NJCSL team in your division.",
  },
  {
    when: "Oct 19 – May 23",
    title: "Take four contests",
    body: "Each contest is open for weeks on HackerRank. Contest #1 has an earlier NJCSL deadline of Dec 15.",
  },
  {
    when: "May 29",
    title: "Go to Finals",
    body: "Top scorers are invited to the ACSL Finals on May 29. ACSL charges finalists $35.",
  },
]

const divisions = [
  { name: "Elementary", who: "Elementary school students starting out in CS" },
  { name: "Classroom", who: "Theory only, open to any grade" },
  { name: "Junior", who: "Middle school" },
  { name: "Intermediate", who: "High school" },
]

const lastSeason = [
  { value: "2", label: "ACSL teams fielded" },
  { value: "6", label: "Students reached the Finals" },
  { value: "1", label: "Gold medal at the Finals" },
]

const topQuestions = [
  { id: "who-can-join", q: "Who can join?" },
  { id: "cost", q: "How much does it cost?" },
  { id: "early-deadline", q: "Why is NJCSL's Contest #1 deadline earlier than ACSL's?" },
  { id: "hackerrank-link", q: "My HackerRank link is no longer working?" },
]

function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="heading text-3xl text-foreground sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-base leading-relaxed text-muted-foreground">{sub}</p>}
    </div>
  )
}

export default function HomePage() {
  const team = [...founders, ...advisors]

  return (
    <>
      {/* Hero: an inset panel pinned under the header while the page slides
          up over it, with the season acted out quietly behind the words. */}
      <HeroStage>
        <h1 className="hero-rise hero-rise-1 display text-[2.5rem] text-foreground sm:text-5xl lg:text-6xl">
          Every New Jersey student gets to compete.
        </h1>
        <p className="hero-rise hero-rise-2 mt-5 text-[15px] text-foreground sm:text-xl">
          We run ACSL across the state. The entry fees are on us.
        </p>
        <div className="hero-rise hero-rise-3 mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group inline-flex h-12 items-center gap-2 rounded-full px-7 text-[15px] font-semibold"
          >
            Register for the season
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
          <Link
            href="/schedule"
            className="btn-secondary inline-flex h-12 items-center rounded-full px-7 text-[15px] font-semibold"
          >
            See the schedule
          </Link>
        </div>
      </HeroStage>

      {/* Everything below slides up over the pinned hero. */}
      <div className="relative z-10 bg-background">
      {/* This season */}
      <section className="border-t border-border py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow mb-4">Season 2 · 2026–27</p>
            <h2 className="heading text-3xl text-foreground sm:text-4xl">
              Free computer science competition for every New Jersey student.
            </h2>
            <p className="measure mt-5 text-base leading-relaxed text-muted-foreground">
              NJCSL is a student-run non-profit. We register New Jersey
              students for the American Computer Science League (ACSL) and
              pay their entry fees.
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {facts.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass rounded-lg p-7">
            <p className="text-sm font-semibold text-foreground">This season</p>
            <dl className="mt-4 divide-y divide-border">
              {season.map((row) => (
                <div key={row.event} className="flex items-center justify-between py-3">
                  <dt className="text-sm text-foreground">
                    {row.event}
                    <OpenBadge start={row.start} end={row.end} />
                  </dt>
                  <dd className="text-right font-mono text-[0.8125rem] tabular-nums text-muted-foreground">
                    {row.window}
                    {row.note && (
                      <span className="block font-sans text-xs font-semibold text-primary">
                        ({row.note})
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              href="/schedule"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Full schedule
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Supported by */}
      <section className="border-y border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-8 sm:grid sm:grid-cols-[1fr_auto_1fr]">
          <p className="text-sm text-muted-foreground sm:justify-self-start">Supported by</p>
          <ul className="flex items-center gap-12">
            {/* A quiet greyscale row until a mark is hovered or focused, when
                it takes its own colour and names its role. The role stays in
                the accessibility tree throughout; only its paint is hidden. */}
            <li>
              <a
                href="https://hackclub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {/* Its red greys to 2.9:1 on the dark ground, a hair under the 3:1
                    graphics minimum, so dark mode lifts the resting grey and
                    drops the lift again once it is in colour. */}
                <HackClubLogo className="h-8 w-auto grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0 dark:brightness-125 dark:group-hover:brightness-100 dark:group-focus-visible:brightness-100" />
                <span className="pointer-events-none absolute top-full left-1/2 mt-1.5 -translate-x-1/2 whitespace-nowrap text-xs text-muted-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  Fiscal sponsor
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://gen.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <XyzLogo className="h-8 w-auto text-[var(--brand-xyz)] grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" />
                <span className="pointer-events-none absolute top-full left-1/2 mt-1.5 -translate-x-1/2 whitespace-nowrap text-xs text-muted-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  In-kind sponsor
                </span>
              </a>
            </li>
          </ul>
          <Link href="/sponsors" className="text-sm font-semibold text-primary hover:underline sm:justify-self-end">
            Become a sponsor
          </Link>
        </div>
      </section>

      {/* What we do */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead
            title="What NJCSL does"
            sub="ACSL is a national computer science competition that students usually enter through a school team. NJCSL is a team open to every New Jersey student."
          />
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
            <dl className="divide-y divide-border border-y border-border">
              {pillars.map((p) => (
                <div key={p.title} className="py-5">
                  <dt className="text-lg font-semibold text-foreground">{p.title}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.body}</dd>
                </div>
              ))}
            </dl>

            {/* One real question beats a paragraph about "challenging
                problems": it shows a reader exactly what they'd be doing. */}
            <figure className="glass rounded-lg p-7">
              <figcaption className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-semibold text-foreground">Try one</span>
                <span className="font-mono text-xs text-muted-foreground">
                  Computer Number Systems
                </span>
              </figcaption>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                Evaluate, and give the answer in base 10:
              </p>
              <p className="mt-3 font-mono text-2xl text-foreground">
                1A<sub className="text-sm">16</sub> + 17<sub className="text-sm">8</sub>
                {" "}&minus; 101<sub className="text-sm">2</sub>
              </p>
              <details className="group mt-6 border-t border-border pt-4">
                <summary className="cursor-pointer list-none text-sm font-semibold text-primary marker:hidden hover:underline">
                  <span className="group-open:hidden">Show the answer</span>
                  <span className="hidden group-open:inline">Hide the answer</span>
                </summary>
                <p className="mt-3 font-mono text-sm leading-relaxed text-foreground">
                  1A<sub>16</sub> = 26, &nbsp;17<sub>8</sub> = 15, &nbsp;101<sub>2</sub> = 5
                  <br />
                  26 + 15 &minus; 5 = <strong className="font-bold text-foreground">36</strong>
                </p>
              </details>
              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                An example in the style of an ACSL short-answer question.{" "}
                <Link href="/resources" className="font-semibold text-primary hover:underline">
                  Real practice contests
                </Link>
              </p>
            </figure>
          </div>
        </div>
      </section>

      {/* How a season works */}
      <section className="border-y border-border bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead title="How a season works" />
          <ol className="grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-primary pt-5">
                <p className="flex items-baseline gap-3 text-sm">
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono font-medium text-foreground">{s.when}</span>
                </p>
                <h3 className="mt-1 text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Divisions */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead
            title="Divisions"
            sub="Pick the one that fits your grade. You compete in one division for the whole season."
          />
          <dl className="divide-y divide-border border-y border-border">
            {divisions.map((d) => (
              <div key={d.name} className="grid gap-1 py-4 sm:grid-cols-[220px_1fr]">
                <dt className="font-semibold text-foreground">{d.name}</dt>
                <dd className="text-muted-foreground">{d.who}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Last season */}
      <section className="bg-band-deep py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 max-w-2xl">
            <h2 className="heading text-3xl sm:text-4xl">Season 1 results</h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              In our first season, NJCSL students competed nationally in ACSL.
            </p>
          </div>
          <dl className="grid gap-8 sm:grid-cols-3">
            {lastSeason.map((r) => (
              <div key={r.label} className="border-t border-white/25 pt-5">
                <dd className="font-serif text-5xl font-semibold tabular-nums">{r.value}</dd>
                <dt className="mt-2 text-sm text-white/75">{r.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead
            title="Run by students"
            sub="Founded and run by New Jersey high school students, with two adult advisors."
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.name} className="glass rounded-lg p-6">
                <span
                  aria-hidden
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary/12 font-serif text-base font-semibold text-foreground"
                >
                  {m.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <p className="font-semibold text-foreground">{m.name}</p>
                <p className="mt-1 text-sm text-primary">{m.role}</p>
                <p className="mt-1 text-sm text-muted-foreground">{m.subtitle}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/about#team"
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            Meet the full team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Questions */}
      <section className="border-y border-border bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead title="Common questions" />
          <ul className="divide-y divide-border border-y border-border">
            {topQuestions.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/faq#${item.id}`}
                  className="flex items-center justify-between py-4 text-foreground hover:text-primary"
                >
                  <span className="font-medium">{item.q}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/faq"
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            All questions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Donate */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.9fr_1fr] lg:items-start">
          <div>
            <h2 className="heading text-3xl text-foreground sm:text-4xl">
              Students compete because people give
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              $175 covers one ACSL team of up to 10 students for a full season.
              $35 sends one finalist to the ACSL Finals. NJCSL is a 501(c)(3),
              so gifts are tax-deductible.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Our money is held by Hack Club, our fiscal sponsor, and every
              transaction is on a{" "}
              <a
                href={LEDGER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                public ledger
              </a>
              .
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/sponsors" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                Sponsor NJCSL
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/support" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                Other ways to help
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <DonateEmbed height={620} />
        </div>
      </section>
      </div>
    </>
  )
}
