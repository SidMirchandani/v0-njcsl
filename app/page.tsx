import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  DollarSign,
  GraduationCap,
  School,
  Target,
  Trophy,
  Users,
  CheckCircle,
  Heart,
  ExternalLink,
  ChevronRight,
} from "lucide-react"

const stats = [
  { label: "Students Served", value: "669+", icon: Users },
  { label: "Partner Schools", value: "15+", icon: School },
  { label: "ACSL Divisions", value: "2", icon: Trophy },
  { label: "Cost per Student", value: "$20", icon: DollarSign },
]

const features = [
  {
    icon: DollarSign,
    title: "Affordable Access",
    description:
      "Participate in ACSL competitions without the high costs typically associated with external programs. Only $20 per student.",
    href: "/schedule",
  },
  {
    icon: BookOpen,
    title: "Study Materials",
    description:
      "Comprehensive study materials and resources designed specifically for ACSL Elementary and Classroom Divisions.",
    href: "/resources",
  },
  {
    icon: Target,
    title: "Independent Registration",
    description:
      "Register as an individual student without needing school affiliation. Join NJCSL independently and compete.",
    href: "/contact",
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section - Dark dramatic background */}
      <section className="relative overflow-hidden bg-emerald-950">
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        {/* Radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_top,_rgba(16,185,129,0.15)_0%,_transparent_60%)]" />

        <div className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36 lg:py-44">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-emerald-700/50 bg-emerald-900/60 px-5 py-2 text-sm text-emerald-200 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              501(c)(3) Non-Profit Organization
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight text-emerald-50 sm:text-6xl lg:text-7xl text-balance leading-[1.1]">
              New Jersey
              <br />
              <span className="text-emerald-400">Computer Science</span>
              <br />
              League
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-emerald-200/80 sm:text-xl">
              Making ACSL participation accessible and affordable for elementary
              and middle school students across New Jersey.
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-50 px-7 py-3.5 text-sm font-semibold text-emerald-900 shadow-lg shadow-emerald-900/20 hover:bg-white transition-all hover:shadow-xl"
              >
                Join NJCSL Today
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/about"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-emerald-600/40 bg-emerald-900/40 px-7 py-3.5 text-sm font-semibold text-emerald-100 backdrop-blur-sm hover:bg-emerald-800/60 hover:border-emerald-500/50 transition-all"
              >
                Learn More
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Stats Bar */}
      <section className="relative -mt-10 z-10 mx-auto max-w-5xl px-6">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-xl shadow-stone-900/5 sm:p-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div key={stat.label} className="flex flex-col items-center text-center">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                  <stat.icon className="h-5 w-5" />
                </div>
                <span className="text-3xl font-extrabold tracking-tight text-foreground">
                  {stat.value}
                </span>
                <span className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is ACSL */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 mb-4">
                About the competition
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance leading-tight">
                What is ACSL?
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                The American Computer Science League (ACSL) is a premier computer
                science competition that challenges students with problems in
                algorithms, data structures, and programming.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                NJCSL brings these competitions to New Jersey students through
                our Elementary Division and Classroom Division programs, making
                world-class CS education accessible to all.
              </p>
              <a
                href="https://www.acsl.org"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-600 transition-colors"
              >
                Visit ACSL Official Website
                <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-emerald-900 p-6 text-emerald-50">
                <GraduationCap className="h-7 w-7 text-emerald-400 mb-4" />
                <h3 className="text-lg font-bold">Elementary Division</h3>
                <p className="mt-2 text-sm text-emerald-200/70 leading-relaxed">
                  Designed for elementary school students getting their first taste of competitive CS.
                </p>
              </div>
              <div className="rounded-2xl bg-stone-100 p-6 mt-6">
                <Trophy className="h-7 w-7 text-emerald-700 mb-4" />
                <h3 className="text-lg font-bold text-foreground">Classroom Division</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  For middle school students ready to take on more advanced CS challenges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose NJCSL */}
      <section className="bg-emerald-950 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400 mb-4">
              Why choose us
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-emerald-50 sm:text-4xl text-balance leading-tight">
              Making CS Education Accessible
            </h2>
            <p className="mt-5 text-base leading-relaxed text-emerald-200/70">
              We believe every student should have access to quality computer
              science education, regardless of their financial situation.
            </p>
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <Link key={feature.title} href={feature.href} className="group">
                <div className="h-full rounded-2xl border border-emerald-800 bg-emerald-900/50 p-7 transition-all hover:border-emerald-600 hover:bg-emerald-900/80">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-800 text-emerald-300 transition-colors group-hover:bg-emerald-700 group-hover:text-emerald-100">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-emerald-50 group-hover:text-white transition-colors">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-300/70">
                    {feature.description}
                  </p>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-emerald-400 group-hover:text-emerald-300 transition-colors">
                    Learn more
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-5 lg:items-center">
            <div className="lg:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 mb-4">
                Pricing
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance leading-tight">
                Simple, transparent pricing
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                No school affiliation required. Individual students can sign up
                directly at an affordable price. Need-based fee waivers are
                always available.
              </p>
            </div>
            <div className="lg:col-span-3">
              <div className="rounded-2xl border-2 border-emerald-200 bg-card p-8 sm:p-10 shadow-lg shadow-emerald-900/5">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      Student Registration
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Full season access, per student
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-5xl font-extrabold tracking-tight text-foreground">$20</span>
                    <span className="block text-sm text-muted-foreground mt-1">per season</span>
                  </div>
                </div>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[
                    "Full ACSL competition access",
                    "Study materials included",
                    "No school affiliation needed",
                    "Need-based fee waivers",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 shrink-0 text-emerald-600" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="https://buy.stripe.com/8x200k0DzfPe01bcMn0sU00"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center rounded-xl bg-emerald-900 px-6 py-3.5 text-sm font-semibold text-emerald-50 shadow-sm hover:bg-emerald-800 transition-all"
                  >
                    Register & Pay
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex flex-1 items-center justify-center rounded-xl border border-border px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-stone-100 transition-all"
                  >
                    Request Fee Waiver
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Non-Profit Section */}
      <section className="bg-stone-100 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-4xl">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                <Heart className="h-8 w-8" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
                Non-Profit
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance leading-tight">
                Committed to Educational Excellence
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
                NJCSL is fiscally sponsored by Hack Club, a global nonprofit
                network of high school hackers and makers. This partnership
                ensures transparency, accountability, and sustainable growth as
                we expand our reach across New Jersey.
              </p>
              <a
                href="https://hackclub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-sm hover:shadow-md hover:border-stone-300 transition-all"
              >
                Learn More About Hack Club
                <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-emerald-900">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-emerald-50 sm:text-4xl lg:text-5xl text-balance leading-tight">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-emerald-200/80">
            Join hundreds of students across New Jersey in building their
            computer science skills through ACSL competitions.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-50 px-7 py-3.5 text-sm font-semibold text-emerald-900 shadow-lg hover:bg-white transition-all"
            >
              <GraduationCap className="h-4 w-4" />
              Register as a Student
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-emerald-500/40 px-7 py-3.5 text-sm font-semibold text-emerald-100 hover:bg-emerald-800/50 hover:border-emerald-400/50 transition-all"
            >
              Partner as a School
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
