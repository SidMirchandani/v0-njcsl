import type { Metadata } from "next"
import Link from "next/link"
import {
  GraduationCap,
  Heart,
  Target,
  Users,
  ExternalLink,
  ArrowRight,
  Briefcase,
  MapPin,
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
      <section className="relative overflow-hidden bg-emerald-950 py-24 sm:py-32">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(16,185,129,0.15)_0%,_transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400 mb-4">
              Our story
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-emerald-50 sm:text-5xl lg:text-6xl text-balance leading-[1.1]">
              About NJCSL
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-emerald-200/80">
              A 501(c)(3) non-profit organization dedicated to making computer
              science education accessible for all students across New Jersey.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 mb-4">
                Our Mission
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance leading-tight">
                Bridging the gap in CS education
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                The New Jersey Computer Science League (NJCSL) was founded to
                bridge the gap in access to competitive computer science
                education. We offer ACSL Elementary Division for elementary
                schools and Classroom Division for middle schools, making
                participation accessible and affordable.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                We believe every student, regardless of their financial
                situation or school affiliation, deserves the opportunity to
                develop computational thinking skills and compete at a high
                level.
              </p>
              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-emerald-50 hover:bg-emerald-800 transition-all"
              >
                Get Involved
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Users, value: "669+", label: "Students served" },
                { icon: GraduationCap, value: "15+", label: "Partner schools" },
                { icon: Target, value: "2", label: "ACSL divisions" },
                { icon: Heart, value: "$0", label: "Integration cost" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className={`rounded-2xl p-6 ${
                    i % 2 === 0
                      ? "bg-emerald-900 text-emerald-50"
                      : "bg-stone-100 text-foreground"
                  } ${i % 2 === 1 ? "mt-6" : ""}`}
                >
                  <item.icon className={`h-6 w-6 mb-3 ${i % 2 === 0 ? "text-emerald-400" : "text-emerald-700"}`} />
                  <span className="block text-3xl font-extrabold tracking-tight">
                    {item.value}
                  </span>
                  <span className={`mt-1 block text-sm ${i % 2 === 0 ? "text-emerald-200/70" : "text-muted-foreground"}`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What is ACSL */}
      <section className="bg-stone-100 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 mb-4">
              The competition
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance leading-tight">
              What is ACSL?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              The American Computer Science League (ACSL) is a premier computer
              science competition that challenges students with problems in
              computer science topics including algorithms, data structures, and
              programming. NJCSL brings ACSL competitions to New Jersey students
              through our Elementary Division and Classroom Division programs.
            </p>
            <a
              href="https://www.acsl.org"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-600 transition-colors"
            >
              Visit ACSL Official Website
              <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 mb-4">
              Our team
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance leading-tight">
              Meet the people behind NJCSL
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Dedicated students and advisors working to make computer science
              education accessible for all.
            </p>
          </div>

          {/* Advisors */}
          <div className="mx-auto max-w-5xl">
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Advisors
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 mb-14">
              {advisors.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 hover:shadow-md hover:border-stone-300 transition-all"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-emerald-900 text-emerald-200">
                    <Briefcase className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-foreground">{member.name}</h4>
                    <p className="text-sm font-medium text-emerald-700">{member.role}</p>
                    {member.subtitle && (
                      <p className="text-xs text-muted-foreground mt-0.5">{member.subtitle}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Founders */}
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Founders
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 mb-14">
              {founders.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 hover:shadow-md hover:border-stone-300 transition-all"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-foreground">{member.name}</h4>
                    <p className="text-sm font-medium text-emerald-700">{member.role}</p>
                    {member.subtitle && (
                      <p className="text-xs text-muted-foreground mt-0.5">{member.subtitle}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Regional Directors */}
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Regional Directors
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {directors.map((member) => (
                <div
                  key={member.role}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 hover:shadow-md hover:border-stone-300 transition-all"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-stone-600">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-foreground">{member.name}</h4>
                    <p className="text-sm font-medium text-emerald-700">{member.role}</p>
                    {member.subtitle && (
                      <p className="text-xs text-muted-foreground mt-0.5">{member.subtitle}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fiscal Sponsor */}
      <section className="bg-emerald-950 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
              <Heart className="h-8 w-8" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400 mb-3">
              Fiscal Sponsor
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-emerald-50 sm:text-4xl text-balance leading-tight">
              Backed by Hack Club
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-base leading-relaxed text-emerald-200/70">
              We are proud to be fiscally sponsored by Hack Club, a global
              nonprofit network of high school hackers and makers. This
              partnership ensures transparency, accountability, and sustainable
              growth as we expand our reach across New Jersey.
            </p>
            <a
              href="https://hackclub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl border border-emerald-600/40 bg-emerald-900/50 px-6 py-3 text-sm font-semibold text-emerald-100 hover:bg-emerald-800/60 hover:border-emerald-500/50 transition-all"
            >
              Learn More About Hack Club
              <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
