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
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary via-background to-background" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:py-40">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground">
              <span className="flex h-2 w-2 rounded-full bg-primary" />
              501(c)(3) Non-Profit Organization
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              New Jersey Computer Science League
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Making ACSL participation accessible and affordable for elementary
              and middle school students across New Jersey.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
              >
                <Zap className="h-4 w-4" />
                Join NJCSL Today
              </a>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-6 py-3 text-sm font-medium text-foreground shadow-sm hover:bg-muted transition-colors"
              >
                Learn More
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-border bg-muted/50">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center text-center">
                <stat.icon className="mb-2 h-5 w-5 text-primary" />
                <span className="text-2xl font-bold text-foreground">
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
      <section className="bg-background py-20 sm:py-24">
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
      <section className="bg-muted/30 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Why Choose NJCSL?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              We believe every student should have access to quality computer
              science education, regardless of their financial situation.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <Link key={feature.title} href={feature.href}>
                <Card className="group h-full border border-border bg-card transition-all hover:border-primary/20 hover:shadow-md">
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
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
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              No school affiliation required. Individual students can sign up
              directly at an affordable price.
            </p>
          </div>
          <div className="mx-auto mt-12 max-w-md">
            <Card className="border-2 border-primary/20 bg-card">
              <CardContent className="p-8 text-center">
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
                  <DollarSign className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  Student Registration
                </h3>
                <div className="mt-2 text-4xl font-bold text-foreground">
                  $20
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  per student, per season
                </p>
                <ul className="mt-6 flex flex-col gap-3 text-left text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    Full ACSL competition access
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    Study materials included
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    No school affiliation needed
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    Need-based fee waivers available
                  </li>
                </ul>
                <a
                  href="https://buy.stripe.com/8x200k0DzfPe01bcMn0sU00"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
                >
                  Register & Pay
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Non-Profit Banner */}
      <section className="bg-muted/30 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl">
            <Card className="border border-border bg-card">
              <CardContent className="p-8 sm:p-12">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
                    <Heart className="h-7 w-7" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground sm:text-3xl text-balance">
                    Committed to Educational Excellence
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    501(c)(3) Non-Profit Organization
                  </p>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                    NJCSL is fiscally sponsored by Hack Club, a global nonprofit
                    network of high school hackers and makers. This partnership
                    ensures transparency, accountability, and sustainable growth
                    as we expand our reach across New Jersey.
                  </p>
                  <a
                    href="https://hackclub.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-muted transition-colors"
                  >
                    Learn More About Hack Club
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl text-balance">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/80">
            Join hundreds of students across New Jersey in building their
            computer science skills through ACSL competitions.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary-foreground px-6 py-3 text-sm font-medium text-primary shadow-sm hover:bg-primary-foreground/90 transition-colors"
            >
              <GraduationCap className="h-4 w-4" />
              Register as a Student
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-primary-foreground/30 px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
            >
              Partner as a School
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
