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
  Zap,
  Heart,
  ExternalLink,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { PatternBackground } from "@/components/pattern-background"

const stats = [
  { label: "ACSL Divisions", value: "2", icon: Trophy },
  { label: "Cost per Student", value: "Free", icon: DollarSign },
  { label: "NJ-Based", value: "100%", icon: School },
  { label: "Non-Profit", value: "501(c)(3)", icon: Users },
]

const features = [
  {
    icon: DollarSign,
    title: "Free Access",
    description:
      "Participate in ACSL competitions at no cost. We believe financial barriers should never prevent students from competing.",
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
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background">
        <PatternBackground pattern="circles" size={100} opacity={0.1} color="var(--primary)" />
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:py-40">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              501(c)(3) Non-Profit Organization
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-7xl text-balance">
              New Jersey <span className="text-primary">Computer Science</span> League
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Making ACSL participation accessible and free for elementary
              and middle school students across New Jersey.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90 hover:-translate-y-0.5 transition-all"
              >
                <Zap className="h-5 w-5" />
                Join NJCSL Today
              </a>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-8 py-4 text-base font-semibold text-foreground shadow-sm hover:bg-muted hover:-translate-y-0.5 transition-all"
              >
                Learn More
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-10 -mt-8 mx-auto max-w-5xl px-6">
        <div className="rounded-3xl border border-border bg-card/50 backdrop-blur-xl p-8 shadow-xl">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center text-center">
                <div className="mb-3 rounded-2xl bg-primary/10 p-2 text-primary">
                  <stat.icon className="h-6 w-6" />
                </div>
                <span className="text-3xl font-bold tracking-tight text-foreground">
                  {stat.value}
                </span>
                <span className="mt-1 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is ACSL */}
      <section className="relative bg-background py-20 sm:py-24 overflow-hidden">
        <PatternBackground pattern="circles" size={60} opacity={0.15} color="var(--primary)" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              What is ACSL?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              The American Computer Science League (ACSL) is a premier computer
              science competition that challenges students with problems in
              algorithms, data structures, and programming. NJCSL brings these
              competitions to New Jersey students through our Elementary Division
              and Classroom Division programs.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose NJCSL */}
      <section className="relative bg-slate-50 border-y border-slate-100 py-24 sm:py-32 overflow-hidden">
        <PatternBackground pattern="circles" size={120} opacity={0.08} color="var(--primary)" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Why Choose NJCSL?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We believe every student should have access to quality computer
              science education, regardless of their financial situation.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <Link key={feature.title} href={feature.href}>
                <Card className="group h-full border border-slate-200 bg-white shadow-sm transition-all hover:border-primary/40 hover:shadow-xl hover:-translate-y-1">
                  <CardContent className="p-8">
                    <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Free for All Students
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              No school affiliation required. Individual students can sign up
              directly at no cost.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-md">
            <Card className="relative border border-slate-200 bg-white shadow-2xl shadow-primary/5 ring-1 ring-primary/10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-primary/20">
                Our Treat
              </div>
              <CardContent className="p-10 text-center">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <DollarSign className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-2xl font-bold text-foreground">
                  Student Registration
                </h3>
                <div className="mt-4 flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-extrabold tracking-tight text-foreground">Free</span>
                  <span className="text-sm font-medium text-muted-foreground">/ forever</span>
                </div>
                <ul className="mt-10 space-y-4 text-left">
                  {[
                    "Full ACSL competition access",
                    "Study materials included",
                    "No school affiliation needed",
                    "Completely free to join",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-base font-medium text-muted-foreground">
                      <div className="rounded-full bg-primary/10 p-1 text-primary">
                        <CheckCircle className="h-4 w-4" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-10 inline-flex w-full items-center justify-center rounded-xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all hover:scale-[1.02]"
                >
                  Register Now
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Non-Profit Banner */}
      <section className="relative bg-slate-50 py-24 sm:py-32 border-t border-slate-100 overflow-hidden">
        <PatternBackground pattern="circles" size={150} opacity={0.06} color="var(--primary)" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl">
            <Card className="overflow-hidden border border-slate-200 bg-white shadow-xl">
              <div className="p-8 sm:p-12 text-center">
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500 shadow-sm">
                  <Heart className="h-8 w-8 fill-current" />
                </div>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl text-balance">
                  Committed to Educational Excellence
                </h2>
                <div className="mt-4 flex flex-wrap justify-center gap-4">
                  <span className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-primary shadow-sm ring-1 ring-slate-200">
                    501(c)(3) Non-Profit
                  </span>
                  <span className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-primary shadow-sm ring-1 ring-slate-200">
                    NJ Based
                  </span>
                </div>
                <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
                  NJCSL is fiscally sponsored by Hack Club, a global nonprofit
                  network of high school hackers and makers. This partnership
                  ensures transparency, accountability, and sustainable growth
                  as we expand our reach across New Jersey.
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <a
                    href="https://hackclub.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-foreground shadow-sm hover:bg-slate-50 transition-all"
                  >
                    Learn More About Hack Club
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-primary-foreground sm:text-6xl text-balance">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/90 font-medium">
            Join students across New Jersey in building their
            computer science skills through ACSL competitions.
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-10 py-5 text-lg font-bold text-primary shadow-2xl shadow-black/10 hover:bg-slate-50 hover:scale-105 transition-all"
            >
              <GraduationCap className="h-6 w-6" />
              Register as a Student
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-primary-foreground/40 px-10 py-5 text-lg font-bold text-primary-foreground hover:bg-primary-foreground/10 hover:scale-105 transition-all"
            >
              Partner as a School
              <ArrowRight className="h-6 w-6" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
