import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { FloatingBits } from "@/components/floating-bits"
import {
  ArrowRight,
  GraduationCap,
  Heart,
  Target,
  Users,
  ExternalLink,
  Medal,
  Trophy,
} from "lucide-react"

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the New Jersey Computer Science League, our mission, and the team behind NJCSL.",
}

const advisors = [
  {
    name: "Deepika Macherla",
    role: "ACSL Advisor",
    subtitle: "Regulatory Business Analyst",
  },
  {
    name: "Ali Khan",
    role: "Outreach Advisor",
    subtitle: "Lead QA Analyst",
  },
]

const founders = [
  {
    name: "Siddharth Mirchandani",
    role: "Co-Founder & President",
    subtitle: "Edison Academy Magnet School",
  },
  {
    name: "Ansh Shah",
    role: "Co-Founder & Vice President",
    subtitle: "John P. Stevens High School",
  },
]

const lastYearResults = [
  {
    icon: Users,
    value: "2",
    label: "Teams Fielded",
    detail: "Competing across our first full ACSL season",
  },
  {
    icon: Trophy,
    value: "6",
    label: "Finalists",
    detail: "Advanced to the ACSL Finals round",
  },
  {
    icon: Medal,
    value: "1",
    label: "Gold Medalist",
    detail: "Top honors at the ACSL Finals",
  },
]

const directors = [
  {
    name: "Selena Shanker",
    role: "North Jersey Region Director",
    subtitle: "Summit High School",
  },
  {
    name: "TBD",
    role: "Central Jersey Region Director",
    subtitle: "",
  },
  {
    name: "TBD",
    role: "South Jersey Region Director",
    subtitle: "",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden bg-primary pattern-dots-dark pattern-move-slow pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, #dbe5e0 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
            maskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
          }}
        />
        <FloatingBits glyphs={["{ }", "</>", ";", "=>"]} tone="dark" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow-light justify-center mb-4">Who We Are</p>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
              About NJCSL
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-white/85">
              A 501(c)(3) non-profit organization dedicated to making computer
              science education accessible for all students across New Jersey.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="pattern-dots-light py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Our Mission
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                The New Jersey Computer Science League (NJCSL) was founded to
                bridge the gap in access to competitive computer science
                education. We offer four ACSL divisions — Elementary,
                Classroom, Junior, and Intermediate — so students from
                elementary school through high school can compete at a level
                that fits them.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                We believe every student, regardless of their financial
                situation or school affiliation, deserves the opportunity to
                develop computational thinking skills and compete at a high
                level.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Target,
                  value: "4",
                  label: "ACSL divisions",
                },
                {
                  icon: Heart,
                  value: "Free",
                  label: "Student cost",
                },
                {
                  icon: GraduationCap,
                  value: "K–12",
                  label: "Grades welcome",
                },
                {
                  icon: Users,
                  value: "Open",
                  label: "To all NJ students",
                },
              ].map((item) => (
                <Card key={item.label} className="glass-hover">
                  <CardContent className="p-5 text-center">
                    <item.icon className="mx-auto mb-2 h-5 w-5 text-primary" />
                    <span className="block text-2xl font-bold text-foreground">
                      {item.value}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {item.label}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What is ACSL */}
      <section className="bg-primary pattern-grid-dark py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
              What is ACSL?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              The American Computer Science League (ACSL) is a premier computer
              science competition that challenges students with problems in
              computer science topics including algorithms, data structures, and
              programming. NJCSL brings ACSL competitions to New Jersey students
              through four divisions — Elementary, Classroom, Junior, and
              Intermediate.
            </p>
            <a
              href="https://www.acsl.org"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-100 hover:text-white transition-colors"
            >
              Visit ACSL Official Website
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Last Year */}
      <section className="relative overflow-hidden bg-[#0b0f0e] pattern-diag-dark pattern-move py-20 sm:py-24">
        <FloatingBits glyphs={["★", "01", "{ }", "=>"]} tone="dark" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow eyebrow-light justify-center mb-4">Last Year</p>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
              Our First Season in Numbers
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              In our inaugural year, NJCSL students proved what access can do.
              Two teams took on the American Computer Science League — and six of
              our students went all the way to the Finals, with one bringing home
              a gold medal.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {lastYearResults.map((result) => (
              <Card
                key={result.label}
                className="glass-dark glass-hover spotlight-dark"
              >
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 border border-white/20 text-white">
                    <result.icon className="h-6 w-6" />
                  </div>
                  <span className="block text-4xl font-bold tracking-tight text-white tabular-nums">
                    {result.value}
                  </span>
                  <p className="mt-1 text-sm font-bold text-white">
                    {result.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {result.detail}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="pattern-grid-light py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance">
              Meet Our Team
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Dedicated students and advisors working to make computer science
              education accessible for all.
            </p>
          </div>

          {/* Advisors */}
          <div className="mx-auto mt-12 max-w-5xl">
            <h3 className="mb-6 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Advisors
            </h3>
            <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
              {advisors.map((member) => (
                <Card
                  key={member.name}
                  className="glass-hover text-center"
                >
                  <CardContent className="p-6">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary/85 backdrop-blur-md border border-white/40 text-base font-bold text-white">
                      {member.name === "TBD"
                        ? "?"
                        : member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                    </div>
                    <h4 className="text-base font-semibold text-foreground">
                      {member.name}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {member.role}
                    </p>
                    {member.subtitle && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {member.subtitle}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Founders */}
          <div className="mx-auto mt-12 max-w-5xl">
            <h3 className="mb-6 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Founders
            </h3>
            <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
              {founders.map((member) => (
                <Card
                  key={member.name}
                  className="glass-hover text-center"
                >
                  <CardContent className="p-6">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary/85 backdrop-blur-md border border-white/40 text-base font-bold text-white">
                      {member.name === "TBD"
                        ? "?"
                        : member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                    </div>
                    <h4 className="text-base font-semibold text-foreground">
                      {member.name}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {member.role}
                    </p>
                    {member.subtitle && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {member.subtitle}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Regional Directors */}
          <div className="mx-auto mt-12 max-w-5xl">
            <h3 className="mb-6 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Regional Directors
            </h3>
            <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
              {directors.map((member) => (
                <Card
                  key={member.role}
                  className="glass-hover text-center"
                >
                  <CardContent className="p-6">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary/85 backdrop-blur-md border border-white/40 text-base font-bold text-white">
                      {member.name === "TBD"
                        ? "?"
                        : member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                    </div>
                    <h4 className="text-base font-semibold text-foreground">
                      {member.name}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {member.role}
                    </p>
                    {member.subtitle && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {member.subtitle}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fiscal Sponsor */}
      <section className="relative overflow-hidden bg-red-700 pattern-dots-dark pattern-move-slow py-20 sm:py-24">
        <FloatingBits glyphs={["♥", "01", "{ }", ";"]} tone="dark" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl border border-white/15 bg-red-950 p-8 sm:p-12">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white">
                  <Heart className="h-7 w-7" />
                </div>
                <h2 className="text-2xl font-bold text-white text-balance">
                  Fiscally Sponsored by Hack Club
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">
                  We are proud to be fiscally sponsored by Hack Club, a global
                  nonprofit network of high school hackers and makers. This
                  partnership ensures transparency, accountability, and
                  sustainable growth as we expand our reach across New Jersey.
                </p>
                <a
                  href="https://hackclub.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-white/20"
                >
                  Learn More About Hack Club
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Our Mission */}
      <section className="relative overflow-hidden pattern-diag-light py-20 sm:py-24">
        <FloatingBits glyphs={["♥", "$", "{ }"]} tone="light" />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <p className="eyebrow justify-center mb-4">Support Our Mission</p>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance leading-tight">
            Help Us Reach the Next Class
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Donations run through HCB, Hack Club&apos;s non-profit finance
            platform, and go straight to the season — entry fees, study
            materials, and the costs of bringing ACSL to more New Jersey
            classrooms. Gifts are tax-deductible.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/support"
              className="glass-primary group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white"
            >
              Support NJCSL
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
            <a
              href="https://hcb.hackclub.com/njcsl"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-btn group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-foreground"
            >
              View Our Public Ledger
              <ExternalLink className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
