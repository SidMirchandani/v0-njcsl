import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  DollarSign,
  School,
  Target,
  Trophy,
  Users,
  CheckCircle,
  Heart,
  ExternalLink,
  Code2,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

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
    <div className="min-h-screen w-full bg-white flex flex-col">

      {/* Hero Section */}
      <section className="relative w-full bg-white border-b border-slate-100">
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, #e2e8f0 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative mx-auto max-w-5xl px-6 pt-32 pb-20 sm:pt-36 sm:pb-24">
          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-500 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            501(c)(3) Non-Profit Organization
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-black tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance leading-[1.08]">
            New Jersey <br className="hidden sm:block" />
            <span className="text-primary">Computer Science</span>{" "}
            League
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-xl">
            Making ACSL participation accessible and free for elementary
            and middle school students across New Jersey.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
            >
              Join NJCSL Today
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>
            <Link
              href="/about"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-bold text-foreground shadow-sm hover:border-slate-300 hover:bg-slate-50 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              Learn More
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-5xl px-6 py-10">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="group flex flex-col items-center text-center gap-2">
                <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5 text-primary group-hover:bg-accent group-hover:border-primary/20 transition-all duration-200">
                  <stat.icon className="h-5 w-5" />
                </div>
                <span className="text-3xl font-black tracking-tight text-foreground">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is ACSL */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-semibold text-primary mb-5">
                <BookOpen className="h-3.5 w-3.5" />
                About the Competition
              </div>
              <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl text-balance leading-tight">
                What is ACSL?
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                The American Computer Science League (ACSL) is a premier computer
                science competition that challenges students with problems in
                algorithms, data structures, and programming.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                NJCSL brings these competitions to New Jersey students through our
                Elementary Division and Classroom Division programs — completely free of charge.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-10 flex flex-col gap-5">
              {[
                { icon: Trophy, label: "Elementary Division", desc: "For younger students beginning their CS journey" },
                { icon: Code2, label: "Classroom Division", desc: "For more advanced students ready for deeper challenges" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="rounded-lg bg-white border border-slate-100 p-2.5 text-primary shadow-sm flex-shrink-0">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm">{item.label}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose NJCSL */}
      <section className="bg-slate-50 border-y border-slate-100 py-24 sm:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-14 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-primary mb-5">
              Why We&apos;re Different
            </div>
            <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl text-balance">
              Why Choose NJCSL?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground max-w-xl mx-auto">
              We believe every student should have access to quality computer
              science education, regardless of financial situation.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <Link key={feature.title} href={feature.href} className="group">
                <Card className="h-full border border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-primary/20 hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary border border-primary/10">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-200">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                      Learn more
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-semibold text-primary mb-5">
                <DollarSign className="h-3.5 w-3.5" />
                Pricing
              </div>
              <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl text-balance leading-tight">
                Free for All Students
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                No school affiliation required. Individual students can sign up
                directly at no cost — forever.
              </p>
              <ul className="mt-8 space-y-3.5">
                {[
                  "Full ACSL competition access",
                  "Study materials included",
                  "No school affiliation needed",
                  "Completely free to join",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="border border-slate-100 bg-slate-50 shadow-sm">
              <CardContent className="p-10 text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white border border-slate-100 text-primary shadow-sm mb-6">
                  <DollarSign className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Student Registration</h3>
                <div className="mt-5 flex items-baseline justify-center gap-1">
                  <span className="text-6xl font-black tracking-tight text-primary">Free</span>
                  <span className="text-sm font-medium text-muted-foreground">/ forever</span>
                </div>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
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
      <section className="bg-slate-50 border-t border-slate-100 py-24 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-rose-100 text-rose-500 shadow-sm">
            <Heart className="h-7 w-7 fill-current" />
          </div>
          <h2 className="text-3xl font-black text-foreground sm:text-4xl text-balance">
            Committed to Educational Excellence
          </h2>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <span className="rounded-full border border-primary/20 bg-white px-4 py-1.5 text-sm font-semibold text-primary">
              501(c)(3) Non-Profit
            </span>
            <span className="rounded-full border border-primary/20 bg-white px-4 py-1.5 text-sm font-semibold text-primary">
              NJ Based
            </span>
          </div>
          <p className="mt-7 text-base leading-relaxed text-muted-foreground max-w-2xl mx-auto">
            NJCSL is fiscally sponsored by Hack Club, a global nonprofit
            network of high school hackers and makers. This partnership
            ensures transparency, accountability, and sustainable growth
            as we expand our reach across New Jersey.
          </p>
          <div className="mt-8">
            <a
              href="https://hackclub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-foreground shadow-sm hover:border-slate-300 hover:bg-slate-50 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              Learn More About Hack Club
              <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-24 sm:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl text-balance">
            Ready to Start Your Journey?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/80 max-w-xl mx-auto">
            Join hundreds of New Jersey students competing in ACSL at no cost.
            Register today and start your computer science journey.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf5jS6OQrTV8mUDlqppduq6JFW0BSeOHY8JzM9XPWLgvTU5cw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-primary shadow-md hover:bg-slate-50 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
            >
              Register Now — It&apos;s Free
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>
            <Link
              href="/about"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-8 py-3.5 text-sm font-bold text-white hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
